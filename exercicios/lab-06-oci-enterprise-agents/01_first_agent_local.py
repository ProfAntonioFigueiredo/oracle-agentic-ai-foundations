"""
Lab 06 · Exercício 1 — Lição 25 (Getting Started with OCI Enterprise AI Agents)

Cenário "local": seu código roda onde você quiser (seu laptop, aqui) e
chama a OCI Responses API diretamente — exatamente o "Método 2: OCI IAM"
da Lição 25, usando a mesma ponte de autenticação já provada no Lab 05
(`oci_responses_client.py`, que reaproveita `_shared/oci_openai_auth.py`).

🔧 Para praticar: troque a pergunta, troque `OCI_GENAI_MODEL_ID` no .env
(ou exporte antes de rodar) pra testar outro modelo hospedado na OCI.
"""
from dotenv import load_dotenv

load_dotenv()

from oci_responses_client import get_model_id, get_responses_client


def run_agent(question: str) -> str:
    print(f"👤 User: {question}")
    print("-" * 60)
    client = get_responses_client()
    response = client.responses.create(
        model=get_model_id(),
        input=question,
    )
    print(response.output_text)
    return response.output_text


if __name__ == "__main__":
    import os
    import sys

    # AGENT_INPUT é como o dashboard (exercicios/dashboard) passa a
    # pergunta digitada pelo usuário; argv é pra rodar direto no terminal.
    question = (
        os.environ.get("AGENT_INPUT")
        or (sys.argv[1] if len(sys.argv) > 1 else None)
        or "Explain what an AI agent is in one paragraph."
    )
    run_agent(question)

# 🔧 TENTE VOCÊ MESMO:
#   1. Compare este arquivo com o código da Lição 25 ("Your First Agent —
#      Simple Chat") — a única diferença real é COMO a gente autentica
#      (assinatura IAM em vez de uma API Key simples colada no ambiente).
#   2. Troque a pergunta pra algo do seu trabalho (ex: "What is a Solutions
#      Architect's role in an AI agent project?").
#   3. Veja `02_agent_with_tools.py` pra sair do "cenário local simples" e
#      entrar no "cenário local com tools" (Lição 24 — Building Blocks).
