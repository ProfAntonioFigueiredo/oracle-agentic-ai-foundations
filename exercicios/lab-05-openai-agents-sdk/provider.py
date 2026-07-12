"""
Escolhe QUEM responde pelo Agent: a OpenAI de verdade, ou o Generative AI
Service da OCI (via endpoint compatível com OpenAI + assinatura IAM,
ver _shared/oci_openai_auth.py) — sem precisar mudar o resto do código do
agente.

Por quê: o material oficial do curso usa a OpenAI de verdade
(model="gpt-4.1", etc.). Este projeto suporta DOIS jeitos de rodar via OCI,
selecionados por `OCI_GENAI_MODEL_ID`:

  - Um modelo OpenAI de verdade (ex: "openai.gpt-5.5"), hospedado no
    Generative AI Service de uma tenancy com acesso a esses modelos (ex:
    conta corporativa). Não precisa de nenhuma gambiarra — `instructions=`
    funciona normal, response API de turno único também funciona.
  - Um modelo de terceiros (ex: "meta.llama-3.3-70b-instruct", disponível
    de graça em qualquer tenancy OCI) — precisa do workaround descrito
    abaixo pra tool calling.

Variáveis de ambiente (todas com default sensato):
  LLM_PROVIDER          "oci" (default) ou "openai"
  OCI_AUTH_PROFILE      profile do ~/.oci/config (default: "FIAP")
  OCI_REGION            região OCI (default: "sa-saopaulo-1")
  OCI_COMPARTMENT_ID    compartment OCID (default: tenancy/root do profile)
  OCI_GENAI_MODEL_ID     modelo OCI (default: "meta.llama-3.3-70b-instruct")
  OPENAI_MODEL          modelo OpenAI, só usado se LLM_PROVIDER=openai (default: "gpt-5.5")

⚠️ Nota sobre modelos que NÃO são da OpenAI (ex: Llama): ao chamar
tools/handoffs, alguns exigem que a PRIMEIRA mensagem seja do usuário — não
aceitam uma mensagem de "system" na frente (erro real da API vindo do
Llama: "Tool calling for this Llama model requires the first message to be
a user message"). Por isso, quando o modelo NÃO começa com "openai.":

  - `TeachingAgent` (abaixo) é usado no agente que você chama DIRETO com
    uma pergunta (o "ponto de entrada"). Ele funde as instructions no
    próprio texto da pergunta em vez de usar `instructions=` (que vira
    mensagem "system"), só quando o agente tem tools/handoffs.
  - `sub_agent_instructions(texto)` é usado nos agentes que só são
    alcançados via handoff (nunca chamados direto por nós) — nesse caso,
    como não tem como "dobrar" instructions dentro de uma pergunta que a
    gente não controla, eles simplesmente rodam sem instructions
    específicas (limitação conhecida — o roteamento e o contexto da
    conversa ainda chegam via handoff, então o resultado continua correto
    na prática, só perde a personalização fina do papel).

Com um modelo OpenAI de verdade (`OCI_GENAI_MODEL_ID=openai.*`) ou com
`LLM_PROVIDER=openai`, nada disso é necessário — o código usa
`instructions=` normalmente em todo mundo, exatamente como o material do
curso ensina.
"""
import os
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "_shared"))

from agents import Agent, Runner

PROVIDER = os.environ.get("LLM_PROVIDER", "oci").lower()


def _model_id():
    return os.environ.get("OCI_GENAI_MODEL_ID", "meta.llama-3.3-70b-instruct")


def _is_real_openai_model():
    """True quando o modelo hospedado na OCI é da própria OpenAI (não
    precisa do workaround de tool calling do Llama)."""
    return _model_id().startswith("openai.")


def _oci_compartment_id(config):
    return os.environ.get("OCI_COMPARTMENT_ID", config["tenancy"])


def _oci_base_url():
    region = os.environ.get("OCI_REGION", "sa-saopaulo-1")
    return f"https://inference.generativeai.{region}.oci.oraclecloud.com/openai/v1"


def _oci_http_client(is_async: bool):
    import httpx
    from oci_openai_auth import OciSignerAuth

    profile = os.environ.get("OCI_AUTH_PROFILE", "FIAP")
    cls = httpx.AsyncClient if is_async else httpx.Client
    return cls(auth=OciSignerAuth(profile), timeout=60)


