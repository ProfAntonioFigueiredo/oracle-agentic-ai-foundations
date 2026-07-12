# Lab 06 — OCI Enterprise AI Agents: cenários de execução

**Módulo:** 6 — Agentic AI for OCI Enterprise AI | **Lições de referência:** 24, 25, 26
**Nível:** Intermediário | **Tempo estimado:** 40-60 minutos

Este módulo é sobre **runtime** — onde e como um agente roda de verdade,
não só sobre escrever a lógica dele. Por isso o lab tem **3 cenários
diferentes de execução**, na ordem que a Lição 26 ensina (do mais simples
ao mais "de produção"):

| Cenário | Arquivo | O que demonstra | Roda no dashboard (`:8091`)? |
|---|---|---|---|
| **1. Local — chamada simples** | `01_first_agent_local.py` | Seu script chama a OCI Responses API direto — igual à Lição 25 | ✅ |
| **2. Local — com tools** | `02_agent_with_tools.py` | Function calling via Responses API, histórico gerenciado pelo cliente (ZDR) | ✅ |
| **3. Container / aplicação hospedada** | `containerized_app/` | O agente vira um serviço HTTP (FastAPI), pronto pra empacotar e a OCI hospedar — Lição 26 | ❌ (não é um "rodar e ver console"; é um serviço de longa duração — veja o README próprio) |

Todos usam a mesma ponte de autenticação (`oci_responses_client.py`,
reaproveitando `_shared/oci_openai_auth.py` do Lab 05) — assinatura IAM
contra a tenancy corporativa, mesmo `openai.gpt-5.5` que já provamos
funcionar nos Labs 1-5.

## Setup

```bash
cd exercicios/lab-06-oci-enterprise-agents
pip3 install -r requirements.txt   # openai, httpx, oci, python-dotenv — já instalados no Python de sistema
cp .env.example .env               # já vem preenchido com a tenancy corporativa
```

Não precisa de venv isolado — diferente do Lab 05, aqui só usamos
`openai` + `oci` puros (sem `openai-agents`), que já rodam bem no Python
de sistema (3.9+) usado pelos labs 1-4 e pelo dashboard.

## Como rodar

```bash
python3 01_first_agent_local.py "What is a Solutions Architect's role in an AI agent project?"
python3 02_agent_with_tools.py "Where is my order ORD-001?"
```

Ou pelo dashboard (rodando via
`streamlit run app.py` em `exercicios/dashboard/`) — os exercícios 1 e 2
aparecem no grupo **"Lab 06 — OCI Enterprise AI Agents"**.

Pro cenário 3 (container), veja
[`containerized_app/README.md`](containerized_app/README.md) — tem um
passo a passo completo (Build → Package → Upload → Configure → Deploy →
Invoke, os 6 passos da Lição 26), com o que já foi testado e o que fica
por sua conta (build da imagem Docker e deploy real na OCI).

## ⚠️ Limitação conhecida: Zero Data Retention

A tenancy corporativa tem Zero Data Retention (ZDR) habilitado — a mesma
limitação documentada no Lab 05. Isso significa que `previous_response_id`
(conversation chaining server-side) não funciona aqui. O exercício
`02_agent_with_tools.py` mostra a solução correta sob ZDR: montar e
reenviar o histórico da conversa inteiro a cada chamada, em vez de pedir
pro servidor lembrar dele.

## ✅ Testado nesta sessão

```
01_first_agent_local.py  → resposta correta, chamada única via Responses API
02_agent_with_tools.py   → lookup_order(ORD-001) e ORD-999 (inexistente), ambos corretos
containerized_app/       → /health e /chat testados localmente com uvicorn (sem Docker)
```

## Reflexão

1. Compare `01_first_agent_local.py` com o código da Lição 25 — a única
   diferença real é o método de autenticação. O resto (a chamada
   `client.responses.create`) é idêntico.
2. Em `02_agent_with_tools.py`, por que reenviar o histórico inteiro a
   cada chamada é mais "caro" (em tokens) do que usar
   `previous_response_id` — e por que, mesmo assim, é a única opção sob
   Zero Data Retention?
3. Leia o `containerized_app/README.md`: qual cenário (1, 2 ou 3) você
   usaria pra um protótipo rápido? E qual pra uma aplicação que precisa
   atender milhares de usuários? Por quê?
