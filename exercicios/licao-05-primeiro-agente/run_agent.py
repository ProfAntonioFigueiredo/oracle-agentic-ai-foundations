"""
Step 4: Ask Questions
Roda o agente com os 3 testes do walkthrough original.

Por padrão usa o OCI Generative AI Service (credenciais de ~/.oci/config).
Para usar OpenAI em vez disso: AGENT_BRAIN=openai + OPENAI_API_KEY.
"""
from agent import build_agent


def run_agent(question: str):
    """Run the agent and print the execution trace."""
    print(f"👤 User: {question}")
    print("-" * 50)

    agent_executor = build_agent()
    result = agent_executor.invoke({"input": question})
    print("🤖 Agent:", result["output"])
    return result


if __name__ == "__main__":
    # Simples: uma única chamada de ferramenta
    run_agent("What is 42 + 58?")
    print("\n")

    # Médio: múltiplas chamadas de ferramenta em sequência
    run_agent("What is 15 multiplied by 8, then divided by 3?")
    print("\n")

    # Complexo: o agente deve planejar uma abordagem em múltiplos passos
    run_agent(
        "I have a rectangle with width 12 and height 7. "
        "What is its area, and what is the square root of that area?"
    )
