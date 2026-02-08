from __future__ import annotations

from abc import ABC, abstractmethod
from typing import Any, Dict


class BaseConnector(ABC):
    name: str = "base"
    dialect: str = "unknown"

    @abstractmethod
    def connect(self, config: Dict[str, Any]):
        """Establish a connection and return a handle/connection object."""
        raise NotImplementedError

    @abstractmethod
    def disconnect(self):
        raise NotImplementedError

    @abstractmethod
    def discover_schema(self, connection) -> Dict[str, Any]:
        """Return a structured schema representation for the connected database."""
        raise NotImplementedError
