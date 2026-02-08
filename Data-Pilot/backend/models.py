from __future__ import annotations

from typing import Any, Dict, List, Optional
from datetime import datetime
from pydantic import BaseModel, Field
import uuid


def uid():
    return str(uuid.uuid4())


class PlanActionModel(BaseModel):
    action_id: str = Field(default_factory=uid)
    plan_id: str
    agent: str
    action_type: str
    parameters: Dict[str, Any] = Field(default_factory=dict)
    status: str = "pending"
    result: Optional[Dict[str, Any]] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    executed_at: Optional[datetime] = None


class PlanModel(BaseModel):
    plan_id: str = Field(default_factory=uid)
    goal: str
    context: Dict[str, Any] = Field(default_factory=dict)
    summary: str = ""
    actions: List[PlanActionModel] = Field(default_factory=list)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    status: str = "planned"  # planned / running / completed / failed


class DatasetRecord(BaseModel):
    id: str = Field(default_factory=uid)
    name: str
    version: int = 1
    raw_path: Optional[str] = None
    stage: str  # raw, clean, feature
    ml_readiness: Optional[float] = None
    drift_score: Optional[float] = None
    lineage: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


class MemoryRecord(BaseModel):
    id: str = Field(default_factory=uid)
    type: str
    content: Dict[str, Any]
    timestamp: datetime = Field(default_factory=datetime.utcnow)


class AuditLog(BaseModel):
    id: int = Field(default_factory=int, alias="id")
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    action: str
    subject: str
    payload: Dict[str, Any] = Field(default_factory=dict)
    outcome: str
