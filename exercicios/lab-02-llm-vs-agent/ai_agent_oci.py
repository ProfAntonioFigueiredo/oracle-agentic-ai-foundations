"""
Lab 02 - Parte C (bonus): AI Agent real — usando o OCI Generative AI Service
como cérebro (via LangChain create_tool_calling_agent), com ferramentas
simuladas de cotação de ações e notícias (não há API financeira gratuita
de verdade aqui, mas o LLM e o loop de raciocínio são 100% reais).
"""
import datetime
import sys
from pathlib import Path

from langchain.agents import AgentExecutor, create_tool_calling_agent
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.tools import tool

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "_shared"))
from oci_client import get_chat_model  # noqa: E402


@tool
def stock_price_tool(ticker: str) -> dict:
    """Get the current stock price for a ticker symbol (e.g. AAPL, GOOGL, MSFT)."""
    dados_simulados = {
        "AAPL": {"preco": 189.45, "variacao": "+1.2%", "volume": "52M"},
        "GOOGL": {"preco": 142.30, "variacao": "-0.5%", "volume": "23M"},
        "MSFT": {"preco": 378.90, "variacao": "+0.8%", "volume": "31M"},
    }
    data_hora = datetime.datetime.now().strftime("%d/%m/%Y %H:%M")
    return {**dados_simulados.get(ticker, {"erro": "Ticker não encontrado"}),
            "consultado_em": data_hora}


@tool
def news_tool(empresa: str) -> list:
    """Get recent news headlines about a company."""
    return [
        "Apple anuncia novo iPhone com IA integrada",
        "Apple supera expectativas de lucro no Q3",
        "Apple expande serviços de streaming na América Latina",
    ]


def ai_agent_financeiro_real(pergunta: str) -> str:
    """AI Agent real: OCI Generative AI + ferramentas simuladas, via loop ReAct do LangChain."""
    print("=== AI AGENT (OCI Generative AI — chamada real) ===")
    print(f"Pergunta: {pergunta}\n")

    model = get_chat_model()
    tools = [stock_price_tool, news_tool]

    prompt = ChatPromptTemplate.from_messages([
        ("system", "Você é um assistente financeiro. Use as ferramentas disponíveis para responder com dados atuais."),
        ("human", "{input}"),
        ("placeholder", "{agent_scratchpad}"),
    ])
    agent = create_tool_calling_agent(model, tools, prompt)
    executor = AgentExecutor(agent=agent, tools=tools, verbose=True)

    result = executor.invoke({"input": pergunta})
    print("\n✅ Vantagem: dado simulado 'em tempo real' + contexto + decisão real do LLM sobre quais tools chamar")
    return result["output"]


if __name__ == "__main__":
    ai_agent_financeiro_real("Qual é o preço atual da ação da Apple (AAPL)? Inclua contexto de notícias recentes.")
