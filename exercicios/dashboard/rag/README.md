# Assistente de Estudo RAG — Practice Exam

Aba **"🎓 Assistente de Estudo (RAG)"** do dashboard (`:8091`): faça qualquer
pergunta no estilo do exame de certificação "Agentic AI Foundations
Associate" e receba uma resposta fundamentada em todo o conteúdo já escrito
no webapp (lições, labs, quizzes) e nos READMEs/docstrings dos labs, com as
referências exatas de onde cada trecho usado veio.

A peça central é literalmente o próprio tema de um dos módulos do curso:
**Oracle AI Vector Search**. O vector store deste RAG é o mesmo Autonomous
Database que já roda o resto do projeto (`challangeDB` — `Oracle AI Database
26ai`, com suporte nativo a `VECTOR`), em vez de uma dependência nova como
Chroma/FAISS/Pinecone.

## Arquitetura

```
Pergunta do aluno
      │
      ▼
embed_texts()            → openai.text-embedding-3-small (tenancy corporativa)
      │
      ▼
db_bridge.rag_search()    → SELECT ... ORDER BY VECTOR_DISTANCE(embedding, :v, COSINE)
      │                      (tabela RAG_CHUNKS no challangeDB)
      ▼
monta prompt (trechos + pergunta)
      │
      ▼
chat_oci_raw()            → openai.gpt-5.5 (tenancy corporativa)
      │
      ▼
Resposta + "📚 Referências" (só as realmente usadas)
```

- **`ingest.py`** — indexação. Faz o dump de `webapp/js/data.js` via
  `dump_data_js.js` (Node, usando `vm.runInContext` — mais robusto que regex
  para um arquivo cheio de template literals/aspas), estripa o HTML de cada
  slide, chunka por slide (lições/labs) ou por pergunta (quizzes), e chunka
  também os `README.md` (por seção `##`) e docstrings de módulo (`.py`) de
  cada `exercicios/lab-0N-*`. Gera embeddings em lote e grava tudo na tabela
  `RAG_CHUNKS` (reindexação = `TRUNCATE` + reinsere tudo — corpus pequeno,
  não vale a pena upsert incremental).
- **`retrieve.py`** — embeda a pergunta e busca os top-k chunks mais
  próximos (`db.py::rag_search`, `VECTOR_DISTANCE(..., COSINE)`).
- **`generate.py`** — monta o prompt com os trechos recuperados e chama o
  LLM, instruído a citar só as referências que realmente sustentam a
  resposta, e a admitir claramente quando o material indexado não cobre a
  pergunta (em vez de inventar uma citação falsa).
- **`dump_data_js.js`** — helper Node, chamado como subprocess por
  `ingest.py`.

Ambas as chamadas de LLM (embeddings e geração) usam a **tenancy
corporativa** (`profile AntonioFigueiredoOracle`, `openai.text-embedding-3-small`
e `openai.gpt-5.5`), via a mesma ponte de assinatura IAM já usada no Lab 06
— independente do provider "ambiente" configurado pro resto do dashboard
(FIAP/Cohere). A chave e o profile corporativos já estão tanto no Mac
quanto no servidor FIAP (copiados durante o deploy do Lab 06).

## Como (re)indexar

```bash
cd exercicios/dashboard/rag
python3 ingest.py
```

Ou pelo próprio dashboard: botão **"🔄 Reindexar conteúdo agora"** na aba do
Assistente — roda o mesmo script como subprocess, com console ao vivo.

Rode de novo sempre que adicionar/editar conteúdo no `data.js` ou nos
READMEs dos labs (ex: quando os Módulos 7-10 forem escritos).

## Limitação conhecida

Módulos 7-10 ainda são stubs no `data.js` — perguntas sobre esses tópicos
(ex: Oracle AI Vector Search / hybrid vector index, que é justamente o tema
usado pra construir este próprio recurso) não terão boa fundamentação
ainda, porque o conteúdo-fonte simplesmente não existe no webapp por
enquanto. O prompt de geração é instruído a admitir isso explicitamente em
vez de inventar uma resposta com citação falsa — e se resolve sozinho
conforme os próximos módulos forem escritos e reindexados.

## ✅ Testado nesta sessão

```
embed_texts()            → openai.text-embedding-3-small, dim=1536 (cohere.embed-v4.0
                            e variantes deram 404 on-demand em ambas as tenancies — descartados)
ensure_rag_table()        → VECTOR(1536, FLOAT32) criado no challangeDB (26ai)
ingest.py                 → 289 chunks (213 webapp + 76 lab README/docstring)
retrieve.py               → top-k correto para pergunta de módulo coberto (Módulo 2)
generate.py                → resposta correta + referências corretas (módulo coberto)
                           → admite a lacuna + avisa que é conhecimento geral (módulo
                             NÃO coberto — testado com a própria pergunta sobre hybrid
                             vector index)
Aba no dashboard (:8091)  → testada via Streamlit real + screenshot (pergunta → resposta
                             + referências, botão reindexar, contagem de chunks na sidebar)
```

## Reflexão

1. Por que usar `VECTOR_DISTANCE` no Autonomous Database em vez de um vector
   store separado (Chroma, FAISS, Pinecone)? Quais as vantagens de manter
   tudo no mesmo banco que já guarda o resto dos dados da aplicação?
2. O prompt de geração pede pro modelo admitir quando a pergunta não está
   coberta pelo material indexado. Teste isso de propósito com uma pergunta
   de um módulo ainda não escrito — o que acontece se você REMOVER essa
   instrução do prompt?
3. Compare o `CREATE VECTOR INDEX ... ORGANIZATION INMEMORY NEIGHBOR GRAPH`
   deste módulo com o conceito de "hybrid vector index" do exame — em que
   ponto eles se parecem, e em que ponto um índice puramente vetorial
   (como este) difere de um híbrido (vetorial + keyword)?
