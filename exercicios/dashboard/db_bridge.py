"""
Ponte para o banco de dados — chama `db.py` via subprocess usando o Python
do venv (`~/.venvs/oracle-agentic-db-venv`, fora do repositório), que tem
OpenSSL moderno.

Por quê: o wallet mTLS do Autonomous Database exige TLS 1.2+/cifradores
modernos que o Python do sistema (macOS, LibreSSL 2.8.3) não suporta. Mas o
LangChain 0.3.30 usado nos exercícios não roda no Python 3.14 do Homebrew
(incompatibilidade de typing). Solução: dois interpretadores, cada um no
que faz de melhor — este módulo faz a ponte entre eles via subprocess+JSON.
"""
from __future__ import annotations

import json
import os
import subprocess
import sys
from pathlib import Path

DASHBOARD_DIR = Path(__file__).resolve().parent
# Fica fora do repositório (e fora de pastas sincronizadas com iCloud) de propósito —
# veja o README do dashboard para o porquê de precisar de um Python separado aqui.
VENV_PYTHON = Path(os.environ.get("DB_VENV_PYTHON", str(Path.home() / ".venvs" / "oracle-agentic-db-venv" / "bin" / "python3")))


def _run(args, input_data=None):
    if not VENV_PYTHON.exists():
        raise RuntimeError(
            f"Python do venv não encontrado em {VENV_PYTHON}. "
            f"Crie com: python3 -m venv exercicios/.venv && "
            f".venv/bin/pip install oracledb python-dotenv"
        )
    result = subprocess.run(
        [str(VENV_PYTHON), "db.py", *args],
        cwd=str(DASHBOARD_DIR),
        input=input_data,
        capture_output=True,
        text=True,
        timeout=30,
    )
    if result.returncode != 0:
        raise RuntimeError(f"db.py {' '.join(args)} falhou: {result.stderr[-800:]}")
    return result.stdout


def ensure_table():
    _run(["ensure_table"])


def insert_execution(**kwargs):
    _run(["insert"], input_data=json.dumps(kwargs))


def fetch_recent_executions(limit: int = 20):
    out = _run(["fetch_recent", str(limit)])
    return json.loads(out)


def ensure_rag_table():
    _run(["ensure_rag_table"])


def reset_rag_table():
    _run(["reset_rag_table"])


def insert_chunks(chunks):
    _run(["insert_chunks"], input_data=json.dumps(chunks))


def rag_search(embedding, k: int = 6):
    out = _run(["rag_search"], input_data=json.dumps({"embedding": embedding, "k": k}))
    return json.loads(out)


def count_rag_chunks() -> int:
    out = _run(["count_rag_chunks"])
    return json.loads(out)["count"]


if __name__ == "__main__":
    ensure_table()
    print("✅ Tabela confirmada via bridge.")
    print("Execuções recentes:", len(fetch_recent_executions()))
