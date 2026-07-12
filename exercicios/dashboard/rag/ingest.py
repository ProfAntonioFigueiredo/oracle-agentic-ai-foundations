"""
Assistente de Estudo RAG — Indexação (rodar manualmente sempre que o
conteúdo do webapp ou dos labs mudar).

Fontes indexadas:
  1. webapp/js/data.js — todas as lições, labs (slides) e quizzes já
     escritos no webapp (courseData.modulos[].itens[]).
  2. exercicios/lab-0N-*/README.md e licao-05-primeiro-agente/README.md
     — chunkado por seção "## ".
  3. Docstring de módulo de cada .py dentro dessas pastas de lab.

Reindexação = TRUNCATE + reinsere tudo (corpus pequeno o suficiente pra
não valer a pena um upsert incremental).

Uso:
    python3 rag/ingest.py
"""
from __future__ import annotations

import ast
import html
import json
import re
import subprocess
import sys
from pathlib import Path

RAG_DIR = Path(__file__).resolve().parent
DASHBOARD_DIR = RAG_DIR.parent
EXERCICIOS_ROOT = DASHBOARD_DIR.parent
REPO_ROOT = EXERCICIOS_ROOT.parent
DATA_JS = REPO_ROOT / "webapp" / "js" / "data.js"

sys.path.insert(0, str(EXERCICIOS_ROOT / "_shared"))
sys.path.insert(0, str(DASHBOARD_DIR))

from oci_client import embed_texts  # noqa: E402
import db_bridge as bridge  # noqa: E402

# Tenancy corporativa — mesma usada no Lab 06 (já provado funcionar tanto
# no Mac quanto no servidor FIAP, onde a chave/profile foram copiados).
CORP_PROFILE = "AntonioFigueiredoOracle"
CORP_REGION = "us-ashburn-1"
CORP_COMPARTMENT_ID = "ocid1.compartment.oc1..aaaaaaaaq6mmciz52ze6r3puxa6vtt6qo6oudymgbyzvmkypj5uaz5qq5k6q"
EMBED_MODEL_ID = "openai.text-embedding-3-small"

LAB_DIRS = [
    "lab-01-execution-loop",
    "lab-02-llm-vs-agent",
    "lab-03-langchain-chains-agent",
    "lab-04-mcp-server",
    "licao-05-primeiro-agente",
    "lab-05-openai-agents-sdk",
    "lab-06-oci-enterprise-agents",
]

INSERT_BATCH_SIZE = 40  # mantém cada chamada da ponte (subprocess, timeout 30s) rápida


def _strip_html(raw: str) -> str:
    text = re.sub(r"<[^>]+>", " ", raw)
    text = html.unescape(text)
    return re.sub(r"\s+", " ", text).strip()


def _dump_course_data() -> dict:
    result = subprocess.run(
        ["node", str(RAG_DIR / "dump_data_js.js"), str(DATA_JS)],
        capture_output=True, text=True, check=True,
    )
    return json.loads(result.stdout)


def _chunks_from_webapp() -> list[dict]:
    course = _dump_course_data()
    chunks = []
    for modulo in course["modulos"]:
        modulo_titulo = f"Módulo {modulo['numero']} — {modulo['titulo']}"
        for item in modulo.get("itens", []):
            item_tipo = item["tipo"]
            item_titulo = item["titulo"]
            if item_tipo in ("licao", "lab"):
                for slide in item.get("slides", []):
                    heading = slide.get("heading", "")
                    body_text = _strip_html(slide.get("body", ""))
                    if not body_text:
                        continue
                    kicker = slide.get("kicker", "")
                    chunk_text = f"{item_titulo}\n{heading}\n{(kicker + chr(10)) if kicker else ''}{body_text}"
                    chunks.append({
                        "source_kind": "webapp",
                        "modulo_id": modulo["id"],
                        "modulo_titulo": modulo_titulo,
                        "item_id": item["id"],
                        "item_titulo": item_titulo,
                        "item_tipo": item_tipo,
                        "chunk_ref": f"Slide: {heading}",
                        "chunk_text": chunk_text,
                    })
            elif item_tipo == "quiz":
                for idx, pergunta in enumerate(item.get("perguntas", []), start=1):
                    opcoes = pergunta.get("opcoes", [])
                    correta_idx = pergunta.get("correta")
                    resposta_certa = opcoes[correta_idx] if correta_idx is not None and correta_idx < len(opcoes) else ""
                    chunk_text = (
                        f"{item_titulo} — Pergunta {idx}\n"
                        f"Pergunta: {pergunta.get('pergunta', '')}\n"
                        f"Opções: {'; '.join(opcoes)}\n"
                        f"Resposta correta: {resposta_certa}\n"
                        f"Explicação: {pergunta.get('explicacao', '')}"
                    )
                    chunks.append({
                        "source_kind": "webapp",
                        "modulo_id": modulo["id"],
                        "modulo_titulo": modulo_titulo,
                        "item_id": item["id"],
                        "item_titulo": item_titulo,
                        "item_tipo": item_tipo,
                        "chunk_ref": f"Pergunta {idx}",
                        "chunk_text": chunk_text,
                    })
    return chunks


