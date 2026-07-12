"""
Registro dos exercícios + execução como subprocesso, capturando o console
completo (linha a linha) para exibir ao vivo no dashboard.

Rodar cada exercício como um subprocess Python isolado evita qualquer
colisão de imports entre pastas diferentes e captura exatamente o mesmo
trace que aparece no terminal (incluindo o verbose=True do LangChain).
"""
from __future__ import annotations

import os
import re
import subprocess
import sys
import time
from dataclasses import dataclass, field
from pathlib import Path

EXERCICIOS_ROOT = Path(__file__).resolve().parent.parent
_ANSI_RE = re.compile(r"\x1b\[[0-9;]*m")


def _strip_ansi(text: str) -> str:
    return _ANSI_RE.sub("", text)


@dataclass
class Exercise:
    id: str
    label: str
    group: str
    real_llm: bool
    cwd: Path
    description: str
    build_cmd: "callable"  # (input_text) -> list[str]
    accepts_input: bool = True
    default_input: str = ""


def _script_cmd(script_name):
    def _build(_input_text, script_name=script_name):
        return [sys.executable, "-u", script_name]
    return _build


# Lab 05 precisa de um venv isolado (Python 3.13 + openai-agents) — ver
# exercicios/lab-05-openai-agents-sdk/README.md. Só usamos sys.executable
# (o Python do dashboard) para todo o resto.
_LAB05_VENV_PYTHON = Path.home() / ".venvs" / "oracle-agentic-openai-venv" / "bin" / "python3"


def _venv_script_cmd(script_name, venv_python=_LAB05_VENV_PYTHON):
    def _build(_input_text, script_name=script_name, venv_python=venv_python):
        return [str(venv_python), "-u", script_name]
    return _build


def _call_cmd(module, func):
    """
    Constrói o comando do subprocess. O input do usuário é passado via
    variável de ambiente (não interpolado na string do -c) para não quebrar
    com aspas, quebras de linha ou barras invertidas dentro da pergunta.
    """
    def _build(input_text, module=module, func=func):
        snippet = (
            "import os, sys; sys.path.insert(0, '.'); "
            f"from {module} import {func}; "
            f"{func}(os.environ['AGENT_INPUT'])"
        )
        return [sys.executable, "-u", "-c", snippet]
    return _build


