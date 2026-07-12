# Lab 02 — LLM vs AI Agent: Diferença na Prática

**Módulo:** 2 — Introdução a AI Agents | **Lição de referência:** 02 — O que é um AI Agent?
**Nível:** Iniciante | **Tempo estimado:** 20 minutos

## Como rodar

```bash
cd exercicios/lab-02-llm-vs-agent
python3 llm_puro.py
python3 ai_agent.py
```

Não precisa de chave de API nem de instalar nada — todos os dados são simulados.

## Arquivos

| Arquivo | Descrição | Chamada real? |
|---|---|---|
| `llm_puro.py` | Parte A — simula um LLM sem ferramentas, respondendo só com "conhecimento de treino" desatualizado | Não |
| `ai_agent.py` | Parte B — simula um AI Agent com ferramentas (`stock_price_tool`, `news_tool`), buscando dado "em tempo real" | Não |
| `llm_puro_oci.py` | Parte C (bonus) — mesma pergunta, mas com chamada **real** ao OCI Generative AI Service | Sim |
| `ai_agent_oci.py` | Parte C (bonus) — AI Agent real (OCI + LangChain `create_tool_calling_agent`) com as mesmas tools simuladas | Sim |

## Rodando a versão real (OCI)

```bash
pip3 install oci langchain-oci
python3 llm_puro_oci.py
python3 ai_agent_oci.py
```

Usa o helper `../_shared/oci_client.py` (credenciais de `~/.oci/config`, profile `DEFAULT`).

## Tabela Comparativa — o que observar

| Aspecto | LLM Puro | AI Agent |
|---|---|---|
| Acesso a dados atuais | ❌ Não | ✅ Sim (via tools) |
| Número de steps | 1 (resposta direta) | Múltiplos (loop) |
| Pode errar o preço? | ✅ Sim (dado antigo) | Depende da tool |
| Custo de API | 1 chamada | N chamadas |
| Latência | Baixa | Maior |
| Confiabilidade | Baixa para dados dinâmicos | Alta (fonte real) |

## Reflexão

1. Em quais situações o LLM puro ainda é suficiente?
2. Quando vale pagar o custo extra do loop do agente?
3. Se o `stock_price_tool` retornar um erro, o que o agente deveria fazer?
