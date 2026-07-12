"""
Lab 01 - Parte A: Loop Simulado (sem API)
Objetivo: Implementar manualmente o ciclo Perceive -> Reason -> Act -> Observe
para entender como um AI Agent opera, sem ainda usar um framework.
"""


def perceive(user_input: str) -> dict:
    """Passo 1: Receber e estruturar o input do usuário."""
    print(f"\n[PERCEIVE] Input recebido: '{user_input}'")
    return {"input": user_input, "history": []}


def reason(state: dict) -> dict:
    """Passo 2: 'Raciocinar' e decidir a próxima ação."""
    user_input = state["input"].lower()

    if "voo" in user_input or "flight" in user_input:
        action = "call_tool"
        tool = "flights_tool"
        params = {"origem": "Austin", "destino": "Zurique"}
    elif "clima" in user_input or "weather" in user_input:
        action = "call_tool"
        tool = "weather_tool"
        params = {"cidade": "São Paulo"}
    else:
        action = "respond"
        tool = None
        params = {}

    print(f"[REASON]  Decisão: {action} | Ferramenta: {tool}")
    return {**state, "action": action, "tool": tool, "params": params}


def act(state: dict) -> dict:
    """Passo 3: Executar a ação decidida."""
    if state["action"] == "call_tool":
        result = call_tool(state["tool"], state["params"])
        print(f"[ACT]     Ferramenta '{state['tool']}' chamada")
    else:
        result = "Posso te ajudar com busca de voos ou clima!"
        print("[ACT]     Resposta direta ao usuário")
    return {**state, "tool_result": result}


def observe(state: dict) -> dict:
    """Passo 4: Observar resultado e decidir se continua ou para."""
    print(f"[OBSERVE] Resultado: {state['tool_result']}")
    state["done"] = state["action"] != "call_tool" or state["tool_result"] is not None
    return state


def call_tool(tool_name: str, params: dict):
    """Ferramentas disponíveis para o agente."""
    if tool_name == "flights_tool":
        return [
            {"voo": "AA101", "preco": "$620", "horario": "08:00"},
            {"voo": "UA205", "preco": "$740", "horario": "14:00"},
            {"voo": "LH890", "preco": "$890", "horario": "22:00"},
        ]
    elif tool_name == "weather_tool":
        return {"cidade": params["cidade"], "temperatura": "25°C", "condicao": "Ensolarado"}
    return None


def generate_final_answer(state: dict) -> str:
    """Gera a resposta final para o usuário."""
    if state["tool"] == "flights_tool" and state["tool_result"]:
        voos = state["tool_result"]
        resposta = "Aqui estão os voos disponíveis:\n"
        for v in voos:
            resposta += f"  • {v['voo']} — {v['preco']} — Saída: {v['horario']}\n"
        return resposta
    return str(state.get("tool_result", "Não encontrei resultados."))


# ─── EXECUTION LOOP ───────────────────────────────────────────────

def run_agent(user_input: str, max_iterations: int = 5) -> str:
    """
    Roda o Agent Execution Loop.
    Termina quando: done=True OU max_iterations atingido.
    """
    print("=" * 50)
    print("AGENTE INICIADO")
    print("=" * 50)

    state = perceive(user_input)
    iterations = 0

    while not state.get("done", False) and iterations < max_iterations:
        iterations += 1
        print(f"\n--- Iteração {iterations} ---")

        state = reason(state)
        state = act(state)
        state = observe(state)

    if iterations >= max_iterations:
        print(f"\n⚠️  Limite de {max_iterations} iterações atingido (safety limit)")

    final_answer = generate_final_answer(state)
    print(f"\n[FINAL]   {final_answer}")
    print("=" * 50)
    return final_answer


# ─── TESTES ───────────────────────────────────────────────────────

if __name__ == "__main__":
    # Teste 1: Busca de voo
    run_agent("Quero reservar um voo de Austin para Zurique")

    print("\n")

    # Teste 2: Consulta de clima
    run_agent("Como está o clima hoje?")

    print("\n")

    # Teste 3: Pergunta genérica
    run_agent("Me conte uma piada")
