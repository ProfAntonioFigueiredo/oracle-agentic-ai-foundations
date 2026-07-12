# `_shared/oci_client.py`

Helper reaproveitado por todos os exercícios para conectar ao **OCI
Generative AI Service** usando as credenciais já configuradas em
`~/.oci/config` (o mesmo padrão de outro projeto OCI do autor:
`oci-generative-ai-jet-ui`).

## Configuração usada por padrão

| Variável | Default | Descrição |
|---|---|---|
| `OCI_AUTH_PROFILE` | `DEFAULT` | profile do `~/.oci/config` |
| `OCI_COMPARTMENT_ID` | tenancy do profile (root compartment) | OCID do compartment |
| `OCI_GENAI_ENDPOINT` | resolvido pela região do profile | endpoint do serviço |
| `OCI_GENAI_MODEL_ID` | `cohere.command-r-08-2024` | modelo usado |

O profile `DEFAULT` (região `eu-frankfurt-1`) foi testado e confirmado com
acesso ao OCI Generative AI Service. As regiões `sa-vinhedo-1` (STUDENT,
GMAIL) e `sa-saopaulo-1` (FIAP) não estão no mapa de endpoints conhecidos
do serviço — se quiser usar um desses profiles, defina `OCI_GENAI_ENDPOINT`
manualmente ou confirme se a região já oferece o serviço.

## Funções disponíveis

- `get_chat_model(**kwargs)` → `ChatOCIGenAI` do LangChain, pronto para usar em `create_tool_calling_agent`
- `chat_oci_raw(prompt, ...)` → chamada simples de texto, sem LangChain (usa o SDK `oci` puro)
- `load_oci_settings()` → dict com profile/compartment/endpoint/model_id resolvidos

## Teste rápido

```bash
python3 _shared/oci_client.py
```
