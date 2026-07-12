"""
Lab 02 - Parte B: Abordagem com AI Agent
Cenário: "Qual é o preço atual da ação da Apple (AAPL)?"
"""
import datetime


# ── Ferramentas disponíveis ────────────────────────────────────────

def stock_price_tool(ticker: str) -> dict:
    """Ferramenta que busca preço atual de uma ação (dados simulados)."""
    # Em produção: chamar API como Yahoo Finance, Alpha Vantage, etc.
    dados_simulados = {
        "AAPL": {"preco": 189.45, "variacao": "+1.2%", "volume": "52M"},
        "GOOGL": {"preco": 142.30, "variacao": "-0.5%", "volume": "23M"},
        "MSFT": {"preco": 378.90, "variacao": "+0.8%", "volume": "31M"},
    }
    data_hora = datetime.datetime.now().strftime("%d/%m/%Y %H:%M")
    return {**dados_simulados.get(ticker, {"erro": "Ticker não encontrado"}),
            "consultado_em": data_hora}


def news_tool(empresa: str) -> list:
    """Ferramenta que busca notícias recentes sobre uma empresa."""
    # Em produção: chamar API de notícias
    return [
        "Apple anuncia novo iPhone com IA integrada",
        "Apple supera expectativas de lucro no Q3",
        "Apple expande serviços de streaming na América Latina",
    ]


# ── Execution Loop do Agente ───────────────────────────────────────

def ai_agent_financeiro(pergunta: str) -> str:
    """
    AI Agent que busca dados financeiros em tempo real.
    Demonstra: Perceive → Reason → Act → Observe → Respond
    """
    print("=== AI AGENT ===")
    print(f"Pergunta: {pergunta}")
    print()

    # PERCEIVE
    print("[PERCEIVE] Analisando a pergunta...")
    ticker = "AAPL"  # Em produção: LLM extrairia isso da pergunta

    # REASON
    print("[REASON]   Identificado: consulta de preço de ação")
    print("[REASON]   Estratégia: 1) buscar preço atual 2) buscar contexto (notícias)")

    # ACT + OBSERVE (Loop de 2 iterações)
    print()
    print("[ACT]      Chamando stock_price_tool...")
    dados_acao = stock_price_tool(ticker)
    print(f"[OBSERVE]  Preço atual: ${dados_acao['preco']} ({dados_acao['variacao']})")

    print()
    print("[ACT]      Chamando news_tool para contexto...")
    noticias = news_tool("Apple")
    print(f"[OBSERVE]  {len(noticias)} notícias encontradas")

    # REASON (novamente)
    print()
    print("[REASON]   Tenho dados suficientes. Gerando resposta final.")

    # RESPOSTA FINAL
    resposta = f"""
📈 Preço atual de Apple (AAPL): ${dados_acao['preco']} {dados_acao['variacao']}
⏰ Consultado em: {dados_acao['consultado_em']}
📊 Volume: {dados_acao['volume']}

📰 Contexto recente:
"""
    for i, noticia in enumerate(noticias, 1):
        resposta += f"  {i}. {noticia}\n"

    print()
    print("Resposta do AI Agent:")
    print(resposta)
    print("✅ Vantagem: dado em tempo real + contexto + ação real")

    return resposta


if __name__ == "__main__":
    ai_agent_financeiro("Qual é o preço atual da ação da Apple (AAPL)?")
