import sqlite3
import json
from datetime import datetime
from typing import Any, Dict, List, Optional

from .models import PlanModel, PlanActionModel, DatasetRecord, MemoryRecord, AuditLog


class DBStore:
    def __init__(self, path: str, dialect: str = "sqlite", dsn: Optional[str] = None):
        self.path = path
        self.dialect = (dialect or "sqlite").lower()
        self.dsn = dsn
        self._conn: Optional[Any] = None
        self._ensure()

    def _conn_open(self) -> Any:
        if self._conn is None:
            if self.dialect == "sqlite":
                self._conn = sqlite3.connect(self.path, check_same_thread=False)
                self._conn.row_factory = sqlite3.Row
            else:
                import psycopg2

                self._conn = psycopg2.connect(self.dsn or self.path)
        return self._conn

    def _execute(self, sql: str, params: Optional[tuple] = None, fetch: bool = False):
        conn = self._conn_open()
        cur = conn.cursor()
        if params is None:
            params = ()
        if self.dialect == "sqlite":
            cur.execute(sql, params)
        else:
            sql_pg = sql.replace("?", "%s")
            cur.execute(sql_pg, params)
        if fetch:
            rows = cur.fetchall()
            cur.close()
            return rows
        conn.commit()
        cur.close()
        return None

    def _ensure(self):
        conn = self._conn_open()
        c = conn.cursor()
        # Plan storage
        c.execute("""
            CREATE TABLE IF NOT EXISTS plans (
                plan_id TEXT PRIMARY KEY,
                goal TEXT,
                context TEXT,
                summary TEXT,
                created_at TEXT,
                status TEXT
            )
        """)
        # Actions
        c.execute("""
            CREATE TABLE IF NOT EXISTS plan_actions (
                action_id TEXT PRIMARY KEY,
                plan_id TEXT,
                agent TEXT,
                action_type TEXT,
                parameters TEXT,
                status TEXT,
                result TEXT,
                created_at TEXT,
                executed_at TEXT,
                FOREIGN KEY(plan_id) REFERENCES plans(plan_id)
            )
        """)
        # Datasets
        c.execute("""
            CREATE TABLE IF NOT EXISTS datasets (
                id TEXT PRIMARY KEY,
                name TEXT,
                version INTEGER,
                raw_path TEXT,
                stage TEXT,
                ml_readiness REAL,
                drift_score REAL,
                lineage TEXT,
                created_at TEXT,
                updated_at TEXT
            )
        """)
        # Memory
        c.execute("""
            CREATE TABLE IF NOT EXISTS memory (
                id TEXT PRIMARY KEY,
                type TEXT,
                content TEXT,
                timestamp TEXT
            )
        """)
        # Audit
        c.execute("""
            CREATE TABLE IF NOT EXISTS audit_log (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                timestamp TEXT,
                action TEXT,
                subject TEXT,
                payload TEXT,
                outcome TEXT
            )
        """)
        # File index
        c.execute("""
            CREATE TABLE IF NOT EXISTS file_index (
                path TEXT PRIMARY KEY,
                hash TEXT,
                mtime REAL,
                size REAL,
                type TEXT
            )
        """)
        # Emails (drafts)
        c.execute("""
            CREATE TABLE IF NOT EXISTS emails (
                id TEXT PRIMARY KEY,
                thread_id TEXT,
                sender TEXT,
                subject TEXT,
                body TEXT,
                labels TEXT,
                created_at TEXT,
                status TEXT
            )
        """)
        # Policies
        c.execute("""
            CREATE TABLE IF NOT EXISTS policies (
                id TEXT PRIMARY KEY,
                name TEXT,
                rules TEXT,
                enabled INTEGER,
                version INTEGER,
                last_evaluated TEXT
            )
        """)
        # Agents
        c.execute("""
            CREATE TABLE IF NOT EXISTS agents (
                id TEXT PRIMARY KEY,
                name TEXT,
                state TEXT,
                capabilities TEXT,
                last_activity TEXT
            )
        """)
        conn.commit()

    # Plan operations
    def insert_plan(self, plan: PlanModel):
        conn = self._conn_open()
        if self.dialect == "sqlite":
            c = conn.cursor()
            c.execute(
                "INSERT OR REPLACE INTO plans(plan_id, goal, context, summary, created_at, status) VALUES(?,?,?,?,?,?)",
                (
                    plan.plan_id,
                    plan.goal,
                    json.dumps(plan.context),
                    plan.summary,
                    plan.created_at.isoformat(),
                    plan.status,
                ),
            )
            for a in plan.actions:
                c.execute(
                    "INSERT OR REPLACE INTO plan_actions(action_id, plan_id, agent, action_type, parameters, status, result, created_at, executed_at) VALUES(?,?,?,?,?,?,?,?,?)",
                    (
                        a.action_id,
                        plan.plan_id,
                        a.agent,
                        a.action_type,
                        json.dumps(a.parameters),
                        a.status,
                        json.dumps(a.result) if a.result is not None else None,
                        a.created_at.isoformat(),
                        a.executed_at.isoformat() if a.executed_at else None,
                    ),
                )
            conn.commit()
        else:
            cur = conn.cursor()
            sql_plan = (
                "INSERT INTO plans(plan_id, goal, context, summary, created_at, status) VALUES(%s,%s,%s,%s,%s,%s) "
                "ON CONFLICT(plan_id) DO UPDATE SET goal=EXCLUDED.goal, context=EXCLUDED.context, summary=EXCLUDED.summary, created_at=EXCLUDED.created_at, status=EXCLUDED.status"
            )
            cur.execute(
                sql_plan,
                (
                    plan.plan_id,
                    plan.goal,
                    json.dumps(plan.context),
                    plan.summary,
                    plan.created_at.isoformat(),
                    plan.status,
                ),
            )
            for a in plan.actions:
                sql_action = (
                    "INSERT INTO plan_actions(action_id, plan_id, agent, action_type, parameters, status, result, created_at, executed_at) "
                    "VALUES(%s,%s,%s,%s,%s,%s,%s,%s,%s) "
                    "ON CONFLICT(action_id) DO UPDATE SET agent=EXCLUDED.agent, action_type=EXCLUDED.action_type, parameters=EXCLUDED.parameters, status=EXCLUDED.status, result=EXCLUDED.result, created_at=EXCLUDED.created_at, executed_at=EXCLUDED.executed_at"
                )
                cur.execute(
                    sql_action,
                    (
                        a.action_id,
                        plan.plan_id,
                        a.agent,
                        a.action_type,
                        json.dumps(a.parameters),
                        a.status,
                        json.dumps(a.result) if a.result is not None else None,
                        a.created_at.isoformat(),
                        a.executed_at.isoformat() if a.executed_at else None,
                    ),
                )
            conn.commit()

    def get_plan(self, plan_id: str) -> Optional[PlanModel]:
        conn = self._conn_open()
        if self.dialect == "sqlite":
            c = conn.cursor()
            c.execute("SELECT * FROM plans WHERE plan_id = ?", (plan_id,))
        else:
            cur = conn.cursor()
            cur.execute("SELECT * FROM plans WHERE plan_id = %s", (plan_id,))
            row = cur.fetchone()
        if self.dialect == "sqlite":
            row = c.fetchone()
        row = c.fetchone()
        if not row:
            return None
        plan = PlanModel(
            plan_id=row[0],
            goal=row[1],
            context=json.loads(row[2] or "{}"),
            summary=row[3],
            created_at=datetime.fromisoformat(row[4]),
            status=row[5],
        )
        # actions
        c.execute(
            "SELECT * FROM plan_actions WHERE plan_id = ? ORDER BY created_at",
            (plan.plan_id,),
        )
        actions = []
        for a in c.fetchall():
            actions.append(
                {
                    "action_id": a[0],
                    "plan_id": a[1],
                    "agent": a[2],
                    "action_type": a[3],
                    "parameters": json.loads(a[4] or "{}"),
                    "status": a[5],
                    "result": json.loads(a[6]) if a[6] else None,
                    "created_at": a[7],
                    "executed_at": a[8],
                }
            )
        plan.actions = [
            PlanActionModel(**x) if isinstance(x, dict) else x for x in actions
        ]
        return plan

    def list_plans(self) -> List[PlanModel]:
        conn = self._conn_open()
        c = conn.cursor()
        c.execute("SELECT plan_id FROM plans ORDER BY created_at DESC LIMIT 100")
        plan_ids = [r[0] for r in c.fetchall()]
        plans = []
        for pid in plan_ids:
            p = self.get_plan(pid)
            if p:
                plans.append(p)
        return plans

    # Dataset operations
    def insert_dataset(self, ds: DatasetRecord):
        conn = self._conn_open()
        c = conn.cursor()
        c.execute(
            "INSERT OR REPLACE INTO datasets(id, name, version, raw_path, stage, ml_readiness, drift_score, lineage, created_at, updated_at) VALUES(?,?,?,?,?,?,?,?,?,?)",
            (
                ds.id,
                ds.name,
                ds.version,
                ds.raw_path,
                ds.stage,
                ds.ml_readiness,
                ds.drift_score,
                ds.lineage,
                ds.created_at.isoformat(),
                ds.updated_at.isoformat(),
            ),
        )
        conn.commit()

    def list_datasets(self) -> List[DatasetRecord]:
        conn = self._conn_open()
        c = conn.cursor()
        c.execute("SELECT * FROM datasets ORDER BY updated_at DESC LIMIT 100")
        rows = c.fetchall()
        ds_list = []
        for r in rows:
            ds_list.append(
                DatasetRecord(
                    id=r[0],
                    name=r[1],
                    version=r[2],
                    raw_path=r[3],
                    stage=r[4],
                    ml_readiness=r[5],
                    drift_score=r[6],
                    lineage=r[7],
                    created_at=datetime.fromisoformat(r[8]),
                    updated_at=datetime.fromisoformat(r[9]),
                )
            )
        return ds_list

    # Memory & audit
    def insert_memory(self, mem: MemoryRecord):
        conn = self._conn_open()
        c = conn.cursor()
        c.execute(
            "INSERT OR REPLACE INTO memory(id, type, content, timestamp) VALUES(?,?,?,?)",
            (mem.id, mem.type, json.dumps(mem.content), mem.timestamp.isoformat()),
        )
        conn.commit()

    def insert_audit(
        self, action: str, subject: str, payload: Dict[str, Any], outcome: str
    ):
        conn = self._conn_open()
        c = conn.cursor()
        c.execute(
            "INSERT INTO audit_log(timestamp, action, subject, payload, outcome) VALUES(?,?,?,?,?)",
            (
                datetime.utcnow().isoformat(),
                action,
                subject,
                json.dumps(payload),
                outcome,
            ),
        )
        conn.commit()

    # File index
    def upsert_file_index(
        self, path: str, hash_: str, mtime: float, size: float, ftype: str
    ):
        conn = self._conn_open()
        c = conn.cursor()
        c.execute(
            "INSERT OR REPLACE INTO file_index(path, hash, mtime, size, type) VALUES(?,?,?,?,?)",
            (path, hash_, mtime, size, ftype),
        )
        conn.commit()

    # Emails
    def upsert_email(
        self,
        email_id: str,
        thread_id: str,
        sender: str,
        subject: str,
        body: str,
        labels: str,
        created_at: str,
        status: str,
    ):
        conn = self._conn_open()
        c = conn.cursor()
        c.execute(
            "INSERT OR REPLACE INTO emails(id, thread_id, sender, subject, body, labels, created_at, status) VALUES(?,?,?,?,?,?,?,?)",
            (email_id, thread_id, sender, subject, body, labels, created_at, status),
        )
        conn.commit()

    # Endpoints helpers
    def close(self):
        if self._conn:
            self._conn.close()
            self._conn = None

    # New: lightweight schema discovery wrapper (sqlite backend)
    def discover_schema(self) -> Dict[str, Any]:
        import sqlite3

        conn = sqlite3.connect(self.path)
        cur = conn.cursor()
        cur.execute("SELECT name FROM sqlite_master WHERE type='table';")
        tables = [row[0] for row in cur.fetchall()]
        schema: Dict[str, Any] = {"tables": {}}
        for t in tables:
            cur.execute(f"PRAGMA table_info('{t}')")
            cols = []
            for c in cur.fetchall():
                cols.append(
                    {
                        "name": c[1],
                        "type": c[2],
                        "notnull": bool(c[3]),
                        "default": c[4],
                        "pk": bool(c[5]),
                    }
                )
            schema["tables"][t] = {"columns": cols}
        conn.close()
        return schema

    def update_plan_action_status(
        self, action_id: str, status: str, result: Any = None
    ) -> None:
        conn = self._conn_open()
        c = conn.cursor()
        c.execute(
            "UPDATE plan_actions SET status = ?, result = ? WHERE action_id = ?",
            (status, json.dumps(result) if result is not None else None, action_id),
        )
        conn.commit()
