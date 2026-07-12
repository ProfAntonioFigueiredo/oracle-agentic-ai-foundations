"""
Persistência das execuções dos agentes no Autonomous Database (challangeDB).

Usa python-oracledb em modo thin (não precisa de Oracle Instant Client),
conectando via wallet mTLS extraído localmente (fora do repositório git).
"""
from __future__ import annotations

import array
import os
from pathlib import Path

import oracledb
from dotenv import load_dotenv

load_dotenv(Path(__file__).resolve().parent / ".env")

TABLE_NAME = "AGENT_EXECUTIONS"


def _settings():
    return {
        "user": os.environ.get("DB_USER", "ADMIN"),
        "password": os.environ["DB_PASSWORD"],
        "dsn": os.environ.get("DB_DSN", "challangedb_medium"),
        "config_dir": os.environ["WALLET_LOCATION"],
        "wallet_location": os.environ["WALLET_LOCATION"],
    }


def get_connection():
    s = _settings()
    return oracledb.connect(
        user=s["user"],
        password=s["password"],
        dsn=s["dsn"],
        config_dir=s["config_dir"],
        wallet_location=s["wallet_location"],
        wallet_password=s["password"],
    )


def ensure_table():
    """Cria a tabela de execuções se ainda não existir (idempotente)."""
    ddl = f"""
    BEGIN
        EXECUTE IMMEDIATE '
            CREATE TABLE {TABLE_NAME} (
                id            NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                exercise_name VARCHAR2(200) NOT NULL,
                model_id      VARCHAR2(200),
                region        VARCHAR2(50),
                input_text    CLOB,
                output_text   CLOB,
                trace_text    CLOB,
                success       NUMBER(1) DEFAULT 1,
                duration_ms   NUMBER,
                created_at    TIMESTAMP DEFAULT SYSTIMESTAMP
            )
        ';
    EXCEPTION
        WHEN OTHERS THEN
            IF SQLCODE != -955 THEN -- ORA-00955: nome já usado por objeto existente
                RAISE;
            END IF;
    END;
    """
    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(ddl)
        conn.commit()


def insert_execution(exercise_name, model_id, region, input_text, output_text, trace_text, success, duration_ms):
    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(
                f"""
                INSERT INTO {TABLE_NAME}
                    (exercise_name, model_id, region, input_text, output_text, trace_text, success, duration_ms)
                VALUES (:1, :2, :3, :4, :5, :6, :7, :8)
                """,
                [exercise_name, model_id, region, input_text, output_text, trace_text, int(success), duration_ms],
            )
        conn.commit()


def fetch_recent_executions(limit: int = 20):
    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(
                f"""
                SELECT id, exercise_name, model_id, region, input_text, output_text,
                       success, duration_ms, created_at
                FROM {TABLE_NAME}
                ORDER BY id DESC
                FETCH FIRST :limit ROWS ONLY
                """,
                limit=limit,
            )
            columns = [c[0].lower() for c in cur.description]
            rows = cur.fetchall()

            def clob_to_str(v):
                return v.read() if hasattr(v, "read") else v

            return [dict(zip(columns, (clob_to_str(v) for v in row))) for row in rows]


NOTES_TABLE = "STUDENT_NOTES"


def ensure_notes_table():
    """Cria a tabela de anotações do aluno se ainda não existir (idempotente)."""
    ddl = f"""
    BEGIN
        EXECUTE IMMEDIATE '
            CREATE TABLE {NOTES_TABLE} (
                id            NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                modulo_id     VARCHAR2(50) NOT NULL,
                item_id       VARCHAR2(50) NOT NULL,
                item_titulo   VARCHAR2(300),
                note_text     CLOB,
                created_at    TIMESTAMP DEFAULT SYSTIMESTAMP,
                updated_at    TIMESTAMP DEFAULT SYSTIMESTAMP,
                CONSTRAINT uq_student_notes_item UNIQUE (modulo_id, item_id)
            )
        ';
    EXCEPTION
        WHEN OTHERS THEN
            IF SQLCODE != -955 THEN
                RAISE;
            END IF;
    END;
    """
    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(ddl)
        conn.commit()


