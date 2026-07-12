"""
Lab 05 · Exercício 4 — Lição 3 (OpenAI Agents SDK)

Seu primeiro Agent de verdade usando o pacote `openai-agents` (não é a
Responses API crua do exercício 1 — é a camada de cima, feita pra construir
agentes). Repare no loop automático: você só chama `Runner.run_sync` uma
vez, e o SDK cuida de tudo por trás (isso é o "INSIDE THE SDK" da Lição 3).

Roda por padrão via OCI (meta.llama-3.3-70b-instruct, sem custo extra —
veja provider.py). Pra usar a OpenAI de verdade, troque LLM_PROVIDER=openai
no .env (precisa de créditos).

🔧 Para praticar: troque o `name`, as `instructions` e a pergunta.
"""
from dotenv import load_dotenv

load_dotenv()

from agents import Agent, Runner

from provider import get_model

# Um Agent = nome + instruções (o "papel"/system prompt) + modelo.
# Ainda sem tools — isso vem no próximo exercício.
agent = Agent(
    name="Teaching Assistant",
    instructions=(
        "You are a friendly teaching assistant for a solutions architect "
        "learning about AI agents. Explain concepts with short, practical "
        "examples."
    ),
    model=get_model(),
)

question = "What is the difference between the Responses API and the Agents SDK?"

print("=" * 60)
print(f"👤 User: {question}")
print("=" * 60)

# Runner.run_sync roda o loop do agente (chamar o modelo, checar se ele quer
# usar uma tool, executar a tool, chamar o modelo de novo...) até ele decidir
# que a resposta final está pronta. Aqui, sem tools, é só uma chamada.
result = Runner.run_sync(agent, question)

print(f"🤖 {agent.name}: {result.final_output}")

# 🔧 TENTE VOCÊ MESMO:
#   1. Troque as `instructions` para "Answer in exactly one sentence, no
#      matter what is asked." e veja o Agent obedecer o "papel".
#   2. Crie um segundo Agent com instructions diferentes (ex: um agente
#      "rude" ou um agente que só responde em português) e rode a MESMA
#      pergunta nos dois — compare `result.final_output`.
#   3. `result` também tem `result.raw_responses` (as chamadas internas de
#      LLM) e `result.new_items` (os passos do agente) — dê um print() nelas
#      pra ver o que tem por dentro.
