"""
Lab 05 · Exercício 6 — Lição 5 (Multi Agent Systems with Handoffs)

Um Triage Agent que decide para qual especialista transferir a conversa
(padrão "Handoffs" — descentralizado: quem assume o controle é o
especialista, não um gerente central). Repare em `result.last_agent.name`:
é como você descobre QUEM respondeu de fato.

Roda por padrão via OCI (veja provider.py). Os especialistas (math_agent,
history_agent) só são alcançados via handoff e não têm tools próprias —
por isso usam `sub_agent_instructions(..., uses_tools=False)`, que mantém
as instructions normais (a restrição de "sem mensagem de sistema" do
modelo Llama só se aplica quando a PRÓPRIA chamada inclui tools/handoffs;
ver nota em provider.py — isso muda no exercício 08, onde os especialistas
têm tools próprias).

🔧 Para praticar: adicione um terceiro especialista (ex: `science_agent`),
inclua ele em `handoffs=[...]` e no texto de `instructions` do triage, e
pergunte algo da área dele.
"""
from dotenv import load_dotenv

load_dotenv()

from agents import Agent

from provider import TeachingAgent, get_model, sub_agent_instructions

# Especialistas — só alcançados via handoff, nunca chamados direto por nós.
# handoff_description ajuda o triage agent a saber QUANDO delegar.

math_agent = Agent(
    name="Math Tutor",
    handoff_description="Specialist for math questions, calculations, and equations.",
    instructions=sub_agent_instructions(
        """You are an expert math tutor.
        Explain math step by step with worked examples.
        Use simple language that beginners can understand.""",
        uses_tools=False,  # math_agent não tem tools próprias — só recebe o handoff
    ),
    model=get_model(),
)

history_agent = Agent(
    name="History Tutor",
    handoff_description="Specialist for history questions and historical events.",
    instructions=sub_agent_instructions(
        """You are an expert history tutor.
        Answer history questions with key facts and context.
        Include interesting stories to make history come alive.""",
        uses_tools=False,  # history_agent não tem tools próprias — só recebe o handoff
    ),
    model=get_model(),
)

# Triage — o ponto de entrada, roteia pro especialista certo.
triage = TeachingAgent(
    name="Triage Agent",
    instructions="""You are a helpful homework assistant.
    Your job is to route each question to the right specialist tutor.
    - Math questions → Math Tutor
    - History questions → History Tutor
    If a question doesn't fit any category, do your best to answer it yourself.""",
    handoffs=[math_agent, history_agent],
)

# Test with different questions
questions = [
    "What is 15% of 240?",
    "Who built the Great Wall of China and why?",
]

for question in questions:
    print("=" * 60)
    print(f"👤 User: {question}")
    result = triage.run(question)
    print(f"🤖 Respondeu de fato: {result.last_agent.name}")  # confirma quem assumiu
    print(f"   Resposta: {result.final_output}\n")

# 🔧 TENTE VOCÊ MESMO:
#   1. Adicione um `science_agent` (mesma estrutura de math_agent/history_agent)
#      e inclua ele em `handoffs=[math_agent, history_agent, science_agent]` —
#      e lembre de mencionar "Science questions → Science Tutor" nas
#      instructions do triage.
#   2. Faça uma pergunta ambígua (ex: "Why did the Roman Empire's economy
#      collapse?" — história ou economia?) e veja pra qual especialista ele
#      manda.
#   3. Faça uma pergunta que não seja nem matemática nem história — o
#      próprio triage_agent deve tentar responder (per as instructions).
