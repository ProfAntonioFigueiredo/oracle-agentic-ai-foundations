# Oracle Agentic AI Foundations — Plataforma de Estudo

![Cloud é músculo. IA é cérebro. Dados são coração.](webapp/assets/brand/cerebro-coracao-musculos.jpg)

Uma plataforma completa de estudo — não só anotações — construída em cima
do curso **Oracle Agentic AI Foundations** (Oracle University): um webapp
navegável com o conteúdo de todos os módulos, **6 laboratórios Python
executáveis** com integração real ao OCI Generative AI, um dashboard
Streamlit que roda os exercícios ao vivo, e um **Assistente de Estudo com
RAG** — Oracle AI Vector Search indexando o próprio material do curso pra
responder perguntas com referências.

> 📌 Este é o repositório **showcase** — demonstra a arquitetura e o
> código completos. O banco de questões de certificação (transcrito
> verbatim de um practice exam oficial) fica de fora por respeito ao
> acordo de certificação da Oracle; todo o resto — webapp, labs, dashboard,
> RAG — está aqui por inteiro e funciona de ponta a ponta.

## O que isso demonstra

- **Engenharia de agentes de verdade**, não só teoria: 6 labs cobrindo o
  Agent Execution Loop, LangChain, MCP (client + server próprios),
  OpenAI Agents SDK (Responses API, handoffs, guardrails, tracing) e OCI
  Enterprise AI Agents — cada um com código que roda e produz trace ao vivo.
- **RAG de produção**, não um tutorial de RAG: embeddings + geração via
  endpoint OpenAI-compatible da OCI (assinatura IAM, sem SDK de terceiros
  não confiável), vector store no **Oracle Autonomous Database**
  (`VECTOR` nativo, `VECTOR_DISTANCE`), com honestidade epistêmica —
  o assistente admite quando o material indexado não cobre a pergunta em
  vez de alucinar uma resposta.
- **Multi-tenancy OCI na prática**: os mesmos exercícios rodam tanto com
  modelos gratuitos de workshop quanto com modelos OpenAI reais hospedados
  na OCI, trocando só variáveis de ambiente — sem duplicar código.
- **Conteúdo pedagógico estruturado**: 7 módulos completos, cada lição com
  conceitos, diagramas, comparações e quizzes — não é uma cópia dos slides,
  é uma reescrita didática própria.

## Arquitetura

```
Navegador
  │
  ├─► webapp/ (estático) ─── conteúdo dos módulos + imagens via Object Storage (PAR)
  │
  └─► dashboard/ (Streamlit)
         │
         ├─► subprocess: exercicios/lab-0N-*/  ───► OCI Generative AI
         │                                          (nativo, LangChain, ou OpenAI Agents SDK)
         │
         ├─► rag/  ── embed_texts() ──► openai.text-embedding-3-small
         │      └── retrieve + generate ──► RAG_CHUNKS (Autonomous Database, VECTOR)
         │
         └─► db_bridge.py ──► venv com OpenSSL moderno ──► Autonomous Database
```

## Estrutura do repositório

| Pasta | O que é |
|---|---|
| [`webapp/`](webapp/) | Webapp navegável — 7 módulos completos (slides, labs, quizzes), busca por palavra-chave, anotações |
| [`exercicios/lab-01-execution-loop/`](exercicios/lab-01-execution-loop/) | Agent Execution Loop (Perceive→Reason→Act→Observe) em Python puro e com LLM real |
| [`exercicios/lab-02-llm-vs-agent/`](exercicios/lab-02-llm-vs-agent/) | LLM puro vs. AI Agent — a diferença na prática |
| [`exercicios/lab-03-langchain-chains-agent/`](exercicios/lab-03-langchain-chains-agent/) | Chains (LCEL) e o agente por dentro (tracing de tool calls) |
| [`exercicios/lab-04-mcp-server/`](exercicios/lab-04-mcp-server/) | Servidor + cliente MCP próprios (`tools/list`, `tools/call`) |
| [`exercicios/lab-05-openai-agents-sdk/`](exercicios/lab-05-openai-agents-sdk/) | 8 exercícios com o **Agents SDK real da OpenAI** — Responses API, function tools, handoffs, guardrails, tracing |
| [`exercicios/lab-06-oci-enterprise-agents/`](exercicios/lab-06-oci-enterprise-agents/) | 3 cenários de runtime: local, local com tools, containerizado (FastAPI) |
| [`exercicios/dashboard/`](exercicios/dashboard/) | Dashboard Streamlit — roda todos os labs ao vivo, persiste histórico no Autonomous DB |
| [`exercicios/dashboard/rag/`](exercicios/dashboard/rag/) | Assistente de Estudo RAG — indexação, busca vetorial e geração com referências |

## Setup rápido

```bash
# Dashboard (Python do sistema)
cd exercicios/dashboard
pip3 install -r requirements.txt
cp .env.example .env      # preencha as credenciais do seu Autonomous Database

# Lab 05 (openai-agents exige Python 3.10+ — venv isolado)
python3.10 -m venv ~/.venvs/oracle-agentic-openai-venv
~/.venvs/oracle-agentic-openai-venv/bin/pip install -r ../lab-05-openai-agents-sdk/requirements.txt

python3 -m streamlit run app.py
```

Credenciais OCI (`~/.oci/config`) e o wallet do Autonomous Database **não
fazem parte do repositório** — configure os seus próprios.

## Nota sobre direitos autorais

Os **prints originais dos slides do curso Oracle University** não estão
neste repositório — o material tem aviso de "Unauthorized reproduction or
distribution prohibited. Copyright © Oracle and/or its affiliates.". O
conteúdo do `webapp/` foi **reescrito e reorganizado** a partir desses
prints (texto próprio); as imagens, quando referenciadas, apontam para um
bucket privado via *Pre-Authenticated Request* — não incluída aqui.
