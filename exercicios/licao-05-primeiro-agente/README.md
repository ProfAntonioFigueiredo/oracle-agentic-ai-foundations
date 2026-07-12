# Lição 05 — Construindo seu Primeiro AI Agent

**Módulo:** 2 — Introdução a AI Agents | **From theory to practice: LangChain quick start**
**Nível:** Iniciante | **Tempo estimado:** 14 minutos

## ⚠️ Notas de versão

**LangChain:** o material do curso usa `from langchain.agents import create_agent` —
API simplificada do LangChain ≥ 1.0, ainda não disponível neste índice pip
(que tem até a 0.3.30). `agent.py` usa o equivalente estável:
`create_tool_calling_agent` + `AgentExecutor`. Mesmo conceito (LLM + Tools + Loop),
nome de função diferente.

**Provedor do "brain":** por padrão, o cérebro do agente é o
**OCI Generative AI Service** (modelo `cohere.command-r-08-2024`), reaproveitando
as credenciais já configuradas em `~/.oci/config` — **nenhuma chave OpenAI necessária**.

## Instalação

```bash
cd exercicios/licao-05-primeiro-agente
pip3 install -r requirements.txt
```

## Como testar SEM nenhuma chamada de API (valida toda a estrutura)

```bash
python3 tools.py            # mostra o JSON schema de cada ferramenta
python3 test_estrutura.py   # valida schemas + construção do agente + lógica das tools
```

## Como rodar de ponta a ponta (OCI Generative AI — já testado e funcionando)

```bash
python3 run_agent.py
```

Isso roda os 3 testes do walkthrough original, usando seu profile `DEFAULT` do
`~/.oci/config` (região `eu-frankfurt-1`):

- **Simples:** "What is 42 + 58?" → `add(42, 58)` → **100**
- **Médio:** "What is 15 multiplied by 8, then divided by 3?" → `multiply` → `divide` → **40**
- **Complexo:** área de um retângulo (12×7) + raiz quadrada → `multiply` → `square_root` → **84 / 9.17**

## Trocar de provedor ou de modelo OCI

```bash
# Outro profile do ~/.oci/config
export OCI_AUTH_PROFILE="FIAP"

# Outro modelo do OCI Generative AI (precisa suportar tool calling)
export OCI_GENAI_MODEL_ID="cohere.command-r-plus-08-2024"

# Voltar para OpenAI (requer OPENAI_API_KEY)
export AGENT_BRAIN="openai"
```

## Arquivos

| Arquivo | Descrição | Precisa de credenciais? |
|---|---|---|
| `tools.py` | Step 2 — define as 4 ferramentas matemáticas (`add`, `multiply`, `divide`, `square_root`) | Não |
| `agent.py` | Step 1 + Step 3 — escolhe o LLM (OCI por padrão) e conecta brain + tools num agente | Só para `.invoke()` de verdade |
| `run_agent.py` | Step 4 — roda os 3 testes do walkthrough | Sim (`~/.oci/config`) |
| `test_estrutura.py` | Valida schemas das ferramentas e construção do agente, sem chamar nenhuma API | Não |

## Já testado e confirmado neste ambiente

```
✅ Conectado ao OCI Generative AI (profile DEFAULT, eu-frankfurt-1)
✅ add(3,5)=8.0  multiply(4,7)=28.0  divide(10,2)=5.0  square_root(81)=9.0
✅ "What is 42 + 58?"                          → "The sum of 42 and 58 is 100."
✅ "What is 15 multiplied by 8, then ÷ 3?"      → "The answer is 40."
✅ Área retângulo 12×7 + raiz quadrada          → "84 square units... square root is 9.17"
```
