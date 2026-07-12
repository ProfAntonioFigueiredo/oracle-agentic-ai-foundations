"""
Dashboard visual — Oracle Agentic AI Foundations

Deixa você:
  1. Escolher um exercício e (quando aplicável) digitar sua própria pergunta
  2. Rodar o código Python de verdade e ver o console ao vivo (trace completo)
  3. Ver claramente qual LLM foi usado (ou se foi 100% simulado, sem LLM nenhum)
  4. Persistir cada execução no Autonomous Database e consultar o histórico
  5. Perguntar qualquer coisa estilo Practice Exam a um Assistente de Estudo
     RAG, fundamentado no conteúdo do próprio webapp/labs, com referências
"""
import os
import subprocess
import sys
import time
from pathlib import Path

import streamlit as st

DASHBOARD_DIR = Path(__file__).resolve().parent
EXERCICIOS_ROOT = DASHBOARD_DIR.parent
sys.path.insert(0, str(EXERCICIOS_ROOT / "_shared"))
sys.path.insert(0, str(DASHBOARD_DIR / "rag"))

from runner import EXERCISES, EXERCISES_BY_ID, run_exercise_streaming  # noqa: E402
from oci_client import load_oci_settings  # noqa: E402

st.set_page_config(page_title="Oracle Agentic AI — Dashboard", page_icon="🤖", layout="wide")

st.title("🤖 Oracle Agentic AI Foundations — Dashboard")
st.caption("Rode os exercícios de verdade, veja o LLM sendo consumido ao vivo, e confira a persistência no Autonomous Database.")

# ---------------------------------------------------------------------------
# Sidebar — qual LLM está configurado agora
# ---------------------------------------------------------------------------
with st.sidebar:
    st.subheader("⚙️ LLM configurado agora")
    try:
        settings = load_oci_settings()
        st.success("OCI Generative AI conectado")
        st.markdown(
            f"""
            - **Profile:** `{settings['profile']}`
            - **Modelo:** `{settings['model_id']}`
            - **Endpoint:** `{settings['endpoint'].replace('https://inference.generativeai.', '').replace('.oci.oraclecloud.com', '')}`
            - **Compartment:** `{settings['compartment_id'][:20]}...`
            """
        )
    except Exception as e:
        st.error(f"Não consegui carregar as configurações OCI: {e}")

    st.divider()
    st.subheader("🗄️ Banco de Dados")
    db_configured = bool(os.environ.get("DB_PASSWORD")) or (DASHBOARD_DIR / ".env").exists()
    if db_configured:
        st.success("`.env` encontrado — persistência habilitada")
    else:
        st.warning("Crie `exercicios/dashboard/.env` (veja `.env.example`) para habilitar a persistência no Autonomous DB.")

    st.divider()
    st.subheader("🎓 Assistente de Estudo (RAG)")
    try:
        from db_bridge import count_rag_chunks

        chunk_count = count_rag_chunks()
        if chunk_count > 0:
            st.success(f"{chunk_count} chunks indexados")
        else:
            st.warning("Nenhum chunk indexado ainda — use o botão 'Reindexar' na aba do Assistente.")
    except Exception as e:
        st.caption(f"Status indisponível ({e})")

# ---------------------------------------------------------------------------
# Abas principais
# ---------------------------------------------------------------------------
tab_exercicios, tab_rag = st.tabs(["🧪 Exercícios", "🎓 Assistente de Estudo (RAG)"])

