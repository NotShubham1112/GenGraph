import hashlib
import json
import hashlib
from typing import Any, Dict, List, Tuple, Optional

from .db import DBStore


def _text_to_embedding(text: str) -> List[float]:
    # Lightweight deterministic embedding: 16 floats in [-1, 1] derived from sha256 chunks
    if not text:
        return [0.0] * 16
    h = hashlib.sha256(text.encode("utf-8")).hexdigest()
    # Split hash into 16 4-hex-digit chunks -> map to [-1,1]
    parts = [h[i : i + 4] for i in range(0, len(h), 4)][:16]
    vec = []
    for p in parts:
        v = int(p, 16) / float(0xFFFF)  # 0..1
        vec.append((v * 2.0) - 1.0)
    # If fewer than 16 parts, pad with zeros
    if len(vec) < 16:
        vec += [0.0] * (16 - len(vec))
    return vec[:16]


def _dot(a: List[float], b: List[float]) -> float:
    return sum(x * y for x, y in zip(a, b))


class VectorStore:
    def __init__(self):
        self.items: List[Tuple[str, List[float], Dict[str, Any]]] = []

    def add(self, item_id: str, text: str, metadata: Dict[str, Any]):
        self.items.append((item_id, _text_to_embedding(text), metadata))

    def search(
        self, query: str, top_k: int = 5
    ) -> List[Tuple[str, float, Dict[str, Any]]]:
        q = _text_to_embedding(query)
        results: List[Tuple[str, float, Dict[str, Any]]] = []
        for item_id, emb, md in self.items:
            score = _dot(q, emb)
            results.append((item_id, score, md))
        results.sort(key=lambda x: x[1], reverse=True)
        return results[:top_k]


import os


class MemoryStore:
    def __init__(self, path: Optional[str] = None):
        self.path = path or os.path.join("data", "pilot", "memory.json")
        self.vector = VectorStore()
        self._load()

    def _load(self):
        if os.path.exists(self.path):
            try:
                with open(self.path, "r", encoding="utf-8") as f:
                    data = json.load(f)
                    self.vector.items = data.get("vector", [])
            except Exception:
                self.vector.items = []
        else:
            self.vector.items = []

    def _save(self):
        os.makedirs(os.path.dirname(self.path), exist_ok=True)
        with open(self.path, "w", encoding="utf-8") as f:
            json.dump({"vector": self.vector.items}, f, default=str, indent=2)

    def add_memory(self, mem_id: str, mem_type: str, content: Dict[str, Any]):
        text = json.dumps(content)
        emb = _text_to_embedding(text)
        self.vector.add(mem_id, text, {"type": mem_type, "embedding": emb})
        self._save()

    def search(self, query: str, top_k: int = 5):
        results = self.vector.search(query, top_k=top_k)
        return results
