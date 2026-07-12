"""
Step 1: Pick AI brain
Step 3: create_agent (wires brain + tools into a reasoning loop)

NOTA DE VERSÃO (LangChain):
O material do curso usa `from langchain.agents import create_agent` —
uma API simplificada introduzida no LangChain >= 1.0. Este ambiente só
tem acesso ao LangChain 0.3.30 (a versão mais nova disponível neste
índice pip no momento), que ainda não inclui `create_agent`.

O código abaixo usa o equivalente estável e 100% funcional na 0.3.x:
`create_tool_calling_agent` + `AgentExecutor`. O conceito ensinado na
lição — LLM + Tools + Loop de raciocínio (Reason → Act → Observe) — é
exatamente o mesmo; só o nome da função de fábrica muda.

NOTA DE PROVEDOR (brain):
O "cérebro" agora é o OCI Generative AI Service por padrão, reaproveitando
as credenciais de ~/.oci/config (sem precisar de OPENAI_API_KEY). Para
voltar a usar OpenAI, defina AGENT_BRAIN=openai (requer OPENAI_API_KEY).
"""
import os
import sys
from pathlib import Path

from langchain.agents import AgentExecutor, create_tool_calling_agent
from langchain_core.prompts import ChatPromptTemplate

from tools import tools

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "_shared"))


# ---------------------------------------------------
# STEP 1: Initialize the Model (the "brain")
# ---------------------------------------------------
# This is the LLM that will:
# - Understand the question
# - Decide which tool to use
# - Generate the final answer
def build_model():
    brain = os.environ.get("AGENT_BRAIN", "oci").lower()
    if brain == "openai":
        from langchain.chat_models import init_chat_model
        return init_chat_model("openai:gpt-4o-mini")

    from oci_client import get_chat_model
    return get_chat_model()


model = build_model()


def build_agent() -> AgentExecutor:
    """
    STEP 3: Create the Agent
    Conecta o modelo (cérebro) + as ferramentas num agente que roda
    um loop completo: Reason -> Act (chama tool) -> Observe -> Repeat.
    """
    prompt = ChatPromptTemplate.from_messages(
        [
            ("system", "Você é um assistente que resolve problemas matemáticos usando as ferramentas disponíveis."),
            ("human", "{input}"),
            ("placeholder", "{agent_scratchpad}"),
        ]
    )
    agent = create_tool_calling_agent(model, tools, prompt)
    return AgentExecutor(agent=agent, tools=tools, verbose=True)


if __name__ == "__main__":
    agent_executor = build_agent()
    print("Agente construído com sucesso.")
    print(f"Brain: {os.environ.get('AGENT_BRAIN', 'oci')}")
    print(f"Ferramentas disponíveis: {[t.name for t in tools]}")
