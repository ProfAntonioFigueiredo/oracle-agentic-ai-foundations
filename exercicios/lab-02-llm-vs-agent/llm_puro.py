"""
Lab 02 - Parte A: Abordagem com LLM Puro
Cenário: "Qual é o preço atual da ação da Apple (AAPL)?"
"""


def consultar_llm_puro(pergunta: str) -> str:
    """
    Simula uma chamada a um LLM sem ferramentas.
    O LLM só pode responder com conhecimento de treino.
    """
    print("=== LLM PURO ===")
    print(f"Pergunta: {pergunta}")
    print()

    # O LLM não tem acesso à internet ou dados em tempo real
    resposta_simulada = """
    Não tenho acesso a dados de mercado em tempo real.
    Com base nos meus dados de treinamento (que têm data de corte),
    a Apple (AAPL) era negociada em torno de $170-180 por ação.
    Para informações atuais, consulte um serviço financeiro.
    """

    print("Resposta do LLM:")
    print(resposta_simulada)
    print()
    print("❌ Problema: dado desatualizado, sem ação real")
    return resposta_simulada


if __name__ == "__main__":
    consultar_llm_puro("Qual é o preço atual da ação da Apple (AAPL)?")
