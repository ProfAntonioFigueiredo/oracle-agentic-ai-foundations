"""
Lab 06 · Helper compartilhado — monta um client `openai.OpenAI` apontado
pro endpoint compatível com OpenAI do OCI Generative AI Service, pronto
pra usar `client.responses.create(...)` (a OCI Responses API da Lição 24).

Reaproveita a mesma ponte de autenticação IAM do Lab 05
(`exercicios/_shared/oci_openai_auth.py` — `oci.signer.Signer` assinando
via httpx, sem depender da feature de "API Key" simples, que esbarra em
limite de quota zerado na tenancy do workshop).

Variáveis de ambiente (default = tenancy corporativa, onde os modelos
OpenAI reais funcionam de verdade — ver README.md deste lab):
  OCI_AUTH_PROFILE      profile do ~/.oci/config (default: "AntonioFigueiredoOracle")
  OCI_REGION            região OCI (default: "us-ashburn-1")
  OCI_COMPARTMENT_ID    compartment OCID (default: compartment antonio_figueiredo)
  OCI_GENAI_MODEL_ID    modelo (default: "openai.gpt-5.5")
"""
from __future__ import annotations

import os
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "_shared"))

DEFAULT_COMPARTMENT_ID = "ocid1.compartment.oc1..aaaaaaaaq6mmciz52ze6r3puxa6vtt6qo6oudymgbyzvmkypj5uaz5qq5k6q"


def get_model_id() -> str:
    return os.environ.get("OCI_GENAI_MODEL_ID", "openai.gpt-5.5")


def get_responses_client():
    """Client openai.OpenAI pronto pra `client.responses.create(...)`,
    autenticado via assinatura IAM (Method 2 da Lição 25 — produção)."""
    import httpx
    from openai import OpenAI

    from oci_openai_auth import OciSignerAuth

    profile = os.environ.get("OCI_AUTH_PROFILE", "AntonioFigueiredoOracle")
    region = os.environ.get("OCI_REGION", "us-ashburn-1")
    compartment_id = os.environ.get("OCI_COMPARTMENT_ID", DEFAULT_COMPARTMENT_ID)

    return OpenAI(
        base_url=f"https://inference.generativeai.{region}.oci.oraclecloud.com/openai/v1",
        api_key="oci-iam-signed",  # não usado de fato — a auth real é a assinatura IAM
        default_headers={
            # A Responses API espera o compartment neste header (diferente
            # do "compartmentId" usado pela Chat Completions API — testado
            # e confirmado). A Lição 25 ensina o header "OpenAI-Project"
            # (junto de uma API Key simples); com assinatura IAM,
            # "opc-compartment-id" é o que funciona, sem precisar de Project ID.
            "opc-compartment-id": compartment_id,
        },
        http_client=httpx.Client(auth=OciSignerAuth(profile), timeout=60),
    )
