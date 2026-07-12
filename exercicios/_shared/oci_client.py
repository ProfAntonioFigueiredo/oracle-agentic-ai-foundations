"""
Helper compartilhado para conectar os exercícios ao OCI Generative AI Service.

Suporta dois modos de autenticação:
  - API_KEY (default no seu Mac): usa ~/.oci/config com um profile
  - INSTANCE_PRINCIPAL (usado na VM): a própria VM se autentica como si mesma
    via IAM, sem nenhuma chave de API — escopado por um Dynamic Group +
    Policy que só permite usar o Generative AI Service.

Variáveis de ambiente (todas opcionais — têm default sensato):
  OCI_AUTH_TYPE         "API_KEY" (default) ou "INSTANCE_PRINCIPAL"
  OCI_AUTH_PROFILE      profile do ~/.oci/config a usar (default: "FIAP") — só para API_KEY
  OCI_COMPARTMENT_ID    OCID do compartment (default: tenancy do profile — usa o root compartment)
  OCI_GENAI_ENDPOINT    endpoint do serviço (default: resolvido a partir da região)
  OCI_GENAI_MODEL_ID    model id do OCI Generative AI (default: cohere.command-r-08-2024)
  OCI_REGION            região (só necessário com INSTANCE_PRINCIPAL se não detectar sozinho)

Tenancy padrão: profantoniofigueiredo (profile FIAP, região sa-saopaulo-1) —
mesmo tenancy que hospeda a VM-LAB03-VALIDATE e o Autonomous DB challangeDB,
para manter VM + banco + LLM no mesmo lugar. Modelo default: Cohere
(cohere.command-r-08-2024), sem custo extra.

Opção B — tenancy corporativa (modelos OpenAI reais, ex: openai.gpt-5.5):
defina OCI_AUTH_PROFILE=AntonioFigueiredoOracle, OCI_REGION=us-ashburn-1,
OCI_COMPARTMENT_ID=<compartment antonio_figueiredo> e
OCI_GENAI_MODEL_ID=openai.gpt-5.5. Infraestrutura (VM/banco/bucket)
continua 100% na FIAP — isso só troca QUEM responde pelo LLM.

Quando `OCI_GENAI_MODEL_ID` começa com "openai." (detectado
automaticamente por `get_chat_model()`):
  - Usa `langchain_openai.ChatOpenAI` (não `langchain_oci.ChatOCIGenAI`)
    apontado pro endpoint compatível com OpenAI da OCI, autenticado com a
    mesma assinatura IAM (via `_shared/oci_openai_auth.py`). Motivo: testado
    e `ChatOCIGenAI` gera um tool_call_id maior que o limite de 64
    caracteres da API da OpenAI, quebrando qualquer agente com tools no
    segundo turno da conversa.
  - Usa `max_completion_tokens` em vez de `max_tokens`, e não define
    `temperature` custom (alguns desses modelos só aceitam o default) —
    tudo isso já é tratado automaticamente, não precisa passar nada extra.
  - `chat_oci_raw()` aplica um piso de 500 tokens pra evitar respostas
    vazias (modelos de raciocínio às vezes gastam o orçamento de tokens só
    "pensando" antes do texto visível).
"""
from __future__ import annotations

import os

import oci

# Endpoints conhecidos do OCI Generative AI Service por região.
# https://docs.oracle.com/en-us/iaas/Content/generative-ai/pretrained-models.htm
OCI_GENAI_ENDPOINTS = {
    "us-chicago-1": "https://inference.generativeai.us-chicago-1.oci.oraclecloud.com",
    "us-ashburn-1": "https://inference.generativeai.us-ashburn-1.oci.oraclecloud.com",
    "eu-frankfurt-1": "https://inference.generativeai.eu-frankfurt-1.oci.oraclecloud.com",
    "uk-london-1": "https://inference.generativeai.uk-london-1.oci.oraclecloud.com",
    "ap-osaka-1": "https://inference.generativeai.ap-osaka-1.oci.oraclecloud.com",
    "sa-saopaulo-1": "https://inference.generativeai.sa-saopaulo-1.oci.oraclecloud.com",
}

DEFAULT_MODEL_ID = "cohere.command-r-08-2024"


