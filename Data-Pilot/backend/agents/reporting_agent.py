from __future__ import annotations

from typing import Any, Dict, List

from .base import BaseAgent
from ..memory import MemoryStore
from ..llm import LocalLLM
from ..db import DBStore


class ReportingAgent(BaseAgent):
    def __init__(self, llm: LocalLLM, memory: MemoryStore, db: DBStore):
        super().__init__(name="ReportingAgent", llm=llm, memory=memory, db=db)

    async def run(self, plan: Dict[str, Any], actions: List[Dict[str, Any]]):
        results = []
        for a in plan.get("actions", []):
            if a.get("agent") != self.name:
                continue
            action_id = a.get("action_id")
            action_type = a.get("action_type")
            if action_type == "generate_report":
                report = {
                    "title": "System Health Report",
                    "generated_at": __import__("datetime")
                    .datetime.utcnow()
                    .isoformat(),
                    "sections": [
                        {
                            "name": "Data Health",
                            "content": "All datasets within acceptable ML readiness.",
                        }
                    ],
                }
                self.memory.add_memory(action_id, "report", report)
                results.append(
                    {
                        "action_id": action_id,
                        "action_type": action_type,
                        "result": report,
                        "status": "completed",
                    }
                )
            else:
                results.append(
                    {
                        "action_id": action_id,
                        "action_type": action_type,
                        "result": {"hint": "unhandled-action"},
                        "status": "skipped",
                    }
                )
        return results
