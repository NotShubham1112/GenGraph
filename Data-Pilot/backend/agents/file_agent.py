from __future__ import annotations

import asyncio
import json
import os
import hashlib
from datetime import datetime
from typing import Any, Dict, List

from .base import BaseAgent
from ..db import DBStore
from ..memory import MemoryStore
from ..llm import LocalLLM


class FileAgent(BaseAgent):
    def __init__(self, llm: LocalLLM, memory: MemoryStore, db: DBStore):
        super().__init__(name="FileAgent", llm=llm, memory=memory, db=db)

    async def run(self, plan: Dict[str, Any], actions: List[Dict[str, Any]]):
        results: List[Dict[str, Any]] = []
        for a in plan.get("actions", []):
            if a.get("agent") != self.name:
                continue
            action_id = a.get("action_id")
            action_type = a.get("action_type")
            parameters = a.get("parameters", {})
            if action_type == "index_files":
                root = parameters.get("root", ".")
                included = []
                for dirpath, dirnames, filenames in os.walk(root):
                    for fname in filenames:
                        path = os.path.join(dirpath, fname)
                        included.append(path)
                # Simple hash per file for index
                for path in included[:50]:  # limit for MVP
                    try:
                        stat = os.stat(path)
                        h = hashlib.sha256(
                            (path + str(stat.st_mtime)).encode()
                        ).hexdigest()
                        self.db.upsert_file_index(
                            path,
                            h,
                            stat.st_mtime,
                            stat.st_size,
                            os.path.splitext(path)[1],
                        )
                    except OSError:
                        continue
                result = {"indexed_files": len(included)}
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
