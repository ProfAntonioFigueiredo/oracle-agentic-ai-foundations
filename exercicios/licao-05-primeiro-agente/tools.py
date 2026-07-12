"""
Step 2: Define Your Tools
Each tool needs: a name, a clear docstring, and type hints.
O LLM lê essas informações para decidir QUANDO e COMO usar cada ferramenta.
"""
import math

from langchain_core.tools import tool


@tool
def add(a: float, b: float) -> float:
    """Add two numbers together. Use for addition operations."""
    return a + b


@tool
def multiply(a: float, b: float) -> float:
    """Multiply two numbers together. Use for multiplication operations."""
    return a * b


@tool
def divide(a: float, b: float) -> float:
    """Divide the first number by the second. Returns error if dividing by zero."""
    if b == 0:
        return "Error: Cannot divide by zero"
    return a / b


@tool
def square_root(number: float) -> float:
    """Calculate the square root of a number."""
    if number < 0:
        return "Error: Cannot take square root of a negative number"
    return math.sqrt(number)


tools = [add, multiply, divide, square_root]


if __name__ == "__main__":
    # Mostra o JSON schema que cada ferramenta expõe ao LLM —
    # é isso, e não o seu código Python, que o modelo realmente "vê".
    for t in tools:
        print(f"name: {t.name}")
        print(f"description: {t.description}")
        print(f"args: {t.args}")
        print("-" * 40)