def _oci_headers(for_responses_api: bool = False):
    import oci

    profile = os.environ.get("OCI_AUTH_PROFILE", "FIAP")
    config = oci.config.from_file(profile_name=profile)
    compartment_id = _oci_compartment_id(config)
    # A Responses API espera o compartment num header diferente do usado
    # pela Chat Completions API (descoberto testando os dois endpoints).
    header_name = "opc-compartment-id" if for_responses_api else "compartmentId"
    return {header_name: compartment_id}


def _oci_model():
    from openai import AsyncOpenAI
    from agents import OpenAIChatCompletionsModel, set_tracing_disabled

    # Tracing do Agents SDK exporta por padrão pro dashboard da OpenAI
    # (platform.openai.com/traces) — sem uma conta OpenAI pessoal isso não
    # tem onde ir, então desligamos pra não gerar erro/ruído.
    set_tracing_disabled(True)

    client = AsyncOpenAI(
        base_url=_oci_base_url(),
        api_key="oci-iam-signed",  # não usado de fato — a auth real é a assinatura IAM
        default_headers=_oci_headers(),
        http_client=_oci_http_client(is_async=True),
    )
    return OpenAIChatCompletionsModel(model=_model_id(), openai_client=client)


def get_model():
    """Devolve o valor pra usar em Agent(model=...) — string (OpenAI) ou objeto (OCI)."""
    if PROVIDER == "oci":
        return _oci_model()
    return os.environ.get("OPENAI_MODEL", "gpt-5.5")


def get_responses_model_id():
    """Model id (string) pra usar em client.responses.create(model=...) —
    combina com get_responses_client()."""
    if PROVIDER == "oci":
        return _model_id()
    return os.environ.get("OPENAI_MODEL", "gpt-5.5")


def get_responses_client():
    """Cliente `openai.OpenAI` pra usar client.responses.create(...) direto
    (exercícios 01/03) — via OCI (modelo OpenAI real) ou via OpenAI de
    verdade, conforme LLM_PROVIDER."""
    from openai import OpenAI

    if PROVIDER == "oci":
        return OpenAI(
            base_url=_oci_base_url(),
            api_key="oci-iam-signed",
            default_headers=_oci_headers(for_responses_api=True),
            http_client=_oci_http_client(is_async=False),
        )
    return OpenAI()


def sub_agent_instructions(instructions: str, uses_tools: bool = False):
    """Pra agentes só alcançados via handoff (nunca rodados direto por nós).
    Ver nota de compatibilidade no topo do arquivo."""
    if PROVIDER == "oci" and uses_tools and not _is_real_openai_model():
        return None
    return instructions


class TeachingAgent:
    """Envelope fino sobre agents.Agent para o agente que É o ponto de
    entrada (o que a gente chama direto com uma pergunta). Cuida de dobrar
    as instructions no input quando o provider/modelo exige (ver nota no
    topo do arquivo) — em tudo mais, se comporta como um Agent normal.
    """

    def __init__(self, name: str, instructions: str, **agent_kwargs):
        uses_tools_or_handoffs = bool(agent_kwargs.get("tools")) or bool(agent_kwargs.get("handoffs"))
        needs_workaround = PROVIDER == "oci" and uses_tools_or_handoffs and not _is_real_openai_model()
        self._fold = needs_workaround
        self._instructions = instructions
        if needs_workaround and "model_settings" not in agent_kwargs:
            # Alguns modelos de terceiros (ex: Llama) às vezes confundem
            # argumentos entre chamadas de tool paralelas. Forçar uma tool
            # por turno deixa o comportamento mais previsível — não é
            # necessário com um modelo OpenAI de verdade.
            from agents import ModelSettings

            agent_kwargs["model_settings"] = ModelSettings(parallel_tool_calls=False)
        self.agent = Agent(
            name=name,
            instructions=None if self._fold else instructions,
            model=get_model(),
            **agent_kwargs,
        )

    def run(self, question: str):
        """Equivalente a Runner.run_sync(self.agent, question) — devolve o
        mesmo RunResult de sempre (result.final_output, result.new_items...)."""
        input_ = f"{self._instructions}\n\n{question}" if self._fold else question
        return Runner.run_sync(self.agent, input_)
