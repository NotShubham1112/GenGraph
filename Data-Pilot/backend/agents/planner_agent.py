from __future__ import annotations

from typing import Any, Dict

from .base import BaseAgent
from ..llm import LocalLLM
from ..memory import MemoryStore
from ..db import DBStore


class PlannerAgent(BaseAgent):
    def __init__(self, llm: LocalLLM, memory: MemoryStore, db: DBStore):
        super().__init__(name="PlannerAgent", llm=llm, memory=memory, db=db)

    async def plan(self, goal: str, context: Dict[str, Any]) -> Dict[str, Any]:
        # Delegate to the LocalLLM for now; this layer exists to allow future specialized planners
        return await self.llm.plan(goal, context)
