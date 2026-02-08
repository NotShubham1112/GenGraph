from __future__ import annotations

from typing import Any, Dict, List

from .base import BaseAgent
from ..db import DBStore
from ..memory import MemoryStore
from ..llm import LocalLLM


class EmailAgent(BaseAgent):
    def __init__(self, llm: LocalLLM, memory: MemoryStore, db: DBStore):
        super().__init__(name="EmailAgent", llm=llm, memory=memory, db=db)

    async def run(self, plan: Dict[str, Any], actions: List[Dict[str, Any]]):
        results = []
        for a in plan.get("actions", []):
            if a.get("agent") != self.name:
                continue
            action_id = a.get("action_id")
            action_type = a.get("action_type")
            parameters = a.get("parameters", {})
            if action_type == "draft_email":
                # Produce a simple draft content using a placeholder template
                to = parameters.get("to", [])
                subject = parameters.get("subject", "No Subject")
                draft = {
                    "to": to,
                    "subject": subject,
                    "body": "Hello, this is an automated weekly data health draft. Please review and approve.",
                }
                # store draft in memory/audit (simulate saving as draft)
                self.memory.add_memory(action_id, "email_draft", draft)
                result = {"draft": draft}
                results.append(
                    {
                        "action_id": action_id,
                        "action_type": action_type,
                        "result": result,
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
