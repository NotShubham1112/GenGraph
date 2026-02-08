import sqlite3
from typing import Any, Dict

from .base import BaseConnector


class SQLiteConnector(BaseConnector):
    dialect = "sqlite"

    def __init__(self, path: str):
        self.path = path
        self._conn = None

    def connect(self, config: Dict[str, Any] = None):
        self._conn = sqlite3.connect(self.path)
        return self._conn

    def disconnect(self):
        if self._conn:
            self._conn.close()
            self._conn = None

    def discover_schema(self, connection=None) -> Dict[str, Any]:
        conn = connection or self._conn or self.connect()
        cur = conn.cursor()
        cur.execute("SELECT name FROM sqlite_master WHERE type='table';")
        tables = [row[0] for row in cur.fetchall()]
        schema: Dict[str, Any] = {"tables": {}}
        for t in tables:
            cur.execute(f"PRAGMA table_info('{t}')")
            cols = []
            for c in cur.fetchall():
                # (cid, name, type, notnull, dflt_value, pk)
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
        return schema
