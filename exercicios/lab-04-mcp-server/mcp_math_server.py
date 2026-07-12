"""
Lab 04 - Servidor MCP de matemática (Lições 12-13, Módulo 4).

As MESMAS 4 ferramentas de tools.py (licao-05-primeiro-agente), mas agora
expostas via MCP em vez de @tool do LangChain — exatamente a transformação
descrita na Lição 12: "these are the SAME tools from first_agent.py but
now exposed via MCP instead of @tool".

Este arquivo não faz nada sozinho: ele fica esperando (rodando) até que um
cliente MCP (agent_with_mcp.py) o inicie como subprocesso e converse com
ele via stdio.
"""
import math

from mcp.server.fastmcp import FastMCP

mcp = FastMCP("Math")


@mcp.tool()
def add(a: float, b: float) -> float:
    """Add two numbers together. Use for addition operations."""
    return a + b


@mcp.tool()
def multiply(a: float, b: float) -> float:
    """Multiply two numbers together. Use for multiplication operations."""
    return a * b


@mcp.tool()
def divide(a: float, b: float) -> float:
    """Divide the first number by the second. Returns error if dividing by zero."""
    if b == 0:
        return "Error: Cannot divide by zero"
    return a / b


@mcp.tool()
def square_root(number: float) -> float:
    """Calculate the square root of a number."""
    if number < 0:
        return "Error: Cannot take square root of a negative number"
    return math.sqrt(number)


if __name__ == "__main__":
    # transport="stdio" significa que o servidor conversa via stdin/stdout —
    # sem rede, sem portas. O agente (cliente) o inicia como subprocesso.
    mcp.run(transport="stdio")