def upsert_note(modulo_id, item_id, item_titulo, note_text):
    """Insere ou atualiza a anotação do aluno para um item (lição/lab/quiz)."""
    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(
                f"""
                MERGE INTO {NOTES_TABLE} n
                USING (SELECT :modulo_id AS modulo_id, :item_id AS item_id FROM dual) src
                ON (n.modulo_id = src.modulo_id AND n.item_id = src.item_id)
                WHEN MATCHED THEN UPDATE SET
                    note_text = :note_text, item_titulo = :item_titulo, updated_at = SYSTIMESTAMP
                WHEN NOT MATCHED THEN INSERT (modulo_id, item_id, item_titulo, note_text)
                    VALUES (:modulo_id2, :item_id2, :item_titulo2, :note_text2)
                """,
                {
                    "modulo_id": modulo_id, "item_id": item_id,
                    "note_text": note_text, "item_titulo": item_titulo,
                    "modulo_id2": modulo_id, "item_id2": item_id,
                    "item_titulo2": item_titulo, "note_text2": note_text,
                },
            )
        conn.commit()


def fetch_notes():
    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(
                f"""
                SELECT modulo_id, item_id, item_titulo, note_text, updated_at
                FROM {NOTES_TABLE}
                ORDER BY updated_at DESC
                """
            )
            columns = [c[0].lower() for c in cur.description]
            rows = cur.fetchall()

            def clob_to_str(v):
                return v.read() if hasattr(v, "read") else v

            return [dict(zip(columns, (clob_to_str(v) for v in row))) for row in rows]


def delete_note(modulo_id, item_id):
    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(
                f"DELETE FROM {NOTES_TABLE} WHERE modulo_id = :1 AND item_id = :2",
                [modulo_id, item_id],
            )
        conn.commit()


RAG_TABLE = "RAG_CHUNKS"
RAG_EMBEDDING_DIM = 1536  # openai.text-embedding-3-small


def ensure_rag_table():
    """Cria a tabela de chunks do Assistente RAG se ainda não existir
    (idempotente) — coluna `embedding` é VECTOR nativo (Oracle AI Database
    23ai+, confirmado disponível no challangeDB: 26ai)."""
    ddl = f"""
    BEGIN
        EXECUTE IMMEDIATE '
            CREATE TABLE {RAG_TABLE} (
                id            NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                source_kind   VARCHAR2(20),
                modulo_id     VARCHAR2(50),
                modulo_titulo VARCHAR2(300),
                item_id       VARCHAR2(50),
                item_titulo   VARCHAR2(300),
                item_tipo     VARCHAR2(20),
                chunk_ref     VARCHAR2(300),
                chunk_text    CLOB,
                embedding     VECTOR({RAG_EMBEDDING_DIM}, FLOAT32),
                created_at    TIMESTAMP DEFAULT SYSTIMESTAMP
            )
        ';
    EXCEPTION
        WHEN OTHERS THEN
            IF SQLCODE != -955 THEN -- ORA-00955: nome já usado por objeto existente
                RAISE;
            END IF;
    END;
    """
    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(ddl)
        conn.commit()

    # Índice vetorial — bônus pedagógico (é literalmente o tema do exame:
    # "hybrid vector index"), mas não bloqueante: no volume de chunks deste
    # curso um full scan com VECTOR_DISTANCE já é rápido o suficiente, então
    # qualquer erro aqui (ex: shape do Autonomous DB sem suporte a INMEMORY
    # NEIGHBOR GRAPH) é ignorado silenciosamente.
    try:
        with get_connection() as conn:
            with conn.cursor() as cur:
                cur.execute(
                    f"""
                    CREATE VECTOR INDEX rag_chunks_vec_idx ON {RAG_TABLE} (embedding)
                    ORGANIZATION INMEMORY NEIGHBOR GRAPH
                    DISTANCE COSINE
                    """
                )
            conn.commit()
    except Exception:
        pass


def reset_rag_table():
    """Apaga todos os chunks (reindexação = truncate + reinsere tudo)."""
    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(f"TRUNCATE TABLE {RAG_TABLE}")
        conn.commit()


