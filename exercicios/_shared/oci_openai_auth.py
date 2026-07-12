"""
Ponte de autenticação: assina requisições HTTP (httpx) com as credenciais
IAM da OCI (~/.oci/config, profile FIAP — as mesmas que os Labs 1-4 usam),
pra falar com o endpoint compatível com OpenAI do OCI Generative AI Service:

  https://inference.generativeai.<região>.oci.oraclecloud.com/openai/v1

Isso existe porque esse endpoint aceita dois métodos de autenticação:
  1. Uma "Generative AI API Key" simples (Bearer token) — não disponível
     neste tenancy ainda (limite de quota zerado, precisa pedido pra Oracle).
  2. Autenticação IAM padrão da OCI (assinatura de requisição) — é o que
     este arquivo implementa, usando só `oci.signer.Signer` (SDK oficial,
     já instalado, mesmo usado por `exercicios/_shared/oci_client.py`).

Não usa nenhum pacote de terceiros não verificado.
"""
from __future__ import annotations

import httpx
import oci


def _build_signer(profile_name: str = "FIAP") -> oci.signer.Signer:
    config = oci.config.from_file(profile_name=profile_name)
    return oci.signer.Signer(
        tenancy=config["tenancy"],
        user=config["user"],
        fingerprint=config["fingerprint"],
        private_key_file_location=config.get("key_file"),
        pass_phrase=oci.config.get_config_value_or_default(config, "pass_phrase"),
    )


class _SignableRequest:
    """Adapta um httpx.Request pra parecer um requests.PreparedRequest,
    que é o que oci.signer.Signer espera (.method, .url, .path_url, .headers, .body)."""

    def __init__(self, request: httpx.Request):
        self.method = request.method
        self.url = str(request.url)
        query = request.url.query.decode() if isinstance(request.url.query, bytes) else request.url.query
        self.path_url = request.url.path + (f"?{query}" if query else "")
        self.headers = dict(request.headers)
        self.body = request.content if request.method in ("POST", "PUT", "PATCH") else None


class OciSignerAuth(httpx.Auth):
    """httpx.Auth que assina cada requisição com as credenciais IAM da OCI."""

    def __init__(self, profile_name: str = "FIAP"):
        self._signer = _build_signer(profile_name)

    def auth_flow(self, request: httpx.Request):
        shim = _SignableRequest(request)
        self._signer.do_request_sign(shim)
        for key, value in shim.headers.items():
            request.headers[key] = value
        yield request