def _instance_principal_signer():
    return oci.auth.signers.InstancePrincipalsSecurityTokenSigner()


def _imds_compartment_id():
    """Consulta o Instance Metadata Service da própria VM pelo compartmentId.

    InstancePrincipalsSecurityTokenSigner não expõe um dict `.claims` nesta
    versão do SDK oci — o jeito documentado de resolver o compartment_id da
    VM é ler o IMDS local (sem credenciais, só acessível de dentro da VM).
    """
    import urllib.request

    req = urllib.request.Request(
        "http://169.254.169.254/opc/v2/instance/",
        headers={"Authorization": "Bearer Oracle"},
    )
    with urllib.request.urlopen(req, timeout=3) as resp:
        import json
        return json.load(resp).get("compartmentId")


def load_oci_settings(profile=None, model_id=None, compartment_id=None, region=None):
    """Resolve auth_type, compartment_id, endpoint e model_id.

    Passar `profile` explicitamente força auth_type=API_KEY com esse
    profile, ignorando `OCI_AUTH_TYPE=INSTANCE_PRINCIPAL` do ambiente —
    é assim que chamadas para uma tenancy específica (ex: a corporativa,
    via profile "AntonioFigueiredoOracle") funcionam mesmo rodando numa
    VM cujo processo principal usa Instance Principal por padrão (caso do
    servidor FIAP, onde o dashboard roda com OCI_AUTH_TYPE=INSTANCE_PRINCIPAL
    mas o Lab 06 e o Assistente RAG precisam da tenancy corporativa).
    """
    auth_type = "API_KEY" if profile else os.environ.get("OCI_AUTH_TYPE", "API_KEY").upper()
    model_id = model_id or os.environ.get("OCI_GENAI_MODEL_ID", DEFAULT_MODEL_ID)

    if auth_type == "INSTANCE_PRINCIPAL":
        signer = _instance_principal_signer()
        region = region or os.environ.get("OCI_REGION") or signer.region
        compartment_id = compartment_id or os.environ.get("OCI_COMPARTMENT_ID") or _imds_compartment_id()
        if not compartment_id:
            raise RuntimeError(
                "INSTANCE_PRINCIPAL: não consegui resolver o compartment_id automaticamente. "
                "Defina OCI_COMPARTMENT_ID explicitamente."
            )
        endpoint = os.environ.get("OCI_GENAI_ENDPOINT") or OCI_GENAI_ENDPOINTS.get(region)
        if not endpoint:
            raise RuntimeError(f"Região '{region}' sem endpoint de Generative AI conhecido. Defina OCI_GENAI_ENDPOINT.")
        return {
            "auth_type": "INSTANCE_PRINCIPAL",
            "profile": "instance-principal",
            "signer": signer,
            "compartment_id": compartment_id,
            "endpoint": endpoint,
            "model_id": model_id,
        }

    # --- API_KEY (default, usado localmente no Mac) ---
    profile = profile or os.environ.get("OCI_AUTH_PROFILE", "FIAP")
    config = oci.config.from_file(profile_name=profile)
    oci.config.validate_config(config)

    compartment_id = compartment_id or os.environ.get("OCI_COMPARTMENT_ID") or config.get("compartment_id") or config["tenancy"]

    endpoint = os.environ.get("OCI_GENAI_ENDPOINT")
    if not endpoint:
        region = region or config.get("region")
        endpoint = OCI_GENAI_ENDPOINTS.get(region)
        if not endpoint:
            raise RuntimeError(
                f"Região '{region}' do profile '{profile}' não tem um endpoint de "
                f"Generative AI conhecido. Regiões suportadas: {list(OCI_GENAI_ENDPOINTS)}. "
                f"Defina OCI_GENAI_ENDPOINT manualmente ou troque de profile com OCI_AUTH_PROFILE."
            )

    return {
        "auth_type": "API_KEY",
        "profile": profile,
        "config": config,
        "compartment_id": compartment_id,
        "endpoint": endpoint,
        "model_id": model_id,
    }


