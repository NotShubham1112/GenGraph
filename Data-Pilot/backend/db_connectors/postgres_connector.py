import psycopg2
from typing import Any, Dict

from .base import BaseConnector


class PostgresConnector(BaseConnector):
    dialect = "postgres"

    def __init__(self, dsn: str):
        self.dsn = dsn
        self._conn: Any = None

    def connect(self, config: Dict[str, Any] = None):
        self._conn = psycopg2.connect(self.dsn)
        return self._conn

    def disconnect(self):
        if self._conn:
            self._conn.close()
            self._conn = None

    def discover_schema(self, connection=None) -> Dict[str, Any]:
        conn = connection or self._conn or self.connect()
        cur = conn.cursor()
        cur.execute(
            "SELECT table_name FROM information_schema.tables WHERE table_schema = 'public'"
        )
        tables = [row[0] for row in cur.fetchall()]
        schema: Dict[str, Any] = {"tables": {}}
        for t in tables:
            cur.execute(
                f"SELECT column_name, data_type, is_nullable FROM information_schema.columns WHERE table_name = %s",
                (t,),
            )
            cols = []
            for col in cur.fetchall():
                cols.append(
                    {"name": col[0], "type": col[1], "nullable": col[2] == "YES"}
                )
            schema["tables"][t] = {"columns": cols}
        return schema
