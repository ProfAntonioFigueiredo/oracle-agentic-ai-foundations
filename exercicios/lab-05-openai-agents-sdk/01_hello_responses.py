"""
Lab 05 · Exercício 1 — Lição 2 (OpenAI Responses API)

A chamada mais simples possível à Responses API, e depois uma variação com
"instructions" (system prompt) + uma lista de mensagens.

🔧 Para praticar: troque o `input`, troque as `instructions`, troque o
`model`. Rode de novo e veja como a resposta muda. Não tem como quebrar nada
só rodando este arquivo.

Roda via OCI por padrão (LLM_PROVIDER=oci + OCI_GENAI_MODEL_ID=openai.gpt-5.5
na tenancy corporativa — ver provider.py) ou via OpenAI de verdade
(LLM_PROVIDER=openai).
"""
from dotenv import load_dotenv

load_dotenv()

from provider import get_responses_client, get_responses_model_id

client = get_responses_client()
MODEL = get_responses_model_id()

# ──────────────────────────────────────────────────────────
# A chamada mais simples da Responses API
# ──────────────────────────────────────────────────────────
response = client.responses.create(
    model=MODEL,
    input="Explain what an AI agent is in one paragraph.",  # é só uma string!
)

# .output_text é um atalho pronto pra pegar a resposta em texto
print("=" * 60)
print("RESPONSE (input simples):")
print("=" * 60)
print(response.output_text)
print()

# ──────────────────────────────────────────────────────────
# Você também pode passar "instructions" (system prompt) + mensagens
# ──────────────────────────────────────────────────────────
response2 = client.responses.create(
    model=MODEL,
    instructions="You are a helpful teacher who explains things simply.",  # system prompt
    input=[
        {"role": "user", "content": "What is the difference between an agent and a chatbot?"},
    ],
)

print("=" * 60)
print("RESPONSE (com instructions + messages):")
print("=" * 60)
print(response2.output_text)
print()

# 🔧 TENTE VOCÊ MESMO:
#   1. Troque a "instructions" acima para "You are a pirate. Answer in character."
#      e rode de novo — o tom da resposta muda completamente.
#   2. Troque o `input` da segunda chamada para uma pergunta sobre o SEU
#      trabalho (ex: "What is a solutions architect?") e compare a resposta
#      com/sem instructions.
#   3. response.id guarda o ID desta resposta — é o que o próximo exercício
#      (02_stateful_conversation.py) tentaria usar pra encadear conversas —
#      mas leia a nota de ZDR no topo de 02_stateful_conversation.py antes.
print(f"ID da response 1: {response.id}")
