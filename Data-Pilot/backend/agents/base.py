from __future__ import annotations

import asyncio
from typing import Any, Dict, List, Optional

from ..llm import LocalLLM
from ..models import PlanModel, PlanActionModel
from ..memory import MemoryStore
from ..db import DBStore


class BaseAgent:
    name: str
    llm: LocalLLM
    memory: MemoryStore
    db: DBStore

    def __init__(self, name: str, llm: LocalLLM, memory: MemoryStore, db: DBStore):
        self.name = name
        self.llm = llm
        self.memory = memory
        self.db = db

    async def run(self, plan: Dict[str, Any], actions: List[Dict[str, Any]]):
        """Execute actions relevant to this agent from the given plan."""
        raise NotImplementedError
