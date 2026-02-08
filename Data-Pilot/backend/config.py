import os
from typing import Optional
from pydantic import BaseSettings


class Settings(BaseSettings):
    app_name: str = "Data-Pilot Backend"
    host: str = "0.0.0.0"
    port: int = 8000
    log_level: str = "INFO"

    # LLM setup
    llm_mode: str = "local"  # "local" or "api"
    llm_api_url: Optional[str] = None
    llm_model: str = "local-default"
    llm_temp: float = 0.15

    # Storage
    db_path: str = os.path.join("data", "pilot", "pilot.sqlite3")
    db_type: str = "sqlite"  # sqlite | postgres | mysql
    db_conn: Optional[str] = None  # DSN-like connection string for non-sqlite
    memory_path: str = os.path.join("data", "pilot", "memory.db")
    index_root: str = os.path.join("data", "pilot", "fs_index")

    # Operational
    enable_dry_run: bool = True
    allow_api_llm: bool = False
    default_mode: str = "Observer"  # Observer, Assistant, Operator

    class Config:
        env_file = ".env"
        env_prefix = "DP_"


def get_settings() -> Settings:
    return Settings()
