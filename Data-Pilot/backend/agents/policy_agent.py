from __future__ import annotations

from typing import Any, Dict, List

from .base import BaseAgent
from ..models import PlanModel


class PolicyAgent(BaseAgent):
    def __init__(self, llm, memory, db):
        super().__init__(name="PolicyAgent", llm=llm, memory=memory, db=db)

    async def evaluate(
        self, plan: PlanModel, agent_outputs: List[Dict[str, Any]]
    ) -> Dict[str, Any]:
        # Very lightweight policy: ensure no destructive actions (simplified for MVP)
        risks = []
        approved_actions = []
        for a in agent_outputs:
            # If action_type contains delete or drop, flag risk
            action_type = a.get("action_type", "") if isinstance(a, dict) else ""
            if "delete" in action_type.lower() or "drop" in action_type.lower():
                risks.append(
                    {"action_id": a.get("action_id"), "risk": "destructive_action"}
                )
            else:
                approved_actions.append(a)

        return {
            "approved": len(risks) == 0,
            "risks": risks,
            "approved_actions": approved_actions,
        }
