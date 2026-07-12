# Lab 04 — Seu primeiro Servidor e Cliente MCP (na prática)

**Módulo:** 4 — Introduction to MCP | **Lições de referência:** 12 (Add MCP Server to your First Agent) e 13 (Real-world MCP Walkthrough)
**Nível:** Iniciante — **não precisa saber Python** para fazer este exercício
**Tempo estimado:** 15 minutos (só observando o resultado)

## 🙋 Nunca programou? Comece aqui

Você **não precisa escrever nem entender** o código deste exercício. A forma
mais fácil de praticar é pelo **dashboard** (a interface visual do projeto):

1. Abra o dashboard (veja [`../dashboard/README.md`](../dashboard/README.md) para o link)
2. Escolha o exercício **"Lab 04 · Servidor MCP de Matemática"**
3. Clique em **Executar**
4. **Leia o console** que aparece — ele foi feito para ser lido como uma "legenda"
   do que está acontecendo, passo a passo

O que você vai ver no console é <em>exatamente</em> o que a Lição 12 e 13 explicaram
em slides — só que acontecendo de verdade, com um LLM real por trás.

## O que este exercício demonstra

| O que você lê no console | O que isso significa (relembrando a lição) |
|---|---|
| `🔌 Agente (Cliente MCP) conectou ao servidor 'math'` | O Cliente MCP (dentro do agente) abriu uma conexão com o Servidor MCP |
| `📋 Descoberta automática (tools/list): encontradas 4 ferramentas` | O método `tools/list` — o agente perguntou "o que você tem?" e o servidor respondeu, **sem que ninguém tenha escrito essa lista à mão** |
| `🤖 Agent thinks → tools/call: multiply(...)  [via MCP]` | O método `tools/call` — o modelo de IA decidiu usar a ferramenta `multiply`, e o pedido foi enviado ao servidor MCP |
| `🔧 Servidor MCP respondeu: 120.0` | O servidor executou a ferramenta de verdade (uma função Python) e devolveu o resultado pelo protocolo MCP |
| `Processing request of type ListToolsRequest` / `CallToolRequest` | Essas linhas vêm do **próprio servidor MCP** (que está rodando como um processo separado) — é a prova de que o protocolo está de fato acontecendo, e não é só uma simulação |

## O que tem "por baixo do capô" (só se você quiser entender)

- **`mcp_math_server.py`** — o Servidor MCP. Expõe as mesmas 4 ferramentas de matemática
  (`add`, `multiply`, `divide`, `square_root`) que você já viu nos Módulos 2 e 3 — só que
  agora com o decorator `@mcp.tool()` em vez de `@tool` do LangChain. Fica "esperando" ser chamado.
- **`agent_with_mcp.py`** — o Agente (Cliente MCP). Liga o servidor acima como um processo
  filho, descobre as ferramentas automaticamente (`tools/list`), e monta um agente que usa
  o LLM da OCI para decidir quais ferramentas chamar (`tools/call`) — igual aos agentes
  anteriores, só que agora as ferramentas vêm de um servidor MCP, não de funções locais.

## Como rodar pelo terminal (opcional, para quem quiser ver de perto)

```bash
cd exercicios/lab-04-mcp-server
pip3 install -r requirements.txt   # precisa de Python 3.10+ (o pacote "mcp" não roda em 3.9)

python3 agent_with_mcp.py "What is 15 multiplied by 8, then divided by 3?"
```

> **Nota para quem está no Mac com o Python padrão (3.9):** este exercício específico
> precisa de Python 3.10 ou mais novo (diferente dos outros labs). Use a VM do projeto
> (que já tem Python 3.10) ou instale um Python mais novo à parte
> (ex: `brew install python@3.12`) e rode `pip3` a partir dele.

## ✅ Saída esperada

```
🔌 Agente (Cliente MCP) conectou ao servidor 'math'
📋 Descoberta automática (tools/list): encontradas 4 ferramentas no servidor MCP

   🔧 add: Add two numbers together. Use for addition operations.
   🔧 multiply: Multiply two numbers together. Use for multiplication operations.
   🔧 divide: Divide the first number by the second. Returns error if dividing by zero.
   🔧 square_root: Calculate the square root of a number.

👤 User: What is 15 multiplied by 8, then divided by 3?
------------------------------------------------------------
🤖 Agent thinks → tools/call: multiply({'a': 15, 'b': 8})  [via MCP]
🔧 Servidor MCP respondeu: 120.0
🤖 Agent thinks → tools/call: divide({'a': 120, 'b': 3})  [via MCP]
🔧 Servidor MCP respondeu: 40.0
🤖 Agent answer: The answer is 40.
============================================================
```

## Perguntas para refletir (sem precisar programar)

1. Compare este console com o console do **Lab 03** (Módulo 3, sem MCP) — o resultado final
   é o mesmo? O que muda é o "como" ou o "o quê"?
2. Releia a Lição 12: "o LLM não percebe diferença nenhuma entre usar uma tool local ou uma
   tool MCP." Você consegue apontar, no console acima, alguma linha que prove isso?
3. Se um segundo agente (por exemplo, um no Claude Desktop) quisesse usar essas mesmas 4
   ferramentas de matemática, o que ele precisaria fazer? (Dica: reveja "Depois do MCP: Dois
   Arquivos Separados" na Lição 12.)

## Nota de versão

Igual à Lição 05: o material do curso usa a API mais nova do LangChain (`create_agent`).
Este ambiente usa `create_tool_calling_agent` + `AgentExecutor` (LangChain 0.3.30) — mesmo
conceito, nome de função diferente. A biblioteca `langchain-mcp-adapters==0.1.0` foi escolhida
por ser a versão compatível com essa versão do LangChain.
