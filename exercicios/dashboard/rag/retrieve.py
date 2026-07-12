"""
Assistente de Estudo RAG — Recuperação (embeda a pergunta e busca os
chunks mais próximos no RAG_CHUNKS via VECTOR_DISTANCE).
"""
from __future__ import annotations

import sys
from pathlib import Path

RAG_DIR = Path(__file__).resolve().parent
DASHBOARD_DIR = RAG_DIR.parent
EXERCICIOS_ROOT = DASHBOARD_DIR.parent

sys.path.insert(0, str(EXERCICIOS_ROOT / "_shared"))
sys.path.insert(0, str(DASHBOARD_DIR))

from oci_client import embed_texts  # noqa: E402
import db_bridge as bridge  # noqa: E402

CORP_PROFILE = "AntonioFigueiredoOracle"
CORP_REGION = "us-ashburn-1"
CORP_COMPARTMENT_ID = "ocid1.compartment.oc1..aaaaaaaaq6mmciz52ze6r3puxa6vtt6qo6oudymgbyzvmkypj5uaz5qq5k6q"
EMBED_MODEL_ID = "openai.text-embedding-3-small"


def citation(chunk: dict) -> str:
    """Monta a referência legível pro trecho, no formato certo por fonte."""
    if chunk["source_kind"] == "webapp":
        return f"{chunk['modulo_titulo']} › {chunk['item_titulo']} › {chunk['chunk_ref']}"
    if chunk["source_kind"] in ("lab-readme", "lab-docstring"):
        return f"{chunk['item_id']} › {chunk['chunk_ref']}"
    return chunk["chunk_ref"]


def search(question: str, k: int = 6) -> list[dict]:
    vector = embed_texts(
        [question],
        profile=CORP_PROFILE, region=CORP_REGION, compartment_id=CORP_COMPARTMENT_ID,
        model_id=EMBED_MODEL_ID,
    )[0]
    rows = bridge.rag_search(vector, k=k)
    for row in rows:
        row["citation"] = citation(row)
    return rows


if __name__ == "__main__":
    question = sys.argv[1] if len(sys.argv) > 1 else "O que é um AI Agent?"
    for row in search(question):
        print(f"[{row['distance']:.4f}] {row['citation']}")
        print(f"    {row['chunk_text'][:150]}")
