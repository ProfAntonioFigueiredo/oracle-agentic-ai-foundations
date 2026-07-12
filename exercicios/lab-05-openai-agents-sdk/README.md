# Lab 05 — OpenAI Responses API e Agents SDK na prática

**Módulo:** 5 — OpenAI Responses API and Agents SDK Basics | **Lições de referência:** 14–20 (todas as 7 lições do módulo)
**Nível:** Intermediário — precisa saber ler Python | **Tempo estimado:** 60–90 minutos

## Três jeitos de rodar

Este módulo ensina a **API real da OpenAI**. Como nem toda conta tem
créditos lá, os exercícios suportam 3 combinações de provedor + modelo,
escolhidas via `.env` (ver [`.env.example`](.env.example)):

| | `OCI_GENAI_MODEL_ID=openai.gpt-5.5` (recomendado) | `OCI_GENAI_MODEL_ID=meta.llama-3.3-70b-instruct` | `LLM_PROVIDER=openai` |
|---|---|---|---|
| **Quem responde** | Modelo **OpenAI real**, hospedado numa tenancy OCI corporativa | Llama 3.3 70B, hospedado na tenancy OCI do workshop (FIAP) | OpenAI de verdade, direto |
| **Custo** | Sem custo extra (usa o Generative AI Service já liberado da conta corporativa) | Sem custo extra | Precisa de `OPENAI_API_KEY` com créditos |
| **Autenticação** | `~/.oci/config`, profile `AntonioFigueiredoOracle` | `~/.oci/config`, profile `FIAP` | `OPENAI_API_KEY` |
| **Exercícios 04-08** (Agents SDK) | ✅ tudo, sem gambiarra — `instructions=` funciona normal | ✅, mas com um workaround pra tool calling (ver abaixo) | ✅ |
| **Exercícios 01/03** (Responses API turno único + web_search) | ✅ funciona | ❌ não funciona | ✅ |
| **Exercício 02** (conversation chaining) | ❌ bloqueado por política de **Zero Data Retention** da organização | ❌ não funciona | ✅ |

Isso é implementado em [`provider.py`](provider.py) — a lógica de escolher o
provedor/modelo e montar o `model=` do `Agent(...)` (ou o client da
Responses API) fica toda lá. `LLM_PROVIDER=oci` funciona pra qualquer um
dos dois primeiros casos — o que muda é só o valor de `OCI_GENAI_MODEL_ID`
(e o profile/região/compartment correspondentes).

### Por que a tenancy corporativa é a opção recomendada agora

Foi descoberto nesta sessão que a tenancy corporativa (conta
`antonio.figueiredo@oracle.com`) tem modelos **OpenAI reais** hospedados no
Generative AI Service (`openai.gpt-5.5`, entre outros) — algo que a
tenancy do workshop (FIAP) não tem (lá só existe `openai.gpt-oss-120b`,
cadastrado no catálogo mas não invocável sem cluster dedicado). Isso
elimina praticamente todas as limitações que existiam ao rodar via Llama:
sem gambiarra de tool calling, `instructions=` funciona normal, e até a
Responses API de turno único (exercícios 01 e 03, incluindo `web_search`
de verdade) passou a funcionar.

**A única coisa que continua sem solução é o exercício 02**
(`previous_response_id` / conversation chaining) — a organização tem
**Zero Data Retention (ZDR)** habilitado, uma política de compliance que
impede a OpenAI (por trás da OCI) de reter/referenciar respostas passadas.
Isso não é um bug nem limitação técnica nossa — é configuração de
privacidade da conta corporativa. O arquivo já trata isso graciosamente
(mostra uma mensagem clara em vez de um traceback confuso).

### Limitações conhecidas rodando com `meta.llama-3.3-70b-instruct` (tenancy FIAP)

Só relevantes se você optar pelo modelo Llama em vez do `openai.gpt-5.5`:

1. **Tool calling com Llama exige que a primeira mensagem seja do usuário**
   — esse modelo rejeita `instructions=` (que vira uma mensagem "system")
   quando a chamada usa tools/handoffs. `TeachingAgent` (em `provider.py`)
   contorna isso automaticamente, fundindo as instructions na própria
   pergunta — só ativado quando o modelo NÃO é `openai.*`.
2. **Especialistas alcançados só via handoff que têm tools próprias** (Order
   Status Agent e Refunds Agent no exercício 08) rodam **sem** suas
   instructions específicas com Llama, pelo mesmo motivo do item 1.
3. **`WebSearchTool()` (FAQ Agent, exercício 08) e Tracing** são exclusivos
   da infraestrutura da OpenAI — não funcionam com Llama.
4. **Qualidade das tool calls**: o Llama 3.3 70B às vezes erra o argumento
   de uma tool quando o agente já chamou outra tool antes na mesma
   conversa. O loop do Agents SDK devolve o erro pro modelo e ele se
   corrige — você vai ver isso em `05_function_tools.py`.

Nada disso acontece com `openai.gpt-5.5` (testado nesta sessão).

## Setup rápido

