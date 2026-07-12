"""
Lab 05 · Exercício 5 — Lição 4 (Tools and Function Calling)

Agora as tools são SUAS funções Python (diferente do 03_web_search.py, que
usava uma tool pronta da OpenAI). O decorator `@function_tool` lê o type
hint e o docstring da função e monta o "schema" que o modelo enxerga — você
não escreve JSON Schema na mão.

Roda por padrão via OCI (veja provider.py — TeachingAgent cuida das
particularidades do modelo Llama com tool calling).

🔧 Para praticar: adicione uma função nova (ex: `power(base, exponent)`) e
inclua ela em `tools=[...]`. Pergunte algo que só dá pra responder usando
a ferramenta nova.
"""
import math

from dotenv import load_dotenv

load_dotenv()

from agents import function_tool

from provider import TeachingAgent


@function_tool
def add(a: float, b: float) -> float:
    """Add two numbers together. Use for addition operations."""
    return a + b


@function_tool
def multiply(a: float, b: float) -> float:
    """Multiply two numbers together. Use for multiplication operations."""
    return a * b


@function_tool
def divide(a: float, b: float) -> float:
    """Divide the first number by the second. Returns error if dividing by zero."""
    if b == 0:
        raise ValueError("Division by zero")
    return a / b


@function_tool
def square_root(number: float) -> float:
    """Calculate the square root of a number."""
    if number < 0:
        raise ValueError("Negative number")
    return math.sqrt(number)


tools = [add, multiply, divide, square_root]

math_assistant = TeachingAgent(
    name="Math Assistant",
    instructions="You are a math assistant. Use provided tools to perform calculations.",
    tools=tools,
)


def run_agent(question: str):
    """Run the agent and print the result."""
    print(f"👤 User: {question}")
    print("-" * 50)

    result = math_assistant.run(question)

    # result.new_items mostra os passos — incluindo QUAIS tools foram chamadas
    for item in result.new_items:
        if item.type == "tool_call_item":
            print(f"   🔧 tool chamada: {item.tool_name}")
        elif item.type == "tool_call_output_item":
            print(f"      resultado: {item.output}")

    print(f"🤖 Agent answer: {result.final_output}\n")


# Simple: single tool call
run_agent("What is 42 + 58?")

# Medium: multiple tool calls in sequence
run_agent("What is 15 multiplied by 8, then divided by 3?")

# 🔧 TENTE VOCÊ MESMO:
#   1. Adicione uma tool `power(base: float, exponent: float) -> float`
#      (retorna `base ** exponent`) e adicione ela em `tools = [...]`.
#      Pergunte "What is 2 to the power of 10?".
#   2. Tire a tool `divide` da lista e pergunte uma divisão — veja o modelo
#      tentar (e possivelmente errar) sem a ferramenta certa.
#   3. Peça algo que precise da square_root DEPOIS de um multiply/divide —
#      isso força 2+ chamadas de tool em sequência, como no exemplo "Medium".
run_agent("What is the square root of (42 plus 58)?")
