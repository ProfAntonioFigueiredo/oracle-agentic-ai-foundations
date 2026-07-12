"""
Lab 05 · Exercício 8 — Lição 7 (Putting It All Together)

O projeto final do módulo: um "Customer Support Agent System" — o mesmo
exemplo do pedido ORD-001 que os slides mostraram no Tracing Dashboard
(platform.openai.com → Dashboard → Traces). Este arquivo junta TUDO que
você praticou nos exercícios anteriores:

  - Handoffs (exercício 6)      → Triage Agent roteia pro especialista certo
  - Function tools (exercício 5) → lookup_order() busca o pedido de verdade
  - Guardrails (exercício 7)     → support_only bloqueia perguntas fora do tópico
  - Tracing (Lição 6)            → trace() agrupa tudo sob um nome, visível
                                    em platform.openai.com/traces (só com a
                                    OpenAI de verdade — ver nota abaixo)

Arquitetura (igual à Lição 7):

    Triage Agent
      ├── Order Status  (lookup_order — function tool)
      ├── Refunds       (process_refund — function tool)
      └── FAQ           (WebSearchTool — busca na web)

⚠️ Roda por padrão via OCI (veja provider.py), MAS com duas limitações
conhecidas nesse modo (não acontecem com LLM_PROVIDER=openai):
  1. Order Status e Refunds têm tools próprias — pelo motivo explicado em
     provider.py (o modelo Llama não aceita mensagem de sistema quando a
     chamada usa tools), eles rodam SEM as instructions específicas quando
     o provider é OCI. Ainda assim, o handoff, o tool calling e a resposta
     final continuam funcionando corretamente (testado).
  2. FAQ Agent usa `WebSearchTool()` — uma tool hospedada pela própria
     OpenAI. Isso é exclusivo da infraestrutura da OpenAI e NÃO funciona
     via OCI. Se quiser testar o FAQ Agent de verdade, use
     LLM_PROVIDER=openai (precisa de créditos).
  3. Tracing (platform.openai.com/traces) também é um recurso exclusivo da
     conta OpenAI — via OCI, ele fica automaticamente desligado
     (set_tracing_disabled), sem gerar erro.

🔧 Para praticar: troque o "banco de dados" ORDERS_DB por pedidos seus,
adicione um novo agente especialista (ex: "Shipping"), ou (com
LLM_PROVIDER=openai) rode e depois vá conferir o trace real em
platform.openai.com/traces.
"""
from dotenv import load_dotenv

load_dotenv()

from agents import (
    Agent,
    GuardrailFunctionOutput,
    InputGuardrailTripwireTriggered,
    Runner,
    WebSearchTool,
    function_tool,
    input_guardrail,
    trace,
)
from pydantic import BaseModel

from provider import TeachingAgent, get_model, sub_agent_instructions

# ──────────────────────────────────────────────────────────
# "Banco de dados" de pedidos — troque por dados seus
# ──────────────────────────────────────────────────────────
ORDERS_DB = {
    "ORD-001": {"item": "Wireless Headphones", "status": "Shipped", "date": "March 22"},
    "ORD-002": {"item": "Mechanical Keyboard", "status": "Processing", "date": "July 5"},
}


@function_tool
def lookup_order(order_id: str) -> str:
    """Look up the status of a customer order by its order ID."""
    order = ORDERS_DB.get(order_id)
    if not order:
        return f"No order found with ID {order_id}."
    return f"{order['item']}, {order['status']}, {order['date']}"


@function_tool
def process_refund(order_id: str, reason: str) -> str:
    """Start a refund for a given order ID, with a reason."""
    if order_id not in ORDERS_DB:
        return f"Cannot refund {order_id}: order not found."
    return f"Refund started for {order_id} ({ORDERS_DB[order_id]['item']}). Reason: {reason}."


# ──────────────────────────────────────────────────────────
# Guardrail — só deixa passar perguntas de suporte ao cliente
# ──────────────────────────────────────────────────────────
class SupportCheck(BaseModel):
    is_support_question: bool


