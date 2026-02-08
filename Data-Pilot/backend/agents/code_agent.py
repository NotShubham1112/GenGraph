from __future__ import annotations

from typing import Any, Dict, List

from .base import BaseAgent
from ..llm import LocalLLM
from ..memory import MemoryStore
from ..db import DBStore


class CodeAgent(BaseAgent):
    def __init__(self, llm: LocalLLM, memory: MemoryStore, db: DBStore):
        super().__init__(name="CodeAgent", llm=llm, memory=memory, db=db)

    async def run(self, plan: Dict[str, Any], actions: List[Dict[str, Any]]):
        results = []
        for a in plan.get("actions", []):
            if a.get("agent") != self.name:
                continue
            action_id = a.get("action_id")
            action_type = a.get("action_type")
            if action_type == "analyze_repo":
                # Simulate codebase analysis
                analysis = {
                    "modules": ["data_prep", "models", "pipeline"],
                    "issues": [],
                }
                self.memory.add_memory(action_id, "code_analysis", analysis)
                results.append(
                    {
                        "action_id": action_id,
                        "action_type": action_type,
                        "result": analysis,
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
