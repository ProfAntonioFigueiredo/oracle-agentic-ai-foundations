"""
Lab 05 · Exercício 2 — Lição 2 (OpenAI Responses API)

"Conversation Chaining": como a Responses API mantém o contexto entre
chamadas usando `previous_response_id`, sem você precisar reenviar o
histórico inteiro manualmente (diferente da Chat Completions API antiga).

🔧 Para praticar: mude as perguntas da conversa abaixo para um assunto seu
(ex: peça pra ele lembrar um número, depois pergunte "what number was that?").

⚠️ LIMITAÇÃO CONHECIDA — não roda via tenancy corporativa: a organização
Oracle tem **Zero Data Retention (ZDR)** habilitado (política de
compliance corporativa), que bloqueia `previous_response_id` — a API
recusa com "Previous response cannot be used for this organization due to
Zero Data Retention". Isso não é um bug nosso nem uma limitação técnica da
OCI — é uma configuração de privacidade da conta que impede a OpenAI (e
qualquer provedor por trás) de reter/referenciar respostas passadas.
Rode com LLM_PROVIDER=openai (uma conta OpenAI pessoal, sem essa política)
pra ver o encadeamento funcionando de verdade.
"""
from dotenv import load_dotenv

load_dotenv()

import openai

from provider import get_responses_client, get_responses_model_id

client = get_responses_client()
MODEL = get_responses_model_id()

print("=" * 60)
print("CONVERSA ENCADEADA (Conversation Chaining)")
print("=" * 60)

# Turno 1 — pergunta inicial
turn1 = client.responses.create(
    model=MODEL,
    input="My favorite programming language is Python. Remember that.",
)
print(f"👤 User: My favorite programming language is Python. Remember that.")
print(f"🤖 Assistant: {turn1.output_text}")
print(f"   (response.id = {turn1.id})\n")

# Turno 2 — encadeia com previous_response_id, SEM reenviar o histórico
try:
    turn2 = client.responses.create(
        model=MODEL,
        previous_response_id=turn1.id,  # 👈 aqui está o encadeamento
        input="What is my favorite programming language?",
    )
except openai.BadRequestError as e:
    if "Zero Data Retention" in str(e):
        print("🚫 Bloqueado por política de Zero Data Retention da organização.")
        print("   (esperado com a tenancy corporativa — veja a nota no topo do arquivo)")
        raise SystemExit(0)
    raise

print(f"👤 User: What is my favorite programming language?")
print(f"🤖 Assistant: {turn2.output_text}")
print(f"   (response.id = {turn2.id})\n")

# Turno 3 — continua encadeando a partir do turno 2
turn3 = client.responses.create(
    model=MODEL,
    previous_response_id=turn2.id,
    input="Suggest one library in that language for building AI agents.",
)
print(f"👤 User: Suggest one library in that language for building AI agents.")
print(f"🤖 Assistant: {turn3.output_text}")

# 🔧 TENTE VOCÊ MESMO:
#   1. Comente a linha `previous_response_id=turn2.id` do turno 3 e rode de
#      novo — o modelo vai "esquecer" a conversa. Isso prova que É o
#      previous_response_id quem mantém o contexto, não mágica.
#   2. Troque o "favorite programming language" por algo pessoal seu e
#      pergunte sobre isso 2-3 turnos depois.
#   3. Compare com 01_hello_responses.py: lá cada chamada é isolada; aqui
#      elas formam uma conversa de verdade.