```bash
python3.13 -m venv ~/.venvs/oracle-agentic-openai-venv
~/.venvs/oracle-agentic-openai-venv/bin/pip install -r requirements.txt

cp .env.example .env
# Padrão já vem pronto pra rodar via OCI com a tenancy corporativa
# (openai.gpt-5.5). Se preferir a opção sem conta corporativa, troque pro
# bloco comentado do Llama/FIAP no .env. Pra usar a OpenAI de verdade
# depois, troque LLM_PROVIDER=openai e preencha OPENAI_API_KEY.
```

## ⚠️ Ambiente isolado — por quê

O `openai-agents` SDK exige **Python 3.10+** (usa sintaxe `float | None`) e
puxa uma versão nova do `urllib3` que **conflita** com o pacote `oci` usado
pelos labs 1–4 (que fixam `urllib3==1.26.20`). Por isso este lab usa um
**venv isolado**, fora do repositório — mesma lógica já documentada em
[`../dashboard/README.md`](../dashboard/README.md) para o venv do banco.
(O pacote `oci` também está instalado *dentro* deste venv, só pra assinar as
chamadas ao endpoint compatível — não conflita com nada aqui porque o venv
é isolado.)

## Como rodar

```bash
cd exercicios/lab-05-openai-agents-sdk
~/.venvs/oracle-agentic-openai-venv/bin/python3 01_hello_responses.py
~/.venvs/oracle-agentic-openai-venv/bin/python3 04_first_agent.py
# ... e assim por diante
```

Cada arquivo é **standalone** — abra, leia os comentários `🔧 TENTE VOCÊ
MESMO`, mude o que quiser (pergunta, instructions, model, tools) e rode de
novo. É assim que o conteúdo gruda: não só rodar, mas quebrar e consertar.

## Arquivos (um por lição, na ordem do módulo)

| Arquivo | Lição | O que demonstra |
|---|---|---|
| `01_hello_responses.py` | 15 — OpenAI Responses API | Chamada mais simples da Responses API, `.output_text`, `instructions` |
| `02_stateful_conversation.py` | 15 — OpenAI Responses API | Conversation chaining com `previous_response_id` (bloqueado por ZDR na tenancy corporativa — ver nota no arquivo) |
| `03_web_search.py` | 15 — OpenAI Responses API | Tool embutida (`{"type": "web_search"}`) — o modelo decide quando buscar |
| `04_first_agent.py` | 16 — OpenAI Agents SDK | Seu primeiro `Agent` + `Runner.run_sync` — o loop automático do SDK |
| `05_function_tools.py` | 17 — Tools and Function Calling | `@function_tool` — suas próprias funções Python viram tools (add/multiply/divide/square_root) |
| `06_multi_agent_handoffs.py` | 18 — Multi-Agent Systems | Triage Agent + `handoffs=[...]` — especialistas (Math/History Tutor) |
| `07_guardrails.py` | 19 — Guardrails and Safety | `@input_guardrail` — bloqueia perguntas fora do tópico ANTES do agente principal rodar |
| `08_customer_support.py` | 20 — Putting It All Together | O projeto final do módulo: Triage → Order Status/Refunds/FAQ, com tools + guardrail + `trace()` — o mesmo exemplo "ORD-001" do Tracing Dashboard nos slides |
| `provider.py` | — | Escolhe o provedor/modelo e monta o `model=` do Agent (ou o client da Responses API) |
| `oci_openai_auth.py` (em `../_shared/`) | — | Assina as chamadas HTTP com as credenciais IAM da OCI (`oci.signer.Signer`) — compartilhado com os labs 1-4 |

## ✅ Testado de ponta a ponta (via OCI, `openai.gpt-5.5`, tenancy corporativa)

```
01_hello_responses.py       → resposta correta, turno único (input simples e com instructions)
02_stateful_conversation.py → bloqueado por Zero Data Retention (comportamento esperado, documentado)
03_web_search.py            → busca real na web, resposta com citações atuais
04_first_agent.py           → explicação correta da diferença Responses API vs Agents SDK
05_function_tools.py        → 42+58=100, 15*8/3=40, sqrt(42+58)=10 (todos corretos, sem erros de tool call)
06_multi_agent_handoffs.py  → roteou certo pro Math Tutor (15% de 240 = 36) e History Tutor
07_guardrails.py            → pergunta de história passou, pergunta de matemática foi bloqueada
08_customer_support.py      → ORD-001 (Shipped), reembolso do ORD-002, pergunta fora do tópico bloqueada
```

## Reflexão

1. Rode `02_stateful_conversation.py` — o que a mensagem de erro de Zero
   Data Retention te diz sobre o trade-off entre "conveniência" (a API
   guardar o histórico pra você) e "privacidade" (a organização não deixar
   isso acontecer)?
2. Compare `03_web_search.py` (tool hospedada pela OpenAI) com
   `05_function_tools.py` (tool = sua função Python). Quando você usaria uma
   e quando usaria a outra?
3. Em `07_guardrails.py`, o guardrail roda **antes** do agente principal.
   Por que isso é mais seguro do que deixar o agente responder e só depois
   checar se a resposta está OK?
4. Depois de rodar `08_customer_support.py`, se você tiver acesso ao
   dashboard da OpenAI (platform.openai.com/traces) associado a essa
   tenancy, veja se o trace aparece lá — compare com o que a Lição 20
   ensinou sobre onde otimizar performance em produção.
