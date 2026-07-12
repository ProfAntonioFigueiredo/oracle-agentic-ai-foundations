"""
Lab 01 - Parte B: Desafio Extra
Substitui a função reason() por uma chamada REAL a um LLM — usando o
OCI Generative AI Service (credenciais de ~/.oci/config, reaproveitadas
de outro projeto do autor).

Requer:
  pip install oci
  ~/.oci/config configurado com um profile válido (default: DEFAULT)

Não precisa de OPENAI_API_KEY — esta versão roda 100% sobre a OCI.
"""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "_shared"))
from oci_client import chat_oci_raw  # noqa: E402

from agent_loop_simulado import act, observe, perceive, generate_final_answer  # noqa: E402


def reason_with_llm(state: dict) -> dict:
    tools_available = ["flights_tool", "weather_tool", "hotel_tool"]

    prompt = f"""Pergunta do usuário: {state['input']}
Ferramentas disponíveis: {tools_available}

Responda APENAS com um JSON válido, sem nenhum texto antes ou depois, no formato:
{{"action": "call_tool" ou "respond", "tool": "nome_da_ferramenta" ou null, "params": {{}}}}"""

    raw_response = chat_oci_raw(prompt, max_tokens=200, temperature=0)
    decision = json.loads(_extract_json(raw_response))
    print(f"[REASON-LLM] Decisão do modelo (OCI Generative AI): {decision}")
    return {**state, **decision}


def _extract_json(text: str) -> str:
    """Modelos às vezes envolvem o JSON em ```json ... ``` — extrai só o objeto."""
    start = text.find("{")
    end = text.rfind("}")
    if start == -1 or end == -1:
        raise ValueError(f"Nenhum JSON encontrado na resposta do modelo: {text!r}")
    return text[start:end + 1]


def run_agent_llm(user_input: str, max_iterations: int = 5) -> str:
    state = perceive(user_input)
    iterations = 0
    while not state.get("done", False) and iterations < max_iterations:
        iterations += 1
        print(f"\n--- Iteração {iterations} ---")
        state = reason_with_llm(state)
        state = act(state)
        state = observe(state)
    return generate_final_answer(state)


if __name__ == "__main__":
    resultado = run_agent_llm("Quero reservar um voo de Austin para Zurique")
    print(f"\n[FINAL] {resultado}")
