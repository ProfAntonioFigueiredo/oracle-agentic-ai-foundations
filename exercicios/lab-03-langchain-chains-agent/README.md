# Lab 03 — Chains (LCEL) e o Agente por Dentro

**Módulo:** 3 — LangChain for AI Agents | **Lições de referência:** 07 (LCEL) e 09 (Agent under the hood)
**Nível:** Iniciante/Intermediário | **Tempo estimado:** 30 minutos

## ⚠️ Notas de versão

**LangChain:** o material do curso usa `from langchain.agents import create_agent` (LangChain ≥ 1.0) e
inspeciona `result["messages"]` para ver cada tool call. Este ambiente tem LangChain 0.3.30, então
`trace_agent.py` usa o equivalente estável: `create_tool_calling_agent` + `AgentExecutor(...,
return_intermediate_steps=True)`. Cada item de `intermediate_steps` (par `AgentAction` + observação)
cumpre o mesmo papel dos passos 3–10 da Lição 09. Mesma nota já documentada em
[`../licao-05-primeiro-agente/README.md`](../licao-05-primeiro-agente/README.md).

**Reaproveitamento:** `trace_agent.py` **não duplica** tools/agent — importa `tools.py` e o `model` já
construídos em `../licao-05-primeiro-agente/`, porque o próprio curso reusa o mesmo exemplo de
matemática (multiply/divide) do Módulo 1/2 nesta lição.

## Instalação

```bash
cd exercicios/licao-05-primeiro-agente && pip3 install -r requirements.txt
```

(Lab 03 não tem `requirements.txt` próprio — usa as mesmas dependências da Lição 05.)

## Como rodar

```bash
cd exercicios/lab-03-langchain-chains-agent

# Parte A — Chains (LCEL): prompt | model | StrOutputParser()
python3 chain_lcel.py

# Parte B — Agent under the hood: tracing do loop ReAct via intermediate_steps
python3 trace_agent.py
```

Ambos usam o OCI Generative AI Service por padrão (credenciais de `~/.oci/config`, profile `FIAP`,
mesmo helper `../_shared/oci_client.py` dos outros labs).

## Arquivos

| Arquivo | Descrição | Chamada real? |
|---|---|---|
| `chain_lcel.py` | Parte A — `chain = prompt \| model \| StrOutputParser()`, a LCEL da Lição 07 | Sim |
| `trace_agent.py` | Parte B — reaproveita tools/agent da Lição 05, adiciona tracing do loop ReAct (Lição 09) | Sim |

## Já testado e confirmado neste ambiente

```
✅ chain_lcel.py — explicações de "LangChain", "AI Agents" e "o padrão ReAct" via OCI Generative AI
✅ trace_agent.py — "What is 15 multiplied by 8, then divided by 3?"
   🤖 Agent thinks → calling: multiply({'a': 15, 'b': 8})
   🔧 Tool result: 120.0
   🤖 Agent thinks → calling: divide({'a': 120, 'b': 3})
   🔧 Tool result: 40.0
   🤖 Agent answer: The answer is 40.
```

## Reflexão

1. No teste do retângulo (área + raiz quadrada, já usado na Lição 05), quantos `intermediate_steps`
   aparecem? Qual tool é chamada em cada um?
2. Troque o template de `chain_lcel.py` para pedir a explicação em lista numerada. O que muda na chain?
3. Em `trace_agent.py`, o que você esperaria ver em `intermediate_steps` para uma pergunta que não
   precisa de nenhuma tool?
4. Por que reaproveitar `tools.py`/`agent.py` da Lição 05 em vez de copiá-los é a escolha certa aqui?