def _chunks_from_readme(lab_dir_name: str, readme_path: Path) -> list[dict]:
    content = readme_path.read_text(encoding="utf-8")
    # Divide por seções "## " (mantém a primeira parte, antes do primeiro "## ", como uma seção "Introdução")
    parts = re.split(r"(?m)^## ", content)
    chunks = []
    intro = parts[0].strip()
    if intro:
        chunks.append(("Introdução", intro))
    for part in parts[1:]:
        lines = part.split("\n", 1)
        section_title = lines[0].strip()
        section_body = lines[1].strip() if len(lines) > 1 else ""
        if section_body:
            chunks.append((section_title, f"## {section_title}\n{section_body}"))
    return [
        {
            "source_kind": "lab-readme",
            "modulo_id": None,
            "modulo_titulo": None,
            "item_id": lab_dir_name,
            "item_titulo": lab_dir_name,
            "item_tipo": None,
            "chunk_ref": f"README.md § {title}",
            "chunk_text": text,
        }
        for title, text in chunks
    ]


def _chunks_from_docstrings(lab_dir_name: str, lab_path: Path) -> list[dict]:
    chunks = []
    for py_file in sorted(lab_path.rglob("*.py")):
        rel = py_file.relative_to(lab_path)
        try:
            tree = ast.parse(py_file.read_text(encoding="utf-8"))
            docstring = ast.get_docstring(tree)
        except SyntaxError:
            continue
        if not docstring or len(docstring.strip()) < 20:
            continue
        chunks.append({
            "source_kind": "lab-docstring",
            "modulo_id": None,
            "modulo_titulo": None,
            "item_id": lab_dir_name,
            "item_titulo": f"{lab_dir_name}/{rel}",
            "item_tipo": None,
            "chunk_ref": f"Docstring de {rel}",
            "chunk_text": f"{lab_dir_name}/{rel}\n{docstring.strip()}",
        })
    return chunks


def _chunks_from_labs() -> list[dict]:
    chunks = []
    for lab_dir_name in LAB_DIRS:
        lab_path = EXERCICIOS_ROOT / lab_dir_name
        readme = lab_path / "README.md"
        if readme.exists():
            chunks.extend(_chunks_from_readme(lab_dir_name, readme))
        if lab_path.is_dir():
            chunks.extend(_chunks_from_docstrings(lab_dir_name, lab_path))
    return chunks


def main():
    print("📥 Extraindo conteúdo do webapp (data.js)...")
    webapp_chunks = _chunks_from_webapp()
    print(f"   {len(webapp_chunks)} chunks (lições/labs/quiz)")

    print("📥 Extraindo READMEs + docstrings dos labs...")
    lab_chunks = _chunks_from_labs()
    print(f"   {len(lab_chunks)} chunks (README/docstring)")

    all_chunks = webapp_chunks + lab_chunks
    print(f"📦 Total: {len(all_chunks)} chunks. Gerando embeddings ({EMBED_MODEL_ID})...")

    texts = [c["chunk_text"] for c in all_chunks]
    vectors = embed_texts(
        texts,
        profile=CORP_PROFILE, region=CORP_REGION, compartment_id=CORP_COMPARTMENT_ID,
        model_id=EMBED_MODEL_ID,
    )
    for chunk, vector in zip(all_chunks, vectors):
        chunk["embedding"] = vector

    print("🗄️  Gravando no Autonomous Database (RAG_CHUNKS)...")
    bridge.ensure_rag_table()
    bridge.reset_rag_table()
    for i in range(0, len(all_chunks), INSERT_BATCH_SIZE):
        batch = all_chunks[i : i + INSERT_BATCH_SIZE]
        bridge.insert_chunks(batch)
        print(f"   {min(i + INSERT_BATCH_SIZE, len(all_chunks))}/{len(all_chunks)} gravados")

    total = bridge.count_rag_chunks()
    print(f"✅ Reindexação concluída — {total} chunks no RAG_CHUNKS.")


if __name__ == "__main__":
    main()