def _get_chat_model_openai(settings, **model_kwargs):
    """Modelos OpenAI hospedados na OCI (ex: openai.gpt-5.5) via
    langchain_openai.ChatOpenAI, apontado pro endpoint compatível com
    OpenAI da OCI, autenticado com a mesma assinatura IAM de sempre.

    Por quê não `langchain_oci.ChatOCIGenAI` aqui: testado e encontrado um
    bug de compatibilidade real — ele gera um tool_call_id maior que o
    limite de 64 caracteres da API da OpenAI ("string too long"), quebrando
    qualquer agente com tools no segundo turno da conversa. ChatOpenAI é a
    integração "nativa" da OpenAI no LangChain — não tem esse problema.
    """
    import httpx
    from langchain_openai import ChatOpenAI
    from oci_openai_auth import OciSignerAuth

    region = os.environ.get("OCI_REGION") or "sa-saopaulo-1"
    base_url = f"https://inference.generativeai.{region}.oci.oraclecloud.com/openai/v1"
    profile = settings["profile"]

    # Modelos OpenAI hospedados na OCI usam max_completion_tokens, não
    # max_tokens (aceita os dois nomes aqui, pra manter compatibilidade com
    # quem já chama get_chat_model(max_tokens=...) nos labs existentes).
    # Piso de 500: modelos de raciocínio gastam parte do orçamento
    # "pensando" antes de responder — com limite baixo a resposta pode sair vazia.
    requested = model_kwargs.pop("max_completion_tokens", None) or model_kwargs.pop("max_tokens", 600)
    max_completion_tokens = max(requested, 500)

    return ChatOpenAI(
        model=settings["model_id"],
        base_url=base_url,
        api_key="oci-iam-signed",  # não usado — a auth real é a assinatura IAM abaixo
        default_headers={"compartmentId": settings["compartment_id"]},
        http_client=httpx.Client(auth=OciSignerAuth(profile), timeout=60),
        http_async_client=httpx.AsyncClient(auth=OciSignerAuth(profile), timeout=60),
        max_completion_tokens=max_completion_tokens,
        **model_kwargs,
    )


def get_chat_model(**model_kwargs):
    """
    Retorna um chat model do LangChain já configurado — pronto para usar em
    create_tool_calling_agent, etc. Funciona com API_KEY ou INSTANCE_PRINCIPAL.
    """
    from langchain_oci import ChatOCIGenAI

    settings = load_oci_settings()
    provider = settings["model_id"].split(".")[0]  # ex: "cohere", "meta", "google", "openai", "xai"

    if provider == "openai":
        return _get_chat_model_openai(settings, **model_kwargs)

    default_kwargs = {"temperature": 0, "max_tokens": 600}
    kwargs = dict(
        model_id=settings["model_id"],
        service_endpoint=settings["endpoint"],
        compartment_id=settings["compartment_id"],
        provider=provider,
        model_kwargs={**default_kwargs, **model_kwargs},
    )
    if settings["auth_type"] == "INSTANCE_PRINCIPAL":
        kwargs["auth_type"] = "INSTANCE_PRINCIPAL"
    else:
        kwargs["auth_profile"] = settings["profile"]

    return ChatOCIGenAI(**kwargs)


def get_inference_client(profile=None, model_id=None, compartment_id=None, region=None):
    """Retorna o cliente raw do SDK oci (GenerativeAiInferenceClient) + settings resolvidos."""
    from oci.generative_ai_inference import GenerativeAiInferenceClient

    settings = load_oci_settings(profile=profile, model_id=model_id, compartment_id=compartment_id, region=region)
    if settings["auth_type"] == "INSTANCE_PRINCIPAL":
        client = GenerativeAiInferenceClient(
            config={},
            signer=settings["signer"],
            service_endpoint=settings["endpoint"],
        )
    else:
        client = GenerativeAiInferenceClient(
            config=settings["config"],
            service_endpoint=settings["endpoint"],
        )
    return client, settings