support_topic_checker = Agent(
    name="Support Topic Checker",
    instructions="Return is_support_question=True ONLY for customer support questions (orders, refunds, shipping, product questions).",
    output_type=SupportCheck,
    model=get_model(),
)


@input_guardrail
async def support_only(ctx, agent, input):
    r = await Runner.run(support_topic_checker, input, context=ctx.context)
    return GuardrailFunctionOutput(
        output_info=r.final_output,
        tripwire_triggered=not r.final_output.is_support_question,
    )


# ──────────────────────────────────────────────────────────
# Especialistas — só alcançados via handoff, todos com tools próprias
# ──────────────────────────────────────────────────────────
order_status_agent = Agent(
    name="Order Status Agent",
    handoff_description="Specialist for checking the status of an existing order.",
    instructions=sub_agent_instructions(
        "You help customers check their order status. Use lookup_order with the order ID they provide.",
        uses_tools=True,
    ),
    tools=[lookup_order],
    model=get_model(),
)

refunds_agent = Agent(
    name="Refunds Agent",
    handoff_description="Specialist for processing refund requests.",
    instructions=sub_agent_instructions(
        "You help customers request refunds. Use process_refund with the order ID and their reason.",
        uses_tools=True,
    ),
    tools=[process_refund],
    model=get_model(),
)

faq_agent = Agent(
    name="FAQ Agent",
    handoff_description="Specialist for general product and policy questions.",
    instructions=sub_agent_instructions(
        "You answer general questions about products and store policies. Use web search if needed.",
        uses_tools=True,
    ),
    tools=[WebSearchTool()],  # exclusivo da OpenAI — ver nota no topo do arquivo
    model=get_model(),
)

# ──────────────────────────────────────────────────────────
# Triage — o ponto de entrada, roteia pro especialista certo
# ──────────────────────────────────────────────────────────
triage = TeachingAgent(
    name="Customer Support Triage",
    instructions="""You are the front door of customer support.
    Route the customer to the right specialist:
    - Order status questions → Order Status Agent
    - Refund requests → Refunds Agent
    - Everything else (products, policies) → FAQ Agent""",
    handoffs=[order_status_agent, refunds_agent, faq_agent],
    input_guardrails=[support_only],
)


def ask(question: str):
    print(f"👤 User: {question}")
    try:
        # trace() agrupa esta run inteira (guardrail + triage + handoff +
        # tool) sob um nome — com a OpenAI de verdade, é esse nome que
        # aparece em platform.openai.com → Dashboard → Traces, como nos
        # slides. Via OCI isso é um no-op silencioso (ver nota no topo).
        with trace(workflow_name="Customer Support Triage"):
            result = triage.run(question)
        print(f"🤖 Respondeu: {result.last_agent.name}")
        print(f"   {result.final_output}\n")
    except InputGuardrailTripwireTriggered:
        print("🚫 Bloqueado pelo guardrail — não é uma pergunta de suporte.\n")


# O exemplo exato dos slides (Lição 7): "Where is my order ORD-001?"
ask("Where is my order ORD-001?")

ask("I want a refund for ORD-002, it arrived broken.")

# Fora do tópico → o guardrail barra antes mesmo do triage rodar
ask("What is the capital of France?")

# 🔧 TENTE VOCÊ MESMO:
#   1. Com LLM_PROVIDER=openai, rode este arquivo e depois abra
#      platform.openai.com → Dashboard → Traces — você vai ver a MESMA
#      árvore de spans que os slides mostraram: Triage → guardrail →
#      handoff → Order Status Agent → lookup_order.
#   2. Pergunte por um pedido que não existe (ex: "Where is ORD-999?") e
#      veja o lookup_order lidar com isso.
#   3. Adicione um agente "Shipping Agent" (nova especialidade) com sua
#      própria function tool, e inclua ele em `handoffs=[...]` do triage.
