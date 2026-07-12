"""
Lab 06 · Exercício 2 — Lição 24 (OCI Enterprise AI Agents Building Blocks)

Cenário "local com tools": a mesma OCI Responses API, agora com Function
Calling — uma das 4 categorias de tools descritas na Lição 24 (junto de
File Search, Code Interpreter e MCP Calling). O modelo decide sozinho
quando chamar sua função Python, exatamente como no diagrama "Built-in
Tool Reasoning" da Lição 24.

🔧 Para praticar: adicione uma tool nova (ex: `get_weather(city)`) e
pergunte algo que só dá pra responder usando ela.

⚠️ A tenancy corporativa tem Zero Data Retention habilitado (mesma
limitação já vista no Lab 05), então este exercício NÃO usa
`previous_response_id` — o histórico da conversa é montado e reenviado
manualmente a cada chamada (ver comentário em `run_agent`).
"""
import json

from dotenv import load_dotenv

load_dotenv()

from oci_responses_client import get_model_id, get_responses_client

# "Banco de dados" de pedidos — o mesmo tipo de exemplo do Lab 05
# (Lição 20), agora resolvido via OCI Responses API + function calling
ORDERS_DB = {
    "ORD-001": {"item": "Wireless Headphones", "status": "Shipped", "date": "March 22"},
    "ORD-002": {"item": "Mechanical Keyboard", "status": "Processing", "date": "July 5"},
}

TOOLS = [
    {
        "type": "function",
        "name": "lookup_order",
        "description": "Look up the status of a customer order by its order ID.",
        "parameters": {
            "type": "object",
            "properties": {"order_id": {"type": "string"}},
            "required": ["order_id"],
        },
    }
]


def lookup_order(order_id: str) -> str:
    order = ORDERS_DB.get(order_id)
    if not order:
        return f"No order found with ID {order_id}."
    return f"{order['item']}, {order['status']}, {order['date']}"


def run_agent(question: str) -> str:
    print(f"👤 User: {question}")
    print("-" * 60)
    client = get_responses_client()
    model = get_model_id()

    # input_items = o histórico completo, gerenciado do lado do cliente.
    # Não usamos previous_response_id porque a tenancy corporativa tem
    # Zero Data Retention habilitado (mesma limitação do Lab 05, exercício
    # 02) — a API se recusa a reter/referenciar respostas passadas. A
    # solução (a mesma que qualquer app faria sob ZDR): reenviar o
    # histórico inteiro a cada chamada, em vez de pedir pro servidor
    # lembrar dele.
    input_items = [{"role": "user", "content": question}]

    response = client.responses.create(model=model, tools=TOOLS, input=input_items)

    # O modelo pode pedir uma ou mais chamadas de function tool — a Responses
    # API devolve isso em response.output como itens do tipo "function_call".
    function_calls = [item for item in response.output if item.type == "function_call"]

    if not function_calls:
        print(response.output_text)
        return response.output_text

    # Adiciona a resposta do modelo (incluindo as function_call) e os
    # resultados de cada tool ao histórico, e manda tudo de volta.
    input_items += [item.model_dump() for item in response.output]
    for call in function_calls:
        args = json.loads(call.arguments)
        print(f"   🔧 tool chamada: {call.name}({args})")
        result = lookup_order(**args)
        print(f"      resultado: {result}")
        input_items.append({
            "type": "function_call_output",
            "call_id": call.call_id,
            "output": result,
        })

    final = client.responses.create(model=model, tools=TOOLS, input=input_items)
    print(final.output_text)
    return final.output_text


if __name__ == "__main__":
    import os
    import sys

    question = (
        os.environ.get("AGENT_INPUT")
        or (sys.argv[1] if len(sys.argv) > 1 else None)
        or "Where is my order ORD-001?"
    )
    run_agent(question)

# 🔧 TENTE VOCÊ MESMO:
#   1. Pergunte por um pedido que não existe (ex: "Where is ORD-999?").
#   2. Adicione `process_refund(order_id, reason)` como uma segunda tool
#      (mesmo padrão do exercício 08 do Lab 05) e pergunte por um reembolso.
#   3. Compare com `05_function_tools.py` do Lab 05: lá o Agents SDK
#      (Agent + Runner) automatiza esse loop de "chamar tool → mandar
#      resultado de volta → gerar resposta final". Aqui você viu o MESMO
#      loop, mas escrito à mão com a Responses API crua.
