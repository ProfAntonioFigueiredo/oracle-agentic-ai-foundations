# Cenário "Container / Aplicação Hospedada" — Lição 26

Este é o terceiro cenário do Lab 06: em vez de rodar um script local
(`01_first_agent_local.py`) ou consumir a API direto do seu terminal
(`02_agent_with_tools.py`), aqui o agente vira um **serviço HTTP
empacotado** — pronto pra ser hospedado pela própria OCI.

**Testado nesta sessão** (localmente, sem Docker — direto com `uvicorn`):
`/health` e `/chat` respondendo corretamente, com uma chamada real ao
`openai.gpt-5.5` via `opc-compartment-id` + assinatura IAM.
**Não testado**: o build da imagem Docker (Docker Desktop não estava
rodando neste ambiente) e o deploy real na OCI — isso fica pra você,
seguindo o passo a passo abaixo, quando quiser ir até o fim.

## Os 6 passos da Lição 26

| # | Passo | O que fazer aqui |
|---|---|---|
| 1 | **Build** | `main.py` — já pronto, testado localmente |
| 2 | **Package** | `Dockerfile` — já pronto, não testado (precisa de Docker rodando) |
| 3 | **Upload** | Comandos abaixo — envia a imagem pro OCIR |
| 4 | **Configure** | Console OCI → Generative AI → Applications → Create |
| 5 | **Deploy** | Selecionar a imagem no console |
| 6 | **Invoke** | Chamar o endpoint HTTP que a OCI provisiona |

## 1-2. Build + Package (rode você mesmo)

```bash
cd exercicios/lab-06-oci-enterprise-agents/containerized_app

# Testar sem Docker primeiro (mais rápido pra iterar):
pip install -r requirements.txt
OCI_AUTH_PROFILE=AntonioFigueiredoOracle OCI_REGION=us-ashburn-1 \
OCI_COMPARTMENT_ID=ocid1.compartment.oc1..aaaaaaaaq6mmciz52ze6r3puxa6vtt6qo6oudymgbyzvmkypj5uaz5qq5k6q \
OCI_GENAI_MODEL_ID=openai.gpt-5.5 \
uvicorn main:app --reload

curl -X POST localhost:8000/chat -H "Content-Type: application/json" \
  -d '{"question": "Explain what an AI agent is in one paragraph."}'

# Com Docker (precisa do Docker Desktop rodando):
docker build -t lab06-agent:latest .
docker run -p 8000:8000 \
  -v ~/.oci:/root/.oci:ro \
  -e OCI_AUTH_PROFILE=AntonioFigueiredoOracle \
  -e OCI_REGION=us-ashburn-1 \
  -e OCI_COMPARTMENT_ID=ocid1.compartment.oc1..aaaaaaaaq6mmciz52ze6r3puxa6vtt6qo6oudymgbyzvmkypj5uaz5qq5k6q \
  -e OCI_GENAI_MODEL_ID=openai.gpt-5.5 \
  lab06-agent:latest
```

⚠️ Montar `~/.oci` como volume (`-v ~/.oci:/root/.oci:ro`) é só pra testar
localmente. **Nunca** copie sua chave privada pra dentro da imagem
(`COPY ~/.oci ...` no Dockerfile) — ela ficaria embutida na imagem e
vazaria pra qualquer lugar que a imagem for parar. Em produção real na
OCI, o certo é usar **Resource Principal** (a aplicação hospedada se
autentica sozinha, sem chave nenhuma) em vez do profile IAM.

## 3. Upload — enviar pro OCI Container Registry (OCIR)

```bash
# Formato do repositório: <região-key>.ocir.io/<namespace>/<repo>:<tag>
docker tag lab06-agent:latest gru.ocir.io/gryhdhnnkolw/lab06-agent:latest

# Login (usa um auth token gerado no console, em Identity → Auth Tokens)
docker login gru.ocir.io -u 'gryhdhnnkolw/<seu-usuario-oci>'

docker push gru.ocir.io/gryhdhnnkolw/lab06-agent:latest
```

## 4-5. Configure + Deploy — criar a Generative AI Application

No console OCI: **Generative AI → Enterprise AI Agents → Applications →
Create Application**. Aponte pra imagem que você acabou de subir
(`gru.ocir.io/gryhdhnnkolw/lab06-agent:latest`), escolha o compartment
(`antonio_figueiredo`), configure escala e rede, e conceda à aplicação
uma política de Resource Principal equivalente a:

```
allow any-user to use generative-ai-family in compartment antonio_figueiredo
  where ALL { request.principal.type = 'genaiapplication' }
```

## 6. Invoke

A OCI provisiona um endpoint HTTPS público (ou privado, se você configurou
rede privada). Chame exatamente como chamou localmente:

```bash
curl -X POST https://<seu-endpoint>.generativeaiapp.oci.oraclecloud.com/chat \
  -H "Content-Type: application/json" \
  -d '{"question": "Where is my order ORD-001?"}'
```

## Reflexão

1. Compare este cenário com `01_first_agent_local.py`. O que muda pro
   *usuário* do agente (quem chama `/chat`)? E o que muda pra *você* (quem
   mantém o serviço rodando)?
2. Por que montar `~/.oci` como volume é aceitável pra testar localmente,
   mas seria um erro grave dentro da imagem publicada no OCIR?
3. O `Dockerfile` lê a porta de `$PORT` em vez de fixar `8000` direto no
   `CMD`. Por que isso importa quando a OCI (ou qualquer PaaS) hospeda o
   container?
