"""
Lab 05 · Exercício 3 — Lição 2 (OpenAI Responses API — Built-in Tools)

Ferramentas embutidas ("model-callable"): o modelo decide sozinho quando
usar `web_search` — você não escreve nenhuma função Python para isso, é o
próprio servidor da OpenAI que executa a busca e devolve o resultado já
incorporado na resposta.

🔧 Para praticar: troque a pergunta por algo que realmente precise de
informação atual (notícia de hoje, preço, resultado de jogo).

Roda via OCI por padrão (modelo OpenAI real na tenancy corporativa — ver
provider.py). `web_search` é executada pela própria infraestrutura da
OpenAI por trás do modelo — teste durante a implementação se o proxy da
OCI repassa isso corretamente; se não, use LLM_PROVIDER=openai.
"""
from dotenv import load_dotenv

load_dotenv()

from provider import get_responses_client, get_responses_model_id

client = get_responses_client()
MODEL = get_responses_model_id()

response = client.responses.create(
    model=MODEL,
    tools=[{"type": "web_search"}],  # 👈 built-in tool — sem função Python nenhuma
    input="What were the main announcements from Oracle CloudWorld this year?",
)

print("=" * 60)
print("RESPONSE (com web_search):")
print("=" * 60)
print(response.output_text)
print()

# O objeto `response.output` guarda os PASSOS que o modelo deu — inclui o
# item de tipo "web_search_call" (a busca que ele decidiu fazer sozinho) e
# o item de tipo "message" (a resposta final). Vamos inspecionar:
print("=" * 60)
print("PASSOS QUE O MODELO EXECUTOU (response.output):")
print("=" * 60)
for item in response.output:
    print(f"  - tipo: {item.type}")

# 🔧 TENTE VOCÊ MESMO:
#   1. Tire o `tools=[{"type": "web_search"}]` e rode de novo com a MESMA
#      pergunta — o modelo vai responder sem buscar nada (e provavelmente
#      vai errar ou dizer que não sabe, porque não tem essa informação
#      atualizada no treinamento dele).
#   2. Troque a pergunta por uma sobre o clima de hoje na sua cidade.
#   3. Compare este exercício com 05_function_tools.py: aqui a "ferramenta"
#      roda nos servidores da OpenAI; lá, a ferramenta é uma função Python
#      SUA, rodando na SUA máquina.
