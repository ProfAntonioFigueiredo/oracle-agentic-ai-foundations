"""
Lab 03 - Parte B: "Agent under the hood" (Módulo 3 / Lição 09), na prática.

Reaproveita as tools e o model já construídos em licao-05-primeiro-agente
(mesmo exemplo de matemática que o curso reusa do Módulo 1/2) — em vez de
duplicar tools.py e agent.py, importa de lá.

NOTA DE VERSÃO: o material do curso usa a API `create_agent` do LangChain
>= 1.0 e inspeciona `result["messages"]` para ver cada tool_call. Este
ambiente tem LangChain 0.3.30, então usamos o equivalente estável:
`create_tool_calling_agent` + `AgentExecutor(..., return_intermediate_steps=True)`.
Cada item de `intermediate_steps` é um par (AgentAction, observation) — o
mesmo papel dos passos 3-10 da Lição 09 (pedido de tool call + resultado).
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "licao-05-primeiro-agente"))
from tools import tools  # noqa: E402
from agent import model  # noqa: E402

from langchain.agents import AgentExecutor, create_tool_calling_agent
from langchain_core.prompts import ChatPromptTemplate


def build_traced_agent() -> AgentExecutor:
    prompt = ChatPromptTemplate.from_messages([
        ("system", "Você é um assistente que resolve problemas matemáticos usando as ferramentas disponíveis."),
        ("human", "{input}"),
        ("placeholder", "{agent_scratchpad}"),
    ])
    agent = create_tool_calling_agent(model, tools, prompt)
    return AgentExecutor(agent=agent, tools=tools, return_intermediate_steps=True)


def run_traced(question: str):
    print(f"👤 User: {question}")
    print("-" * 60)
    executor = build_traced_agent()
    result = executor.invoke({"input": question})
    for action, observation in result["intermediate_steps"]:
        print(f"🤖 Agent thinks → calling: {action.tool}({action.tool_input})")
        print(f"🔧 Tool result: {observation}")
    print(f"🤖 Agent answer: {result['output']}")
    print("=" * 60)
    return result


if __name__ == "__main__":
    run_traced("What is 42 + 58?")
    print()
    run_traced("What is 15 multiplied by 8, then divided by 3?")
