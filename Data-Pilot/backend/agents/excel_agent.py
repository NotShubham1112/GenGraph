from __future__ import annotations

from typing import Any, Dict, List

from .base import BaseAgent
from ..llm import LocalLLM
from ..memory import MemoryStore
from ..db import DBStore


class ExcelAgent(BaseAgent):
    def __init__(self, llm: LocalLLM, memory: MemoryStore, db: DBStore):
        super().__init__(name="ExcelAgent", llm=llm, memory=memory, db=db)

    async def run(self, plan: Dict[str, Any], actions: List[Dict[str, Any]]):
        results: List[Dict[str, Any]] = []
        for a in plan.get("actions", []):
            if a.get("agent") != self.name:
                continue
            action_id = a.get("action_id")
            action_type = a.get("action_type")
            parameters = a.get("parameters", {})
            if action_type == "read_excel_schema":
                path = parameters.get("path")
                # MVP: return a synthetic schema if path provided; real MVP would parse via openpyxl/pandas
                if path:
                    schema = {
                        "workbook": path,
                        "sheets": {
                            "Sheet1": {
                                "columns": [
                                    {"name": "A", "type": "TEXT"},
                                    {"name": "B", "type": "NUMBER"},
                                ]
                            }
                        },
                    }
                    self.memory.add_memory(action_id, "excel_schema", schema)
                    results.append(
                        {
                            "action_id": action_id,
                            "action_type": action_type,
                            "result": schema,
                            "status": "completed",
                        }
                    )
                else:
                    results.append(
                        {
                            "action_id": action_id,
                            "action_type": action_type,
                            "result": {"error": "no_path"},
                            "status": "failed",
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
