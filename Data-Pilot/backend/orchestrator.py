from __future__ import annotations

import asyncio
from datetime import datetime
from typing import Any, Dict, List

from .config import get_settings
from .llm import LocalLLM
from .memory import MemoryStore
from .db import DBStore
from .models import PlanModel, PlanActionModel
from .agents.planner_agent import PlannerAgent
from .agents.data_agent import DataAgent
from .agents.file_agent import FileAgent
from .agents.excel_agent import ExcelAgent
from .agents.email_agent import EmailAgent
from .agents.code_agent import CodeAgent
from .agents.reporting_agent import ReportingAgent
from .agents.policy_agent import PolicyAgent
from .llm import PlannerBridge
from .models import PlanModel as _PlanModel


class Orchestrator:
    def __init__(self, settings=None):
        if settings is None:
            settings = get_settings()
        self.settings = settings
        self.llm = LocalLLM(
            mode=settings.llm_mode,
            model=settings.llm_model,
            api_url=settings.llm_api_url,
        )
        self.memory = MemoryStore()
        self.db = DBStore(settings.db_path)
        # Agents
        self.data_agent = DataAgent(self.llm, self.memory, self.db)
        self.file_agent = FileAgent(self.llm, self.memory, self.db)
        self.excel_agent = ExcelAgent(self.llm, self.memory, self.db)
        self.email_agent = EmailAgent(self.llm, self.memory, self.db)
        self.code_agent = CodeAgent(self.llm, self.memory, self.db)
        self.reporting_agent = ReportingAgent(self.llm, self.memory, self.db)
        self.policy_agent = PolicyAgent(self.llm, self.memory, self.db)
        self.planner_agent = PlannerAgent(self.llm, self.memory, self.db)

    async def plan_and_execute(
        self, goal: str, context: Dict[str, Any], mode: str = "Observer"
    ) -> Dict[str, Any]:
        # 1) Planner (planner agent hookable)
        plan = await self.planner_agent.plan(goal, context)
        # 2) Parallel agent reasoning (observe/reason/propose/act)
        agent_tasks = []
        for agent in (
            self.data_agent,
            self.file_agent,
            self.excel_agent,
            self.email_agent,
            self.code_agent,
            self.reporting_agent,
        ):
            agent_tasks.append(agent.run(plan, plan.get("actions", [])))
        agent_results = await asyncio.gather(*agent_tasks)

        # Flatten results by agent
        outputs: List[Dict[str, Any]] = []
        for r in agent_results:
            if isinstance(r, list):
                outputs.extend(r)
            else:
                outputs.append(r)

        # Build provisional plan model to drive policy and persistence
        import uuid as _uuid

        plan_id = plan.get("plan_id", str(_uuid.uuid4()))
        from .models import PlanModel as PM, PlanActionModel as PAM

        actions_list = []
        for a in plan.get("actions", []):
            if isinstance(a, dict):
                action_id = a.get("action_id", str(_uuid.uuid4()))
                created_at = a.get("created_at")
                if isinstance(created_at, str):
                    try:
                        created_at_dt = datetime.fromisoformat(created_at)
                    except ValueError:
                        created_at_dt = datetime.utcnow()
                else:
                    created_at_dt = datetime.utcnow()
                executed_at = a.get("executed_at")
                if isinstance(executed_at, str):
                    try:
                        executed_at_dt = datetime.fromisoformat(executed_at)
                    except ValueError:
                        executed_at_dt = None
                else:
                    executed_at_dt = None
                act = PAM(
                    action_id=action_id,
                    plan_id=plan_id,
                    agent=a.get("agent", "UnknownAgent"),
                    action_type=a.get("action_type", "unknown"),
                    parameters=a.get("parameters", {}),
                    status=a.get("status", "pending"),
                    result=a.get("result"),
                    created_at=created_at_dt,
                    executed_at=executed_at_dt,
                )
                actions_list.append(act)
        plan_model = PM(
            plan_id=plan_id,
            goal=goal,
            context=context,
            summary=plan.get("summary", ""),
            actions=actions_list,
            created_at=datetime.utcnow(),
            status="planned",
        )

        # 3) Policy evaluation
        policy_out = await self.policy_agent.evaluate(plan_model, outputs)
        plan_status = "planned"
        if policy_out.get("approved", True) and mode != "Observer":
            plan_status = "executed"
        elif mode == "Observer":
            plan_status = "observed"
        else:
            plan_status = "awaiting_approval"

        # 4) Persist plan & audit
        plan_model.status = plan_status
        self.db.insert_plan(plan_model)
        self.db.insert_audit(
            action="plan_execution",
            subject=goal,
            payload={"plan_id": plan_model.plan_id, "mode": mode, "actions": outputs},
            outcome=plan_status,
        )

        return {
            "plan": plan_model.dict(),
            "agent_results": outputs,
            "policy": policy_out,
            "status": plan_status,
        }
