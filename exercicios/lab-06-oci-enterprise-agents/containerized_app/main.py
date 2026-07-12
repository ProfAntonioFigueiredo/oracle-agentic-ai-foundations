"""
Lab 06 · Cenário "container/aplicação hospedada" — Lição 26 (Deploy and Scale)

Empacota o agente como um serviço HTTP (FastAPI) — o "Build" e "Package"
dos 6 passos da Lição 26. Isso é o que vira uma imagem Docker, sobe pro
OCIR, e roda como uma OCI Generative AI Application (endpoint hospedado,
com auto-scaling, rede e auth cuidados pela OCI — não mais por você).

Diferente de `01_first_agent_local.py`/`02_agent_with_tools.py` (que você
roda direto no seu terminal), este arquivo é feito pra rodar DENTRO de um
container, servindo requisições HTTP — é o cenário "aplicação" da Lição 26,
não o cenário "consumo direto de API".

Autenticação dentro do container: em produção real na OCI, o jeito certo
é **Resource Principal** (a própria aplicação hospedada se autentica sozinha,
sem chave nenhuma — mesma ideia do INSTANCE_PRINCIPAL que os labs 1-4 usam
pra VM, ver `exercicios/_shared/oci_client.py`). Pra rodar este container
localmente (`docker run`) antes de ter certeza que quer implantar de
verdade, montamos seu `~/.oci` como volume — ver README.md.
"""
import os

from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="Lab 06 — Agente OCI Enterprise AI (containerizado)")


class ChatRequest(BaseModel):
    question: str


class ChatResponse(BaseModel):
    answer: str
    model: str


def _get_client():
    """Mesma ponte de autenticação do resto do Lab 06 — copiada aqui (em
    vez de importada) porque uma imagem de container deve ser
    autossuficiente, sem depender de arquivos fora do seu build context."""
    import httpx
    import oci
    from openai import OpenAI

    profile = os.environ.get("OCI_AUTH_PROFILE", "DEFAULT")
    region = os.environ.get("OCI_REGION", "us-ashburn-1")
    compartment_id = os.environ["OCI_COMPARTMENT_ID"]  # obrigatório dentro do container

    config = oci.config.from_file(profile_name=profile)
    signer = oci.signer.Signer(
        tenancy=config["tenancy"],
        user=config["user"],
        fingerprint=config["fingerprint"],
        private_key_file_location=config.get("key_file"),
    )

    class _SignableRequest:
        def __init__(self, request):
            self.method = request.method
            self.url = str(request.url)
            query = request.url.query.decode() if isinstance(request.url.query, bytes) else request.url.query
            self.path_url = request.url.path + (f"?{query}" if query else "")
            self.headers = dict(request.headers)
            self.body = request.content if request.method in ("POST", "PUT", "PATCH") else None

    class _OciAuth(httpx.Auth):
        def auth_flow(self, request):
            shim = _SignableRequest(request)
            signer.do_request_sign(shim)
            for k, v in shim.headers.items():
                request.headers[k] = v
            yield request

    return OpenAI(
        base_url=f"https://inference.generativeai.{region}.oci.oraclecloud.com/openai/v1",
        api_key="oci-iam-signed",
        default_headers={"opc-compartment-id": compartment_id},
        http_client=httpx.Client(auth=_OciAuth(), timeout=60),
    )


@app.get("/health")
def health():
    """A OCI (ou qualquer load balancer) usa isso pra saber se o container está de pé."""
    return {"status": "ok"}


@app.post("/chat", response_model=ChatResponse)
def chat(req: ChatRequest):
    model = os.environ.get("OCI_GENAI_MODEL_ID", "openai.gpt-5.5")
    client = _get_client()
    response = client.responses.create(model=model, input=req.question)
    return ChatResponse(answer=response.output_text, model=model)


# 🔧 TENTE VOCÊ MESMO:
#   1. Rode localmente sem Docker primeiro: `pip install fastapi uvicorn`
#      e `uvicorn main:app --reload`, depois `curl -X POST localhost:8000/chat
#      -d '{"question": "Explain what an AI agent is"}' -H "Content-Type: application/json"`.
#   2. Adicione as tools do `02_agent_with_tools.py` aqui dentro — é o
#      MESMO agente, só que agora atrás de um endpoint HTTP.
#   3. Veja o README.md desta pasta pro passo a passo de containerizar e
#      (se você decidir) implantar de verdade na OCI.
