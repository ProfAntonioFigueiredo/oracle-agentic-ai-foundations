"""
Lab 04 - Agente (Cliente MCP) que descobre e chama as ferramentas do
servidor mcp_math_server.py (Lições 12-13, Módulo 4).

Não precisa saber Python para rodar isto — é só clicar em "Executar" no
dashboard (ou rodar `python3 run_lab04.py` no terminal). O que importa é
LER o console: ele mostra, passo a passo, exatamente o que os slides
descreveram — a descoberta automática de ferramentas (tools/list) e a
execução de cada uma (tools/call).
"""
import asyncio
import os
import sys
from pathlib import Path

from langchain.agents import AgentExecutor, create_tool_calling_agent
from langchain_core.prompts import ChatPromptTemplate
from langchain_mcp_adapters.client import MultiServerMCPClient

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "_shared"))

SERVER_PATH = str(Path(__file__).resolve().parent / "mcp_math_server.py")


def build_model():
    brain = os.environ.get("AGENT_BRAIN", "oci").lower()
    if brain == "openai":
        from langchain.chat_models import init_chat_model
        return init_chat_model("openai:gpt-4o-mini")

    from oci_client import get_chat_model
    return get_chat_model()


async def discover_tools():
    """Conecta ao servidor MCP e descobre as ferramentas — sem hardcode."""
    client = MultiServerMCPClient(
        {
            "math": {
                "command": sys.executable,
                "args": [SERVER_PATH],
                "transport": "stdio",
            }
        }
    )
    tools = await client.get_tools()
    print("🔌 Agente (Cliente MCP) conectou ao servidor 'math'")
    print(f"📋 Descoberta automática (tools/list): encontradas {len(tools)} ferramentas no servidor MCP\n")
    for t in tools:
        print(f"   🔧 {t.name}: {t.description}")
    print()
    return tools


async def run_agent(question: str):
    tools = await discover_tools()
    model = build_model()

    prompt = ChatPromptTemplate.from_messages(
        [
            ("system", "Você é um assistente que resolve problemas matemáticos usando as ferramentas disponíveis."),
            ("human", "{input}"),
            ("placeholder", "{agent_scratchpad}"),
        ]
    )
    agent = create_tool_calling_agent(model, tools, prompt)
    executor = AgentExecutor(agent=agent, tools=tools, verbose=True, return_intermediate_steps=True)

    print(f"👤 User: {question}")
    print("-" * 60)
    result = await executor.ainvoke({"input": question})

    for action, observation in result["intermediate_steps"]:
        print(f"🤖 Agent thinks → tools/call: {action.tool}({action.tool_input})  [via MCP]")
        print(f"🔧 Servidor MCP respondeu: {observation}")
    print(f"🤖 Agent answer: {result['output']}")
    print("=" * 60)
    return result


def run_agent_sync(question: str):
    """Wrapper síncrono — usado pelo dashboard/runner.py e por quem só quer rodar direto."""
    return asyncio.run(run_agent(question))


if __name__ == "__main__":
    q = sys.argv[1] if len(sys.argv) > 1 else "What is 15 multiplied by 8, then divided by 3?"
    run_agent_sync(q)
