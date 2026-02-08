from __future__ import annotations

import asyncio
import json
import uuid
from datetime import datetime
from typing import Any, Dict, List

from ..models import PlanModel, PlanActionModel, DatasetRecord
from .base import BaseAgent
from ..llm import LocalLLM
from ..memory import MemoryStore
from ..db import DBStore
from ..models import PlanActionModel


class DataAgent(BaseAgent):
    def __init__(self, llm: LocalLLM, memory: MemoryStore, db: DBStore):
        super().__init__(name="DataAgent", llm=llm, memory=memory, db=db)

    async def run(self, plan: Dict[str, Any], actions: List[Dict[str, Any]]):
        results: List[Dict[str, Any]] = []
        for a in plan.get("actions", []):
            if a.get("agent") != self.name:
                continue
            action_id = a.get("action_id")
            action_type = a.get("action_type")
            parameters = a.get("parameters", {})
            # Simple deterministic handling for MVP
            if action_type == "discover_schema":
                # Simulate discovery of a dataset
                ds = DatasetRecord(
                    name="sample_dataset",
                    stage="raw",
                    version=1,
                    raw_path=None,
                    ml_readiness=0.0,
                    drift_score=0.0,
                )
                self.db.insert_dataset(ds)
                result = {
                    "datasets_found": [ds.name],
                    "schemas": [{"table": ds.name, "columns": ["id", "value"]}],
                }
                results.append(
                    {
                        "action_id": action_id,
                        "action_type": action_type,
                        "result": result,
                        "status": "completed",
                    }
                )
            else:
                # Unknown action, mark as no-op
                results.append(
                    {
                        "action_id": action_id,
                        "action_type": action_type,
                        "result": {"hint": "unhandled-action"},
                        "status": "skipped",
                    }
                )
        return results