def insert_chunks(chunks):
    """chunks: lista de dicts com source_kind, modulo_id, modulo_titulo,
    item_id, item_titulo, item_tipo, chunk_ref, chunk_text, embedding
    (lista de floats)."""
    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.executemany(
                f"""
                INSERT INTO {RAG_TABLE}
                    (source_kind, modulo_id, modulo_titulo, item_id, item_titulo,
                     item_tipo, chunk_ref, chunk_text, embedding)
                VALUES (:1, :2, :3, :4, :5, :6, :7, :8, :9)
                """,
                [
                    (
                        c.get("source_kind"), c.get("modulo_id"), c.get("modulo_titulo"),
                        c.get("item_id"), c.get("item_titulo"), c.get("item_tipo"),
                        c.get("chunk_ref"), c.get("chunk_text"),
                        array.array("f", c["embedding"]),
                    )
                    for c in chunks
                ],
            )
        conn.commit()


def rag_search(embedding, k: int = 6):
    """Retorna os `k` chunks mais próximos do vetor da pergunta (COSINE)."""
    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(
                f"""
                SELECT source_kind, modulo_id, modulo_titulo, item_id, item_titulo,
                       item_tipo, chunk_ref, chunk_text,
                       VECTOR_DISTANCE(embedding, :qv, COSINE) AS distance
                FROM {RAG_TABLE}
                ORDER BY distance
                FETCH FIRST :k ROWS ONLY
                """,
                qv=array.array("f", embedding),
                k=k,
            )
            columns = [c[0].lower() for c in cur.description]
            rows = cur.fetchall()

            def clob_to_str(v):
                return v.read() if hasattr(v, "read") else v

            return [dict(zip(columns, (clob_to_str(v) for v in row))) for row in rows]


def count_rag_chunks() -> int:
    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(f"SELECT COUNT(*) FROM {RAG_TABLE}")
            return cur.fetchone()[0]


def _cli():
    """
    Dispatcher de linha de comando — permite chamar este módulo via subprocess
    a partir de um Python diferente (ex: um venv com OpenSSL moderno),
    sem que o processo que importa precise ter oracledb instalado.

    Comandos:
      python3 db.py ensure_table
      python3 db.py insert            (lê um JSON dos kwargs de insert_execution via stdin)
      python3 db.py fetch_recent 25   (imprime JSON no stdout)
    """
    import json
    import sys

    cmd = sys.argv[1] if len(sys.argv) > 1 else "ensure_table"

    if cmd == "ensure_table":
        ensure_table()
        print(json.dumps({"ok": True}))
    elif cmd == "insert":
        payload = json.loads(sys.stdin.read())
        insert_execution(**payload)
        print(json.dumps({"ok": True}))
    elif cmd == "fetch_recent":
        limit = int(sys.argv[2]) if len(sys.argv) > 2 else 20
        rows = fetch_recent_executions(limit=limit)
        for r in rows:
            if r.get("created_at") is not None:
                r["created_at"] = str(r["created_at"])
        print(json.dumps(rows, default=str))
    elif cmd == "ensure_notes_table":
        ensure_notes_table()
        print(json.dumps({"ok": True}))
    elif cmd == "upsert_note":
        payload = json.loads(sys.stdin.read())
        upsert_note(**payload)
        print(json.dumps({"ok": True}))
    elif cmd == "fetch_notes":
        rows = fetch_notes()
        print(json.dumps(rows, default=str))
    elif cmd == "ensure_rag_table":
        ensure_rag_table()
        print(json.dumps({"ok": True}))
    elif cmd == "reset_rag_table":
        reset_rag_table()
        print(json.dumps({"ok": True}))
    elif cmd == "insert_chunks":
        chunks = json.loads(sys.stdin.read())
        insert_chunks(chunks)
        print(json.dumps({"ok": True, "count": len(chunks)}))
    elif cmd == "rag_search":
        payload = json.loads(sys.stdin.read())
        rows = rag_search(payload["embedding"], payload.get("k", 6))
        print(json.dumps(rows, default=str))
    elif cmd == "count_rag_chunks":
        print(json.dumps({"count": count_rag_chunks()}))
    else:
        print(json.dumps({"ok": False, "error": f"comando desconhecido: {cmd}"}))
        sys.exit(1)


if __name__ == "__main__":
    _cli()
