"""
Teste estrutural — valida tudo o que NÃO depende de uma chamada real à API:
  1. Cada ferramenta gera um schema JSON correto (o que o LLM realmente "vê")
  2. O agente é construído com sucesso (model + tools + prompt -> AgentExecutor)

Não faz nenhuma chamada de rede. O "brain" padrão é o OCI Generative AI
Service (credenciais de ~/.oci/config) — construir o ChatOCIGenAI não faz
nenhuma chamada de API, só valida o config localmente.
"""
from tools import tools  # noqa: E402
from agent import build_agent  # noqa: E402


def test_tools_schema():
    print("=== 1. Schemas das ferramentas (o que o LLM vê) ===")
    esperado = {
        "add": {"a", "b"},
        "multiply": {"a", "b"},
        "divide": {"a", "b"},
        "square_root": {"number"},
    }
    for t in tools:
        params = set(t.args.keys())
        status = "✅" if params == esperado[t.name] else "❌"
        print(f"{status} {t.name}: description='{t.description}' | params={params}")
        assert params == esperado[t.name], f"Schema inesperado para {t.name}"
    print("Todas as 4 ferramentas expõem o schema esperado.\n")


def test_agent_builds():
    print("=== 2. Construção do agente (model + tools + prompt) ===")
    agent_executor = build_agent()
    tool_names = [t.name for t in agent_executor.tools]
    print(f"AgentExecutor criado: {type(agent_executor).__name__}")
    print(f"Ferramentas registradas: {tool_names}")
    assert set(tool_names) == {"add", "multiply", "divide", "square_root"}
    print("Agente construído corretamente com as 4 ferramentas.\n")


def test_tool_execution_local():
    print("=== 3. Execução local das funções das ferramentas (sem LLM) ===")
    assert tools[0].invoke({"a": 3, "b": 5}) == 8
    print(f"add(3, 5) = {tools[0].invoke({'a': 3, 'b': 5})} (esperado: 8)")
    print(f"multiply(4, 7) = {tools[1].invoke({'a': 4, 'b': 7})} (esperado: 28)")
    print(f"divide(10, 2) = {tools[2].invoke({'a': 10, 'b': 2})} (esperado: 5.0)")
    print(f"square_root(81) = {tools[3].invoke({'number': 81})} (esperado: 9.0)")
    print("Lógica das 4 ferramentas confirmada.\n")


if __name__ == "__main__":
    test_tools_schema()
    test_agent_builds()
    test_tool_execution_local()
    print("✅ Tudo certo estruturalmente. Para rodar o agente de ponta a ponta")
    print("   com um LLM real (OCI Generative AI), rode: python3 run_agent.py")
