"""
Lab 03 - Parte A: praticar Chains (LCEL) do Módulo 3 / Lição 07.

chain = prompt | model | parser, com uma chamada real ao OCI Generative
Service — reaproveita o mesmo cliente usado nos demais exercícios.
"""
import sys
from pathlib import Path

from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "_shared"))
from oci_client import get_chat_model  # noqa: E402

model = get_chat_model()
prompt = ChatPromptTemplate.from_template("Explique {topic} para um iniciante em até 3 frases.")

# O operador "|" encadeia os passos — a mesma LCEL da Lição 07
chain = prompt | model | StrOutputParser()


def explicar(topic: str) -> str:
    return chain.invoke({"topic": topic})


if __name__ == "__main__":
    for topic in ["LangChain", "AI Agents", "o padrão ReAct"]:
        print(f"### {topic}")
        print(explicar(topic))
        print()
