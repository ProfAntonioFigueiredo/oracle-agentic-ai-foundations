# HOWTO — Consultar as execuções gravadas no Autonomous Database

A tabela `AGENT_EXECUTIONS` (schema `ADMIN`, banco `challangeDB`) guarda uma
linha por execução de exercício feita pelo dashboard: qual exercício, qual
modelo, input/output/trace completos, se deu certo e quanto tempo levou.

## Opção 1 — Mais rápida: usar o `db.py` já pronto (sem instalar nada)

Do próprio dashboard (Mac ou VM), com a venv que já tem `oracledb` e o
`.env` configurado:

```bash
cd exercicios/dashboard

# Últimas 25 execuções, em JSON
python3 db.py fetch_recent 25

# Só as últimas 5
python3 db.py fetch_recent 5
```

Na VM (`VM-LAB03-VALIDATE`), o comando equivalente é:

```bash
cd ~/app/exercicios/dashboard
~/app/venv/bin/python db.py fetch_recent 25
```

## Opção 2 — SQL de verdade, via Database Actions (navegador, sem wallet)

1. OCI Console → Autonomous Database `challangeDB` → **Database Actions** → **SQL**.
2. Login: usuário `ADMIN` + a senha do wallet.
3. Cole e rode as queries da seção "Queries úteis" abaixo.

Vantagem: não precisa do wallet nem de instalar cliente nenhum, só o navegador.

## Opção 3 — SQL*Plus / SQLcl com o wallet (linha de comando)

Se tiver o SQLcl ou `sqlplus` instalado e o wallet extraído localmente:

```bash
export TNS_ADMIN=/caminho/para/o/wallet/extraido   # ex: ~/.oracle_wallets/challangeDB
sql ADMIN@challangedb_medium
# ou: sqlplus ADMIN@challangedb_medium
```

Vai pedir a senha do `ADMIN` interativamente.

## Opção 4 — Python direto (fora do db.py), útil pra script próprio

```python
import oracledb

conn = oracledb.connect(
    user="ADMIN",
    password="<senha>",
    dsn="challangedb_medium",
    config_dir="/caminho/para/o/wallet",
    wallet_location="/caminho/para/o/wallet",
    wallet_password="<senha>",
)
with conn.cursor() as cur:
    cur.execute("SELECT id, exercise_name, success, duration_ms, created_at "
                "FROM AGENT_EXECUTIONS ORDER BY id DESC FETCH FIRST 10 ROWS ONLY")
    for row in cur:
        print(row)
```

## Queries úteis

```sql
-- Últimas execuções (mais recentes primeiro)
SELECT id, exercise_name, model_id, success, duration_ms, created_at
FROM AGENT_EXECUTIONS
ORDER BY id DESC
FETCH FIRST 25 ROWS ONLY;

-- Quantas execuções por exercício
SELECT exercise_name, COUNT(*) AS total, SUM(success) AS sucessos
FROM AGENT_EXECUTIONS
GROUP BY exercise_name
ORDER BY total DESC;

-- Taxa de sucesso e duração média por exercício
SELECT exercise_name,
       ROUND(AVG(success) * 100, 1) AS taxa_sucesso_pct,
       ROUND(AVG(duration_ms))      AS duracao_media_ms
FROM AGENT_EXECUTIONS
GROUP BY exercise_name
ORDER BY duracao_media_ms DESC;

-- Ver o trace completo (CLOB) de uma execução específica
SELECT trace_text FROM AGENT_EXECUTIONS WHERE id = 1;

-- Execuções que falharam
SELECT id, exercise_name, input_text, created_at
FROM AGENT_EXECUTIONS
WHERE success = 0
ORDER BY id DESC;

-- Execuções nas últimas 24 horas
SELECT id, exercise_name, created_at
FROM AGENT_EXECUTIONS
WHERE created_at >= SYSTIMESTAMP - INTERVAL '24' HOUR
ORDER BY created_at DESC;
```

## Onde estão as credenciais

- **Wallet:** fora do repositório (copyright/segurança). Na VM está em
  `~/.oracle_wallets/challangeDB`; no Mac, aponte `WALLET_LOCATION` no
  `.env` para onde você extraiu `Wallet_challangeDB.zip`.
- **Senha:** no `.env` de cada máquina (`exercicios/dashboard/.env`,
  ignorado pelo git) — nunca commitada.
