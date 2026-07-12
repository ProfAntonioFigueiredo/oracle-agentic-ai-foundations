# Exercícios Práticos — Oracle Agentic AI Foundations (Módulos 2, 3 e 4)

Código executável correspondente aos laboratórios e à lição prática do
Módulo 2. Todos os exercícios com chamada real a LLM usam o **OCI
Generative AI Service**, reaproveitando as credenciais já configuradas em
`~/.oci/config` (mesmo padrão usado em outro projeto OCI do autor,
`oci-generative-ai-jet-ui`) — sem precisar de chave OpenAI.

Helper compartilhado: [`_shared/oci_client.py`](_shared/README.md)
Profile usado por padrão: `DEFAULT` (região `eu-frankfurt-1`) — confirmado com acesso ao serviço.

| Pasta | Exercício | Chamada real a LLM? |
|---|---|---|
| [`lab-01-execution-loop/`](lab-01-execution-loop/) | Lab 01 — Simulando o Agent Execution Loop | Parte A não / Parte B sim (OCI) |
| [`lab-02-llm-vs-agent/`](lab-02-llm-vs-agent/) | Lab 02 — LLM vs AI Agent na prática | Partes A/B não / Parte C sim (OCI) |
| [`licao-05-primeiro-agente/`](licao-05-primeiro-agente/) | Lição 05 — Construindo seu Primeiro AI Agent (LangChain) | Sim (OCI por padrão) |
| [`lab-03-langchain-chains-agent/`](lab-03-langchain-chains-agent/) | Lab 03 (Módulo 3) — Chains (LCEL) e Agent under the hood (tracing) | Sim (OCI) |
| [`lab-04-mcp-server/`](lab-04-mcp-server/) | Lab 04 (Módulo 4) — Servidor + Cliente MCP real (sem precisar saber Python) | Sim (OCI) |

## Status — tudo testado e confirmado de ponta a ponta

- ✅ **Lab 01** — Parte A simulada rodada com sucesso; Parte B com chamada real ao OCI Generative AI (Cohere Command R) decidindo corretamente qual tool chamar
- ✅ **Lab 02** — Partes A/B simuladas funcionando; Parte C com chamadas reais: `llm_puro_oci.py` confirma que o LLM puro não tem dado de mercado em tempo real, `ai_agent_oci.py` chama as 2 tools e sintetiza a resposta
- ✅ **Lição 05** — schemas das 4 ferramentas, construção do agente e os 3 testes do walkthrough (simples/médio/complexo) rodados de ponta a ponta com OCI Generative AI real, resultados batendo com o esperado (100 / 40 / 84+9.17)
- ✅ **Lab 03** (Módulo 3) — `chain_lcel.py` rodado com respostas reais da OCI para 3 tópicos; `trace_agent.py` reaproveita tools/agent da Lição 05 e expõe `intermediate_steps` corretamente para o teste multi-passo (multiply→120→divide→40), já integrado ao dashboard (`lab03a`/`lab03b`)
- ✅ **Lab 04** (Módulo 4) — `mcp_math_server.py` + `agent_with_mcp.py` rodados de ponta a ponta na VM (Python 3.10): descoberta automática de 4 tools via `tools/list` e execução via `tools/call`, confirmado pelas mensagens `Processing request of type ListToolsRequest/CallToolRequest` do próprio processo do servidor MCP. Já integrado ao dashboard (`lab04`).

## Notas técnicas

- **LangChain:** instalado 0.3.30 (mais recente disponível no índice pip deste ambiente). O `create_agent` do material do curso é do LangChain ≥1.0; usamos o equivalente estável `create_tool_calling_agent` + `AgentExecutor`.
- **Modelo OCI padrão:** `cohere.command-r-08-2024` (suporta tool calling). Trocável via `OCI_GENAI_MODEL_ID`.
- **Regiões OCI testadas:** `eu-frankfurt-1` (profile `DEFAULT`) tem acesso confirmado ao Generative AI Service. Os profiles `STUDENT`/`GMAIL` (sa-vinhedo-1) e `FIAP` (sa-saopaulo-1) usam regiões fora do mapa de endpoints conhecidos do serviço — exigem `OCI_GENAI_ENDPOINT` manual se quiser usá-los.
- **Lab 04 (MCP) precisa de Python 3.10+:** o pacote `mcp` não suporta Python 3.9 (usado pelos demais labs no Mac). Testado e funcionando na VM (Ubuntu 22.04, Python 3.10.12) com `langchain-mcp-adapters==0.1.0` (compatível com `langchain==0.3.30`).