EXERCISES = [
    Exercise(
        id="lab01a",
        label="Lab 01 · Parte A — Loop simulado",
        group="Lab 01 — Execution Loop",
        real_llm=False,
        cwd=EXERCICIOS_ROOT / "lab-01-execution-loop",
        description="Perceive→Reason→Act→Observe 100% em Python puro, sem nenhuma chamada de LLM.",
        build_cmd=_script_cmd("agent_loop_simulado.py"),
        accepts_input=False,
    ),
    Exercise(
        id="lab01b",
        label="Lab 01 · Parte B — Reason com LLM real (OCI)",
        group="Lab 01 — Execution Loop",
        real_llm=True,
        cwd=EXERCICIOS_ROOT / "lab-01-execution-loop",
        description="Mesma estrutura, mas a decisão de qual tool chamar vem de uma chamada real ao OCI Generative AI.",
        build_cmd=_call_cmd("agent_loop_llm", "run_agent_llm"),
        default_input="Quero reservar um voo de Austin para Zurique",
    ),
    Exercise(
        id="lab02a",
        label="Lab 02 · Parte A — LLM puro (simulado)",
        group="Lab 02 — LLM vs Agent",
        real_llm=False,
        cwd=EXERCICIOS_ROOT / "lab-02-llm-vs-agent",
        description="Resposta hardcoded simulando um LLM sem ferramentas e sem dado em tempo real.",
        build_cmd=_script_cmd("llm_puro.py"),
        accepts_input=False,
    ),
    Exercise(
        id="lab02b",
        label="Lab 02 · Parte B — AI Agent (simulado)",
        group="Lab 02 — LLM vs Agent",
        real_llm=False,
        cwd=EXERCICIOS_ROOT / "lab-02-llm-vs-agent",
        description="Simula um agente com tools de cotação/notícias, mas sem chamar nenhum LLM de verdade.",
        build_cmd=_script_cmd("ai_agent.py"),
        accepts_input=False,
    ),
    Exercise(
        id="lab02c1",
        label="Lab 02 · Parte C — LLM puro REAL (OCI)",
        group="Lab 02 — LLM vs Agent",
        real_llm=True,
        cwd=EXERCICIOS_ROOT / "lab-02-llm-vs-agent",
        description="Chamada real ao OCI Generative AI, sem ferramentas — comprova a limitação de conhecimento desatualizado.",
        build_cmd=_call_cmd("llm_puro_oci", "consultar_llm_puro_real"),
        default_input="Qual é o preço atual da ação da Apple (AAPL) agora mesmo?",
    ),
    Exercise(
        id="lab02c2",
        label="Lab 02 · Parte C — AI Agent REAL (OCI + LangChain)",
        group="Lab 02 — LLM vs Agent",
        real_llm=True,
        cwd=EXERCICIOS_ROOT / "lab-02-llm-vs-agent",
        description="Agente real: OCI Generative AI decide quais tools chamar (create_tool_calling_agent).",
        build_cmd=_call_cmd("ai_agent_oci", "ai_agent_financeiro_real"),
        default_input="Qual é o preço atual da ação da Apple (AAPL)? Inclua contexto de notícias recentes.",
    ),
    Exercise(
        id="licao05",
        label="Lição 05 — Primeiro Agente (OCI + LangChain, 4 tools de matemática)",
        group="Lição 05 — Primeiro Agente",
        real_llm=True,
        cwd=EXERCICIOS_ROOT / "licao-05-primeiro-agente",
        description="Agent Executor completo: o LLM decide sozinho quais das 4 tools matemáticas chamar e em que ordem.",
        build_cmd=_call_cmd("run_agent", "run_agent"),
        default_input="I have a rectangle with width 12 and height 7. What is its area, and what is the square root of that area?",
    ),
    Exercise(
        id="lab04",
        label="Lab 04 — Servidor MCP de Matemática (Módulo 4)",
        group="Lab 04 — Introduction to MCP",
        real_llm=True,
        cwd=EXERCICIOS_ROOT / "lab-04-mcp-server",
        description="Agente descobre e chama ferramentas de um Servidor MCP real (tools/list + tools/call), via subprocess separado.",
        build_cmd=_call_cmd("agent_with_mcp", "run_agent_sync"),
        default_input="What is 15 multiplied by 8, then divided by 3?",
    ),
    Exercise(
        id="lab03a",
        label="Lab 03 · Parte A — Chains (LCEL)",
        group="Lab 03 — Chains e o Agente por Dentro",
        real_llm=True,
        cwd=EXERCICIOS_ROOT / "lab-03-langchain-chains-agent",
        description="chain = prompt | model | StrOutputParser() — a LCEL da Lição 07, com chamada real ao OCI Generative AI.",
        build_cmd=_call_cmd("chain_lcel", "explicar"),
        default_input="o padrão ReAct",
    ),
    Exercise(
        id="lab03b",
        label="Lab 03 · Parte B — Agent under the hood (tracing)",
        group="Lab 03 — Chains e o Agente por Dentro",
        real_llm=True,
        cwd=EXERCICIOS_ROOT / "lab-03-langchain-chains-agent",
        description="Reaproveita o agente da Lição 05 e expõe cada tool call via intermediate_steps — equivalente prático ao passo a passo da Lição 09.",
        build_cmd=_call_cmd("trace_agent", "run_traced"),
        default_input="What is 15 multiplied by 8, then divided by 3?",
    ),
    Exercise(
        id="lab06a",
        label="Lab 06 · Cenário 1 — Local (OCI Responses API direta)",
        group="Lab 06 — OCI Enterprise AI Agents",
        real_llm=True,
        cwd=EXERCICIOS_ROOT / "lab-06-oci-enterprise-agents",
        description="Chamada direta à OCI Responses API (Lição 25 — Method 2: OCI IAM), na tenancy corporativa com openai.gpt-5.5.",
        build_cmd=_script_cmd("01_first_agent_local.py"),
        default_input="Explain what an AI agent is in one paragraph.",
    ),
    Exercise(
        id="lab06b",
        label="Lab 06 · Cenário 2 — Local com Tools (Function Calling)",
        group="Lab 06 — OCI Enterprise AI Agents",
        real_llm=True,
        cwd=EXERCICIOS_ROOT / "lab-06-oci-enterprise-agents",
        description="OCI Responses API + function calling (Lição 24 — Building Blocks), consultando um 'banco' de pedidos. Histórico gerenciado pelo cliente (a tenancy tem Zero Data Retention).",
        build_cmd=_script_cmd("02_agent_with_tools.py"),
        default_input="Where is my order ORD-001?",
    ),
    Exercise(
        id="lab05a",
        label="Lab 05 · Exercício 1 — Hello, Responses API",
        group="Lab 05 — OpenAI Responses API e Agents SDK",
        real_llm=True,
        cwd=EXERCICIOS_ROOT / "lab-05-openai-agents-sdk",
        description="A chamada mais simples possível à Responses API, com e sem 'instructions' (system prompt) — Lição 2.",
        build_cmd=_venv_script_cmd("01_hello_responses.py"),
        accepts_input=False,
    ),
    Exercise(
        id="lab05b",
        label="Lab 05 · Exercício 2 — Conversation Chaining (previous_response_id)",
        group="Lab 05 — OpenAI Responses API e Agents SDK",
        real_llm=True,
        cwd=EXERCICIOS_ROOT / "lab-05-openai-agents-sdk",
        description="Como a Responses API mantém contexto entre chamadas via previous_response_id — Lição 2. Nota: com o provider OCI padrão (tenancy corporativa) isso falha por Zero Data Retention; o script trata esse erro com clareza.",
        build_cmd=_venv_script_cmd("02_stateful_conversation.py"),
        accepts_input=False,
    ),
    Exercise(
        id="lab05c",
        label="Lab 05 · Exercício 3 — Built-in Tool (web_search)",
        group="Lab 05 — OpenAI Responses API e Agents SDK",
        real_llm=True,
        cwd=EXERCICIOS_ROOT / "lab-05-openai-agents-sdk",
        description="Ferramenta embutida 'model-callable': o modelo decide sozinho quando buscar na web, sem nenhuma função Python sua — Lição 2.",
        build_cmd=_venv_script_cmd("03_web_search.py"),
        accepts_input=False,
    ),
    Exercise(
        id="lab05d",
        label="Lab 05 · Exercício 4 — Primeiro Agent (Agents SDK)",
        group="Lab 05 — OpenAI Responses API e Agents SDK",
        real_llm=True,
        cwd=EXERCICIOS_ROOT / "lab-05-openai-agents-sdk",
        description="Seu primeiro Agent de verdade com o pacote openai-agents — Runner.run_sync cuida do loop automático por trás ('inside the SDK') — Lição 3.",
        build_cmd=_venv_script_cmd("04_first_agent.py"),
        accepts_input=False,
    ),
    Exercise(
        id="lab05e",
        label="Lab 05 · Exercício 5 — Function Tools (@function_tool)",
        group="Lab 05 — OpenAI Responses API e Agents SDK",
        real_llm=True,
        cwd=EXERCICIOS_ROOT / "lab-05-openai-agents-sdk",
        description="Tools como funções Python suas — o decorator @function_tool lê type hints e docstring pra montar o schema sozinho — Lição 4.",
        build_cmd=_venv_script_cmd("05_function_tools.py"),
        accepts_input=False,
    ),
    Exercise(
        id="lab05f",
        label="Lab 05 · Exercício 6 — Multi-Agent Handoffs",
        group="Lab 05 — OpenAI Responses API e Agents SDK",
        real_llm=True,
        cwd=EXERCICIOS_ROOT / "lab-05-openai-agents-sdk",
        description="Um Triage Agent decide para qual especialista transferir a conversa (padrão Handoffs, descentralizado) — Lição 5.",
        build_cmd=_venv_script_cmd("06_multi_agent_handoffs.py"),
        accepts_input=False,
    ),
    Exercise(
        id="lab05g",
        label="Lab 05 · Exercício 7 — Guardrails",
        group="Lab 05 — OpenAI Responses API e Agents SDK",
        real_llm=True,
        cwd=EXERCICIOS_ROOT / "lab-05-openai-agents-sdk",
        description="Um input guardrail (mini-agente checador) roda ANTES do agente principal e dispara um 'tripwire' se a pergunta estiver fora do tópico permitido — Lição 6.",
        build_cmd=_venv_script_cmd("07_guardrails.py"),
        accepts_input=False,
    ),
    Exercise(
        id="lab05h",
        label="Lab 05 · Exercício 8 — Customer Support Agent System (projeto final)",
        group="Lab 05 — OpenAI Responses API e Agents SDK",
        real_llm=True,
        cwd=EXERCICIOS_ROOT / "lab-05-openai-agents-sdk",
        description="Projeto final do módulo: junta Handoffs + Function Tools + Guardrails + Tracing num sistema de suporte ao cliente completo — Lição 7.",
        build_cmd=_venv_script_cmd("08_customer_support.py"),
        accepts_input=False,
    ),
]

EXERCISES_BY_ID = {e.id: e for e in EXERCISES}


def run_exercise_streaming(exercise_id: str, input_text: str = ""):
    """
    Generator que roda o exercício como subprocess e yield-a cada linha de
    stdout assim que ela é produzida (para exibição ao vivo no Streamlit).
    No final, yield-a uma tupla especial ("__DONE__", duration_ms, returncode).
    """
    ex = EXERCISES_BY_ID[exercise_id]
    cmd = ex.build_cmd(input_text if ex.accepts_input else "")

    env = {
        **os.environ,
        "AGENT_INPUT": input_text or "",
        # Silencia FutureWarning ruidosos de dependências (ex: urllib3 "strict"
        # param) que não agregam nada ao trace mostrado no dashboard.
        "PYTHONWARNINGS": "ignore::FutureWarning",
    }

    start = time.time()
    process = subprocess.Popen(
        cmd,
        cwd=str(ex.cwd),
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        text=True,
        bufsize=1,
        env=env,
    )
    for line in process.stdout:
        yield _strip_ansi(line.rstrip("\n"))

    process.wait()
    duration_ms = int((time.time() - start) * 1000)
    yield ("__DONE__", duration_ms, process.returncode)