with tab_exercicios:
    # -----------------------------------------------------------------------
    # Seleção do exercício
    # -----------------------------------------------------------------------
    groups = {}
    for ex in EXERCISES:
        groups.setdefault(ex.group, []).append(ex)

    col_pick, col_info = st.columns([1, 2])

    with col_pick:
        group_name = st.selectbox("Grupo", list(groups.keys()))
        options = groups[group_name]
        exercise = st.radio(
            "Exercício",
            options=options,
            format_func=lambda e: ("🔴 " if e.real_llm else "🎭 ") + e.label,
        )

    with col_info:
        st.markdown(f"### {exercise.label}")
        if exercise.real_llm:
            st.info("🔴 **Esta execução faz uma chamada REAL ao OCI Generative AI.**")
        else:
            st.warning("🎭 **Esta execução é 100% simulada — nenhuma chamada de LLM acontece aqui.**")
        st.write(exercise.description)

        input_text = ""
        if exercise.accepts_input:
            input_text = st.text_area("Pergunta / input para o agente", value=exercise.default_input, height=80)
        else:
            st.caption("Este exercício roda com entradas fixas (definidas no próprio script), sem campo de input.")

        run_clicked = st.button("▶️ Executar", type="primary")

    st.divider()

    # -----------------------------------------------------------------------
    # Execução + trace ao vivo
    # -----------------------------------------------------------------------
    if run_clicked:
        st.markdown("#### 📟 Console ao vivo")
        console_placeholder = st.empty()
        console_placeholder.code("⏳ Iniciando o exercício (conectando ao LLM / subprocess)...", language="text")
        lines = []

        duration_ms = None
        returncode = None

        with st.spinner("Executando..."):
            for event in run_exercise_streaming(exercise.id, input_text):
                if isinstance(event, tuple) and event and event[0] == "__DONE__":
                    _, duration_ms, returncode = event
                    break
                lines.append(event)
                console_placeholder.code("\n".join(lines), language="text")

        success = returncode == 0
        trace_text = "\n".join(lines)
        output_text = trace_text[-4000:]  # cauda do trace como "resposta final" aproximada

        if success:
            st.success(f"✅ Execução concluída em {duration_ms} ms")
        else:
            st.error(f"❌ Execução terminou com erro (returncode={returncode}) em {duration_ms} ms")

        # Persistência no Autonomous DB
        try:
            from db_bridge import ensure_table, insert_execution

            ensure_table()
            model_id = settings["model_id"] if exercise.real_llm else "—"
            region = settings.get("profile") if exercise.real_llm else "—"
            insert_execution(
                exercise_name=exercise.label,
                model_id=model_id,
                region=region,
                input_text=input_text or "(sem input — entradas fixas do script)",
                output_text=output_text,
                trace_text=trace_text,
                success=success,
                duration_ms=duration_ms,
            )
            st.toast("💾 Execução registrada no Autonomous Database", icon="💾")
        except Exception as e:
            st.warning(f"Não foi possível gravar no banco (verifique o `.env`): {e}")

    # -----------------------------------------------------------------------
    # Histórico de execuções (prova visual da persistência)
    # -----------------------------------------------------------------------
    st.markdown("#### 🗂️ Histórico de execuções (Autonomous Database)")
    try:
        from db_bridge import fetch_recent_executions

        rows = fetch_recent_executions(limit=25)
        if rows:
            st.dataframe(
                [
                    {
                        "id": r["id"],
                        "exercício": r["exercise_name"],
                        "modelo": r["model_id"],
                        "sucesso": "✅" if r["success"] else "❌",
                        "duração (ms)": r["duration_ms"],
                        "quando": r["created_at"],
                    }
                    for r in rows
                ],
                use_container_width=True,
                hide_index=True,
            )
        else:
            st.caption("Nenhuma execução registrada ainda.")
    except Exception as e:
        st.caption(f"Histórico indisponível (configure o banco em `.env`): {e}")

# ---------------------------------------------------------------------------
# Assistente de Estudo (RAG)
# ---------------------------------------------------------------------------
with tab_rag:
    st.markdown("### 🎓 Assistente de Estudo — Practice Exam")
    st.caption(
        "Pergunte qualquer coisa no estilo da prova de certificação \"Agentic AI "
        "Foundations Associate\" — a resposta é fundamentada no conteúdo já "
        "indexado do webapp (lições, labs, quizzes) e nos READMEs/código dos "
        "labs, com as referências exatas de onde veio cada trecho usado."
    )
    st.caption(
        "⚠️ Módulos 7-10 ainda são stubs no webapp (sem conteúdo de slides "
        "ainda) — perguntas sobre esses tópicos não terão boa fundamentação "
        "por enquanto. O assistente é instruído a admitir isso em vez de "
        "inventar uma resposta com citação falsa."
    )

    question = st.text_area(
        "Sua pergunta (pode colar uma questão de practice exam)",
        height=100,
        key="rag_question",
    )
    col_ask, col_reindex = st.columns([1, 1])
    with col_ask:
        ask_clicked = st.button("🔎 Perguntar", type="primary", key="rag_ask")
    with col_reindex:
        reindex_clicked = st.button("🔄 Reindexar conteúdo agora", key="rag_reindex")

    if ask_clicked:
        if not question.strip():
            st.warning("Digite uma pergunta primeiro.")
        else:
            with st.spinner("Buscando trechos relevantes e gerando resposta..."):
                try:
                    from retrieve import search as rag_search
                    from generate import answer as rag_answer

                    chunks = rag_search(question, k=6)
                    resposta = rag_answer(question, chunks)
                except Exception as e:
                    st.error(f"Erro ao consultar o Assistente RAG: {e}")
                    chunks, resposta = [], None

            if resposta:
                st.markdown("#### 💬 Resposta")
                st.markdown(resposta)
                with st.expander("📚 Trechos recuperados (fonte)", expanded=False):
                    for c in chunks:
                        st.markdown(f"**{c['citation']}** — distância: `{c['distance']:.4f}`")
                        st.caption(c["chunk_text"][:400])
                        st.divider()

    if reindex_clicked:
        st.markdown("#### 📟 Console da reindexação")
        console_placeholder = st.empty()
        lines = []
        process = subprocess.Popen(
            [sys.executable, "-u", "ingest.py"],
            cwd=str(DASHBOARD_DIR / "rag"),
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
            text=True,
            bufsize=1,
        )
        with st.spinner("Reindexando (dump do data.js, embeddings, gravação no banco)..."):
            for line in process.stdout:
                lines.append(line.rstrip("\n"))
                console_placeholder.code("\n".join(lines), language="text")
            process.wait()

        if process.returncode == 0:
            st.success("✅ Reindexação concluída — recarregue a página para ver a contagem atualizada na sidebar.")
        else:
            st.error(f"❌ Reindexação terminou com erro (returncode={process.returncode}) — veja o console acima.")
