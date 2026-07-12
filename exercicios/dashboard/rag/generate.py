"""
Assistente de Estudo RAG — Geração (monta o prompt com os trechos
recuperados e chama o LLM, pedindo resposta + referências honestas).
"""
from __future__ import annotations

import sys
from pathlib import Path

RAG_DIR = Path(__file__).resolve().parent
DASHBOARD_DIR = RAG_DIR.parent
EXERCICIOS_ROOT = DASHBOARD_DIR.parent

sys.path.insert(0, str(EXERCICIOS_ROOT / "_shared"))

from oci_client import chat_oci_raw  # noqa: E402

CORP_PROFILE = "AntonioFigueiredoOracle"
CORP_REGION = "us-ashburn-1"
CORP_COMPARTMENT_ID = "ocid1.compartment.oc1..aaaaaaaaq6mmciz52ze6r3puxa6vtt6qo6oudymgbyzvmkypj5uaz5qq5k6q"
CHAT_MODEL_ID = "openai.gpt-5.5"

PROMPT_TEMPLATE = """Você é um assistente de estudo para a certificação Oracle \
"Agentic AI Foundations Associate". Responda à pergunta do aluno em português, \
de forma clara e no nível de detalhe de uma prova de certificação.

Use PRIORITARIAMENTE os trechos de material de curso abaixo — cada um tem uma \
referência entre colchetes. Regras importantes:
- Ao final da resposta, liste em "📚 Referências:" APENAS as referências dos \
trechos que você realmente usou para responder (pelo texto entre colchetes).
- Se os trechos recuperados não cobrirem bem a pergunta, diga isso explicitamente \
(ex: "Não encontrei esse conteúdo no material já indexado") em vez de inventar uma \
resposta ou citar uma referência que não sustenta o que você disse. Você pode ainda \
complementar com conhecimento geral nesse caso, mas deixe claro que não veio do \
material do curso.

--- TRECHOS RECUPERADOS ---
{context}
--- FIM DOS TRECHOS ---

Pergunta do aluno: {question}
"""


def _build_context(chunks: list[dict]) -> str:
    parts = []
    for chunk in chunks:
        parts.append(f"[{chunk['citation']}]\n{chunk['chunk_text']}")
    return "\n\n".join(parts)


def answer(question: str, chunks: list[dict], max_tokens: int = 900) -> str:
    prompt = PROMPT_TEMPLATE.format(context=_build_context(chunks), question=question)
    return chat_oci_raw(
        prompt,
        model_id=CHAT_MODEL_ID,
        profile=CORP_PROFILE,
        region=CORP_REGION,
        compartment_id=CORP_COMPARTMENT_ID,
        max_tokens=max_tokens,
    )


if __name__ == "__main__":
    from retrieve import search

    question = sys.argv[1] if len(sys.argv) > 1 else "O que é um AI Agent?"
    chunks = search(question, k=6)
    print(answer(question, chunks))
