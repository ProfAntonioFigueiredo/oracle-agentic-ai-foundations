# Dashboard — Oracle Agentic AI Foundations

Interface visual (Streamlit) para rodar os exercícios de verdade, ver o
console ao vivo (prova de qual LLM está sendo chamado, ou se é 100%
simulado) e persistir cada execução no Autonomous Database.

## Arquitetura — por que DOIS Pythons

```
Navegador ──► Streamlit (app.py, Python do SISTEMA) ──► subprocess (cada exercício isolado)
                      │                                        │
                      │                                        └─► OCI Generative AI (quando real_llm=True)
                      │
                      └─► subprocess: db_bridge.py → db.py rodando no
                          Python do VENV (~/.venvs/oracle-agentic-db-venv)
                                            │
                                            └─► Autonomous Database (challangeDB, via wallet mTLS)
```

Descobrimos na prática que:

- O **wallet mTLS** do Autonomous DB exige TLS/cifradores modernos. O Python
  do sistema no macOS usa **LibreSSL 2.8.3** (antigo) e falha a conexão com
  `SSLV3_ALERT_UNEXPECTED_MESSAGE` — **não é problema de senha**, é a
  biblioteca SSL. Resolvido usando um Python do Homebrew (OpenSSL 3.x) só
  para o banco.
- O **LangChain 0.3.30** (usado pelos exercícios) não roda no Python novo
  (erro de avaliação de type hints). Por isso os exercícios continuam
  rodando no Python do sistema.

`db_bridge.py` (Python do sistema, sem `oracledb`) chama `db.py` via
subprocess **usando o Python do venv externo**, passando dados em JSON.
Nem o LangChain nem o oracledb precisam coexistir no mesmo interpretador.

- **`app.py`** — UI: seleção do exercício, botão Executar, console ao vivo, histórico
- **`runner.py`** — registro dos exercícios + execução como subprocess com streaming linha a linha
- **`db.py`** — persistência (tabela `AGENT_EXECUTIONS`) via `python-oracledb`, roda só no venv externo
- **`db_bridge.py`** — chamado pelo `app.py`; delega para `db.py` via subprocess no venv externo

## Setup local

```bash
cd exercicios/dashboard
pip3 install -r requirements.txt        # Python do sistema: streamlit, oci, langchain-oci...

# venv externo, só para o banco (fora do repo e fora de pastas sincronizadas com iCloud!)
python3 -m venv ~/.venvs/oracle-agentic-db-venv
~/.venvs/oracle-agentic-db-venv/bin/pip install oracledb python-dotenv

cp .env.example .env   # depois edite com a senha real do DB_PASSWORD
python3 -m streamlit run app.py
```

Abra `http://localhost:8501`.

> Se o seu Python do sistema também tiver OpenSSL moderno (Linux normalmente
> tem), pode simplificar e usar `db.py` diretamente — o `db_bridge.py` só
> existe por causa dessa limitação específica do macOS.

## Wallet do banco

O wallet **não fica dentro do repositório** (segurança). Extraia-o para
fora do projeto e aponte `WALLET_LOCATION` no `.env`:

```bash
mkdir -p ~/.oracle_wallets/challangeDB
unzip ~/.oci/Wallet_challangeDB.zip -d ~/.oracle_wallets/challangeDB
```

## O que o dashboard mostra

1. **Qual LLM está configurado** (sidebar): profile OCI, modelo, endpoint, compartment
2. **🔴 vs 🎭** em cada exercício — deixa explícito se aquela execução faz uma chamada real de LLM ou é 100% simulada
3. **Console ao vivo** — o mesmo trace verbose que aparece no terminal (tool calls, raciocínio do agente), só que na tela
4. **Histórico** — tabela lida direto do Autonomous Database, provando que a persistência funciona de verdade
5. **Aba "🎓 Assistente de Estudo (RAG)"** — pergunta estilo practice exam,
   respondida com base em todo o conteúdo já indexado do webapp/labs, com
   referências. Ver [`rag/README.md`](rag/README.md).
