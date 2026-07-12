# Lab 01 — Simulando o Agent Execution Loop em Python

**Módulo:** 2 — Introdução a AI Agents | **Lição de referência:** 02 — O que é um AI Agent?
**Nível:** Iniciante | **Tempo estimado:** 30 minutos

## Como rodar

```bash
cd exercicios/lab-01-execution-loop
python3 agent_loop_simulado.py
```

Não precisa de chave de API nem de instalar nada — usa apenas a biblioteca padrão do Python.

## Arquivos

| Arquivo | Descrição |
|---|---|
| `agent_loop_simulado.py` | Parte A — implementação completa do loop Perceive → Reason → Act → Observe, 100% simulado |
| `agent_loop_llm.py` | Parte B — substitui o `reason()` por uma chamada **real** ao OCI Generative AI Service (reaproveita `~/.oci/config`, sem precisar de OpenAI). Rode com `python3 agent_loop_llm.py` |

## Parte B com LLM real (OCI)

```bash
pip3 install oci
python3 agent_loop_llm.py
```

Usa o helper `../_shared/oci_client.py` — já testado e funcionando com o profile `DEFAULT`.

## Checklist de Conclusão

- [x] Rodei o código da Parte A com sucesso
- [ ] Entendi cada etapa do loop (PERCEIVE→REASON→ACT→OBSERVE)
- [ ] Adicionei uma nova ferramenta ao agente (ex: `hotel_tool`)
- [ ] Testei o safety limit (max_iterations)
- [ ] (Opcional) Integrei um LLM real rodando `agent_loop_llm.py`

## Reflexão (Parte B do lab original)

1. Onde exatamente o loop sabe quando parar?
2. O que aconteceria se `done` nunca fosse `True`? O que previne isso?
3. Como você adicionaria uma nova ferramenta (ex: `hotel_tool`)?
4. Modifique o código para o agente fazer 2 chamadas antes de responder (ex: buscar voo E hotel).
