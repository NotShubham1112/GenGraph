from __future__ import annotations

import asyncio
from datetime import datetime
from typing import Any, Dict, List, Optional

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

from .config import get_settings
from .orchestrator import Orchestrator
from .db import DBStore
from .memory import MemoryStore
from .models import PlanModel, DatasetRecord


settings = get_settings()
app = FastAPI(title=settings.app_name, docs_url="/docs", redoc_url="/redoc")

orchestrator = Orchestrator(settings)


class PlanRequest(BaseModel):
    goal: str
    context: Optional[Dict[str, Any]] = {}


class ExecuteRequest(BaseModel):
    goal: str
    mode: str = "Observer"  # Observer / Assistant / Operator
    context: Optional[Dict[str, Any]] = {}


@app.get("/health")
async def health():
    return {"status": "ok", "time": datetime.utcnow().isoformat(), "version": "0.1"}


@app.post("/plan")
async def plan(req: PlanRequest):
    # Produce a plan using the planner (deterministic in MVP)
    plan = await orchestrator.llm.plan(req.goal, req.context or {})
    # Return plan JSON and id
    return plan


@app.post("/execute")
async def execute(req: ExecuteRequest):
    result = await orchestrator.plan_and_execute(
        req.goal, req.context or {}, mode=req.mode
    )
    return result


@app.get("/datasets")
async def list_datasets():
    ds = orchestrator.db.list_datasets()
    return [d.__dict__ for d in ds]


class IngestDataset(BaseModel):
    name: str
    version: int = 1
    raw_path: Optional[str] = None
    stage: str = "raw"


@app.post("/datasets/ingest")
async def ingest_dataset(item: IngestDataset):
    ds = DatasetRecord(
        name=item.name,
        version=item.version,
        raw_path=item.raw_path,
        stage=item.stage,
        ml_readiness=None,
        drift_score=None,
    )
    orchestrator.db.insert_dataset(ds)
    return {"status": "ok", "dataset_id": ds.id or item.name}


class MemoryQuery(BaseModel):
    query: str
    top_k: int = 5


@app.post("/memory/search")
async def memory_search(query: MemoryQuery):
    results = orchestrator.memory.search(query.query, top_k=query.top_k)
    return results


@app.get("/db/schema")
async def db_schema():
    try:
        schema = orchestrator.db.discover_schema()
        return schema
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# --- New plan-centric endpoints (for UI) ---


@app.get("/plans")
async def list_plans():
    plans = orchestrator.db.list_plans()
    return [p.dict() for p in plans]


@app.get("/plans/{plan_id}")
async def get_plan(plan_id: str):
    plan = orchestrator.db.get_plan(plan_id)
    if not plan:
        raise HTTPException(status_code=404, detail="Plan not found")
    return plan.dict()


class ApproveAction(BaseModel):
    action_id: str
    approve: bool


@app.post("/plans/approve-action")
async def approve_action(req: ApproveAction):
    status = "approved" if req.approve else "rejected"
    try:
        orchestrator.db.update_plan_action_status(req.action_id, status)
        orchestrator.db.insert_audit(
            action="action_approval",
            subject=req.action_id,
            payload={"approved": req.approve},
            outcome=status,
        )
        return {"action_id": req.action_id, "status": status}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