def chat_oci_raw(
    prompt: str,
    model_id: str | None = None,
    max_tokens: int = 500,
    temperature: float = 0.2,
    profile: str | None = None,
    compartment_id: str | None = None,
    region: str | None = None,
) -> str:
    """
    Chamada simples de chat usando o SDK oci puro (sem LangChain) — útil
    para os labs que só precisam de uma resposta de texto, sem tool calling.

    `profile`/`compartment_id`/`region` permitem apontar para uma tenancy
    específica (ex: a corporativa) independente do que estiver configurado
    no ambiente do processo — ver `load_oci_settings()`.
    """
    from oci.generative_ai_inference.models import (
        ChatDetails,
        CohereChatRequest,
        GenericChatRequest,
        OnDemandServingMode,
        TextContent,
        UserMessage,
    )

    client, settings = get_inference_client(profile=profile, model_id=model_id, compartment_id=compartment_id, region=region)
    chosen_model = model_id or settings["model_id"]
    provider = chosen_model.split(".")[0]

    if provider == "cohere":
        chat_request = CohereChatRequest(
            message=prompt,
            max_tokens=max_tokens,
            temperature=temperature,
        )
    elif provider == "openai":
        # Modelos OpenAI hospedados na OCI usam max_completion_tokens, não
        # max_tokens (a API recusa com "Unsupported parameter" se usar o
        # nome errado). Também não aceitam o parâmetro temperature custom
        # em alguns modelos de raciocínio — por isso fica de fora aqui.
        # Piso mínimo de 500: modelos de raciocínio às vezes gastam boa
        # parte do orçamento de tokens "pensando" antes de responder — com
        # um limite baixo (ex: 200), a resposta visível pode sair vazia.
        chat_request = GenericChatRequest(
            api_format="GENERIC",
            messages=[UserMessage(content=[TextContent(text=prompt)])],
            max_completion_tokens=max(max_tokens, 500),
        )
    else:
        chat_request = GenericChatRequest(
            api_format="GENERIC",
            messages=[UserMessage(content=[TextContent(text=prompt)])],
            max_tokens=max_tokens,
            temperature=temperature,
        )
    chat_details = ChatDetails(
        compartment_id=settings["compartment_id"],
        serving_mode=OnDemandServingMode(model_id=chosen_model),
        chat_request=chat_request,
    )
    response = client.chat(chat_details)
    if provider == "cohere":
        return response.data.chat_response.text or ""
    choices = response.data.chat_response.choices
    return choices[0].message.content[0].text if choices else ""


def get_oci_openai_client(profile: str, region: str, compartment_id: str):
    """
    Cliente `openai.OpenAI` apontado pro endpoint compatível com OpenAI da
    OCI, autenticado via assinatura IAM (mesma ponte usada por
    `_get_chat_model_openai` e pelo Lab 06) — usado por `embed_texts()`
    porque a API nativa de embeddings (`GenerativeAiInferenceClient.embed_text`)
    não encontrou os modelos Cohere de embedding on-demand (404) nem na
    tenancy FIAP nem na corporativa; via endpoint OpenAI-compatible,
    `openai.text-embedding-3-small`/`-large` funcionam normalmente.
    """
    import httpx
    from openai import OpenAI
    from oci_openai_auth import OciSignerAuth

    return OpenAI(
        base_url=f"https://inference.generativeai.{region}.oci.oraclecloud.com/openai/v1",
        api_key="oci-iam-signed",  # não usado — a auth real é a assinatura IAM abaixo
        default_headers={"compartmentId": compartment_id},
        http_client=httpx.Client(auth=OciSignerAuth(profile), timeout=60),
    )


def embed_texts(
    texts: list[str],
    profile: str,
    region: str,
    compartment_id: str,
    model_id: str = "openai.text-embedding-3-small",
    batch_size: int = 96,
) -> list[list[float]]:
    """
    Gera embeddings para uma lista de textos via o endpoint OpenAI-compatible
    da OCI. Batches de `batch_size` pra não estourar limites de payload.
    """
    client = get_oci_openai_client(profile=profile, region=region, compartment_id=compartment_id)
    vectors: list[list[float]] = []
    for i in range(0, len(texts), batch_size):
        batch = texts[i : i + batch_size]
        resp = client.embeddings.create(model=model_id, input=batch)
        vectors.extend(item.embedding for item in resp.data)
    return vectors


if __name__ == "__main__":
    settings = load_oci_settings()
    print("Auth type:", settings["auth_type"])
    print("Profile:", settings["profile"])
    print("Endpoint:", settings["endpoint"])
    print("Model ID:", settings["model_id"])
    print("Compartment:", settings["compartment_id"][:25] + "...")
    print()
    print("Teste de chamada raw:")
    print(chat_oci_raw("Diga 'OCI Generative AI funcionando!' e nada mais."))
