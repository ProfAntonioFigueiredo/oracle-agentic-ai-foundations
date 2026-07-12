"""
Lab 02 - Parte C (bonus): LLM Puro, mas com uma chamada REAL ao
OCI Generative AI Service — para comprovar de verdade, e não apenas
simular, que um LLM sozinho não tem acesso a dados de mercado em tempo real.

Requer apenas ~/.oci/config configurado (nenhuma chave extra).
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "_shared"))
from oci_client import chat_oci_raw  # noqa: E402


def consultar_llm_puro_real(pergunta: str) -> str:
    """Chamada real a um LLM (via OCI), sem nenhuma ferramenta disponível."""
    print("=== LLM PURO (OCI Generative AI — chamada real) ===")
    print(f"Pergunta: {pergunta}")
    print()

    resposta = chat_oci_raw(pergunta, max_tokens=300, temperature=0.2)

    print("Resposta do LLM:")
    print(resposta)
    print()
    print("❌ Problema esperado: o modelo não tem acesso a dados de mercado em tempo real")
    print("   (a resposta deve vir com ressalva sobre não ter dados ao vivo, ou um preço desatualizado).")
    return resposta


if __name__ == "__main__":
    consultar_llm_puro_real("Qual é o preço atual da ação da Apple (AAPL) agora mesmo?")
