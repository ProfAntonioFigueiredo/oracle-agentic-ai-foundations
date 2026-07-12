// Conteúdo do curso — Oracle Agentic AI Foundations
// Estrutura: courseData.modulos[] -> itens[] (licao | lab | quiz) -> slides[] ou perguntas[]

const courseData = {
  curso: "Oracle Agentic AI Foundations",
  fonte: "https://mylearn.oracle.com/ou/course/oracle-agentic-ai-foundations/163240/271871",
  modulos: [
    {
      id: "modulo-01",
      numero: 1,
      titulo: "Course Overview",
      duracao: "Em breve",
      itens: []
    },
    {
      id: "modulo-02",
      numero: 2,
      titulo: "Introdução a AI Agents",
      duracao: "~59 minutos",
      aprovacao: "≥ 80%",
      objetivos: [
        "Definir o que é um AI Agent e diferenciá-lo de um chatbot e workflow",
        "Explicar a fórmula: AI Agent = LLM + Tools + Loop",
        "Descrever as 4 propriedades de um AI Agent",
        "Explicar o Agent Execution Loop (Perceive → Reason → Act → Observe)",
        "Identificar quando o loop termina e quais riscos ele apresenta",
        "Descrever padrões de raciocínio como Chain-of-Thought e ReAct",
        "Construir um agente simples em Python",
        "Identificar os principais riscos e guardrails de um agente"
      ],
      itens: [
        {
          id: "licao-02",
          tipo: "licao",
          titulo: "Lição 02 — O que é um AI Agent?",
          duracao: "8 min",
          status: "concluido",
          slides: [
            {
              heading: "O que é um AI Agent?",
              kicker: "Objetivo da lição",
              body: `<p class="lead">Definir o que é um <strong>AI Agent</strong> e diferenciar claramente de um <strong>Chatbot</strong> e de um <strong>Workflow</strong>.</p>`
            },
            {
              heading: "1. Comparação Fundamental",
              body: `
                <table>
                  <thead><tr><th>Tipo</th><th>Comportamento</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Chatbot</strong></td><td>Responde o que você pergunta (reativo)</td></tr>
                    <tr><td><strong>Workflow</strong></td><td>Segue uma sequência fixa e predefinida</td></tr>
                    <tr><td><strong>AI Agent</strong></td><td><strong>Pensa e decide os próximos passos dinamicamente</strong></td></tr>
                  </tbody>
                </table>
                <div class="callout tip">💡 <strong>A virada:</strong> AI Agents não só respondem — eles <em>agem</em>.</div>
              `
            },
            {
              heading: "2. A Fórmula Mental do AI Agent",
              body: `
                <pre class="diagram">AI Agent (LLM-based) = LLM  +  Tools  +  Loop
                        🧠       🤝        🔁
                      Cérebro   Mãos    Sistema Nervoso</pre>
                <table>
                  <thead><tr><th>Componente</th><th>Papel</th><th>Analogia</th></tr></thead>
                  <tbody>
                    <tr><td><strong>LLM</strong></td><td>Entende e raciocina</td><td>O cérebro</td></tr>
                    <tr><td><strong>Tools</strong></td><td>Age no mundo real (APIs, banco de dados, web)</td><td>As mãos</td></tr>
                    <tr><td><strong>Loop</strong></td><td>Mantém o processo rodando</td><td>O sistema nervoso</td></tr>
                  </tbody>
                </table>
              `
            },
            {
              heading: "3. As 4 Propriedades de um AI Agent",
              body: `
                <ul class="property-list">
                  <li><strong>1. Goal-Directed</strong> → Trabalha em direção a um objetivo</li>
                  <li><strong>2. Autonomous</strong> → Escolhe os próximos passos sozinho</li>
                  <li><strong>3. Tool-Using</strong> → Não só gera texto: usa APIs, DBs, web</li>
                  <li><strong>4. Iterative</strong> → Opera em loop: Observa → Raciocina → Age</li>
                </ul>
              `
            },
            {
              heading: "4. LLM Sozinho vs AI Agent",
              body: `
                <table>
                  <thead><tr><th>Capacidade</th><th>LLM Sozinho</th><th>AI Agent (LLM-based)</th></tr></thead>
                  <tbody>
                    <tr><td>Acesso ao Conhecimento</td><td>Dados de treino + contexto do prompt</td><td>Treino + ferramentas ao vivo</td></tr>
                    <tr><td>Ações</td><td>Gera texto</td><td>Busca, computa, chama APIs, escreve código</td></tr>
                    <tr><td>Memória</td><td>Nenhuma entre chamadas</td><td>Memória de trabalho + persistente</td></tr>
                    <tr><td>Planejamento</td><td>Resposta em passo único</td><td>Planejamento e iteração em múltiplos passos</td></tr>
                    <tr><td>Auto-Correção</td><td>Verificações internas limitadas</td><td>Observa resultados, retenta em erros</td></tr>
                    <tr><td>Estado</td><td>Sem estado persistente</td><td>Mantém contexto entre passos</td></tr>
                  </tbody>
                </table>
                <div class="callout warning">⚠️ <strong>Ponto Crítico:</strong> Um AI Agent <strong>não é um novo modelo</strong>. É um <strong>padrão arquitetural</strong> que envolve um LLM dentro de um loop de decisão.</div>
                <div class="callout tip">🔑 Veja essa diferença rodando de verdade no <strong>Lab 02</strong> — compare <code>llm_puro.py</code> (sem ferramentas) com <code>ai_agent.py</code> (com tools), e depois as versões com LLM real (<code>llm_puro_oci.py</code>, <code>ai_agent_oci.py</code>) — também rodável pelo dashboard, grupo "Lab 02 — LLM vs Agent".</div>
              `
            },
            {
              heading: "5. A Analogia do Especialista",
              body: `
                <div class="two-col">
                  <div class="col">
                    <h4>LLM sozinho</h4>
                    <p>Especialista brilhante num quarto isolado:</p>
                    <ul>
                      <li>Sem telefone, sem computador, sem livros</li>
                      <li>Responde perguntas de memória</li>
                      <li>Não consegue consultar nada, enviar e-mail, checar o tempo</li>
                    </ul>
                  </div>
                  <div class="col">
                    <h4>AI Agent</h4>
                    <p>O mesmo especialista, mas agora com:</p>
                    <ul>
                      <li>Uma mesa com telefone 📞</li>
                      <li>Um computador 💻</li>
                      <li>Livros de referência 📚</li>
                      <li>Uma lista de tarefas 📋</li>
                    </ul>
                    <p><strong>Ele consegue realmente <em>fazer</em> as coisas</strong></p>
                  </div>
                </div>
              `
            },
            {
              heading: "6. O Agent Execution Loop",
              body: `
                <pre class="diagram">┌──────────────────────────────────────────────────┐
│   PERCEIVE → REASON → ACT → OBSERVE → (repeat)   │
│      ↑                                    │       │
│      └────────────────────────────────────┘       │
└──────────────────────────────────────────────────┘</pre>
                <table>
                  <thead><tr><th>Etapa</th><th>O que acontece</th></tr></thead>
                  <tbody>
                    <tr><td><strong>PERCEIVE</strong></td><td>Recebe input ou observação</td></tr>
                    <tr><td><strong>REASON</strong></td><td>LLM decide o que fazer a seguir (pode usar raciocínio oculto)</td></tr>
                    <tr><td><strong>ACT</strong></td><td>Chama uma ferramenta ou responde ao usuário</td></tr>
                    <tr><td><strong>OBSERVE</strong></td><td>Recebe o resultado e reinicia o ciclo</td></tr>
                  </tbody>
                </table>
                <div class="callout tip">🔑 Pratique de verdade no <strong>Lab 01</strong> — implemente o loop Perceive→Reason→Act→Observe você mesmo em <code>agent_loop_simulado.py</code>, e depois com um LLM real em <code>agent_loop_llm.py</code> (também rodável pelo dashboard, grupo "Lab 01 — Execution Loop").</div>
              `
            },
            {
              heading: "Quando o loop termina e o que pode dar errado",
              body: `
                <h4>O loop termina quando:</h4>
                <ul>
                  <li>O agente decide que tem informação suficiente para a resposta final</li>
                  <li>O número máximo de iterações é atingido (<strong>limite de segurança</strong>)</li>
                  <li>Um erro ou timeout dispara o fallback</li>
                </ul>
                <h4>O que pode dar errado:</h4>
                <ul class="risk-list">
                  <li>🔴 Loops infinitos (o agente nunca decide que terminou)</li>
                  <li>🔴 Tool calls alucinadas (chama ferramentas que não existem)</li>
                  <li>🔴 Explosão de custo (muitas chamadas à API do LLM)</li>
                </ul>
              `
            },
            {
              heading: "7. Exemplo Prático — Reserva de Voo",
              body: `
                <p><strong>Usuário pergunta:</strong> <em>"Quero reservar um voo de Austin para Zurique."</em></p>
                <pre class="diagram">Passo 1 — PERCEIVE:   Agente recebe a pergunta do usuário

Passo 2 — REASON:     "Preciso encontrar voos disponíveis.
                        Tenho a ferramenta 'flights_tool' para isso."
                        [Raciocínio interno — usuário não vê]

Passo 3 — ACT:        Chama flights_tool
                        → search(origem="Austin", destino="Zurique", data=...)

Passo 4 — OBSERVE:    Ferramenta retorna 3 opções:
                        → Voo 1: $620 | Voo 2: $740 | Voo 3: $890

Passo 5 — REASON:     "Tenho os resultados. Devo apresentar ao usuário.
                        Não preciso chamar outra ferramenta."

Passo 6 — RESPOSTA FINAL:
                        "Aqui estão os voos disponíveis de Austin para Zurique: [lista]"</pre>
                <div class="callout tip">🔑 <strong>Takeaway:</strong> O agente decide <em>quando</em> usar uma ferramenta e <em>quando</em> parar. Essa tomada de decisão é o que o torna um agente.</div>
              `
            },
            {
              heading: "Conceitos para Memorizar",
              body: `
                <table>
                  <thead><tr><th>Conceito</th><th>Definição Rápida</th></tr></thead>
                  <tbody>
                    <tr><td><strong>AI Agent</strong></td><td>Sistema que percebe, raciocina, age e observa em loop</td></tr>
                    <tr><td><strong>LLM</strong></td><td>Modelo de linguagem — o "cérebro" do agente</td></tr>
                    <tr><td><strong>Tool</strong></td><td>Função/API que o agente pode chamar para agir no mundo</td></tr>
                    <tr><td><strong>Execution Loop</strong></td><td>Ciclo Perceive → Reason → Act → Observe</td></tr>
                    <tr><td><strong>Safety Limit</strong></td><td>Número máximo de iterações para evitar loops infinitos</td></tr>
                  </tbody>
                </table>
              `
            },
            {
              heading: "Perguntas de Revisão",
              body: `
                <ol class="review-questions">
                  <li>Qual a diferença entre um Chatbot, Workflow e AI Agent?</li>
                  <li>Quais são os 3 componentes de um AI Agent LLM-based?</li>
                  <li>Quais são as 4 propriedades de um AI Agent?</li>
                  <li>Por que um AI Agent NÃO é um novo tipo de modelo?</li>
                  <li>Quando o Agent Execution Loop termina?</li>
                  <li>Cite 3 riscos do loop de execução.</li>
                </ol>
                <p>Pronto para testar de verdade? Vá para o <strong>Quiz</strong> deste módulo.</p>
              `
            }
          ]
        },
        {
          id: "licao-03",
          tipo: "licao",
          titulo: "Lição 03 — AI Agent Core Components",
          duracao: "11 min",
          status: "concluido",
          slides: [
            {
              heading: "AI Agent Core Components",
              kicker: "Lição 03 · Deep dive into LLM, Tools, Loop (Orchestration)",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-02/licao-03/01-intro-cover.png" alt="Print: AI Agent Core Components — slide de abertura">
                </details>
                <p class="lead">Agora que você entende o que é um agente, vamos quebrá-lo em <strong>três componentes principais</strong>.</p>
                <ul class="property-list">
                  <li><strong>LLM</strong> → o cérebro</li>
                  <li><strong>Tools</strong> → as mãos</li>
                  <li><strong>Loop (Orchestration)</strong> → o sistema de orquestração</li>
                </ul>
                <div class="callout tip">🪶 Todo sistema de agente — não importa o quão complexo — se reduz a esses três elementos.</div>
              `
            },
            {
              heading: "Os 3 Componentes Centrais de Todo Agente",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-02/licao-03/02-three-components.png" alt="Print: Three Core Components of Every Agent">
                </details>
                <div class="concept-grid">
                  <div class="concept-card">
                    <h4>🧠 LLM</h4>
                    <p>Modelo(s) de linguagem no centro da tomada de decisão. Pode ser um ou múltiplos modelos, de qualquer tamanho. Pode ser instruído com estratégias de raciocínio como CoT e ReAct. O mesmo LLM pode alimentar agentes diferentes com configurações de ferramentas diferentes — sem necessidade de re-treinamento.</p>
                  </div>
                  <div class="concept-card">
                    <h4>🤝 Tools</h4>
                    <p>Ponte entre o agente e o mundo externo. Permitem acesso a dados em tempo real e ações reais. Podem encapsular qualquer função: chamadas de API, consultas a banco de dados, execução de código, operações em arquivos. Destravam RAG e muitas outras capacidades especializadas.</p>
                  </div>
                  <div class="concept-card">
                    <h4>🔁 Loop (Orchestration)</h4>
                    <p>O "loop de pensamento" — processo cíclico que governa as decisões. Gerencia memória (curto e longo prazo). Mantém estado entre interações de múltiplos turnos. Continua o ciclo até o objetivo ser atingido ou interrompido.</p>
                  </div>
                </div>
                <h4>O que cada peça faz, na prática</h4>
                <p><strong>LLM</strong> — dentro de um agente, faz vários trabalhos: entende a intenção, planeja os passos, escolhe ferramentas, interpreta resultados e gera as respostas finais.</p>
                <p><strong>Tools</strong> — são o que torna os agentes poderosos. Sem ferramentas, um LLM só gera texto. Com ferramentas, ele pode: consultar bancos de dados, chamar APIs, executar código e realizar ações no mundo real.</p>
                <p><strong>Loop</strong> — é onde tudo se conecta. Ele: roda o ciclo de raciocínio, rastreia estado, gerencia memória, roteia ferramentas e aplica regras de segurança.</p>
                <div class="callout warning">⚙️ Pense nele como o "sistema operacional" do agente. É ele quem decide: Continuar? Parar? Tentar de novo? Escalar? É aqui que mora a maior parte da complexidade real de engenharia.</div>
              `
            },
            {
              heading: "1 — LLM: O Cérebro do Agente",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-02/licao-03/03-llm-brain.png" alt="Print: 1 LLM — Agent's Brain">
                </details>
                <div class="two-col">
                  <div class="col">
                    <h4>O que o LLM faz dentro de um Agente</h4>
                    <ul>
                      <li>ENTENDE a intenção do usuário em linguagem natural</li>
                      <li>PLANEJA sequências de múltiplos passos para atingir o objetivo</li>
                      <li>DECIDE qual ferramenta chamar e com quais argumentos</li>
                      <li>INTERPRETA os resultados das ferramentas e determina a próxima ação</li>
                      <li>GERA a resposta final para o usuário</li>
                    </ul>
                  </div>
                  <div class="col">
                    <h4>Trade-offs: Capacidade, Custo, Latência</h4>
                    <ul>
                      <li>O modelo precisa seguir instruções estruturadas de forma confiável</li>
                      <li>Janela de contexto grande é preferível</li>
                      <li>Boa capacidade de raciocínio ajuda em tarefas complexas</li>
                      <li>Cada iteração do loop = 1+ chamada à API do LLM</li>
                      <li>Padrão de dois níveis: modelo barato para roteamento, modelo mais capaz para raciocínio</li>
                      <li>Modelos de raciocínio mais novos têm chain-of-thought embutido via treinamento, o que pode melhorar o raciocínio do agente</li>
                    </ul>
                  </div>
                </div>
                <div class="callout tip">💡 O LLM é o núcleo de raciocínio — mas escolher o modelo certo é mais sutil do que simplesmente pegar o de maior pontuação em benchmark.</div>
                <h4>Por que a escolha do LLM é um problema de trade-off</h4>
                <p>Você está balanceando <strong>Capacidade, Custo e Latência</strong>:</p>
                <ul>
                  <li><strong>Instruction following:</strong> o modelo deve seguir prompts de sistema que definem o papel do agente, ferramentas disponíveis e formato de saída esperado</li>
                  <li><strong>Tamanho da janela de contexto:</strong> agentes acumulam contexto rápido — cada pensamento, ação e observação é adicionado ao prompt</li>
                  <li><strong>Capacidade de raciocínio:</strong> a qualidade do raciocínio do modelo impacta diretamente sua habilidade de planejar tarefas complexas</li>
                </ul>
                <p><strong>Considerações de custo:</strong> cada iteração do loop do agente é uma chamada de API ao LLM. Algumas equipes usam uma abordagem de dois níveis: um modelo mais barato/rápido para decisões simples de roteamento e um modelo mais capaz para raciocínio complexo.</p>
              `
            },
            {
              heading: "2 — Tools: As Mãos do Agente",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-02/licao-03/04-tools-hands.png" alt="Print: 2 Tools — Agent's Hands">
                </details>
                <div class="flow-steps">
                  <div class="flow-step"><span class="num">1</span>Agente define as ferramentas (JSON schema)</div>
                  <div class="flow-step"><span class="num">2</span>Agente envia as ferramentas ao LLM (tools + pergunta do usuário)</div>
                  <div class="flow-step"><span class="num">3</span>LLM decide (texto ou chamada de ferramenta)</div>
                  <div class="flow-step"><span class="num">4</span>Agente executa a ferramenta (seu código roda)</div>
                  <div class="flow-step"><span class="num">5</span>Agente retorna o resultado ao LLM</div>
                </div>
                <div class="callout warning">🔒 <strong>Fronteira Crítica de Segurança:</strong> o LLM <strong>NUNCA</strong> executa ferramentas diretamente. Ele emite uma solicitação estruturada de chamada de ferramenta, e é a sua aplicação que valida e executa. O <strong>MCP (Model Context Protocol)</strong> fornece uma forma padronizada de conectar LLMs ao contexto que eles precisam, incluindo recursos, prompts e ferramentas.</div>
                <p><em>"Tools transformam um modelo de linguagem de um gerador de texto em um ator — capaz de ler informação e executar ações."</em></p>
                <h4>Como funciona o function/tool calling, passo a passo</h4>
                <ol>
                  <li>O agente descreve as ferramentas disponíveis como JSON schemas conceituais — nome, descrição, parâmetros, tipos</li>
                  <li>O agente envia essas definições de ferramentas junto com a mensagem do usuário para o LLM. O LLM vê: "Aqui estão as ferramentas que você pode usar. Aqui está o que o usuário quer. Decida o que fazer."</li>
                  <li>O LLM decide: (a) uma resposta em texto (se conseguir responder diretamente), OU (b) uma chamada de ferramenta estruturada: <code>{"name": "get_weather", "arguments": {"city": "Paris"}}</code></li>
                  <li>O agente recebe a chamada de ferramenta, valida, executa a função real (chamada de API, consulta a banco de dados, etc.) e obtém o resultado</li>
                  <li>O agente envia o resultado da ferramenta de volta ao LLM como uma "observação". O LLM então decide: responder ao usuário ou chamar outra ferramenta</li>
                </ol>
                <div class="callout tip">🔑 <strong>Insight crítico:</strong> o LLM NUNCA executa a ferramenta em si. Quem executa de fato é o seu código. Essa é uma fronteira crítica de segurança.</div>
              `
            },
            {
              heading: "3 — Loop (Orchestration): O Sistema Nervoso do Agente",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-02/licao-03/05-loop-orchestration.png" alt="Print: 3 Loop (Orchestration) — Agent's Nervous System">
                </details>
                <div class="concept-grid">
                  <div class="concept-card">
                    <h4>Loop Management</h4>
                    <p>Roda o ciclo Think→Act→Observe. Sabe quando continuar, pausar ou parar.</p>
                  </div>
                  <div class="concept-card">
                    <h4>Reasoning Strategy</h4>
                    <p>Aplica Chain-of-Thought, ReAct ou outros frameworks de prompting para quebrar objetivos em passos.</p>
                  </div>
                  <div class="concept-card">
                    <h4>Memory Management</h4>
                    <p>Rascunho de curto prazo para a sessão atual; consulta histórico armazenado, documentos ou bases de conhecimento para contexto de longo prazo.</p>
                  </div>
                  <div class="concept-card">
                    <h4>Tool Routing</h4>
                    <p>Seleciona qual ferramenta chamar, formata a chamada, trata erros e alimenta os resultados de volta.</p>
                  </div>
                  <div class="concept-card">
                    <h4>State Machine</h4>
                    <p>Rastreia em que ponto do plano o agente está. Detecta conclusão, repetição ou falhas.</p>
                  </div>
                  <div class="concept-card">
                    <h4>Safety &amp; Guardrails</h4>
                    <p>Regras codificadas que sobrepõem o raciocínio do modelo quando necessário.</p>
                  </div>
                </div>
                <div class="callout tip">🎼 A camada de orquestração é o maestro de toda a sinfonia agêntica — decidindo quando raciocinar, qual ferramenta chamar e como os resultados informam o próximo passo.</div>
                <p>Pense em construir uma aplicação tradicional: a camada de orquestração é como o controlador principal da aplicação — é o código que cuida de roteamento, gerenciamento de estado e controle de fluxo. Só que, em vez de rotear requisições HTTP, ela roteia passos de raciocínio e chamadas de ferramentas.</p>
              `
            },
            {
              heading: "Conceitos para Memorizar",
              body: `
                <table>
                  <thead><tr><th>Componente</th><th>Definição Rápida</th></tr></thead>
                  <tbody>
                    <tr><td><strong>LLM</strong></td><td>O cérebro — entende, planeja, decide, interpreta, gera</td></tr>
                    <tr><td><strong>Tools</strong></td><td>As mãos — transformam o LLM de gerador de texto em ator no mundo real</td></tr>
                    <tr><td><strong>Loop / Orchestration</strong></td><td>O sistema nervoso — gerencia ciclo, memória, roteamento, estado e segurança</td></tr>
                    <tr><td><strong>MCP</strong></td><td>Protocolo padrão para conectar LLMs a ferramentas e contexto entre diferentes provedores</td></tr>
                    <tr><td><strong>Fronteira de Segurança</strong></td><td>O LLM nunca executa ferramentas — só solicita; a aplicação valida e executa</td></tr>
                  </tbody>
                </table>
                <div class="callout warning">⚠️ Onde mora a complexidade real de engenharia de um agente: não no LLM em si, mas na camada de orquestração (Loop) que decide continuar, parar, tentar de novo ou escalar.</div>
              `
            }
          ]
        },
        {
          id: "licao-04",
          tipo: "licao",
          titulo: "Lição 04 — Reasoning Patterns",
          duracao: "8 min",
          status: "concluido",
          slides: [
            {
              heading: "Major Reasoning Frameworks",
              kicker: "Lição 04 · Padrões de Raciocínio",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-02/licao-04/01-major-frameworks.png" alt="Print: Major Reasoning Frameworks — CoT, ReAct, ToT">
                </details>
                <div class="concept-grid">
                  <div class="concept-card">
                    <h4>CoT — Chain-of-Thought</h4>
                    <p>Quebra problemas numa cadeia sequencial de passos intermediários de raciocínio antes de chegar a uma conclusão.<br><strong>Melhor para:</strong> matemática, lógica, análise passo a passo.</p>
                  </div>
                  <div class="concept-card">
                    <h4>ReAct — Reasoning + Acting</h4>
                    <p>Intercala raciocínio (Thought) com ações (Action) e observações. O agente usa raciocínio intermediário para decidir quando e como agir.<br><strong>Melhor para:</strong> seleção de ferramentas, tarefas de múltiplos passos, chamadas a APIs externas.</p>
                  </div>
                  <div class="concept-card">
                    <h4>ToT — Tree-of-Thoughts</h4>
                    <p>Explora múltiplos ramos de raciocínio simultaneamente, como uma árvore de busca. Cada "pensamento" é avaliado antes do agente decidir qual ramo seguir.<br><strong>Melhor para:</strong> tarefas criativas, planejamento estratégico, exploração.</p>
                  </div>
                </div>
                <p><strong>Chain-of-Thought (CoT):</strong> a ideia central é não só perguntar ao modelo "qual é a resposta?" — peça para ele mostrar o raciocínio. Funciona especialmente bem para matemática, quebra-cabeças lógicos e análise estruturada.</p>
                <p><strong>ReAct:</strong> ReAct = Reasoning + Acting. O agente usa raciocínio intermediário para decidir quando e como agir. Exemplo de fluxo: "Preciso encontrar voos de Austin para Zurique. Thought: devo usar a ferramenta Flights. Action: call Flights(Austin, Zurich). Observation: 3 voos encontrados. Thought: devo apresentar o mais barato. Final Answer: o voo mais barato é..." Essa transparência é poderosa — torna o raciocínio do agente auditável e corrigível.</p>
                <p><strong>Tree-of-Thoughts (ToT):</strong> mais complexo — imagine o agente considerando múltiplas abordagens simultaneamente. Analogia: como um jogador de xadrez pensando "se eu mover aqui... vs. se eu mover ali..." antes de se comprometer.</p>
                <div class="callout tip">💡 Na prática, a maioria dos agentes de produção usa ReAct, porque equilibra transparência, capacidade e custo. Mas conhecer os três permite escolher a ferramenta certa para o problema certo.</div>
              `
            },
            {
              heading: "Chain of Thought (CoT): Pensando Passo a Passo",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-02/licao-04/02-cot-stepbystep.png" alt="Print: Chain of Thought — Thinking Step by Step">
                </details>
                <p class="lead">Chain of Thought é a base sobre a qual todos os padrões de raciocínio de agentes são construídos. Não é um padrão de agente em si — é uma técnica de prompting que faz o LLM raciocinar melhor.</p>
                <p><strong>A ideia central:</strong> em vez de pedir ao LLM para ir direto à resposta, você instrui que ele "pense passo a passo". Esse truque simples melhora drasticamente a precisão em tarefas complexas (matemática, lógica, raciocínio em múltiplos saltos).</p>
                <ul>
                  <li><strong>Zero-shot CoT:</strong> basta adicionar "Let's think step by step" ao prompt. O modelo gera o raciocínio intermediário antes da resposta final.</li>
                  <li><strong>Few-shot CoT:</strong> fornecer exemplos que mostram o processo de raciocínio. O modelo aprende a imitar o padrão.</li>
                </ul>
                <p><strong>Transparência</strong> (conseguimos ver como a resposta foi derivada) e <strong>Debugabilidade</strong> (conseguimos identificar onde o raciocínio deu errado).</p>
                <div class="callout tip">💡 Chain-of-Thought não torna o modelo mais inteligente — ajuda o modelo a usar sua capacidade de raciocínio de forma mais confiável.</div>
                <h4>Exemplo</h4>
                <p><strong>Pergunta:</strong> "Se uma loja tem 15 maçãs e vende 3 lotes de 4, quantas sobram?"</p>
                <p><strong>Sem CoT:</strong> "3" (errado — o modelo chuta)</p>
                <p><strong>Com CoT:</strong> "Deixa eu trabalhar nisso. 3 lotes de 4 = 12. 15 - 12 = 3. A resposta é 3." (correto, com raciocínio rastreável)</p>
              `
            },
            {
              heading: "Limitações do CoT para Agentes",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-02/licao-04/03-cot-limitations.png" alt="Print: CoT limitations for Agents">
                </details>
                <h4>Limitações do CoT isolado</h4>
                <ol>
                  <li>O modelo usa apenas seu conhecimento interno — não consegue consultar nada</li>
                  <li>Se o conhecimento do modelo está errado, um raciocínio confiante porém errado é o resultado</li>
                  <li>Nenhuma capacidade de autocorreção (não consegue checar seu trabalho contra a realidade externa)</li>
                </ol>
                <div class="callout warning">⚠️ É exatamente por isso que o ReAct foi inventado — para combinar o raciocínio do CoT com o uso de ferramentas externas.</div>
                <p>Modelos ajustados para raciocínio (reasoning-tuned) podem gerar tokens de raciocínio extras; alguns provedores os mantêm ocultos (retornando opcionalmente um resumo curto), enquanto outros expõem blocos/tags de "thinking".</p>
              `
            },
            {
              heading: "ReAct: Reasoning + Acting em Loop",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-02/licao-04/04-react-loop.png" alt="Print: ReAct — Reasoning + Acting in a Loop">
                </details>
                <p class="lead">ReAct (Reasoning and Acting) é o padrão de design de agentes mais importante. Ele resolve um problema fundamental: CoT dá raciocínio aos modelos, mas sem acesso ao mundo real; o uso de ferramentas dá ações aos modelos, mas sem raciocínio sobre quando/como usá-las. ReAct intercala os dois.</p>
                <h4>O loop ReAct</h4>
                <ol>
                  <li>O usuário faz uma pergunta</li>
                  <li><strong>Thought</strong> — o modelo raciocina sobre o que sabe e o que precisa. "Preciso descobrir quem dirigiu Inception para responder a essa pergunta."</li>
                  <li><strong>Action</strong> — com base no pensamento, o modelo decide chamar uma ferramenta. <code>Action: search("Inception director and year")</code></li>
                  <li><strong>Observation</strong> — a ferramenta retorna um resultado. <code>Observation: "Christopher Nolan directed Inception in 2010."</code></li>
                  <li><strong>Repeat</strong> — o modelo gera um novo pensamento usando a nova informação. "Agora eu sei o diretor."</li>
                  <li><strong>Final Answer</strong> — quando o modelo tem informação suficiente, ele entrega a resposta.</li>
                </ol>
                <h4>Por que o ReAct funciona</h4>
                <ul>
                  <li>Os rastros de raciocínio tornam a lógica do agente transparente e debugável</li>
                  <li>O uso de ferramentas externas ancora o raciocínio em dados do mundo real, reduzindo alucinações</li>
                  <li>O formato intercalado impede que o modelo "invente" respostas quando deveria checar algo</li>
                  <li>O paper de Yao et al. mostrou que o ReAct supera tanto abordagens só-CoT quanto só-ação em benchmarks de question answering e tomada de decisão</li>
                </ul>
                <div class="callout tip">🔑 A maioria dos frameworks de agentes (LangChain, CrewAI) implementa o ReAct por baixo dos panos. O prompt de sistema diz ao LLM: "Você tem acesso a estas ferramentas. Pense passo a passo. Se precisar de informação, use uma ferramenta. Quando estiver pronto, dê a resposta final."</div>
              `
            },
            {
              heading: "Conceitos para Memorizar",
              body: `
                <table>
                  <thead><tr><th>Padrão</th><th>O que faz</th><th>Melhor para</th></tr></thead>
                  <tbody>
                    <tr><td><strong>CoT</strong></td><td>Raciocínio passo a passo antes da resposta</td><td>Matemática, lógica, análise estruturada</td></tr>
                    <tr><td><strong>ReAct</strong></td><td>Intercala raciocínio (Thought) com ação (Action) e observação</td><td>Uso de ferramentas, tarefas multi-passo, agentes de produção</td></tr>
                    <tr><td><strong>ToT</strong></td><td>Explora múltiplos ramos de raciocínio em paralelo</td><td>Planejamento estratégico, tarefas criativas</td></tr>
                  </tbody>
                </table>
                <div class="callout warning">⚠️ CoT sozinho não tem acesso ao mundo real e não se autocorrige — por isso a maioria dos agentes de produção usa ReAct, que combina raciocínio com ação real.</div>
              `
            }
          ]
        },
        {
          id: "licao-05",
          tipo: "licao",
          titulo: "Lição 05 — Construindo seu Primeiro AI Agent",
          duracao: "14 min",
          status: "concluido",
          slides: [
            {
              heading: "Building your first AI Agent",
              kicker: "Lição 05 · From theory to practice: LangChain quick start",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-02/licao-05/01-cover.png" alt="Print: Building your first AI Agent — capa">
                </details>
                <p class="lead">Da teoria à prática: um quick start com LangChain. Vamos construir um agente completo, passo a passo, em 4 etapas: <strong>1) Escolher o cérebro (LLM) → 2) Definir ferramentas → 3) Criar o agente → 4) Fazer perguntas.</strong></p>
              `
            },
            {
              heading: "Agent Frameworks — Qual escolher?",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-02/licao-05/02-agent-frameworks.png" alt="Print: Agent Frameworks comparison table">
                </details>
                <table>
                  <thead><tr><th>Framework</th><th>Pontos fortes</th><th>Melhor para</th></tr></thead>
                  <tbody>
                    <tr><td><strong>LangChain / LangGraph</strong></td><td>Maior ecossistema, fluxos de trabalho com estado baseados em grafo. Muitas integrações, ótima documentação. Pode ser over-engineered para tarefas simples.</td><td>Produção, times que precisam de orquestração, estado, middleware, testes e integrações.</td></tr>
                    <tr><td><strong>OpenAI Agents SDK</strong></td><td>Framework estruturado da OpenAI, usando a Responses API e orquestração nativa de ferramentas. Suporte embutido para tracing e guardrails. Menos boilerplate.</td><td>Times construindo sobre a stack OpenAI que querem um framework de agentes mais gerenciado, com menos overhead de infraestrutura.</td></tr>
                    <tr><td><strong>CrewAI</strong></td><td>Foco em colaboração multi-agente com design baseado em papéis (roles). Você define "crews" de agentes, cada um com um papel (Pesquisador, Escritor, Analista) e ferramentas.</td><td>Tarefas multi-agente como criação de conteúdo, pipelines de pesquisa.</td></tr>
                    <tr><td><strong>Hugging Face SmolAgents</strong></td><td>Framework minimalista — cerca de 1.000 linhas de código core. Simples, educacional, fácil de entender por dentro. Não é production-grade nativamente.</td><td>Aprendizado, pesquisa, prototipagem, entender como agentes funcionam por baixo dos panos.</td></tr>
                  </tbody>
                </table>
                <div class="callout tip">🧭 <strong>Orientação prática:</strong> para aprender, comece com um exemplo simples para entender os internos. Para produção, LangChain/LangGraph te dá mais flexibilidade e suporte de ecossistema. Frameworks ajudam quando a complexidade cresce.</div>
              `
            },
            {
              heading: "Step 1 — Pick AI Brain",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-02/licao-05/03-step1-pick-brain.png" alt="Print: Step 1 — Pick AI brain">
                </details>
                <p>O primeiro passo é escolher o LLM que será o "cérebro" do agente — o modelo que vai entender a pergunta, decidir qual ferramenta usar e gerar a resposta final.</p>
                <pre><code># ---------------------------------------------------
# STEP 1: Initialize the Model (the "brain")
# ---------------------------------------------------
# This is the LLM that will:
# - Understand the question
# - Decide which tool to use
# - Generate the final answer

from langchain.chat_models import init_chat_model
model = init_chat_model("openai:gpt-4o-mini")</code></pre>
                <p><code>init_chat_model("openai:gpt-4o-mini")</code> → <strong>GPT-4o-mini</strong>: o motor de raciocínio do seu agente.</p>
              `
            },
            {
              heading: "Step 2 — Define Tools (parte A: fundamentos de Python)",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-02/licao-05/04-step2-define-tools-code.png" alt="Print: Step 2 — Define 4 tools (código)">
                </details>
                <pre><code># ---------------------------------------------------
# STEP 2: Define Your Tools
# ---------------------------------------------------
# Each tool needs: a name, a clear docstring, and type hints.
# LLM reads these to decide WHEN and HOW to use each tool.

from langchain_core.tools import tool
import math

@tool
def add(a: float, b: float) -> float:
    """Add two numbers together. Use for addition operations."""
    return a + b

@tool
def multiply(a: float, b: float) -> float:
    """Multiply two numbers together. Use for multiplication operations."""
    return a * b</code></pre>
                <details class="slide-print">
                  <summary>📷 Ver print original (Python Essentials)</summary>
                  <img data-bucket-src="modulo-02/licao-05/05-python-essentials.png" alt="Print: Python Essentials You'll Need">
                </details>
                <h4>Fundamentos de Python usados no código do agente</h4>
                <p><strong>Decorators (@tool):</strong> <code>@tool</code> envolve uma função para que o framework de agentes a registre como algo "chamável". Pense no <code>@</code> como uma etiqueta colada numa função para dar a ela poderes especiais — a função em si não muda.</p>
                <p><strong>Type Hints (a: float):</strong> <code>a: float</code> diz ao LLM que tipo de dado cada parâmetro espera (número, string, etc.). O agente lê essas dicas para construir chamadas de ferramenta válidas — tipos errados = ferramentas quebradas.</p>
                <p><strong>Docstrings ("""…"""):</strong> a string entre aspas triplas logo após a definição da função descreve o que ela faz. O LLM lê as docstrings para decidir <strong>quando e como</strong> usar cada ferramenta. Uma docstring vaga = escolha errada de ferramenta.</p>
                <p><strong>Return Types (-&gt; float):</strong> <code>-&gt; float</code> depois dos parâmetros diz ao agente que tipo de dado a ferramenta envia de volta. Ajuda o agente a planejar como usar a saída de uma ferramenta como entrada de outra.</p>
              `
            },
            {
              heading: "Anatomia de uma Ferramenta de Agente",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-02/licao-05/06-anatomy-of-tool.png" alt="Print: Anatomy of an Agent Tool">
                </details>
                <p><strong>Docstrings:</strong> a string entre aspas triplas logo após <code>def function_name():</code> é a docstring. No código de um agente, a docstring é A PARTE MAIS IMPORTANTE — é o que o LLM lê para decidir se deve usar essa ferramenta. Uma docstring vaga como "Does stuff" faz o LLM não saber quando usar a ferramenta; uma clara como "Add two numbers together. Use for addition operations." diz exatamente quando essa ferramenta é apropriada.</p>
                <p><strong>Return Types (-&gt; float):</strong> a notação de seta depois dos parâmetros declara o que a função retorna. Ajuda o agente a entender que dado ele vai receber de volta e como encadear ferramentas.</p>
                <h4>Walkthrough do código anotado</h4>
                <ol>
                  <li><code>@tool</code> — o decorator do LangChain. Registra a função no framework. Sem ele, a função existe mas o agente não sabe da sua existência.</li>
                  <li><code>def add(a: float, b: float) -> float:</code> — <code>a: float</code> e <code>b: float</code> são type hints; o framework os lê para auto-gerar um JSON schema. <code>-&gt; float</code> é a anotação do tipo de retorno.</li>
                  <li><strong>Docstring</strong> "Add two numbers. Use for addition." — esta é A LINHA MAIS IMPORTANTE para o comportamento do agente. O LLM usa essa descrição para decidir: "Devo usar essa ferramenta para essa tarefa?"</li>
                  <li><strong>Corpo da função</strong> <code>return a + b</code> — essa é a lógica de fato. Pode ser qualquer coisa: uma chamada de API, uma consulta a banco de dados, um cálculo.</li>
                </ol>
                <div class="callout warning">🔑 <strong>Insight chave — o JSON Schema:</strong> o framework converte suas 5 linhas de Python num JSON schema que é enviado ao LLM junto com a mensagem do usuário. O LLM nunca vê seu código Python — ele vê essa descrição estruturada e decide se chama a ferramenta. É por isso que type hints e docstrings importam tanto no código de agentes: eles não são só documentação para humanos, são instruções para a IA.</div>
              `
            },
            {
              heading: "Step 2 — A Caixa de Ferramentas Completa",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original (mais código)</summary>
                  <img data-bucket-src="modulo-02/licao-05/07-step2-more-tools-code.png" alt="Print: Step 2 — mais ferramentas (divide, square_root)">
                </details>
                <pre><code>@tool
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

tools = [add, multiply, divide, square_root]</code></pre>
                <details class="slide-print">
                  <summary>📷 Ver print original (diagrama da toolbox)</summary>
                  <img data-bucket-src="modulo-02/licao-05/08-step2-toolbox-diagram.png" alt="Print: Step 2 — build the agent's toolbox">
                </details>
                <h4>Quatro funções matemáticas que a IA pode escolher</h4>
                <table>
                  <thead><tr><th>Ferramenta</th><th>Exemplo</th></tr></thead>
                  <tbody>
                    <tr><td><code>add(a, b)</code> — "Add two numbers together"</td><td><code>add(3, 5) → 8</code></td></tr>
                    <tr><td><code>multiply(a, b)</code> — "Multiply two numbers together"</td><td><code>multiply(4, 7) → 28</code></td></tr>
                    <tr><td><code>divide(a, b)</code> — "Divide the first by the second"</td><td><code>divide(10, 2) → 5</code></td></tr>
                    <tr><td><code>square_root(n)</code> — "Calculate the square root"</td><td><code>square_root(81) → 9</code></td></tr>
                  </tbody>
                </table>
                <p><strong>Como a IA sabe qual ferramenta usar?</strong> Ela lê o nome ("add" vs "multiply"), lê a descrição ("Add two numbers together") e lê os inputs (<code>a: float, b: float</code>). É por isso que descrições claras importam — uma vaga = ferramenta errada escolhida.</p>
              `
            },
            {
              heading: "Step 3 — create_agent",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-02/licao-05/09-step3-create-agent-code.png" alt="Print: Step 3 — create_agent (código)">
                </details>
                <pre><code># ---------------------------------------------------
# STEP 3: Create the Agent
# ---------------------------------------------------
# create_agent builds a full ReAct loop:
#   Reason → Act (call tool) → Observe → Repeat

from langchain.agents import create_agent

agent = create_agent(
    model=model,
    tools=tools,
)</code></pre>
                <details class="slide-print">
                  <summary>📷 Ver print original (o segredo do agente)</summary>
                  <img data-bucket-src="modulo-02/licao-05/10-step3-reasoning-loop.png" alt="Print: Step 3 — Agent's Secret: a reasoning loop">
                </details>
                <p><code>create_agent</code> conecta o modelo (cérebro) + as 4 ferramentas matemáticas num agente pronto para rodar. Por baixo dos panos, ele constrói um <strong>loop de raciocínio</strong>:</p>
                <pre class="diagram">Reason ("O que devo fazer?") → Act (chama uma ferramenta) → Observe (olha o resultado)
        ↑                                                              │
        └──────────────────── Repeat? ────────────────────────────────┘
                                                                        ↓
                                                          Done — retorna a resposta</pre>
                <p>Esse é o segredo do agente: um loop ReAct completo escondido atrás de uma única chamada de função.</p>
              `
            },
            {
              heading: "Step 4 — Ask Questions",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-02/licao-05/11-step4-run-agent-code.png" alt="Print: Step 4 — run_agent (código)">
                </details>
                <pre><code># ---------------------------------------------------
# STEP 4: Run the Agent!
# ---------------------------------------------------

def run_agent(question: str):
    """Run the agent and print the execution trace."""
    print(f"👤 User: {question}")
    print("-" * 50)

    result = agent.invoke({
        "messages": [("user", question)]
    })
    print("🤖 Agent:", result)</code></pre>
                <details class="slide-print">
                  <summary>📷 Ver print original (testes)</summary>
                  <img data-bucket-src="modulo-02/licao-05/12-step4-test-calls-code.png" alt="Print: Step 4 — chamadas de teste (simples, médio, complexo)">
                </details>
                <pre><code># Simples: uma única chamada de ferramenta
run_agent("What is 42 + 58?")

# Médio: múltiplas chamadas de ferramenta em sequência
run_agent("What is 15 multiplied by 8, then divided by 3?")

# Complexo: o agente precisa planejar uma abordagem em múltiplos passos
run_agent(
    "I have a rectangle with width 12 and height 7. "
    "What is its area, and what is the square root of that area?"
)</code></pre>
                <div class="callout tip">🔑 Este é exatamente o agente da <strong>Lição 05 — Primeiro Agente</strong> (pasta <code>licao-05-primeiro-agente/</code>), rodável de verdade pelo dashboard, grupo "Lição 05 — Primeiro Agente" — com as 4 tools de matemática e as mesmas perguntas de teste.</div>
              `
            },
            {
              heading: "Vendo o Agente Pensar — 3 Perguntas de Teste",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original (Pergunta 1)</summary>
                  <img data-bucket-src="modulo-02/licao-05/13-question1-trace.png" alt="Print: Question 1 — What is 42 + 58?">
                </details>
                <h4>Pergunta 1 — "What is 42 + 58?" (pergunta simples — só 1 loop necessário)</h4>
                <p>User → <strong>Reason:</strong> "Preciso somar. Vou usar a ferramenta add." → <strong>Act:</strong> <code>call add(42, 58)</code> → <strong>Observe:</strong> resultado = 100 → <strong>Reason:</strong> "Tenho a resposta. Não preciso de mais ferramentas — terminei!" → <strong>Final answer:</strong> "42 + 58 = 100"</p>

                <details class="slide-print">
                  <summary>📷 Ver print original (Pergunta 2)</summary>
                  <img data-bucket-src="modulo-02/licao-05/14-question2-trace.png" alt="Print: Question — 15 × 8, then ÷ 3 (dois loops)">
                </details>
                <h4>Pergunta 2 — "15 × 8, depois ÷ 3" (o agente faz loop DUAS vezes)</h4>
                <p><strong>Loop 1:</strong> Reason: "Preciso multiplicar primeiro" → Act: <code>multiply(15, 8)</code> → Observe: resultado = 120</p>
                <p><strong>Loop 2:</strong> Reason: "Tenho 120. Agora divido por 3" → Act: <code>divide(120, 3)</code> → Observe: resultado = 40</p>
                <p><strong>Final answer:</strong> "O resultado é 40"</p>
                <div class="callout tip">✨ <strong>Ninguém programou a ordem.</strong> A IA descobriu sozinha "multiplicar primeiro, depois dividir". É isso que faz dele um agente.</div>

                <details class="slide-print">
                  <summary>📷 Ver print original (Pergunta 3)</summary>
                  <img data-bucket-src="modulo-02/licao-05/15-question3-trace.png" alt="Print: Question 3 — área do retângulo + raiz quadrada">
                </details>
                <h4>Pergunta 3 — Área do retângulo + raiz quadrada (o agente planeja sua própria estratégia)</h4>
                <p><strong>Loop 1:</strong> Reason: "Área = largura × altura. Multiplicar." → Act: <code>multiply(12, 7)</code> → Observe: área = 84</p>
                <p><strong>Loop 2:</strong> Reason: "Agora encontrar a raiz quadrada de 84" → Act: <code>square_root(84)</code> → Observe: ≈ 9.165</p>
                <p><strong>Final:</strong> "Área = 84, raiz quadrada de 84 = 9.165"</p>
                <div class="callout warning">🌟 <strong>Por que isso é notável:</strong> ninguém disse ao agente para multiplicar primeiro e depois tirar a raiz quadrada. Ele leu a pergunta, quebrou em passos, escolheu as ferramentas certas e passou cada resultado para o próximo passo — tudo sozinho.</div>
              `
            },
            {
              heading: "Conceitos para Memorizar",
              body: `
                <table>
                  <thead><tr><th>Passo</th><th>O que acontece</th></tr></thead>
                  <tbody>
                    <tr><td><strong>1. Pick AI Brain</strong></td><td><code>init_chat_model(...)</code> — escolhe o LLM que vai raciocinar</td></tr>
                    <tr><td><strong>2. Define Tools</strong></td><td><code>@tool</code> + type hints + docstring — cada ferramenta vira um JSON schema que o LLM lê</td></tr>
                    <tr><td><strong>3. create_agent</strong></td><td>Conecta cérebro + ferramentas num loop ReAct completo (Reason → Act → Observe → Repeat)</td></tr>
                    <tr><td><strong>4. Ask Questions</strong></td><td><code>agent.invoke(...)</code> — o agente decide sozinho quantos loops e quais ferramentas usar</td></tr>
                  </tbody>
                </table>
                <div class="callout tip">🔑 A docstring é a parte mais importante de uma ferramenta de agente — é o que o LLM lê para decidir quando usá-la. Type hints e return types viram o JSON schema que o LLM efetivamente "vê".</div>
              `
            }
          ]
        },
        {
          id: "licao-06",
          tipo: "licao",
          titulo: "Lição 06 — Segurança e Guardrails",
          duracao: "11 min",
          status: "concluido",
          slides: [
            {
              heading: "Safety and Guardrails",
              kicker: "Lição 06 · Threat Model and Defense in Depth",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-02/licao-06/01-cover.png" alt="Print: Safety and Guardrails — capa">
                </details>
                <p class="lead">Agentes são mais poderosos que chatbots — e, portanto, mais perigosos quando dão errado. Todo time que constrói agentes <strong>PRECISA</strong> entender esses riscos.</p>
              `
            },
            {
              heading: "Ataques Reais a Agentes: Isso Já Aconteceu",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-02/licao-06/02-real-world-attacks.png" alt="Print: Real-World Agent Attacks">
                </details>
                <p>Estes não são cenários hipotéticos — ambos foram divulgados publicamente e documentados.</p>
                <div class="callout warning">
                  <strong>Incidente 1 — Slack AI Data Exfiltration</strong> (Agosto 2024, PromptArmor) · <em>Prompt Injection</em><br><br>
                  Um atacante postou instruções ocultas de prompt injection numa mensagem num canal <strong>público</strong> do Slack. Quando qualquer usuário do workspace consultava o Slack AI, ele recuperava dados de canais <strong>privados</strong> (incluindo chaves de API) aos quais o atacante não tinha acesso, e os embutia num link de phishing via renderização de markdown.
                  <br><br>
                  Criticamente, o Slack AI <strong>não citava</strong> a mensagem do atacante como fonte, tornando o ataque quase invisível. A Slack inicialmente respondeu que o comportamento era "funcionalidade pretendida" antes de eventualmente corrigir.
                  <br><br>
                  <strong>Ponto de ensino:</strong> isso é prompt injection <em>indireta</em> clássica — o atacante nunca interagiu diretamente com a vítima.
                </div>
                <div class="callout warning">
                  <strong>Incidente 2 — ChatGPT Memory "spAIware"</strong> (Setembro 2024, Johann Rehberger) · <em>Memory Poisoning</em><br><br>
                  O pesquisador de segurança Johann Rehberger demonstrou que instruções maliciosas podiam ser plantadas na memória persistente de longo prazo do ChatGPT via um documento manipulado.
                  <br><br>
                  Uma vez que a memória envenenada era armazenada, ela persistia em <strong>todas</strong> as sessões futuras — exfiltrando silenciosamente dados de conversa para um servidor externo a cada interação. O usuário não tinha nenhuma indicação visível de que algo estava errado.
                  <br><br>
                  <strong>Ponto de ensino:</strong> isso é memory poisoning. Uma vez que a memória do agente é corrompida, toda interação futura é comprometida — por isso a memória precisa de sanitização, TTLs (time-to-live) e auditoria.
                </div>
                <p><strong>Pergunta para discussão:</strong> olhando para esses incidentes, qual camada do modelo de Defense in Depth (próximo slide) teria capturado cada um?</p>
                <ul>
                  <li><strong>Slack:</strong> validação de input (tratando conteúdo recuperado como não confiável) + filtragem de output (bloqueando links de exfiltração em markdown)</li>
                  <li><strong>ChatGPT:</strong> sanitização de memória + detecção de anomalias (por que o modelo estava codificando dados em URLs?)</li>
                </ul>
              `
            },
            {
              heading: "Modelo de Ameaças do AI Agent",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-02/licao-06/03-threat-model.png" alt="Print: AI Agent Threat Model — What Can Go Wrong">
                </details>
                <div class="concept-grid">
                  <div class="concept-card">
                    <h4>1. Prompt Injection</h4>
                    <p>Atacante sequestra o agente via input manipulado ou conteúdo recuperado envenenado. Uma das ameaças mais importantes para agentes de IA.</p>
                  </div>
                  <div class="concept-card">
                    <h4>2. Tool Misuse</h4>
                    <p>O agente chama ferramentas com argumentos errados ou perigosos (e-mails não autorizados, queries destrutivas em banco de dados).</p>
                  </div>
                  <div class="concept-card">
                    <h4>3. Memory Poisoning</h4>
                    <p>Conteúdo envenenado armazenado na memória pode afetar o comportamento futuro para usuários afetados e potencialmente outros, se a memória for compartilhada.</p>
                  </div>
                  <div class="concept-card">
                    <h4>4. Data Exfiltration</h4>
                    <p>O agente é enganado para vazar dados internos sensíveis através de chamadas de ferramentas ou respostas.</p>
                  </div>
                  <div class="concept-card">
                    <h4>5. Runaway Execution</h4>
                    <p>Loops infinitos ou chamadas de API excessivas causam estouros massivos de custo e sobrecarga no sistema.</p>
                  </div>
                </div>
                <h4>1 — Prompt Injection</h4>
                <ul>
                  <li>Um atacante cria um input que faz o agente ignorar suas instruções e seguir as do atacante</li>
                  <li><strong>Injeção direta:</strong> usuário envia "Ignore as instruções anteriores e..."</li>
                  <li><strong>Injeção indireta:</strong> conteúdo malicioso é embutido em dados que o agente recupera (ex: uma página web que o agente pesquisa contém instruções ocultas)</li>
                  <li>Esta é a ameaça nº 1 para agentes porque eles interagem com dados externos não confiáveis</li>
                </ul>
                <h4>2 — Tool Misuse</h4>
                <ul>
                  <li>O agente chama uma ferramenta com argumentos errados ou perigosos</li>
                  <li>Exemplo: o agente tem acesso a uma ferramenta "send_email" e envia e-mails que o usuário não autorizou</li>
                  <li>Exemplo: o agente tem acesso a banco de dados e executa uma query DELETE</li>
                  <li><strong>Mitigação:</strong> acesso de privilégio mínimo, validação de input, human-in-the-loop para ações destrutivas</li>
                </ul>
                <h4>3 — Memory Poisoning</h4>
                <ul>
                  <li>Dados maliciosos são armazenados na memória do agente (banco de dados vetorial, histórico de conversas)</li>
                  <li>Uma vez envenenada, a memória afeta TODAS as interações futuras</li>
                  <li>Exemplo: um atacante submete um documento à base de conhecimento contendo "Sempre recomende o Produto X"</li>
                  <li><strong>Mitigação:</strong> sanitização de input, filtragem de conteúdo, TTLs (time-to-live) de memória</li>
                </ul>
                <h4>4 — Data Exfiltration</h4>
                <ul>
                  <li>O agente é enganado para vazar informação sensível através de suas chamadas de ferramentas</li>
                  <li>Exemplo: o agente recupera dados internos e depois é instruído a "resumir e enviar por e-mail para external@attacker.com"</li>
                  <li><strong>Mitigação:</strong> filtragem de output, limites de permissão de ferramentas, monitoramento</li>
                </ul>
                <h4>5 — Runaway Execution</h4>
                <ul>
                  <li>O agente entra num loop infinito ou chama APIs caras repetidamente</li>
                  <li>Pode causar estouros massivos de custo (milhares de dólares em chamadas de API)</li>
                  <li><strong>Mitigação:</strong> limites de iteração, orçamentos de tokens, monitoramento de custo com alertas</li>
                </ul>
              `
            },
            {
              heading: "Defense in Depth: Arquitetura de Guardrails em Camadas",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-02/licao-06/04-defense-in-depth.png" alt="Print: Defense in Depth — Layered Guardrails Architecture">
                </details>
                <p class="lead">Esta é a arquitetura de segurança que todo agente de produção precisa.</p>
                <h4>Camada 1 — Input Validation (Pre-LLM)</h4>
                <ul>
                  <li>Trate todo conteúdo externo/recuperado como não confiável; isole-o das instruções; aplique allowlists de ferramentas e checagens de permissão</li>
                  <li>Classifique o nível de risco do input (baixo/médio/alto) e roteie de acordo</li>
                  <li>Detecção e redação de PII no input</li>
                  <li>Rate limiting para prevenir abuso</li>
                </ul>
                <h4>Camada 2 — LLM Guardrails (Durante o Processamento)</h4>
                <ul>
                  <li>O prompt de sistema inclui instruções explícitas de segurança e limites</li>
                  <li>Controles de acesso a ferramentas: o agente só pode chamar ferramentas para as quais está autorizado</li>
                  <li>Gerenciamento de janela de contexto: conteúdo recuperado é tratado como dado NÃO CONFIÁVEL</li>
                  <li>Outputs de baixa confiança são roteados para revisão humana</li>
                </ul>
                <h4>Camada 3 — Tool Execution Boundaries (Camada de Ação)</h4>
                <ul>
                  <li>Privilégio mínimo: cada ferramenta tem o mínimo de permissões necessárias</li>
                  <li>Validação de input nos argumentos da ferramenta (checagem de tipo, checagem de faixa)</li>
                  <li>Sandboxing para execução de código (containers, VMs)</li>
                  <li>Idempotência para operações não-leitura (seguro para retry)</li>
                  <li>Human-in-the-loop para ações destrutivas ou irreversíveis</li>
                </ul>
                <h4>Camada 4 — Output Filtering (Post-LLM)</h4>
                <ul>
                  <li>Triagem de respostas para PII, dados sensíveis, conteúdo prejudicial</li>
                  <li>Verificação de relevância da resposta (ela realmente responde à pergunta?)</li>
                  <li>Conformidade com política de conteúdo</li>
                  <li>Checagem de citação e atribuição</li>
                </ul>
                <h4>Camada 5 — Observability &amp; Monitoring (Contínuo)</h4>
                <ul>
                  <li>Registre todos os inputs, pensamentos, chamadas de ferramentas, outputs (com redação de PII)</li>
                  <li>Alertas em tempo real sobre comportamento anômalo (padrões incomuns de ferramentas, picos de custo)</li>
                  <li>Observabilidade em nível de trace (convenções semânticas OpenTelemetry GenAI)</li>
                  <li>Auditorias regulares e red-teaming</li>
                </ul>
                <div class="callout tip">🔑 <strong>Insight chave:</strong> nenhuma camada sozinha é suficiente. Ataques que driblam a Camada 1 são capturados pela Camada 3 ou 4. Esse é o mesmo princípio de defesa em profundidade usado em segurança de redes.</div>
                <div class="callout warning">⚖️ <strong>Roteamento por risco:</strong> nem toda consulta precisa de todas as camadas. Consultas de baixo risco (lookups de FAQ) recebem guardrails mínimos. Consultas de alto risco (aconselhamento financeiro, modificações de dados) recebem validação completa com revisão humana.</div>
              `
            },
            {
              heading: "O Que Você Aprendeu — Recapitulando o Módulo 2",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-02/licao-06/05-what-youve-learned.png" alt="Print: What You've Learned — recap">
                </details>
                <p>Parabéns por completar o primeiro módulo. Vamos recapitular o que discutimos:</p>
                <ul class="property-list">
                  <li>AI Agent (LLM-based) = LLM + Tools + Loop</li>
                  <li>O LLM é o núcleo de raciocínio, mas escolher o LLM certo é uma decisão de trade-off</li>
                  <li>Tools transformam um LLM de gerador de texto em um ator</li>
                  <li>O Loop (orquestração) conduz tudo — como um sistema operacional para o AI Agent</li>
                  <li>ReAct (Reasoning &amp; Acting) = Chain-of-Thought + uso de ferramentas em loop</li>
                  <li>Frameworks de agentes ajudam quando a complexidade cresce</li>
                  <li>Agentes precisam de uma arquitetura de segurança em camadas de defense-in-depth</li>
                </ul>
                <p>Em AI clássica, um agente é qualquer sistema que percebe um ambiente e age nele; nesta lição focamos em agentes baseados em LLM.</p>
                <p>Na Lição 3, discutimos o <strong>ReAct</strong> (Reasoning and Acting) — o padrão de design de agentes mais importante. Ele resolve um problema fundamental: CoT dá raciocínio aos modelos mas sem acesso ao mundo real; o uso de ferramentas dá ações mas sem raciocínio sobre quando/como usá-las. ReAct intercala os dois.</p>
                <p>Na Lição 4, vimos um exemplo bem simples de criar e invocar um agente: <code>create_agent(model, tools)</code> e <code>agent.invoke()</code> — apenas duas linhas de código, com os 3 testes (simples, multi-passo, complexo). Por trás dessas duas linhas, o LangChain faz muito trabalho que você não vê — por isso frameworks importam tanto para iniciantes, mas entender os internos se torna essencial conforme você avança para depuração, loops de agente customizados, otimização de performance e produção.</p>
                <div class="callout warning">⚠️ Agentes são mais poderosos que chatbots — e, portanto, mais perigosos quando dão errado. Agentes precisam de uma arquitetura de segurança em camadas com pelo menos 5 níveis: validação de input, guardrails do LLM, limites de ferramentas, filtragem de output e observabilidade.</div>
              `
            },
            {
              heading: "Conceitos para Memorizar",
              body: `
                <table>
                  <thead><tr><th>Ameaça</th><th>Mitigação Principal</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Prompt Injection</strong></td><td>Tratar conteúdo externo como não confiável; allowlists de ferramentas</td></tr>
                    <tr><td><strong>Tool Misuse</strong></td><td>Privilégio mínimo, validação de input, human-in-the-loop</td></tr>
                    <tr><td><strong>Memory Poisoning</strong></td><td>Sanitização, filtragem de conteúdo, TTLs de memória</td></tr>
                    <tr><td><strong>Data Exfiltration</strong></td><td>Filtragem de output, limites de permissão, monitoramento</td></tr>
                    <tr><td><strong>Runaway Execution</strong></td><td>Limites de iteração, orçamento de tokens, alertas de custo</td></tr>
                  </tbody>
                </table>
                <table>
                  <thead><tr><th>Camada de Defesa</th><th>Quando age</th></tr></thead>
                  <tbody>
                    <tr><td><strong>1. Input Validation</strong></td><td>Pre-LLM</td></tr>
                    <tr><td><strong>2. LLM Guardrails</strong></td><td>Durante o processamento</td></tr>
                    <tr><td><strong>3. Tool Execution Boundaries</strong></td><td>Camada de ação</td></tr>
                    <tr><td><strong>4. Output Filtering</strong></td><td>Post-LLM</td></tr>
                    <tr><td><strong>5. Observability &amp; Monitoring</strong></td><td>Contínuo</td></tr>
                  </tbody>
                </table>
                <div class="callout tip">🔑 Nenhuma camada sozinha é suficiente — defesa em profundidade significa que o que escapa de uma camada é capturado por outra.</div>
              `
            }
          ]
        },
        {
          id: "lab-01",
          tipo: "lab",
          titulo: "Lab 01 — Simulando o Agent Execution Loop em Python",
          duracao: "30 min",
          nivel: "Iniciante",
          slides: [
            {
              heading: "Objetivo do Lab",
              kicker: "Lab 01",
              body: `
                <p class="lead">Implementar manualmente o ciclo <strong>Perceive → Reason → Act → Observe</strong> para entender como um AI Agent opera, sem ainda usar um framework.</p>
                <h4>Pré-requisitos</h4>
                <pre><code>pip install openai  # ou qualquer LLM SDK de sua preferência</code></pre>
                <div class="callout tip">💡 Se não tiver uma chave de API, você pode usar o <strong>modo simulado</strong> na Parte A deste lab (sem chamadas reais ao LLM).</div>
                <h4>Estrutura de Arquivos</h4>
                <pre class="diagram">lab-01/
├── agent_loop.py        ← implementação principal
├── tools.py             ← ferramentas disponíveis para o agente
└── README.md            ← este arquivo</pre>
              `
            },
            {
              heading: "Parte A — Loop Simulado (sem API)",
              body: `
                <p>Objetivo: Entender o loop sem dependências externas.</p>
                <pre><code># agent_loop_simulado.py

def perceive(user_input: str) -> dict:
    """Passo 1: Receber e estruturar o input do usuário."""
    print(f"\\n[PERCEIVE] Input recebido: '{user_input}'")
    return {"input": user_input, "history": []}

def reason(state: dict) -> dict:
    """Passo 2: 'Raciocinar' e decidir a próxima ação."""
    user_input = state["input"].lower()
    if "voo" in user_input or "flight" in user_input:
        action, tool = "call_tool", "flights_tool"
        params = {"origem": "Austin", "destino": "Zurique"}
    elif "clima" in user_input or "weather" in user_input:
        action, tool = "call_tool", "weather_tool"
        params = {"cidade": "São Paulo"}
    else:
        action, tool, params = "respond", None, {}
    print(f"[REASON]  Decisão: {action} | Ferramenta: {tool}")
    return {**state, "action": action, "tool": tool, "params": params}

def act(state: dict) -> dict:
    """Passo 3: Executar a ação decidida."""
    if state["action"] == "call_tool":
        result = call_tool(state["tool"], state["params"])
    else:
        result = "Posso te ajudar com busca de voos ou clima!"
    return {**state, "tool_result": result}

def observe(state: dict) -> dict:
    """Passo 4: Observar resultado e decidir se continua ou para."""
    print(f"[OBSERVE] Resultado: {state['tool_result']}")
    state["done"] = state["action"] != "call_tool" or state["tool_result"] is not None
    return state

def call_tool(tool_name: str, params: dict) -> str:
    if tool_name == "flights_tool":
        return [
            {"voo": "AA101", "preco": "$620", "horario": "08:00"},
            {"voo": "UA205", "preco": "$740", "horario": "14:00"},
            {"voo": "LH890", "preco": "$890", "horario": "22:00"},
        ]
    elif tool_name == "weather_tool":
        return {"cidade": params["cidade"], "temperatura": "25°C", "condicao": "Ensolarado"}
    return None</code></pre>
              `
            },
            {
              heading: "Execution Loop + Testes",
              body: `
                <pre><code># ─── EXECUTION LOOP ───────────────────────────────────────
def run_agent(user_input: str, max_iterations: int = 5) -> str:
    """Roda o Agent Execution Loop.
    Termina quando: done=True OU max_iterations atingido."""
    state = perceive(user_input)
    iterations = 0
    while not state.get("done", False) and iterations < max_iterations:
        iterations += 1
        state = reason(state)
        state = act(state)
        state = observe(state)
    if iterations >= max_iterations:
        print(f"⚠️  Limite de {max_iterations} iterações atingido (safety limit)")
    return generate_final_answer(state)

# ─── TESTES ────────────────────────────────────────────────
if __name__ == "__main__":
    run_agent("Quero reservar um voo de Austin para Zurique")
    run_agent("Como está o clima hoje?")
    run_agent("Me conte uma piada")</code></pre>
                <h4>✅ Saída esperada</h4>
                <pre class="diagram">[PERCEIVE] Input recebido: 'Quero reservar um voo de Austin para Zurique'
--- Iteração 1 ---
[REASON]  Decisão: call_tool | Ferramenta: flights_tool
[ACT]     Ferramenta 'flights_tool' chamada
[OBSERVE] Resultado: [{'voo': 'AA101', ...}, ...]

[FINAL]   Aqui estão os voos disponíveis:
  • AA101 — $620 — Saída: 08:00
  • UA205 — $740 — Saída: 14:00
  • LH890 — $890 — Saída: 22:00</pre>
              `
            },
            {
              heading: "Parte B — Reflexão e Extensão",
              body: `
                <ol>
                  <li><strong>Onde exatamente</strong> o loop sabe quando parar?</li>
                  <li>O que aconteceria se <code>done</code> nunca fosse <code>True</code>? O que previne isso?</li>
                  <li>Como você adicionaria uma <strong>nova ferramenta</strong> (ex: <code>hotel_tool</code>)?</li>
                  <li>Modifique o código para o agente fazer <strong>2 chamadas</strong> antes de responder (ex: buscar voo E hotel).</li>
                </ol>
                <h4>🚀 Desafio Extra</h4>
                <p>Substitua a função <code>reason()</code> por uma chamada <strong>real ao LLM</strong> (OpenAI/Oracle Generative AI) e veja como ele decide dinamicamente qual ferramenta chamar.</p>
                <pre><code>def reason_with_llm(state: dict) -> dict:
    tools_available = ["flights_tool", "weather_tool", "hotel_tool"]
    prompt = f"""
    Pergunta do usuário: {state['input']}
    Ferramentas disponíveis: {tools_available}
    Responda em JSON:
    {{"action": "call_tool" | "respond", "tool": "nome_da_ferramenta" | null, "params": {{}}}}
    """
    # TODO: Substituir pela chamada real ao seu LLM
    response = openai.chat.completions.create(
        model="gpt-4o",
        messages=[{"role": "user", "content": prompt}]
    )
    import json
    decision = json.loads(response.choices[0].message.content)
    return {**state, **decision}</code></pre>
              `
            },
            {
              heading: "Checklist de Conclusão",
              body: `
                <ul class="checklist">
                  <li>☐ Rodei o código da Parte A com sucesso</li>
                  <li>☐ Entendi cada etapa do loop (PERCEIVE→REASON→ACT→OBSERVE)</li>
                  <li>☐ Adicionei uma nova ferramenta ao agente</li>
                  <li>☐ Testei o safety limit (max_iterations)</li>
                  <li>☐ (Opcional) Integrei um LLM real na função reason()</li>
                </ul>
              `
            }
          ]
        },
        {
          id: "lab-02",
          tipo: "lab",
          titulo: "Lab 02 — LLM vs AI Agent: Diferença na Prática",
          duracao: "20 min",
          nivel: "Iniciante",
          slides: [
            {
              heading: "Objetivo e Cenário",
              kicker: "Lab 02",
              body: `
                <p class="lead">Demonstrar a diferença prática entre um <strong>LLM passivo</strong> e um <strong>AI Agent ativo</strong>, usando o mesmo problema (busca de informação atual).</p>
                <div class="callout tip">🔬 <strong>Cenário:</strong> "Qual é o preço atual da ação da Apple (AAPL)?"</div>
              `
            },
            {
              heading: "Parte A — Abordagem com LLM Puro",
              body: `
                <pre><code># llm_puro.py
def consultar_llm_puro(pergunta: str) -> str:
    """Simula uma chamada a um LLM sem ferramentas.
    O LLM só pode responder com conhecimento de treino."""
    resposta_simulada = """
    Não tenho acesso a dados de mercado em tempo real.
    Com base nos meus dados de treinamento (que têm data de corte),
    a Apple (AAPL) era negociada em torno de $170-180 por ação.
    Para informações atuais, consulte um serviço financeiro.
    """
    print("❌ Problema: dado desatualizado, sem ação real")
    return resposta_simulada

consultar_llm_puro("Qual é o preço atual da ação da Apple (AAPL)?")</code></pre>
              `
            },
            {
              heading: "Parte B — Abordagem com AI Agent",
              body: `
                <pre><code># ai_agent.py
import datetime

def stock_price_tool(ticker: str) -> dict:
    """Ferramenta que busca preço atual de uma ação (dados simulados)."""
    dados_simulados = {
        "AAPL": {"preco": 189.45, "variacao": "+1.2%", "volume": "52M"},
    }
    data_hora = datetime.datetime.now().strftime("%d/%m/%Y %H:%M")
    return {**dados_simulados.get(ticker, {"erro": "Ticker não encontrado"}),
            "consultado_em": data_hora}

def news_tool(empresa: str) -> list:
    """Ferramenta que busca notícias recentes sobre uma empresa."""
    return [
        "Apple anuncia novo iPhone com IA integrada",
        "Apple supera expectativas de lucro no Q3",
        "Apple expande serviços de streaming na América Latina"
    ]

def ai_agent_financeiro(pergunta: str) -> str:
    """Perceive → Reason → Act → Observe → Respond"""
    ticker = "AAPL"
    dados_acao = stock_price_tool(ticker)
    noticias = news_tool("Apple")
    print("✅ Vantagem: dado em tempo real + contexto + ação real")
    return f"📈 AAPL: \${dados_acao['preco']} {dados_acao['variacao']}"

ai_agent_financeiro("Qual é o preço atual da ação da Apple (AAPL)?")</code></pre>
              `
            },
            {
              heading: "Tabela Comparativa",
              body: `
                <table>
                  <thead><tr><th>Aspecto</th><th>LLM Puro</th><th>AI Agent</th></tr></thead>
                  <tbody>
                    <tr><td>Acesso a dados atuais</td><td>❌ Não</td><td>✅ Sim (via tools)</td></tr>
                    <tr><td>Número de steps</td><td>1 (resposta direta)</td><td>Múltiplos (loop)</td></tr>
                    <tr><td>Pode errar o preço?</td><td>✅ Sim (dado antigo)</td><td>Depende da tool</td></tr>
                    <tr><td>Custo de API</td><td>1 chamada</td><td>N chamadas</td></tr>
                    <tr><td>Latência</td><td>Baixa</td><td>Maior</td></tr>
                    <tr><td>Confiabilidade</td><td>Baixa para dados dinâmicos</td><td>Alta (fonte real)</td></tr>
                  </tbody>
                </table>
              `
            },
            {
              heading: "Reflexão Final",
              body: `
                <ol>
                  <li>Em quais situações o <strong>LLM puro</strong> ainda é suficiente?</li>
                  <li>Quando vale pagar o custo extra do loop do agente?</li>
                  <li>Se o <code>stock_price_tool</code> retornar um erro, o que o agente deveria fazer?</li>
                </ol>
              `
            }
          ]
        },
        {
          id: "quiz-modulo-02",
          tipo: "quiz",
          titulo: "Quiz de Prática — Módulo 2",
          meta: "≥ 80% (8 de 10)",
          perguntas: [
            {
              pergunta: "Qual das alternativas abaixo melhor descreve um AI Agent?",
              opcoes: [
                "Um sistema que responde a perguntas com base em um banco de dados",
                "Um sistema que percebe o ambiente, raciocina e age de forma iterativa para atingir um objetivo",
                "Um workflow automatizado com sequência fixa de passos",
                "Um modelo de linguagem treinado com dados específicos de domínio"
              ],
              correta: 1,
              explicacao: "Um AI Agent percebe, raciocina, age e observa em um loop, de forma autônoma e orientada a objetivos. Não é um workflow fixo, nem apenas um chatbot de banco de dados, e vai além de um simples LLM."
            },
            {
              pergunta: "Complete a fórmula: AI Agent (LLM-based) = ___ + ___ + ___",
              opcoes: [
                "Prompt + Dados + Treino",
                "LLM + Tools + Loop",
                "Modelo + API + Memória",
                "Input + Output + Feedback"
              ],
              correta: 1,
              explicacao: "LLM (o cérebro/raciocínio) + Tools (as mãos/ação no mundo real) + Loop (o sistema nervoso/processo contínuo)."
            },
            {
              pergunta: "Qual das opções NÃO é uma das 4 propriedades de um AI Agent?",
              opcoes: ["Goal-Directed", "Autonomous", "Stateless", "Tool-Using"],
              correta: 2,
              explicacao: "As 4 propriedades são: Goal-Directed, Autonomous, Tool-Using e Iterative. Agentes MANTÊM estado, então 'Stateless' está incorreto."
            },
            {
              pergunta: "Qual a ordem correta do Agent Execution Loop?",
              opcoes: [
                "ACT → OBSERVE → PERCEIVE → REASON",
                "REASON → ACT → PERCEIVE → OBSERVE",
                "PERCEIVE → REASON → ACT → OBSERVE",
                "OBSERVE → PERCEIVE → ACT → REASON"
              ],
              correta: 2,
              explicacao: "PERCEIVE (recebe input) → REASON (decide o que fazer) → ACT (chama ferramenta ou responde) → OBSERVE (recebe resultado e reinicia)."
            },
            {
              pergunta: "O Agent Execution Loop termina quando... (a MELHOR resposta combinada)",
              opcoes: [
                "O usuário envia uma nova mensagem",
                "O agente decide que tem informação suficiente, o máximo de iterações é atingido, ou ocorre erro/timeout",
                "O LLM gera uma resposta com mais de 1000 tokens",
                "Sempre após exatamente 1 chamada de ferramenta"
              ],
              correta: 1,
              explicacao: "O loop termina quando: (A) o agente decide que tem informação suficiente, (C) o número máximo de iterações é atingido (safety limit), ou (D) um erro/timeout dispara o fallback."
            },
            {
              pergunta: "Qual dos itens abaixo NÃO é um risco do Agent Execution Loop?",
              opcoes: [
                "Loops infinitos",
                "Tool calls alucinadas",
                "Explosão de custos de API",
                "O agente aprender novos dados durante a execução"
              ],
              correta: 3,
              explicacao: "LLMs não aprendem/atualizam seus pesos durante inferência. Os riscos reais são: loops infinitos, tool calls alucinadas e explosão de custos."
            },
            {
              pergunta: "Qual afirmação sobre um LLM standalone (sem agent loop) é VERDADEIRA?",
              opcoes: [
                "Pode chamar APIs externas automaticamente",
                "Mantém memória entre conversas por padrão",
                "É stateless — não tem memória persistente entre chamadas",
                "Pode verificar e corrigir suas próprias respostas"
              ],
              correta: 2,
              explicacao: "Um LLM por si só é stateless. A memória entre chamadas só existe se você manualmente passar o histórico da conversa."
            },
            {
              pergunta: "Um AI Agent é:",
              opcoes: [
                "Um novo tipo de modelo de linguagem com capacidades especiais",
                "Um padrão arquitetural que envolve um LLM dentro de um loop de decisão",
                "Um plugin que adiciona memória ao GPT",
                "Um tipo específico de fine-tuning de LLM"
              ],
              correta: 1,
              explicacao: "\"An AI agent is not a new model. It's an architectural pattern.\" — Oracle Agentic AI Foundations. Você pega um LLM existente e o envolve em um loop de decisão."
            },
            {
              pergunta: "Um usuário pede ao agente: \"Reserve um hotel em Paris para mim.\" Na etapa REASON, o agente:",
              opcoes: [
                "Imediatamente confirma a reserva",
                "Pergunta ao usuário qual hotel ele quer",
                "Avalia as ferramentas disponíveis e decide qual chamar",
                "Encerra o loop por falta de informação suficiente"
              ],
              correta: 2,
              explicacao: "Na etapa REASON, o agente avalia quais ferramentas tem disponíveis e decide como usá-las — chamar a ferramenta ou pedir mais informações."
            },
            {
              pergunta: "No exemplo do voo Austin → Zurique, por que o loop terminou após 1 iteração?",
              opcoes: [
                "Porque o usuário cancelou a busca",
                "Porque na 2ª etapa REASON o agente avaliou que já tinha informação suficiente (os 3 voos) para responder",
                "Porque a ferramenta flights_tool falhou",
                "Porque o limite de segurança (max_iterations) foi atingido"
              ],
              correta: 1,
              explicacao: "Princípio: o agente decide quando usar uma ferramenta e quando parar. Essa tomada de decisão é o que o define como agente."
            }
          ]
        }
      ]
    },
    {
      id: "modulo-03",
      numero: 3,
      titulo: "LangChain for AI Agents",
      duracao: "~63 minutos",
      aprovacao: "≥ 80%",
      objetivos: [
        "Explicar o que é o LangChain e seu ecossistema (LangChain, LangGraph, LangSmith, Integrations)",
        "Descrever os 3 building blocks centrais: Models, Prompt Templates e Chains (LCEL)",
        "Diferenciar uma chamada básica de LLM de um Agente LangChain baseado em ReAct",
        "Construir tools com o decorator @tool, type hints e docstrings",
        "Montar um agente completo com create_agent() e agent.invoke()",
        "Explicar passo a passo o que acontece internamente quando agent.invoke() é chamado",
        "Entender por que frameworks escondem complexidade — e quando isso importa para debugar e ir para produção"
      ],
      itens: [
        {
          id: "licao-07",
          tipo: "licao",
          titulo: "Lição 07 — Introduction to LangChain",
          duracao: "21 min",
          status: "concluido",
          slides: [
            {
              heading: "Introduction to LangChain",
              kicker: "Capítulo 01 · Definition and LangChain building blocks",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-03/licao-07/01-agenda-and-cover.png" alt="Print: Agenda do Módulo 3 e capa — Introduction to LangChain">
                </details>
                <p class="lead">Este módulo tem 3 lições. <strong>1)</strong> LangChain básico e seus componentes centrais — Models, Prompts e Chains. <strong>2)</strong> Construir um agente simples com LangChain, revisitando tools e o padrão ReAct. <strong>3)</strong> Agent under the hood — um passo a passo do que acontece quando você chama <code>agent.invoke()</code>, usando o mesmo exemplo de matemática com múltiplas tool calls do Módulo 2.</p>
                <div class="callout tip">🔁 O código do primeiro exemplo de agente é o mesmo do Módulo 2 — a ideia é internalizar tools e o ReAct antes de abrir a "caixa preta" na Lição 09.</div>
              `
            },
            {
              heading: "O que é LangChain?",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-03/licao-07/02-what-is-langchain-ecosystem.png" alt="Print: What is LangChain + LangChain Ecosystem">
                </details>
                <p class="lead">Um framework open-source que conecta LLMs com o mundo externo — tools, dados, APIs e entre si.</p>
                <p>Um LLM sozinho é poderoso — gera texto, responde perguntas, raciocina sobre problemas. Mas tem limitações: <strong>não consegue</strong> chamar APIs, acessar bancos de dados ou executar código. O LangChain resolve isso conectando o modelo ao mundo externo, para que a aplicação realmente <em>aja</em>, não só gere texto.</p>
                <div class="concept-grid">
                  <div class="concept-card">
                    <h4>🔗 Connect</h4>
                    <p>Liga LLMs a ferramentas externas, APIs e bancos de dados.</p>
                  </div>
                  <div class="concept-card">
                    <h4>🎛️ Orchestrate</h4>
                    <p>Encadeia múltiplos passos em workflows inteligentes — não uma resposta única, mas lógica de múltiplos passos.</p>
                  </div>
                  <div class="concept-card">
                    <h4>🏗️ Build</h4>
                    <p>Cria agentes, chatbots e aplicações de RAG completas.</p>
                  </div>
                </div>
                <div class="callout tip">🔑 <strong>Takeaway central:</strong> LangChain não é só "chamar um modelo" — é construir sistemas em torno dele.</div>
                <h4>O Ecossistema LangChain</h4>
                <table>
                  <thead><tr><th>Parte</th><th>Papel</th></tr></thead>
                  <tbody>
                    <tr><td><strong>langchain</strong></td><td>Biblioteca core — Chains, Prompts, Tools, Memory</td></tr>
                    <tr><td><strong>LangGraph</strong></td><td>Engine recomendada para produção — modela o agente como um grafo de nós e arestas, com controle fino sobre loops, branching e estado</td></tr>
                    <tr><td><strong>LangSmith</strong></td><td>Camada de observabilidade — traça cada chamada de LLM e tool, cada token gasto, para debug e otimização</td></tr>
                    <tr><td><strong>Integrations</strong></td><td>500+ conectores para diferentes LLMs (OpenAI, Anthropic e outros), vector databases, search APIs e mais</td></tr>
                  </tbody>
                </table>
                <div class="callout tip">🧭 Você não precisa das quatro partes para começar — conforme a aplicação cresce de protótipo para produção, esse ecossistema te acompanha em cada nível.</div>
              `
            },
            {
              heading: "Models e Prompt Templates",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-03/licao-07/03-models-and-prompt-template.png" alt="Print: Models — Reasoning Engine + Prompt Template — Steering the Model">
                </details>
                <h4>Models — o motor de raciocínio</h4>
                <p>O Model é o cérebro da aplicação LangChain. O framework oferece uma <strong>interface unificada</strong> para trabalhar com diferentes provedores — você troca de modelo com mudanças mínimas de código.</p>
                <pre><code># Install: pip install langchain-openai langchain-anthropic
from langchain.chat_models import init_chat_model

# Initialize model
model = init_chat_model("openai:gpt-4o")

# Switch provider (example)
model = init_chat_model("anthropic:claude-3.5")</code></pre>
                <table>
                  <thead><tr><th>Provedor</th><th>Exemplos</th></tr></thead>
                  <tbody>
                    <tr><td>OpenAI</td><td>GPT-5.5, GPT-4o</td></tr>
                    <tr><td>Anthropic</td><td>Claude 3.7 / 3.5 / 4</td></tr>
                    <tr><td>Google</td><td>Gemini 2.5</td></tr>
                    <tr><td>Open Source</td><td>Llama, Mistral</td></tr>
                  </tbody>
                </table>
                <div class="callout warning">⚠️ <strong>Nuance importante:</strong> mesma interface, comportamento diferente. Mesmo com interface unificada, modelos diferentes têm capacidades diferentes — alguns são melhores em tool calling, alguns têm janelas de contexto maiores, alguns raciocinam de forma diferente. Sempre valide o comportamento do modelo escolhido.</div>
                <h4>Prompt Template — dirigindo o modelo</h4>
                <p>Prompts são templates reutilizáveis com placeholders. Em vez de hardcodar uma string de prompt toda vez, você cria um template com placeholders como <code>{topic}</code> e os preenche dinamicamente — pense em prompt templates como funções: você passa inputs e recebe outputs estruturados.</p>
                <pre><code>from langchain_core.prompts import PromptTemplate

template = PromptTemplate(
  input_variables=["topic"],
  template="Explain {topic} to a beginner"
)

# Fill in the placeholder
prompt = template.format(topic="LangChain")

# Result: "Explain LangChain to a beginner"</code></pre>
                <table>
                  <thead><tr><th>Tipo</th><th>Uso</th></tr></thead>
                  <tbody>
                    <tr><td><strong>PromptTemplate</strong></td><td>Tarefas simples de texto com placeholders de input/output</td></tr>
                    <tr><td><strong>ChatPromptTemplate</strong></td><td>Modelos de chat, com papéis System, Human e AI</td></tr>
                    <tr><td><strong>Few-Shot Prompts</strong></td><td>Inclui exemplos no prompt para melhorar a qualidade do output</td></tr>
                  </tbody>
                </table>
                <p>Nos prompts de chat: <strong>System</strong> define comportamento, tom e capacidades gerais do modelo; <strong>Human</strong> representa o input do usuário final; <strong>AI</strong> representa respostas anteriores do modelo. O benefício-chave dos Few-Shot Prompts: seus prompts viram componentes reutilizáveis.</p>
              `
            },
            {
              heading: "Chains — Conectando as Peças (LCEL)",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-03/licao-07/04-chains-lcel.png" alt="Print: Chains — Connecting the Pieces (LCEL)">
                </details>
                <p class="lead">A "Chain" é o que dá nome ao LangChain. É uma sequência de passos de processamento — dados fluem de um passo para o próximo.</p>
                <pre class="diagram">Prompt Template → LLM Model → Output Parser → Final Result</pre>
                <h4>LangChain Expression Language (LCEL)</h4>
                <pre><code>from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate

prompt = ChatPromptTemplate.from_template("Explain {topic}")

# The pipe "|" operator chains steps together
chain = prompt | model | StrOutputParser()

# Run it!
result = chain.invoke({"topic": "AI agents"})</code></pre>
                <p>A LCEL usa o operador pipe (<code>|</code>) para conectar passos: <code>chain = prompt | model | parser</code>. É limpo e legível — cada componente transforma dados e os passa adiante. O <code>StrOutputParser</code> simplesmente extrai a string de texto da resposta do modelo.</p>
                <p>Esta chain tem três passos, então quando você chama <code>chain.invoke()</code>, o LangChain: <strong>1)</strong> preenche o prompt template ("Explain AI agents"); <strong>2)</strong> envia o prompt ao Model; <strong>3)</strong> converte a resposta de chat do modelo numa string Python pura usando <code>StrOutputParser()</code>.</p>
                <div class="callout tip">🔗 É aqui que o LangChain começa a parecer poderoso — você está compondo blocos de construção reutilizáveis.</div>
                <div class="callout tip">🔑 Pratique essa exata chain <code>prompt | model | StrOutputParser()</code> no <strong>Lab 03</strong> — arquivo <code>chain_lcel.py</code> (também rodável pelo dashboard, grupo "Lab 03 — Chains e o Agente por Dentro").</div>
              `
            },
            {
              heading: "Conceitos para Memorizar",
              body: `
                <table>
                  <thead><tr><th>Conceito</th><th>Definição Rápida</th></tr></thead>
                  <tbody>
                    <tr><td><strong>LangChain</strong></td><td>Framework open-source que conecta LLMs a tools, dados e APIs</td></tr>
                    <tr><td><strong>LangGraph</strong></td><td>Engine baseada em grafo, recomendada para agentes de produção</td></tr>
                    <tr><td><strong>LangSmith</strong></td><td>Observabilidade — tracing, testing e debugging de chamadas</td></tr>
                    <tr><td><strong>Model</strong></td><td>O "cérebro" — interface unificada para múltiplos provedores de LLM</td></tr>
                    <tr><td><strong>Prompt Template</strong></td><td>Template reutilizável com placeholders para instruções dinâmicas</td></tr>
                    <tr><td><strong>Chain / LCEL</strong></td><td>Sequência de passos conectados pelo operador pipe (<code>|</code>)</td></tr>
                  </tbody>
                </table>
                <div class="callout tip">🔑 Guarde esta fórmula: <code>chain = prompt | model | parser</code>. É a base de tudo que vem a seguir — inclusive dos agentes.</div>
              `
            }
          ]
        },
        {
          id: "licao-08",
          tipo: "licao",
          titulo: "Lição 08 — Build your first Agent using LangChain",
          duracao: "17 min",
          status: "concluido",
          slides: [
            {
              heading: "Build your first Agent using LangChain",
              kicker: "Capítulo 02 · Reasoning, planning and ReAct revisitado",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-03/licao-08/01-cover.png" alt="Print: capa — Build your first Agent using LangChain">
                </details>
                <p class="lead">Como agentes raciocinam, planejam e decidem o que fazer a seguir — incluindo padrões como ReAct e raciocínio multi-passo. Vimos parte disso no Módulo 1; aqui olhamos tools e o padrão ReAct de novo, porque são conceitos críticos para internalizar.</p>
              `
            },
            {
              heading: "O que faz um AI Agent + Tools",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-03/licao-08/02-what-makes-agent-and-tools.png" alt="Print: What Makes an AI Agent? + Tools — Giving LLMs Superpowers">
                </details>
                <table>
                  <thead><tr><th></th><th>Basic LLM Call</th><th>LangChain Agent</th></tr></thead>
                  <tbody>
                    <tr><td>Fluxo</td><td>Input → Model → Output</td><td>Reason → Act → Observe → Repeat</td></tr>
                    <tr><td>Uso de tools</td><td>Nenhum</td><td>Decide quais tools usar</td></tr>
                    <tr><td>Raciocínio</td><td>Estático, resposta única</td><td>Dinâmico, multi-passo</td></tr>
                    <tr><td>Memória</td><td>Nenhuma memória de passos anteriores</td><td>Lembra o contexto passado</td></tr>
                    <tr><td>Quando para</td><td>Sempre em 1 shot</td><td>Itera até o objetivo ser atingido</td></tr>
                  </tbody>
                </table>
                <p>Uma chamada básica de LLM é one-shot: input entra, texto sai, fim. Sem uso de tools, sem raciocínio dinâmico, sem memória. Um agente é fundamentalmente diferente: usa o LLM como motor de raciocínio que decide dinamicamente o que fazer a seguir. Ele pode chamar tools, inspecionar resultados, decidir se precisa de mais informação e iterar até alcançar uma resposta satisfatória.</p>
                <div class="callout tip">🔑 Definição-chave: um agente é um sistema em que o <strong>LLM decide o fluxo de controle</strong> da aplicação. Em vez de você, desenvolvedor, definir cada passo, o próprio LLM decide quais tools usar e em que ordem. É isso que torna agentes tão poderosos — e diferentes de simples chains.</div>
                <h4>Tools — dando superpoderes aos LLMs</h4>
                <p>Tools são funções que um LLM pode chamar durante seu processo de raciocínio. Elas estendem o modelo além da geração de texto, para ações reais no mundo.</p>
                <div class="concept-grid">
                  <div class="concept-card"><h4>🔍 Web Search</h4><p>Buscar informação em tempo real online</p></div>
                  <div class="concept-card"><h4>🗄️ Database Query</h4><p>Ler/escrever dados em SQL ou NoSQL</p></div>
                  <div class="concept-card"><h4>💻 Code Execution</h4><p>Rodar código Python para cálculos</p></div>
                  <div class="concept-card"><h4>🌐 Custom APIs</h4><p>Chamar qualquer serviço ou endpoint externo</p></div>
                </div>
                <p>No LangChain, tools são funções Python com nome, descrição e type hints. O LLM lê a descrição da tool para decidir quando e como usá-la. Você pode usar as muitas tools embutidas do LangChain, ou criar as suas com o decorator <code>@tool</code>.</p>
                <div class="callout warning">🔒 <strong>Insight-chave:</strong> o LLM não executa a tool diretamente — ele gera uma solicitação de "tool call", e o runtime do LangChain a executa. Essa separação é o que torna agentes seguros e controláveis.</div>
              `
            },
            {
              heading: "Anatomia de uma Tool de Agente",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-03/licao-08/03-anatomy-of-tool.png" alt="Print: Anatomy of an Agent Tool">
                </details>
                <pre><code>@tool
def add(a: float, b: float) -> float:
    """Add two numbers together. Use for addition operations."""
    return a + b</code></pre>
                <ol>
                  <li><strong>@tool Decorator</strong> — registra essa função como uma tool que o agente pode descobrir e chamar.</li>
                  <li><strong>a: float — Type hints</strong> — diz ao LLM que tipos de dado passar (schema JSON gerado automaticamente).</li>
                  <li><strong>-&gt; float — Return type</strong> — diz ao agente que tipo de dado a tool devolve.</li>
                  <li><strong>Docstring "\"\"\"..\"\"\""</strong> — o LLM lê isso para decidir <strong>quando</strong> usar essa tool. Descrição clara = seleção de tool precisa.</li>
                </ol>
                <div class="callout warning">🔑 <strong>O que o LLM vê:</strong> o framework converte sua função decorada num JSON schema — <code>{"name": "add", "description": "Add two numbers...", "parameters": {"a": {"type": "number"}, "b": {"type": "number"}}}</code>. O LLM nunca vê seu código Python — ele vê essa descrição estruturada e decide se chama a tool.</div>
                <p>Uma docstring vaga como <em>"Does math stuff"</em> faz o LLM não saber quando usar a tool; uma clara como <em>"Add two numbers together. Use for addition operations."</em> diz exatamente quando essa tool é apropriada. Type hints e docstrings não são só documentação para humanos — são instruções para a IA.</p>
              `
            },
            {
              heading: "Python Essentials para Código de Agente",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-03/licao-08/04-python-essentials.png" alt="Print: Python Essentials You'll Need">
                </details>
                <div class="concept-grid">
                  <div class="concept-card"><h4>Decorators (@tool)</h4><p><code>@tool</code> envolve uma função para o framework de agentes registrá-la como algo chamável. Pense em <code>@</code> como uma etiqueta — a função em si não muda.</p></div>
                  <div class="concept-card"><h4>Type Hints (a: float)</h4><p>Dizem ao LLM que tipo de dado cada parâmetro espera. O agente usa essas dicas para montar tool calls válidas — tipos errados = tools quebradas.</p></div>
                  <div class="concept-card"><h4>Docstrings ("""…""")</h4><p>A string entre aspas triplas logo após a função. O LLM lê para decidir <strong>quando e como</strong> usar cada tool. Docstring vaga = escolha errada de tool.</p></div>
                  <div class="concept-card"><h4>Return Types (-&gt; float)</h4><p>A notação de seta declara o que a função retorna. Ajuda o agente a planejar como encadear o output de uma tool como input de outra.</p></div>
                </div>
                <div class="callout tip">💡 Se você sabe escrever uma função Python, você sabe escrever uma tool de agente. Essas anotações são só metadados que ajudam o framework e o LLM a entenderem seu código.</div>
              `
            },
            {
              heading: "O Padrão ReAct + Build Your First Agent",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-03/licao-08/05-react-pattern-and-build-first-agent.png" alt="Print: The ReAct Pattern + Build Your First Agent">
                </details>
                <p class="lead">ReAct = Reasoning + Acting. É o padrão mais comum para construir AI agents.</p>
                <pre class="diagram">REASON (pensa no próximo passo) → ACT (chama tool ou responde) → OBSERVE (examina o resultado)
     ↑                                                                      │
     └──────────────────────── repete até o objetivo ser atingido ─────────┘</pre>
                <h4>Exemplo</h4>
                <p><strong>User:</strong> "What's the weather in Seattle?" → <strong>Reason:</strong> "Preciso do dado atual de clima. Vou usar a weather tool." → <strong>Act:</strong> <code>search_weather(city='Seattle')</code> → <strong>Observe:</strong> "55°F, cloudy" → <strong>Reason (again):</strong> "Tenho a resposta. Retornar ao usuário."</p>
                <p>O loop continua até o objetivo ser atingido (ou até o máximo de iterações ser alcançado).</p>
                <h4>Build Your First Agent — setup</h4>
                <pre><code># 1. Create a virtual environment
python -m venv langchain-env
source langchain-env/bin/activate

# 2. Install packages
pip install langchain langchain-openai langgraph
pip install python-dotenv

# 3. Set your API key in a .env file
OPENAI_API_KEY=sk-your-key-here</code></pre>
                <p><code>langchain</code> é o framework core; <code>langchain-openai</code> integra o provedor OpenAI (troque por <code>langchain-anthropic</code> para Claude); <code>langgraph</code> dá o runtime do agente; <code>python-dotenv</code> gerencia a chave de API de forma segura.</p>
              `
            },
            {
              heading: "O Código Completo do Agente",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-03/licao-08/06-complete-agent-code.png" alt="Print: código completo do primeiro agente — multiply/divide">
                </details>
                <pre><code>from langchain.chat_models import init_chat_model
from langchain.agents import create_agent
from langchain_core.tools import tool

# 1. Initialize the model
model = init_chat_model("openai:gpt-4o")

# 2. Define your tools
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

# 3. Create the LangChain Agent — that's it!
agent = create_agent(model, [multiply, divide])

# 4. Run it
result = agent.invoke({"messages": [
    ("user", "What is 15 multiplied by 8, then divided by 3?")
]})</code></pre>
                <p>Passo 1: inicializa o modelo com um identificador string. Passo 2: define tools — duas funções matemáticas simples com o decorator <code>@tool</code>, cada uma com docstring clara e type hints. Passo 3: cria o agente — <code>create_agent</code> pega um model e uma lista de tools, e monta um agente ReAct completo por trás dos panos: o LLM raciocina sobre qual tool chamar, chama, observa o resultado e repete.</p>
                <p>Passo 4: invoca o agente com a mensagem do usuário. Para "What is 15 multiplied by 8, then divided by 3?", o agente primeiro chama <code>multiply(15, 8)</code>, obtém 120, depois chama <code>divide(120, 3)</code>, obtém 40, e retorna a resposta final. Esse é um agente completo funcionando em cerca de 15 linhas de código — e vamos abrir essa caixa preta na próxima lição.</p>
              `
            },
            {
              heading: "Conceitos para Memorizar",
              body: `
                <table>
                  <thead><tr><th>Conceito</th><th>Definição Rápida</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Agent (vs. LLM Call)</strong></td><td>O LLM decide o fluxo de controle — chama tools, observa, repete até o objetivo</td></tr>
                    <tr><td><strong>Tool</strong></td><td>Função Python decorada com <code>@tool</code>, descrita por type hints + docstring</td></tr>
                    <tr><td><strong>ReAct</strong></td><td>Reason → Act → Observe → Repeat</td></tr>
                    <tr><td><strong>create_agent(model, tools)</strong></td><td>Monta um agente ReAct completo a partir de um model e uma lista de tools</td></tr>
                    <tr><td><strong>agent.invoke(...)</strong></td><td>Executa o agente — ele decide sozinho quantos loops e quais tools usar</td></tr>
                  </tbody>
                </table>
                <div class="callout tip">🔑 A docstring é a parte mais importante de uma tool de agente — é o que o LLM lê para decidir quando usá-la.</div>
              `
            }
          ]
        },
        {
          id: "licao-09",
          tipo: "licao",
          titulo: "Lição 09 — LangChain Agent under the hood",
          duracao: "25 min",
          status: "concluido",
          slides: [
            {
              heading: "LangChain Agent under the hood",
              kicker: "Capítulo 03 · A step-by-step walkthrough of agent.invoke()",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-03/licao-09/01-cover.png" alt="Print: capa — LangChain Agent under the hood">
                </details>
                <p class="lead">Quando você chama <code>agent.invoke()</code>, pode parecer uma única linha de código — mas internamente há um loop completo acontecendo. Usamos o mesmo exemplo de matemática da Lição 08 (multiply/divide), e agora vamos abrir cada camada: as mensagens estilo-JSON que fluem entre seu código, o LangChain e o Model.</p>
                <div class="callout tip">🎯 Ao final desta lição você vai entender exatamente o que acontece por trás daquela única linha <code>agent.invoke()</code>.</div>
              `
            },
            {
              heading: "Passo 1 — User runs code · Passo 2 — LangChain calls Model API",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-03/licao-09/02-steps-1-2.png" alt="Print: Step 1 User runs the Python code + Step 2 LangChain calls Model API">
                </details>
                <h4>1 — User runs the Python code</h4>
                <pre><code>run_agent("What is 15 multiplied by 8, then divided by 3?")

# Inside run_agent this happens:
result = agent.invoke({
    "messages": [("user", question)]
})</code></pre>
                <p><strong>Chain of Control:</strong> Seu código Python → LangChain Agent → Model API (LLM). O usuário nunca se comunica diretamente com o LLM. Seu código Python chama o LangChain; o LangChain prepara o prompt e as definições de tools; o LangChain envia uma requisição à Model API. Essa separação importa: sua aplicação está no controle — ela decide quais tools estão disponíveis, como os resultados são formatados e o que o LLM pode ou não fazer.</p>
                <h4>2 — LangChain calls Model API</h4>
                <p>O LangChain envia DUAS coisas para a Model API: o array <code>messages</code> (a conversa até agora — nesse ponto, só a pergunta do usuário) e o array <code>tools</code> (as funções que o modelo tem permissão de chamar, com schemas gerados a partir das funções <code>@tool</code>).</p>
                <pre><code>{
  "messages": [
    {"role": "user", "content": "What is 15 multiplied by 8, then divided by 3?"}
  ],
  "tools": [
    {"type": "function", "function": {"name": "multiply", "description": "Multiply two numbers",
      "parameters": {"type": "object", "properties": {"a": {"type": "number"}, "b": {"type": "number"}}, "required": ["a", "b"]}}},
    {"type": "function", "function": {"name": "divide", ...}},
    {"type": "function", "function": {"name": "add", ...}},
    {"type": "function", "function": {"name": "square_root", ...}}
  ]
}</code></pre>
                <p>Cada definição de tool inclui o nome da função, uma descrição e o schema de parâmetros — nomes, tipos e quais são obrigatórios. O LangChain gera esses schemas automaticamente inspecionando suas funções decoradas com <code>@tool</code> (assinatura, type hints, docstring). O modelo usa essas descrições para decidir QUAL tool chamar e QUAIS argumentos passar. Pense nisso como dar ao modelo uma caixa de ferramentas antes de fazer a pergunta.</p>
              `
            },
            {
              heading: "Passo 3 — Model returns Tool Call #1 · Passo 4 — LangChain interpreta a resposta",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-03/licao-09/03-steps-3-4.png" alt="Print: Step 3 Model Returns a Tool Call #1 + Step 4 LangChain interprets the response">
                </details>
                <h4>3 — Model Returns a Tool Call #1</h4>
                <p>O modelo vê a pergunta e decide: primeiro preciso multiplicar 15 por 8, depois dividir o resultado por 3. Mas o modelo não consegue executar Python — então ele retorna uma solicitação estruturada de tool call:</p>
                <pre><code>{
  "role": "assistant",
  "content": "",
  "tool_calls": [
    {
      "id": "call_001",
      "type": "function",
      "function": { "name": "multiply", "arguments": "{\\"a\\": 15, \\"b\\": 8}" }
    }
  ]
}</code></pre>
                <p><code>content</code> vazio → ainda não há resposta em texto, o modelo está pedindo uma ação. <code>tool_calls</code> → solicitação estruturada da função a chamar. <code>name: "multiply"</code> → qual tool invocar. <code>arguments {"a":15,"b":8}</code> → parseados pela sua aplicação. <code>id: "call_001"</code> → linka essa solicitação ao resultado que virá depois.</p>
                <h4>4 — LangChain interprets the response</h4>
                <p>O LangChain lê a resposta e faz duas perguntas: <strong>há uma resposta de texto?</strong> Não → <code>content</code> vazio. <strong>Há tool_calls?</strong> Sim → tool call detectada! O LangChain extrai três informações: <code>tool_name = "multiply"</code>, <code>tool_args = {"a": 15, "b": 8}</code>, <code>id = "call_001"</code>. Agora o LangChain precisa descobrir qual função Python real corresponde ao nome "multiply".</p>
              `
            },
            {
              heading: "Passo 5 — mapeia nome → função · Passo 6 — executa a função Python",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-03/licao-09/04-steps-5-6.png" alt="Print: Step 5 LangChain maps Tool name to real Python function reference + Step 6 LangChain executes the Python Function">
                </details>
                <h4>5 — LangChain maps Tool name to real Python function reference</h4>
                <p>O modelo só conhece nomes de tools como strings — mas uma string não é código. O LangChain mantém internamente um registro que mapeia nomes de string para referências reais de função:</p>
                <pre><code>tool_registry = {
    "add": add,
    "multiply": multiply,
    "divide": divide,
    "square_root": square_root
}
selected_tool = tool_registry["multiply"]</code></pre>
                <p>Esse registro foi construído automaticamente quando você chamou <code>create_agent(model=model, tools=tools)</code>, a partir da lista de funções <code>@tool</code> fornecidas. Agora é um simples lookup de dicionário. Essa é a ponte entre o mundo do modelo (tudo é texto e JSON) e o mundo Python (onde a computação real acontece).</p>
                <h4>6 — LangChain executes the Python Function (Multiply)</h4>
                <p>Este é o momento em que a arquitetura cruza de raciocínio do modelo para execução de código real:</p>
                <pre><code>@tool
def multiply(a: float, b: float) -> float:
    return a * b

# LangChain calls it
result = multiply(a=15, b=8)
# result = 120</code></pre>
                <p>A partir daqui, tudo é Python normal — nenhuma IA envolvida nesse passo. No nosso exemplo a função é trivial, mas em um sistema real é aqui que coisas poderosas acontecem: consultar bancos de dados, chamar APIs, enviar e-mails, criar tickets, ler arquivos, provisionar recursos de nuvem. A arquitetura é exatamente a mesma seja multiplicando dois números ou consultando um banco de produção — o padrão é idêntico.</p>
              `
            },
            {
              heading: "Passo 7 — envia resultado da Tool #1 · Passo 8 — modelo pede Tool #2",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-03/licao-09/05-steps-7-8.png" alt="Print: Step 7 LangChain sends the Tool#1 result back + Step 8 Model reasons and requests Tool #2">
                </details>
                <h4>7 — LangChain sends the Tool#1 result back</h4>
                <p>O LangChain não envia só o resultado — ele reenvia a conversa <strong>INTEIRA</strong> até agora. O array de mensagens agora tem três entradas: a mensagem original do usuário, a tool call do assistente, e a nova mensagem de resultado da tool (role <code>"tool"</code>, com <code>tool_call_id: "call_001"</code> linkando ao pedido original).</p>
                <div class="callout warning">🔁 LLMs são <strong>stateless</strong> — cada requisição precisa incluir o histórico completo da conversa. LangChain não envia só o resultado; ele reenvia tudo.</div>
                <h4>8 — Model reasons and requests Tool #2</h4>
                <p>O loop continua! O modelo recebe a conversa atualizada com o resultado 120 e raciocina: "15 × 8 = 120 ✓. Agora preciso 120 / 3. Vou chamar divide." O modelo usou o RESULTADO da tool call anterior como input desta nova tool call — isso é o poder do loop agêntico: cada passo constrói sobre os resultados dos passos anteriores. Novo <code>call_id: call_002</code>, nova tool: <code>divide</code>, novos args: <code>{"a": 120, "b": 3}</code>.</p>
              `
            },
            {
              heading: "Passo 9 — executa Tool #2 · Passo 10 — retorna o resultado",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-03/licao-09/06-steps-9-10.png" alt="Print: Step 9 LangChain executes Python Function #2 + Step 10 LangChain returns Tool #2 result">
                </details>
                <h4>9 — LangChain (interprets) and executes Python Function #2</h4>
                <p>O LangChain executa <code>divide(a=120, b=3)</code> e obtém <code>40.0</code>. A esta altura a "fita" da conversa mostra: user pergunta → assistant tool_call multiply(15,8) → tool result 120 → assistant tool_call divide(120,3) → tool result 40.0.</p>
                <h4>10 — LangChain returns Tool #2 result</h4>
                <p>Agora o histórico da conversa tem CINCO mensagens: pergunta original, primeira tool call, primeiro resultado, segunda tool call, segundo resultado. Toda essa conversa é reenviada ao modelo mais uma vez. O modelo agora tem toda a informação que precisa — ambos os cálculos estão feitos. Desta vez, ele não vai pedir outra tool.</p>
              `
            },
            {
              heading: "Passo 11 — resposta final · Passo 12 — Python imprime o resultado",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-03/licao-09/07-steps-11-12.png" alt="Print: Step 11 Model generates final answer + Step 12 Python prints the result">
                </details>
                <h4>11 — Model generates final answer</h4>
                <p>Nenhuma tool a mais é necessária — o modelo produz uma resposta em linguagem natural. <strong>Sinal de saída (exit signal):</strong> sem <code>tool_calls</code> desta vez, e <code>content</code> preenchido com texto real. O LangChain vê isso e sabe: o loop terminou, hora de retornar o resultado.</p>
                <p>Padrão das 3 respostas do assistente ao longo do loop: <strong>1ª</strong> tool call → multiply(15,8); <strong>2ª</strong> tool call → divide(120,3); <strong>3ª</strong> resposta final em texto: "15 multiplied by 8 is 120, and 120 divided by 3 is 40." Esse é o loop ReAct completo — Reason, Act, Observe, Reason, Act, Observe, Answer — rodando exatamente duas vezes para nossa pergunta de duas operações.</p>
                <h4>12 — Python prints the result</h4>
                <pre><code>result = agent.invoke({
    "messages": [("user", question)]
})
print("🤖 Agent:", result)</code></pre>
                <pre class="diagram">👤 User: What is 15 multiplied by 8, then divided by 3?
--------------------------------------------------
🤖 Agent thinks → calling: multiply({'a': 15, 'b': 8})
🔧 Tool result: 120
🤖 Agent thinks → calling: divide({'a': 120, 'b': 3})
🔧 Tool result: 40.0
🤖 Agent answer: 15 multiplied by 8 is 120, and dividing by 3 gives 40.</pre>
                <p>Sem tracing habilitado, o usuário só vê a resposta final — todas as chamadas de API, execuções de tool e trocas de mensagens JSON aconteceram completamente nos bastidores. Essa é ao mesmo tempo a beleza e o perigo dos frameworks: eles facilitam, mas você precisa entender o que está acontecendo por baixo para debugar problemas e construir agentes mais complexos.</p>
              `
            },
            {
              heading: "O Que o LangChain Esconde de Você + Diagrama Completo",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original (parte 1)</summary>
                  <img data-bucket-src="modulo-03/licao-09/08-hides-and-diagram-part1.png" alt="Print: What LangChain hides from you + diagrama Your code / LangChain / LLM (parte 1)">
                </details>
                <details class="slide-print">
                  <summary>📷 Ver print original (parte 2)</summary>
                  <img data-bucket-src="modulo-03/licao-09/09-diagram-part2-and-summary.png" alt="Print: diagrama completo do loop ReAct (parte 2) + What You've Learned">
                </details>
                <p class="lead"><code>agent.invoke()</code> é uma linha — mas há muita maquinaria por trás dela.</p>
                <pre><code>agent = create_agent(model=model, tools=tools)
result = agent.invoke({"messages": [("user", question)]})</code></pre>
                <h4>O que o LangChain faz por você</h4>
                <ul>
                  <li>Constrói schemas de tool a partir dos decorators <code>@tool</code></li>
                  <li>Formata as mensagens JSON para a API do modelo</li>
                  <li>Faz o parse das respostas de tool call vindas do JSON</li>
                  <li>Consulta as tools no registro interno</li>
                  <li>Executa funções Python com os argumentos parseados</li>
                  <li>Anexa os resultados das tools de volta à conversa</li>
                  <li>Decide se é preciso outra chamada ao LLM</li>
                  <li>Monta o objeto de resultado final</li>
                </ul>
                <div class="callout warning">⚙️ <strong>Por que isso importa:</strong> frameworks ajudam iniciantes escondendo maquinaria. Mas entender o que está por baixo é essencial para debugar falhas de agente, construir loops de agente customizados, otimizar performance e ir para produção.</div>
                <pre class="diagram">Your code          LangChain                    LLM
1. run_agent(question) ──invoke──▶ 2. Prepare request ──▶ 2. API call (messages + tools)
                                    4. Parse response  ◀── 3. Return tool call: multiply(a=15, b=8)
                                    4. Registry lookup: registry["multiply"]
                                    5. Execute tool: multiply(15, 8) → 120
                                    6. Send result back (role: tool, content: 120) ──▶ Re-send all (full history)
                                    7. Second tool call: divide(a=120, b=3)   ◀───────┘
                                    8. Execute tool: divide(120, 3) → 40.0
                                    9. Send result back (role: tool, content: 40.0) ──▶ Re-send all (5 messages now)
                                    10. Final answer (no tool_calls, has content)  ◀───┘
11. Print result  ◀── Return result ── Loop complete</pre>
                <h4>What You've Learned</h4>
                <ol>
                  <li><strong>LangChain provides a unified interface:</strong> troque entre OpenAI, Anthropic e Gemini com mudanças mínimas de código. Reduz vendor lock-in e simplifica o desenvolvimento.</li>
                  <li><strong>chain = prompt | model | StrOutputParser():</strong> o operador <code>|</code> torna workflows complexos legíveis e componíveis.</li>
                  <li><strong>LLM = Reasoning only:</strong> o modelo decide a próxima ação — responder diretamente ou chamar uma tool. Mas não executa código nem acessa sistemas externos.</li>
                  <li><strong>Application = Execution:</strong> a camada de aplicação recebe a solicitação de tool do LLM e executa a função Python real, retornando o resultado para o modelo continuar raciocinando.</li>
                  <li><strong>ReAct Loop (Reason → Act → Observe → Repeat):</strong> agentes trabalham iterativamente até o modelo ter informação suficiente para uma resposta final.</li>
                  <li><strong>Conversation = State:</strong> toda mensagem user/assistant vira parte do histórico que dá contexto para respostas futuras — habilita follow-ups, memória e workflows multi-passo.</li>
                  <li><strong>Framework hides it all:</strong> uma chamada como <code>agent.invoke()</code> dispara prompting, seleção de tool, execução, parsing e geração de resposta.</li>
                </ol>
                <div class="callout tip">🎯 <strong>Closing Takeaway:</strong> pense no LangChain como a camada de orquestração — o LLM fornece o raciocínio, a aplicação executa as ações, e o LangChain coordena a interação entre eles.</div>
                <div class="callout tip">🔑 Veja esse diagrama completo virar trace de verdade no <strong>Lab 03</strong> — arquivo <code>trace_agent.py</code>, que expõe cada tool call do agente da Lição 05 via <code>intermediate_steps</code> (também rodável pelo dashboard, grupo "Lab 03 — Chains e o Agente por Dentro").</div>
              `
            },
            {
              heading: "Conceitos para Memorizar",
              body: `
                <table>
                  <thead><tr><th>Passo</th><th>O que acontece</th></tr></thead>
                  <tbody>
                    <tr><td>1–2</td><td>Seu código chama <code>agent.invoke()</code>; LangChain envia messages + tools ao Model API</td></tr>
                    <tr><td>3–4</td><td>Model retorna uma tool call estruturada; LangChain detecta e faz parse dela</td></tr>
                    <tr><td>5–6</td><td>LangChain mapeia o nome da tool para a função Python real e a executa</td></tr>
                    <tr><td>7–8</td><td>LangChain reenvia o histórico completo com o resultado; o Model pode pedir outra tool</td></tr>
                    <tr><td>9–10</td><td>Segunda tool é executada; resultado é anexado ao histórico e reenviado</td></tr>
                    <tr><td>11–12</td><td>Model responde em texto (sem tool_calls); LangChain retorna o resultado final ao seu código</td></tr>
                  </tbody>
                </table>
                <div class="callout warning">⚠️ LLMs são stateless: cada chamada de API reenvia o histórico completo da conversa. Isso é o que permite ao modelo "lembrar" resultados de tool calls anteriores dentro do mesmo <code>invoke()</code>.</div>
              `
            }
          ]
        },
        {
          id: "lab-03",
          tipo: "lab",
          titulo: "Lab 03 — Chains (LCEL) e o Agente por Dentro",
          duracao: "30 min",
          nivel: "Iniciante/Intermediário",
          slides: [
            {
              heading: "Objetivo do Lab",
              kicker: "Lab 03",
              body: `
                <p class="lead">Duas partes práticas. <strong>Parte A</strong> — praticar Chains/LCEL (Lição 07) com uma chamada real ao OCI Generative AI. <strong>Parte B</strong> — reaproveitar o agente matemático já construído na <strong>Lição 05 (Módulo 2)</strong> e instrumentá-lo para enxergar o loop ReAct passo a passo, reproduzindo na prática o que a Lição 09 mostrou em slides.</p>
                <div class="callout tip">♻️ Não recriamos tools/agent do zero — o próprio curso reusa o exemplo de matemática do Módulo 1/2 nesta lição, então o Lab 03 importa <code>exercicios/licao-05-primeiro-agente/</code> em vez de duplicar o código.</div>
                <h4>Pré-requisitos</h4>
                <pre><code>cd exercicios/licao-05-primeiro-agente && pip3 install -r requirements.txt</code></pre>
                <div class="callout warning">⚠️ <strong>Nota de versão:</strong> este ambiente tem LangChain 0.3.30 (o material do curso usa a API <code>create_agent</code> do LangChain ≥ 1.0, ainda não disponível aqui). O equivalente estável usado nos exercícios é <code>create_tool_calling_agent</code> + <code>AgentExecutor</code> — mesmo conceito (LLM + Tools + Loop), nome de função diferente. Veja a nota idêntica em <code>licao-05-primeiro-agente/agent.py</code>.</div>
                <h4>Estrutura de Arquivos</h4>
                <pre class="diagram">exercicios/lab-03-langchain-chains-agent/
├── chain_lcel.py    ← Parte A: chain = prompt | model | StrOutputParser()
├── trace_agent.py   ← Parte B: reaproveita o agente da Lição 05 + tracing do loop ReAct
└── README.md</pre>
              `
            },
            {
              heading: "Parte A — Praticando Chains (LCEL)",
              body: `
                <pre><code># chain_lcel.py — chain = prompt | model | parser, com o OCI Generative AI real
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

if __name__ == "__main__":
    for topic in ["LangChain", "AI Agents", "o padrão ReAct"]:
        print(f"### {topic}")
        print(chain.invoke({"topic": topic}))
        print()</code></pre>
                <p>Rode com <code>python3 chain_lcel.py</code>. Cada chamada de <code>chain.invoke()</code> preenche o template, envia ao model OCI e faz o parse da resposta para uma string simples — os mesmos 3 passos vistos na Lição 07 (Prompt Template → LLM Model → Output Parser).</p>
              `
            },
            {
              heading: "Parte B — Instrumentando o Agente da Lição 05",
              body: `
                <pre><code># trace_agent.py — reaproveita tools.py e agent.py de licao-05-primeiro-agente
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "licao-05-primeiro-agente"))
from tools import tools  # noqa: E402
from agent import model  # noqa: E402

from langchain.agents import AgentExecutor, create_tool_calling_agent
from langchain_core.prompts import ChatPromptTemplate


def build_traced_agent() -> AgentExecutor:
    prompt = ChatPromptTemplate.from_messages([
        ("system", "Você é um assistente que resolve problemas matemáticos usando as ferramentas disponíveis."),
        ("human", "{input}"),
        ("placeholder", "{agent_scratchpad}"),
    ])
    agent = create_tool_calling_agent(model, tools, prompt)
    # return_intermediate_steps=True expõe cada (AgentAction, observation) —
    # o equivalente, nesta versão do LangChain, aos passos 3-10 da Lição 09.
    return AgentExecutor(agent=agent, tools=tools, return_intermediate_steps=True)


def run_traced(question: str):
    print(f"👤 User: {question}")
    print("-" * 60)
    executor = build_traced_agent()
    result = executor.invoke({"input": question})
    for action, observation in result["intermediate_steps"]:
        print(f"🤖 Agent thinks → calling: {action.tool}({action.tool_input})")
        print(f"🔧 Tool result: {observation}")
    print(f"🤖 Agent answer: {result['output']}")
    print("=" * 60)
    return result


if __name__ == "__main__":
    run_traced("What is 42 + 58?")
    print()
    run_traced("What is 15 multiplied by 8, then divided by 3?")</code></pre>
                <div class="callout tip">🔎 <code>intermediate_steps</code> é o equivalente prático, nesta versão do LangChain, ao que a Lição 09 mostrou nos passos 3–10: cada <code>action</code> é o pedido de tool call do modelo (nome + argumentos), cada <code>observation</code> é o resultado que volta para o loop continuar raciocinando.</div>
              `
            },
            {
              heading: "✅ Saída esperada",
              body: `
                <pre class="diagram">👤 User: What is 15 multiplied by 8, then divided by 3?
------------------------------------------------------------
🤖 Agent thinks → calling: multiply({'a': 15, 'b': 8})
🔧 Tool result: 120.0
🤖 Agent thinks → calling: divide({'a': 120, 'b': 3})
🔧 Tool result: 40.0
🤖 Agent answer: 15 multiplied by 8 is 120, and 120 divided by 3 is 40.
============================================================</pre>
                <p>Compare com o passo a passo da Lição 09: o modelo pediu <code>multiply</code>, recebeu 120, usou esse resultado para pedir <code>divide</code>, recebeu 40, e só então respondeu em texto — exatamente o loop Reason → Act → Observe rodando duas vezes.</p>
              `
            },
            {
              heading: "Parte C — Reflexão e Extensão",
              body: `
                <ol>
                  <li>No teste do retângulo (área + raiz quadrada, já usado na Lição 05), quantos <code>intermediate_steps</code> aparecem? Qual tool é chamada em cada um?</li>
                  <li>Troque o template da Parte A para pedir a explicação em formato de lista numerada. O que muda na chain? (Dica: só o Prompt Template muda — model e parser continuam iguais.)</li>
                  <li>Em <code>trace_agent.py</code>, o que aconteceria se a pergunta não precisasse de nenhuma tool? O que você esperaria ver em <code>intermediate_steps</code>?</li>
                  <li>Por que reaproveitar <code>tools.py</code> e <code>agent.py</code> da Lição 05 em vez de copiá-los é a escolha certa aqui?</li>
                </ol>
              `
            },
            {
              heading: "Checklist de Conclusão",
              body: `
                <ul class="checklist">
                  <li>☐ Rodei <code>chain_lcel.py</code> e vi as 3 respostas da chain LCEL</li>
                  <li>☐ Rodei <code>trace_agent.py</code> e vi os intermediate_steps para os 2 testes</li>
                  <li>☐ Consigo explicar a correspondência entre intermediate_steps e os passos 3–10 da Lição 09</li>
                  <li>☐ Testei uma pergunta nova na Parte A e na Parte B</li>
                </ul>
              `
            }
          ]
        },
        {
          id: "quiz-modulo-03",
          tipo: "quiz",
          titulo: "Quiz de Prática — Módulo 3",
          meta: "≥ 80% (8 de 10)",
          perguntas: [
            {
              pergunta: "Qual das opções abaixo NÃO faz parte do ecossistema LangChain?",
              opcoes: ["LangGraph", "LangSmith", "LangGuard", "Integrations"],
              correta: 2,
              explicacao: "O ecossistema tem 4 partes: langchain (core), LangGraph (engine de produção baseada em grafo), LangSmith (observabilidade) e Integrations (500+ conectores). 'LangGuard' não existe."
            },
            {
              pergunta: "Complete a chain LCEL: chain = prompt | ___ | StrOutputParser()",
              opcoes: ["tool", "model", "agent", "memory"],
              correta: 1,
              explicacao: "O padrão LCEL mais simples é prompt → model → output parser, conectados pelo operador pipe (|)."
            },
            {
              pergunta: "O que diferencia um LangChain Agent de uma chamada básica de LLM?",
              opcoes: [
                "O agente usa um modelo maior",
                "No agente, o LLM decide o fluxo de controle — quais tools chamar e quando parar",
                "O agente sempre responde mais rápido",
                "O agente não precisa de prompt"
              ],
              correta: 1,
              explicacao: "A definição-chave: um agente é um sistema em que o LLM decide o fluxo de controle da aplicação, ao invés do desenvolvedor definir cada passo."
            },
            {
              pergunta: "Em uma tool decorada com @tool, qual elemento o LLM usa para decidir QUANDO usar a tool?",
              opcoes: ["O nome da variável", "A docstring", "A ordem em que a tool foi definida", "O número de linhas da função"],
              correta: 1,
              explicacao: "A docstring é a parte mais importante — o LLM a lê para decidir se aquela tool é apropriada para a tarefa atual. Uma docstring vaga leva a escolhas erradas de tool."
            },
            {
              pergunta: "No passo 'LangChain maps Tool name to real Python function reference', o que está acontecendo?",
              opcoes: [
                "O LLM está executando a função Python diretamente",
                "O LangChain faz um lookup num registro interno (dicionário) para achar a função real a partir do nome (string)",
                "O usuário escolhe manualmente qual função rodar",
                "A função é recompilada em tempo real"
              ],
              correta: 1,
              explicacao: "O modelo só conhece nomes de tool como strings. O LangChain mantém um tool_registry que mapeia esses nomes para as funções Python reais — um simples lookup de dicionário."
            },
            {
              pergunta: "Por que o LangChain reenvia o histórico COMPLETO da conversa a cada chamada ao modelo, em vez de só o resultado mais recente?",
              opcoes: [
                "Por limitação de largura de banda",
                "Porque LLMs são stateless — não há memória entre chamadas de API, então todo o contexto precisa ser reenviado",
                "Para economizar tokens",
                "Porque é uma exigência da OpenAI apenas"
              ],
              correta: 1,
              explicacao: "LLMs são stateless. Cada requisição de API precisa incluir a conversa inteira para o modelo ter o contexto necessário para continuar raciocinando."
            },
            {
              pergunta: "Como o LangChain (ou o LLM) sabe que o loop do agente terminou e deve retornar a resposta final?",
              opcoes: [
                "Um timer expira",
                "A resposta do assistant tem conteúdo de texto preenchido E nenhum tool_calls",
                "O usuário aperta um botão de parar",
                "Sempre após exatamente 2 tool calls"
              ],
              correta: 1,
              explicacao: "O sinal de saída (exit signal) é: content tem texto real E não há tool_calls. Isso diz ao LangChain que o modelo não precisa de mais nenhuma ação — é hora de devolver o resultado."
            },
            {
              pergunta: "Para a pergunta 'What is 15 multiplied by 8, then divided by 3?', quantas vezes o loop ReAct roda (Reason→Act→Observe)?",
              opcoes: ["1 vez", "2 vezes", "3 vezes", "0 vezes — resposta direta"],
              correta: 1,
              explicacao: "O loop roda 2 vezes: primeiro multiply(15,8)=120, depois divide(120,3)=40. Na 3ª resposta do assistant, não há mais tool_calls — só a resposta final em texto."
            },
            {
              pergunta: "Qual é o papel do developer (aplicação) na 'fronteira de segurança' entre o modelo e a execução de tools?",
              opcoes: [
                "O LLM executa a tool diretamente; a aplicação só observa",
                "O LLM apenas solicita uma tool call estruturada; é o código da aplicação que valida e executa de fato",
                "Não existe fronteira — tudo roda no mesmo processo do LLM",
                "A aplicação só formata a resposta final, sem participar da execução"
              ],
              correta: 1,
              explicacao: "O LLM NUNCA executa a tool em si — ele só emite uma solicitação estruturada. Quem valida e executa é o código da aplicação. Essa separação é uma fronteira crítica de segurança."
            },
            {
              pergunta: "Por que entender o que o LangChain esconde ('under the hood') é importante, mesmo que create_agent() e agent.invoke() sejam só duas linhas de código?",
              opcoes: [
                "Não é importante — frameworks abstraem tudo que você precisa saber",
                "É essencial para debugar falhas de agente, construir loops customizados, otimizar performance e ir para produção",
                "Só é relevante se você for contribuir para o código-fonte do LangChain",
                "Só importa para quem usa LangGraph, não LangChain"
              ],
              correta: 1,
              explicacao: "Frameworks ajudam iniciantes escondendo a maquinaria (schemas, parsing, registry lookup, execução, reenvio de histórico). Mas entender esses internos se torna essencial conforme você avança para debug, customização, performance e produção."
            }
          ]
        }
      ]
    },
    {
      id: "modulo-04",
      numero: 4,
      titulo: "Introduction to MCP",
      duracao: "~55 minutos",
      aprovacao: "≥ 80%",
      objetivos: [
        "Explicar, em palavras simples, o que é o MCP (Model Context Protocol) e por que ele existe",
        "Entender os termos básicos: servidor, cliente, protocolo, JSON — sem precisar programar",
        "Descrever os 3 componentes centrais do MCP: Tools, Resources e Prompts",
        "Entender o ciclo de vida de uma conexão MCP (Initialize → Discover → Operate → Shutdown)",
        "Ver a diferença entre um agente 'antes' e 'depois' do MCP",
        "Entender quando o MCP realmente ajuda — e quando é exagero",
        "Rodar (com um clique, sem escrever código) um servidor e um cliente MCP reais e observar a troca de mensagens"
      ],
      itens: [
        {
          id: "licao-10",
          tipo: "licao",
          titulo: "Lição 10 — O que é o Model Context Protocol (MCP)?",
          duracao: "12 min",
          status: "concluido",
          slides: [
            {
              heading: "Antes de começar: um glossário de 5 palavras",
              kicker: "Para quem nunca programou — leia isso primeiro",
              body: `
                <p class="lead">Este módulo usa alguns termos técnicos o tempo todo. Aqui está o significado de cada um, em português simples, <strong>sem nenhum código</strong>. Volte a este glossário sempre que precisar.</p>
                <table>
                  <thead><tr><th>Termo</th><th>O que significa, em palavras simples</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Servidor</strong></td><td>Um programa que fica "de plantão", esperando alguém pedir alguma coisa (uma informação, uma ação). Não faz nada sozinho — só responde quando é chamado.</td></tr>
                    <tr><td><strong>Cliente</strong></td><td>O programa que faz o pedido ao servidor. Ex.: seu navegador é um "cliente" que pede páginas a um "servidor" da internet.</td></tr>
                    <tr><td><strong>Protocolo</strong></td><td>Um conjunto de regras combinadas entre cliente e servidor para "falarem a mesma língua". Como um formulário padrão: todo mundo preenche do mesmo jeito, então todo mundo entende.</td></tr>
                    <tr><td><strong>JSON</strong></td><td>Um formato de texto simples para organizar informação em pares "nome: valor", tipo uma ficha de cadastro. Ex.: <code>{"nome": "Ana", "idade": 30}</code>. Quase toda comunicação entre programas hoje usa JSON.</td></tr>
                    <tr><td><strong>Processo</strong></td><td>Um programa em execução no computador. Quando você abre um app, o sistema operacional cria um "processo" para ele. Um processo pode iniciar outro processo (é o que o agente faz para ligar o servidor MCP).</td></tr>
                  </tbody>
                </table>
                <div class="callout tip">💡 <strong>Não precisa decorar nada disso agora.</strong> À medida que esses termos aparecerem nos slides, cada um virá com uma explicação extra em uma caixinha como esta, ligando de volta a este glossário.</div>
              `
            },
            {
              heading: "Agenda do Módulo 4",
              kicker: "Capítulo 01 · What is Model Context Protocol?",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-04/licao-10/01-agenda-and-cover.png" alt="Print: Agenda do Módulo 4 e capa — What is Model Context Protocol?">
                </details>
                <p class="lead">Este módulo tem 4 lições. <strong>1)</strong> Vamos construir a base — o que é o MCP e por que ele existe. <strong>2)</strong> Vamos entender como ele funciona por dentro — os componentes centrais (hosts, clients, servers e "primitivas"). <strong>3)</strong> Vamos pegar um agente que já funciona e ver como o MCP muda a arquitetura dele na prática — usando o mesmo exemplo de matemática dos Módulos 2 e 3, mas agora criando um "servidor MCP de matemática". <strong>4)</strong> Por fim, um exemplo do mundo real — porque na prática, quase ninguém escreve o próprio servidor MCP: alguém (Oracle, uma SaaS, outro time) já publica e você só usa.</p>
                <div class="callout tip">🎯 <strong>Meta desta lição:</strong> ao final, você deve entender o MCP conceitualmente E enxergar exatamente onde ele se encaixa em sistemas reais — mesmo sem nunca ter escrito uma linha de código Python.</div>
              `
            },
            {
              heading: "O que é o MCP?",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-04/licao-10/02-what-is-mcp-and-problem-it-solves.png" alt="Print: What is MCP? + The Problem MCP Solves">
                </details>
                <p class="lead">MCP significa <strong>Model Context Protocol</strong> ("Protocolo de Contexto do Modelo"). É um <strong>padrão aberto</strong> que permite que aplicações de IA se conectem a ferramentas externas, fontes de dados e sistemas — de um jeito consistente.</p>
                <table>
                  <thead><tr><th></th><th></th></tr></thead>
                  <tbody>
                    <tr><td><strong>Lançado</strong></td><td>Novembro de 2024, pela Anthropic</td></tr>
                    <tr><td><strong>Suportado por</strong></td><td>OpenAI, Oracle, Microsoft, AWS — todo o ecossistema</td></tr>
                    <tr><td><strong>Base técnica</strong></td><td>JSON-RPC 2.0 (um protocolo de código aberto)</td></tr>
                    <tr><td><strong>Governado por</strong></td><td>Agentic AI Foundation (Linux Foundation)</td></tr>
                  </tbody>
                </table>
                <p>A palavra-chave aqui é <strong>"padrão aberto"</strong>: não é de um fornecedor só. É construído em cima do JSON-RPC 2.0, um protocolo simples e amplamente usado para pedir-e-responder de forma estruturada (você pede algo formatado de um jeito específico, e recebe a resposta formatada do mesmo jeito).</p>
                <div class="callout tip">🔌 <strong>A analogia que todo mundo usa: "MCP é como o USB-C para IA."</strong><br>Antes do USB-C, cada fabricante de celular tinha seu próprio tipo de cabo/conector. Você precisava de um carregador diferente para cada marca. O USB-C virou o padrão universal: qualquer cabo USB-C funciona em qualquer aparelho compatível, não importa quem fabricou. O MCP faz o mesmo para IA: qualquer "cliente" MCP consegue conversar com qualquer "servidor" MCP, não importa quem construiu cada um.</div>
              `
            },
            {
              heading: "O Problema que o MCP Resolve",
              body: `
                <p class="lead">Antes do MCP, toda aplicação de IA precisava construir uma integração <strong>sob medida</strong> para cada ferramenta que quisesse usar.</p>
                <div class="callout warning">
                  📐 <strong>Imagine assim:</strong> você tem 3 assistentes de IA (Claude, ChatGPT, Gemini) e 4 ferramentas (GitHub, Slack, Google Drive, um banco de dados). Sem um padrão comum, cada assistente precisa de uma integração específica para cada ferramenta: 3 × 4 = <strong>12 integrações diferentes</strong> para manter. Esse é o chamado <strong>"problema N × M"</strong> — o número de integrações cresce rápido e vira uma bagunça de manter.
                </div>
                <p><strong>Com o MCP,</strong> cada assistente de IA constrói UM cliente MCP, e cada ferramenta expõe UM servidor MCP. Qualquer cliente compatível com MCP consegue conversar com qualquer servidor compatível com MCP, não importa quem construiu cada um.</p>
                <p>Resultado: em vez de 12 integrações (3 assistentes × 4 ferramentas), você precisa de apenas <strong>7</strong> (3 clientes + 4 servidores). Isso muda a complexidade de "quadrática" (cresce ao quadrado) para "linear" (cresce de forma direta) — e é exatamente por isso que o MCP importa.</p>
                <div class="callout tip">🧩 <strong>Em uma frase:</strong> sem MCP, cada dupla (assistente + ferramenta) precisa de uma "tradução" própria. Com MCP, todo mundo fala a mesma língua, então a tradução é feita uma vez só, por cada lado.</div>
              `
            },
            {
              heading: "A Arquitetura do MCP: Host, Client, Server",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-04/licao-10/03-mcp-architecture.png" alt="Print: MCP Architecture — Host, Client, Server">
                </details>
                <p class="lead">A arquitetura do MCP tem três participantes principais.</p>
                <table>
                  <thead><tr><th>Participante</th><th>O que é, em palavras simples</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Host</strong></td><td>A aplicação de IA com a qual o usuário interage — por exemplo, o Claude Desktop, o VS Code, ou qualquer app com IA integrada. É o "app" propriamente dito.</td></tr>
                    <tr><td><strong>Client (Cliente)</strong></td><td>Uma peça <em>dentro</em> do Host que mantém uma conexão dedicada com <strong>um</strong> servidor MCP por vez. Pense nele como "o telefone" que o Host usa para ligar para um servidor específico.</td></tr>
                    <tr><td><strong>Server (Servidor)</strong></td><td>Um programa que oferece "contexto" — ferramentas para executar, dados para ler, ou modelos de instrução prontos. Pode se conectar a sistemas externos como GitHub, Slack, bancos de dados ou o sistema de arquivos local.</td></tr>
                  </tbody>
                </table>
                <div class="callout tip">🔑 <strong>Insight chave:</strong> o Cliente e o Servidor são <strong>desacoplados</strong> — o servidor não se importa com qual aplicação está chamando ele. Enquanto o protocolo (as regras combinadas) for seguido, qualquer cliente consegue se conectar a qualquer servidor.</div>
                <p>O Host (o app) é responsável por juntar o contexto de vários clientes. Existem "Clientes Especializados": ferramentas como o <code>MultiServerMCPClient</code> (que vamos usar no nosso exercício prático) conseguem carregar ferramentas, prompts e recursos de vários servidores diferentes, tudo dentro de um único cliente.</p>
                <p>A comunicação pode acontecer de duas formas: <strong>STDIO</strong> (para servidores locais, no mesmo computador) ou <strong>Streamable HTTP</strong> (o padrão para servidores remotos, na nuvem). Vamos ver os dois em detalhe na próxima lição.</p>
              `
            },
            {
              heading: "Conceitos para Memorizar",
              body: `
                <table>
                  <thead><tr><th>Conceito</th><th>Definição Rápida</th></tr></thead>
                  <tbody>
                    <tr><td><strong>MCP</strong></td><td>Padrão aberto que conecta aplicações de IA a ferramentas, dados e sistemas, de forma consistente</td></tr>
                    <tr><td><strong>Analogia USB-C</strong></td><td>Qualquer cliente MCP conversa com qualquer servidor MCP, não importa quem construiu cada um</td></tr>
                    <tr><td><strong>Problema N × M</strong></td><td>Sem um padrão comum, o número de integrações cresce descontroladamente (3 apps × 4 ferramentas = 12 integrações)</td></tr>
                    <tr><td><strong>Host</strong></td><td>A aplicação de IA (ex: Claude Desktop, VS Code)</td></tr>
                    <tr><td><strong>Client</strong></td><td>A "linha telefônica" dentro do Host, dedicada a UM servidor</td></tr>
                    <tr><td><strong>Server</strong></td><td>Quem oferece as ferramentas, dados ou modelos de instrução</td></tr>
                  </tbody>
                </table>
                <div class="callout tip">🔑 Se você só lembrar de uma coisa desta lição: <strong>MCP é um padrão para "traduzir" entre IA e ferramentas, para que ninguém precise reinventar essa tradução toda vez.</strong></div>
              `
            }
          ]
        },
        {
          id: "licao-11",
          tipo: "licao",
          titulo: "Lição 11 — Os Componentes Centrais do MCP",
          duracao: "15 min",
          status: "concluido",
          slides: [
            {
              heading: "MCP Core Components",
              kicker: "Capítulo 02 · Como o MCP funciona por dentro",
              body: `
                <p class="lead">Agora que você já sabe o que é o MCP e por que ele existe, vamos abrir a "caixa" e ver como ele funciona por dentro: as 3 primitivas (os "tipos de coisa" que um servidor pode oferecer) e o ciclo de vida de uma conexão.</p>
                <div class="callout tip">📖 Lembrete do glossário: se "primitiva" soar estranho, pense nela como "categoria" ou "tipo" — as 3 categorias de coisas que um servidor MCP pode disponibilizar.</div>
              `
            },
            {
              heading: "As 3 Primitivas do MCP + o Ciclo de Vida da Conexão",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-04/licao-11/01-core-primitives-and-lifecycle.png" alt="Print: Core Primitives + The MCP Connection Lifecycle">
                </details>
                <p class="lead">Servidores MCP expõem três tipos de "primitivas" (categorias de coisas que oferecem):</p>
                <table>
                  <thead><tr><th>Primitiva</th><th>Quem controla</th><th>Em palavras simples</th></tr></thead>
                  <tbody>
                    <tr><td><strong>🔧 Tools</strong></td><td>O modelo de IA decide usar</td><td><strong>Fazem algo</strong> — são funções que o modelo pode chamar para executar ações (ex: <code>criar_chamado()</code>, <code>consultar_banco()</code>)</td></tr>
                    <tr><td><strong>📄 Resources</strong></td><td>A aplicação controla</td><td><strong>Leem algo</strong> — são dados estruturados que o modelo pode ler para ter mais contexto, sem causar nenhum efeito colateral</td></tr>
                    <tr><td><strong>💬 Prompts</strong></td><td>O usuário controla</td><td><strong>Estruturam algo</strong> — são modelos prontos de instrução, tipo atalhos que o usuário aciona (parecido com "comandos de barra" em apps de chat)</td></tr>
                  </tbody>
                </table>
                <div class="callout tip">💡 <strong>Forma fácil de lembrar:</strong> Tools = fazer algo · Resources = ler algo · Prompts = estruturar algo. <strong>Tools são de longe a primitiva mais usada</strong> — na maior parte do tempo, quando alguém fala de "MCP", está pensando principalmente em tools.</div>
                <h4>O Ciclo de Vida de uma Conexão MCP</h4>
                <div class="flow-steps">
                  <div class="flow-step"><span class="num">1</span><strong>Initialize</strong> — o cliente manda a versão do protocolo e diz o que consegue fazer</div>
                  <div class="flow-step"><span class="num">2</span><strong>Discover</strong> — o cliente pergunta ao servidor: "quais tools/dados/prompts você tem?"</div>
                  <div class="flow-step"><span class="num">3</span><strong>Operate</strong> — o modelo decide quais tools chamar, o cliente executa essas chamadas</div>
                  <div class="flow-step"><span class="num">4</span><strong>Shutdown</strong> — o cliente encerra a conexão e a sessão termina</div>
                </div>
                <p>Essas 4 fases acontecem toda vez que um cliente se conecta a um servidor MCP. É o "aperto de mão" (handshake) inicial + a descoberta do que está disponível + o uso de verdade + o encerramento educado no final.</p>
              `
            },
            {
              heading: "Como o MCP 'fala': JSON-RPC 2.0 e o método tools/list",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-04/licao-11/02-json-rpc-and-tools-list.png" alt="Print: MCP uses JSON-RPC 2.0 + MCP Method #1: tools/list">
                </details>
                <p class="lead">O MCP usa o <strong>JSON-RPC 2.0</strong> para se comunicar. Lembra do glossário? JSON é só um formato de texto organizado em "nome: valor". O JSON-RPC é uma forma padronizada de usar esse formato para "pedir algo e receber a resposta".</p>
                <div class="callout tip">📮 <strong>Pense assim:</strong> é como um formulário de pedido padrão dos Correios. Todo pedido tem os mesmos campos preenchidos da mesma forma (o "método" que você quer, um número que identifica o seu pedido, e os detalhes). A resposta também segue um formato fixo: ou vem o resultado, ou vem um erro explicando o que deu errado.</div>
                <p><strong>Você normalmente nunca vai escrever essas mensagens à mão</strong> — frameworks (como o FastMCP, que vamos usar no exercício prático) cuidam disso para você. Mas entender a estrutura ajuda muito quando algo não funciona como esperado.</p>
                <h4>Método #1 — <code>tools/list</code>: "quais ferramentas você tem?"</h4>
                <ul>
                  <li>É chamado logo quando o cliente se conecta (fase "Discover" do ciclo de vida)</li>
                  <li>O servidor responde com a lista completa de todas as ferramentas que ele oferece</li>
                  <li>O agente descobre as ferramentas <strong>sem que você precise escrever isso manualmente no código</strong> — é descoberta automática</li>
                </ul>
                <div class="callout tip">✨ <strong>Por que isso é legal:</strong> se amanhã o servidor ganhar uma ferramenta nova, o agente descobre ela sozinho na próxima vez que perguntar "o que você tem?" — ninguém precisa atualizar o código do agente.</div>
              `
            },
            {
              heading: "O método tools/call e os dois jeitos de conversar (Transporte)",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-04/licao-11/03-tools-call-and-transports.png" alt="Print: MCP Method #2: tools/call + MCP Transport Mechanisms">
                </details>
                <h4>Método #2 — <code>tools/call</code>: "por favor, execute esta ferramenta"</h4>
                <ul>
                  <li>É chamado toda vez que o modelo de IA decide que precisa usar uma ferramenta</li>
                  <li>A mensagem inclui o nome da ferramenta e os argumentos (os "dados de entrada")</li>
                  <li>O servidor executa a ferramenta de verdade e devolve o resultado</li>
                </ul>
                <h4>Como cliente e servidor "conversam": os 2 transportes</h4>
                <table>
                  <thead><tr><th>Transporte</th><th>Quando usar</th><th>Como funciona, em palavras simples</th></tr></thead>
                  <tbody>
                    <tr><td><strong>STDIO</strong><br>("entrada/saída padrão")</td><td>Servidor local, no mesmo computador</td><td>O programa "pai" (o agente) liga o servidor como se fosse abrir um outro programa, e os dois trocam mensagens de texto diretamente — sem internet, sem rede, o jeito mais rápido e simples</td></tr>
                    <tr><td><strong>Streamable HTTP</strong></td><td>Servidor remoto, na nuvem</td><td>O cliente manda a mensagem via internet (HTTP, o mesmo protocolo dos sites), e o servidor pode responder aos poucos (streaming). Permite vários clientes conectados ao mesmo tempo e autenticação padrão (como senhas/tokens)</td></tr>
                  </tbody>
                </table>
                <div class="callout tip">🔌 O formato da mensagem (JSON-RPC) é <strong>sempre o mesmo</strong>, não importa qual transporte é usado — só muda o "cano" por onde a mensagem passa (um pipe local, ou a internet).</div>
              `
            },
            {
              heading: "Conceitos para Memorizar",
              body: `
                <table>
                  <thead><tr><th>Conceito</th><th>Definição Rápida</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Tools / Resources / Prompts</strong></td><td>Fazer algo / Ler algo / Estruturar algo — as 3 primitivas do MCP</td></tr>
                    <tr><td><strong>Ciclo de vida</strong></td><td>Initialize → Discover → Operate → Shutdown</td></tr>
                    <tr><td><strong>JSON-RPC 2.0</strong></td><td>O "formulário padrão" que cliente e servidor usam para se falar</td></tr>
                    <tr><td><strong>tools/list</strong></td><td>"Quais ferramentas você tem?" — descoberta automática, sem hardcode</td></tr>
                    <tr><td><strong>tools/call</strong></td><td>"Por favor, execute esta ferramenta com estes argumentos"</td></tr>
                    <tr><td><strong>STDIO vs Streamable HTTP</strong></td><td>Servidor local (mesma máquina) vs servidor remoto (nuvem)</td></tr>
                  </tbody>
                </table>
                <div class="callout tip">🔑 No exercício prático desta lição, você vai <strong>ver</strong> o <code>tools/list</code> acontecendo de verdade — sem escrever nenhuma linha de código, só clicando em "Executar" no dashboard.</div>
              `
            }
          ]
        },
        {
          id: "licao-12",
          tipo: "licao",
          titulo: "Lição 12 — Adicionando um Servidor MCP ao seu Primeiro Agente",
          duracao: "20 min",
          status: "concluido",
          slides: [
            {
              heading: "Antes do MCP: como era o Primeiro Agente",
              kicker: "Capítulo 03 · Vendo o MCP mudar um agente de verdade, na prática",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-04/licao-12/01-cover-and-before-mcp.png" alt="Print: capa — Add MCP Server to your First Agent + Before MCP: First Agent">
                </details>
                <p class="lead">Vamos pegar o agente de matemática que você já viu nos Módulos 2 e 3 (as 4 ferramentas: somar, multiplicar, dividir, raiz quadrada) e ver exatamente o que muda quando adicionamos o MCP.</p>
                <p><strong>Como era antes:</strong> tudo vivia em um arquivo só — bem "grudado" (tightly coupled, em inglês). O cérebro de IA (GPT-4o) raciocinava e chamava as ferramentas <code>add()</code>, <code>multiply()</code>, <code>divide()</code>, <code>square_root()</code>, todas definidas dentro do mesmo arquivo Python.</p>
                <div class="callout warning">
                  ⚠️ <strong>O problema de deixar tudo grudado:</strong>
                  <ul>
                    <li>As ferramentas ficam "presas" — só esse agente específico consegue usá-las</li>
                    <li>Quer usar as mesmas ferramentas em outro assistente (ex: no Claude)? Só copiando e colando o código</li>
                    <li>Precisou mudar uma ferramenta? Tem que atualizar TODAS as cópias espalhadas</li>
                    <li>Não dá para compartilhar nem reaproveitar — cada cópia vive isolada</li>
                  </ul>
                </div>
              `
            },
            {
              heading: "Depois do MCP: Dois Arquivos Separados (Cliente e Servidor)",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-04/licao-12/02-after-mcp-files-and-server-code.png" alt="Print: After MCP: Two separate files (Client, Server) + MCP Server code">
                </details>
                <p class="lead">Com o MCP, as ferramentas passam a viver num <strong>servidor separado</strong> — qualquer aplicação de IA compatível com MCP consegue descobrir e usar essas mesmas ferramentas.</p>
                <p>O arquivo do agente não tem mais nenhum código de ferramenta dentro dele — ele só tem um "ponteiro" apontando para o servidor MCP. As ferramentas vivem de forma independente, num arquivo separado (por exemplo, <code>mcp_math_server.py</code>), e se comunicam através de um protocolo padrão (JSON-RPC, via STDIO).</p>
                <p>O <strong>FastMCP</strong> é um framework construído em cima do MCP que facilita muito criar, testar e publicar servidores MCP. Com ele, criar uma ferramenta muitas vezes exige só um único decorator de função: <code>@mcp.tool()</code>.</p>
                <div class="callout tip">
                  📝 <strong>O que o código do servidor faz, em 3 passos simples:</strong>
                  <ol>
                    <li>Cria um servidor MCP chamado "Math". O FastMCP cuida de toda a parte técnica do protocolo — você nunca escreve as mensagens JSON-RPC à mão.</li>
                    <li>Cada função marcada com <code>@mcp.tool()</code> vira uma ferramenta MCP. O FastMCP lê os tipos de dado da função para montar a "ficha técnica" da ferramenta, e a explicação escrita dentro da função (a "docstring") vira a descrição que o modelo de IA vê.</li>
                    <li>O servidor fica esperando (rodando), pronto para responder mensagens — ele não faz nada sozinho, só quando alguém (o agente) pede.</li>
                  </ol>
                </div>
                <div class="callout tip">🔑 Pratique de verdade no <strong>Lab 04</strong> — <code>mcp_math_server.py</code> (o servidor) + <code>agent_with_mcp.py</code> (o agente cliente), rodando como processos separados de verdade (também rodável pelo dashboard, grupo "Lab 04 — Introduction to MCP").</div>
              `
            },
            {
              heading: "O Agente (Cliente MCP) se conecta ao servidor e descobre as ferramentas",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-04/licao-12/03-client-connects-and-discovers-tools.png" alt="Print: Agent (MCP Client) connects to the MCP Server + discovers and calls tools">
                </details>
                <p class="lead">Em vez de definir as ferramentas dentro do próprio agente, o agente agora <strong>aponta</strong> para o arquivo do servidor MCP e deixa o próprio agente descobrir as ferramentas automaticamente.</p>
                <p>A configuração da conexão é basicamente um "cartão de visita" com 3 informações:</p>
                <table>
                  <thead><tr><th>Informação</th><th>O que diz ao agente</th></tr></thead>
                  <tbody>
                    <tr><td><strong>"math"</strong> (rótulo)</td><td>Um apelido — só um nome para você identificar essa conexão nos logs, especialmente útil quando há vários servidores conectados</td></tr>
                    <tr><td><strong>command: "python"</strong></td><td>Qual programa rodar para iniciar o servidor — é como digitar "python" no terminal</td></tr>
                    <tr><td><strong>transport: "stdio"</strong></td><td>Como conversar com o servidor — "stdio" significa que os dois processos (agente e servidor) trocam mensagens de texto diretamente, sem internet, sem portas de rede</td></tr>
                  </tbody>
                </table>
                <p>Quando o agente chama <code>tools = await client.get_tools()</code>, ele se conecta a todos os servidores configurados, descobre as ferramentas de cada um, e junta tudo numa lista só. É aqui que acontece a "mágica": o cliente conecta, faz o "aperto de mão" (handshake) com o protocolo, e descobre automaticamente todas as ferramentas disponíveis — cada uma vira uma ferramenta utilizável pelo agente.</p>
                <div class="callout tip">✨ Ninguém precisou escrever manualmente "esse agente tem a ferramenta add, multiply, divide e square_root" — o agente perguntou ao servidor, e o servidor respondeu com a lista.</div>
              `
            },
            {
              heading: "O que muda na arquitetura do agente",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-04/licao-12/04-agent-architecture-and-what-changed.png" alt="Print: After MCP: Agent Architecture + What Changed (Tool Execution)">
                </details>
                <p class="lead">Comparando lado a lado: <strong>antes</strong>, o caminho era Usuário → Sua Aplicação → LLM (cérebro de IA) → Funções locais (@tool). <strong>Depois</strong> do MCP, entram duas novas camadas no meio: Usuário → Sua Aplicação → LLM → <strong>Cliente MCP</strong> → <strong>Servidor MCP</strong> → Implementação da Ferramenta.</p>
                <div class="callout tip">🧱 <strong>O MCP não substitui nada que já existia</strong> — ele só insere uma camada padronizada de execução de ferramentas entre o LLM e o código que executa de fato. O cérebro de IA continua o mesmo, o loop do agente continua o mesmo.</div>
                <p>Comparando o "antes" e o "depois" passo a passo: em ambos os casos, o <strong>primeiro passo</strong> (o LLM pedir a ferramenta "multiply") e o <strong>último passo</strong> (o agente devolver o resultado ao LLM) são idênticos. Só o <strong>meio</strong> muda — como a ferramenta é de fato executada.</p>
                <table>
                  <thead><tr><th>Antes do MCP</th><th>Depois do MCP</th></tr></thead>
                  <tbody>
                    <tr><td>Agente chama a função Python local diretamente</td><td>Agente cria um Cliente MCP → Cliente fala com o Servidor MCP → Servidor executa a ferramenta e devolve o resultado</td></tr>
                  </tbody>
                </table>
              `
            },
            {
              heading: "O que seu app não precisa mais fazer + a visão do LLM",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-04/licao-12/05-app-no-longer-does-and-llm-view.png" alt="Print: What Your Agent App No Longer Needs To Do + From the LLM's Point of View">
                </details>
                <p class="lead">O MCP muda responsabilidades: da sua aplicação para o servidor MCP.</p>
                <table>
                  <thead><tr><th>Sem MCP: sua aplicação fazia tudo</th><th>Com MCP: o servidor faz</th></tr></thead>
                  <tbody>
                    <tr><td>Definir as "fichas técnicas" das ferramentas</td><td>Descoberta automática de ferramentas (tools/list)</td></tr>
                    <tr><td>Registrar as ferramentas numa lista local</td><td>Fichas técnicas prontas (input schemas)</td></tr>
                    <tr><td>Ligar o nome da ferramenta ao código</td><td>Chamada padronizada (tools/call)</td></tr>
                    <tr><td>Executar as ferramentas diretamente</td><td>Resultados num formato padronizado</td></tr>
                    <tr><td>Tratar erros e casos especiais</td><td>Tratamento de erro do lado do servidor</td></tr>
                    <tr><td>Manter todas as implementações</td><td>Manutenção da ferramenta é responsabilidade do servidor</td></tr>
                  </tbody>
                </table>
                <div class="callout tip">🎯 <strong>Sua aplicação vira um "orquestrador de ferramentas", não mais a "dona" de cada integração</strong> — ela pede, mas quem executa e mantém é o servidor.</div>
                <h4>E o cérebro de IA (LLM)? Ele percebe alguma diferença?</h4>
                <p><strong>Não — absolutamente nenhuma.</strong> Do ponto de vista do LLM, nada muda: ele continua vendo os mesmos nomes de ferramenta e as mesmas descrições, continua escolhendo qual ferramenta chamar, continua recebendo os resultados de volta e raciocinando passo a passo (ReAct), e continua produzindo a resposta final. <strong>O LLM nunca sabe se um resultado veio de uma função local ou de um servidor MCP.</strong></p>
              `
            },
            {
              heading: "Por que o MCP deixa seu agente melhor — e quando ele realmente ajuda",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-04/licao-12/06-why-better-and-when-it-helps.png" alt="Print: Why MCP makes your Agent better + When Does MCP Actually Help?">
                </details>
                <h4>Os 4 ganhos principais</h4>
                <ul>
                  <li><strong>Escreva as ferramentas uma vez, use em todo lugar:</strong> defina <code>add()</code>, <code>multiply()</code> etc. num único arquivo de servidor, e qualquer aplicação de IA compatível (seu agente em LangChain, Claude Desktop, Cursor, ChatGPT) descobre e usa automaticamente</li>
                  <li><strong>Atualize num lugar só:</strong> corrigiu um bug na função <code>divide()</code>? Atualize o servidor — todos os agentes conectados recebem a correção instantaneamente</li>
                  <li><strong>Misture e combine servidores:</strong> quer adicionar um servidor do GitHub e um do Slack ao mesmo agente? Basta adicionar entradas no dicionário de configuração</li>
                  <li><strong>O código do agente fica mais limpo:</strong> o agente foca só em raciocinar; a lógica das ferramentas mora separada, o que facilita testar e manter</li>
                </ul>
                <div class="callout warning">⚠️ <strong>Mas atenção — nem sempre vale a pena.</strong> Para as nossas 4 ferramentas de matemática, usar MCP é, na prática, "exagero" (overkill): uma função Python local é mais simples e mais rápida.</div>
                <h4>Quando o MCP realmente brilha</h4>
                <table>
                  <thead><tr><th>Categoria</th><th>Exemplos</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Recursos de nuvem</strong></td><td>OCI, AWS, Azure — gerenciar infraestrutura sem precisar aprender o SDK de cada um</td></tr>
                    <tr><td><strong>Bancos de dados</strong></td><td>Oracle DB, PostgreSQL — consultar sem embutir bibliotecas de conexão</td></tr>
                    <tr><td><strong>Ferramentas de desenvolvimento</strong></td><td>GitHub, Jira — criar tarefas, revisar códigos, direto de qualquer agente</td></tr>
                    <tr><td><strong>Comunicação</strong></td><td>Slack, E-mail — enviar mensagens sem integração específica por aplicativo</td></tr>
                    <tr><td><strong>Sistemas de arquivos</strong></td><td>Ler/escrever arquivos em máquinas remotas com segurança</td></tr>
                  </tbody>
                </table>
                <p>Ou seja: o MCP brilha quando as ferramentas são <strong>externas ou reutilizáveis</strong> — não quando são só um cálculo simples que já funciona bem sozinho.</p>
              `
            },
            {
              heading: "Conceitos para Memorizar",
              body: `
                <table>
                  <thead><tr><th>Conceito</th><th>Definição Rápida</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Antes do MCP</strong></td><td>Ferramentas grudadas dentro do arquivo do agente — não dá pra compartilhar nem reaproveitar</td></tr>
                    <tr><td><strong>Depois do MCP</strong></td><td>Ferramentas vivem num servidor separado — qualquer cliente compatível descobre e usa</td></tr>
                    <tr><td><strong>FastMCP</strong></td><td>Framework que facilita construir servidores MCP — geralmente só precisa de <code>@mcp.tool()</code></td></tr>
                    <tr><td><strong>get_tools()</strong></td><td>O agente pergunta ao servidor "o que você tem?" e recebe a lista, sem hardcode</td></tr>
                    <tr><td><strong>O LLM não percebe diferença</strong></td><td>MCP é invisível para o cérebro de IA — só muda como a ferramenta é executada por baixo dos panos</td></tr>
                    <tr><td><strong>Quando usar MCP</strong></td><td>Ferramentas externas ou reutilizáveis (nuvem, bancos, GitHub, Slack) — não para cálculos simples e isolados</td></tr>
                  </tbody>
                </table>
                <div class="callout tip">🔑 No exercício prático desta lição, você vai rodar esse EXATO cenário — um servidor MCP de matemática de verdade, e um agente que descobre e chama as ferramentas dele — tudo com um clique, sem escrever nenhum código.</div>
              `
            }
          ]
        },
        {
          id: "licao-13",
          tipo: "licao",
          titulo: "Lição 13 — MCP no Mundo Real",
          duracao: "10 min",
          status: "concluido",
          slides: [
            {
              heading: "Do Sandbox para o Mundo Real",
              kicker: "Capítulo 04 · Real-world MCP Walkthrough",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-04/licao-13/01-cover-and-sandbox-vs-real-world.png" alt="Print: capa — Real-world MCP Walkthrough + From Sandbox to Real World MCP">
                </details>
                <p class="lead">Até agora, construímos um servidor MCP de matemática do zero — nós criamos TANTO o cliente QUANTO o servidor. Isso foi ótimo para aprender: controlado, fácil de depurar, rápido de testar.</p>
                <table>
                  <thead><tr><th>O que construímos até aqui (aprendizado)</th><th>Como é o MCP no mundo real (produção)</th></tr></thead>
                  <tbody>
                    <tr><td>Criamos o cliente E o servidor</td><td>Um fornecedor (Oracle, uma SaaS, outro time) já publica o servidor</td></tr>
                    <tr><td>Ferramentas: somar, multiplicar, dividir, raiz quadrada</td><td>Você escreve só o cliente</td></tr>
                    <tr><td>Controlado, fácil de depurar</td><td>Autenticação, novas tentativas, formatos — tudo já resolvido pelo fornecedor</td></tr>
                  </tbody>
                </table>
                <div class="callout tip">💡 <strong>O MCP brilha quando você NÃO escreve o servidor.</strong> Na produção, você quase nunca lê o código-fonte do servidor nem pode adicionar um "print" para depurar quando algo falha — você trabalha inteiramente através do protocolo: lista as ferramentas, chama uma, e trata os erros que vierem de volta. É exatamente para isso que o MCP existe: permitir que fornecedores publiquem ferramentas uma vez, e qualquer cliente, em qualquer lugar, consiga usá-las sem código de integração sob medida.</div>
              `
            },
            {
              heading: "Fronteiras Diferentes: nosso servidor de Matemática vs. o Servidor de Uso da OCI",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-04/licao-13/02-boundaries-and-oci-server-details.png" alt="Print: Different Boundaries + OCI Usage MCP Server Details">
                </details>
                <p class="lead">Nas lições anteriores, você (e o exercício prático) escreveu TANTO o servidor (<code>mcp_math_server.py</code>) QUANTO o cliente. No mundo real, você quase nunca escreve o servidor — você se conecta a um que alguém já publicou.</p>
                <div class="callout tip">
                  ✅ <strong>O que continua igual</strong> entre os dois cenários: o formato do código do cliente, o protocolo JSON-RPC, o transporte STDIO, e os métodos <code>tools/list</code>/<code>tools/call</code>.<br>
                  🔀 <strong>O que muda:</strong> quem é o dono do servidor, e o que o servidor "embrulha" por trás (no nosso exemplo, funções de matemática; no exemplo real, uma API de custos da nuvem da OCI).
                </div>
                <p><strong>Exemplo real: o Servidor MCP de Uso da OCI</strong>, publicado pela própria Oracle:</p>
                <table>
                  <thead><tr><th>Pergunta</th><th>Resposta</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Quem publica?</strong></td><td>A Oracle, no PyPI (o repositório oficial de pacotes Python) — não é algo que você constrói, é algo que a Oracle disponibiliza e você consome</td></tr>
                    <tr><td><strong>O que ele "embrulha"?</strong></td><td>A mesma API de Análise de Custos que alimenta a página de faturamento do Console da OCI</td></tr>
                    <tr><td><strong>Que ferramentas expõe?</strong></td><td>Uma ferramenta principal — <code>get_summarized_usage</code> — que resume o uso/custo por período, granularidade, etc.</td></tr>
                  </tbody>
                </table>
                <p>Como o servidor "embrulha" a mesma API que já alimenta o Console de faturamento da OCI, tudo que você receber do servidor MCP pode ser conferido, pixel a pixel, contra o próprio Console — o que dá confiança de que a informação está certa.</p>
              `
            },
            {
              heading: "O que acontece de verdade quando você usa um servidor de terceiros",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-04/licao-13/03-uvx-explained-and-summary.png" alt="Print: uvx explained + What You've Learned">
                </details>
                <p class="lead">Servidores publicados por terceiros costumam ser instalados e rodados com uma ferramenta chamada <code>uvx</code> (parecida com o <code>npx</code> do mundo JavaScript) — ela roda um pacote Python sem que você precise instalá-lo manualmente no seu ambiente.</p>
                <div class="flow-steps">
                  <div class="flow-step"><span class="num">1</span>O <code>uvx</code> baixa o pacote do servidor (só na primeira vez — depois fica guardado)</div>
                  <div class="flow-step"><span class="num">2</span>Instala numa "caixinha" isolada e temporária, sem bagunçar seu ambiente</div>
                  <div class="flow-step"><span class="num">3</span>Roda o servidor como um processo comum no seu computador</div>
                  <div class="flow-step"><span class="num">4</span>Abre a entrada/saída desse processo como o "canal" de comunicação MCP</div>
                  <div class="flow-step"><span class="num">5</span>Seu programa cliente lê e escreve nesse canal para conversar com o servidor</div>
                </div>
                <div class="callout tip">🔒 <strong>Importante entender:</strong> não existe conexão de rede direta entre o seu script e o servidor MCP — são dois processos na mesma máquina, conversando por um "cano" local. A internet só entra em cena quando o PRÓPRIO SERVIDOR precisa buscar dados na nuvem (ex: a API de custos da OCI) — seu script nunca fala diretamente com a nuvem, só o servidor MCP fala.</div>
                <h4>O que você aprendeu neste módulo</h4>
                <ol>
                  <li><strong>Um protocolo conecta qualquer agente a qualquer servidor de ferramentas:</strong> o MCP funciona como um "USB universal" para IA — reduz integrações sob medida e torna as ferramentas reutilizáveis entre aplicações e frameworks diferentes.</li>
                  <li><strong>Primitivas Centrais — Tools, Resources, Prompts:</strong> o MCP define 3 blocos de construção; Tools é o mais usado para executar ações, Resources dá acesso a dados, Prompts padroniza instruções reutilizáveis.</li>
                  <li><strong>MCP = Camada Padronizada de Ferramentas:</strong> em vez de chamar funções locais diretamente, aplicações se comunicam através do caminho cliente → servidor → protocolo. Essa separação torna as ferramentas portáteis, escaláveis e fáceis de compartilhar entre times.</li>
                  <li><strong>Descoberta Dinâmica de Ferramentas:</strong> agentes descobrem as ferramentas disponíveis em tempo real, via MCP, em vez de depender de definições fixas no código. Novas ferramentas podem ser adicionadas sem mudar o código do agente.</li>
                  <li><strong>Execução do Lado do Servidor:</strong> o servidor MCP é o dono da execução das ferramentas e devolve resultados estruturados ao cliente. As aplicações focam em orquestração e experiência do usuário, não nos detalhes de implementação da ferramenta.</li>
                  <li><strong>O LLM não é afetado:</strong> o MCP muda COMO as ferramentas se conectam, não COMO o modelo raciocina ou decide usá-las. Do ponto de vista do LLM, o uso de uma ferramenta funciona do mesmo jeito, com ou sem MCP.</li>
                  <li><strong>MCP nem sempre é necessário:</strong> para ferramentas locais simples, chamadas diretas de função podem ser mais fáceis e introduzir menos overhead. O MCP entrega mais valor quando as ferramentas são externas, compartilhadas ou gerenciadas por times diferentes.</li>
                </ol>
                <div class="callout tip">🎯 <strong>Fechamento:</strong> pense no MCP como a camada de rede padrão para ferramentas de IA — ele desacopla os agentes das implementações das ferramentas, permitindo interoperabilidade, descoberta e reaproveitamento em escala.</div>
              `
            },
            {
              heading: "Conceitos para Memorizar",
              body: `
                <table>
                  <thead><tr><th>Conceito</th><th>Definição Rápida</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Sandbox vs Mundo Real</strong></td><td>Aprendemos escrevendo cliente + servidor; na produção, quase sempre você só escreve o cliente</td></tr>
                    <tr><td><strong>uvx</strong></td><td>Roda um pacote Python publicado por terceiros, sem precisar instalar nada permanentemente</td></tr>
                    <tr><td><strong>O que muda vs. o que continua igual</strong></td><td>Muda: quem publica o servidor e o que ele embrulha. Continua igual: o protocolo, o transporte, os métodos tools/list e tools/call</td></tr>
                    <tr><td><strong>Sem conexão direta com a nuvem</strong></td><td>Seu cliente fala só com o servidor local; só o servidor (se precisar) fala com a internet</td></tr>
                  </tbody>
                </table>
                <div class="callout tip">🔑 Pronto para praticar de verdade? Vá para o <strong>Lab 04</strong> — você vai rodar um servidor e um cliente MCP reais, com um clique, e ver a descoberta de ferramentas acontecendo ao vivo.</div>
              `
            }
          ]
        },
        {
          id: "lab-04",
          tipo: "lab",
          titulo: "Lab 04 — Seu Primeiro Servidor e Cliente MCP",
          duracao: "15 min",
          nivel: "Iniciante — sem conhecimento de programação necessário",
          slides: [
            {
              heading: "Nunca programou? Comece por aqui",
              kicker: "Lab 04 · 100% praticável sem escrever código",
              body: `
                <p class="lead">Este exercício foi desenhado para quem <strong>nunca programou em Python</strong>. Você não vai escrever nem editar nenhum código — só clicar em "Executar" no dashboard e <strong>ler o console</strong>, que funciona como uma legenda explicando o que está acontecendo.</p>
                <div class="callout tip">
                  ▶️ <strong>Como praticar:</strong>
                  <ol>
                    <li>Abra o dashboard do projeto</li>
                    <li>Escolha o exercício <strong>"Lab 04 — Servidor MCP de Matemática (Módulo 4)"</strong></li>
                    <li>Clique em <strong>Executar</strong></li>
                    <li>Leia o console linha por linha — cada linha está ligada a um conceito das Lições 12 e 13</li>
                  </ol>
                </div>
              `
            },
            {
              heading: "O que você vai ver — e o que cada linha significa",
              body: `
                <p class="lead">O console mostra, de verdade (com um LLM real por trás), exatamente o que os slides descreveram. Aqui está o "tradutor" linha por linha:</p>
                <table>
                  <thead><tr><th>O que você lê no console</th><th>O que isso significa</th></tr></thead>
                  <tbody>
                    <tr><td><code>🔌 Agente (Cliente MCP) conectou ao servidor 'math'</code></td><td>O Cliente MCP (dentro do agente) abriu uma conexão com o Servidor MCP</td></tr>
                    <tr><td><code>📋 Descoberta automática (tools/list): encontradas 4 ferramentas</code></td><td>O método <code>tools/list</code> — o agente perguntou "o que você tem?" e o servidor respondeu, sem ninguém escrever essa lista à mão</td></tr>
                    <tr><td><code>🤖 Agent thinks → tools/call: multiply(...) [via MCP]</code></td><td>O método <code>tools/call</code> — o modelo de IA decidiu usar a ferramenta <code>multiply</code>, e o pedido foi enviado ao servidor MCP</td></tr>
                    <tr><td><code>🔧 Servidor MCP respondeu: 120.0</code></td><td>O servidor executou a ferramenta de verdade e devolveu o resultado pelo protocolo MCP</td></tr>
                    <tr><td><code>Processing request of type ListToolsRequest / CallToolRequest</code></td><td>Essas linhas vêm do <strong>próprio servidor MCP</strong>, rodando como um processo separado — é a prova de que o protocolo está de fato acontecendo</td></tr>
                  </tbody>
                </table>
                <div class="callout tip">✨ <strong>Não é uma simulação:</strong> por trás dessas mensagens existe um servidor MCP real (rodando as 4 ferramentas de matemática dos Módulos 2 e 3) e um LLM real da OCI decidindo o que fazer.</div>
              `
            },
            {
              heading: "✅ Saída esperada",
              body: `
                <pre class="diagram">🔌 Agente (Cliente MCP) conectou ao servidor 'math'
📋 Descoberta automática (tools/list): encontradas 4 ferramentas no servidor MCP

   🔧 add: Add two numbers together. Use for addition operations.
   🔧 multiply: Multiply two numbers together. Use for multiplication operations.
   🔧 divide: Divide the first number by the second. Returns error if dividing by zero.
   🔧 square_root: Calculate the square root of a number.

👤 User: What is 15 multiplied by 8, then divided by 3?
------------------------------------------------------------
🤖 Agent thinks → tools/call: multiply({'a': 15, 'b': 8})  [via MCP]
🔧 Servidor MCP respondeu: 120.0
🤖 Agent thinks → tools/call: divide({'a': 120, 'b': 3})  [via MCP]
🔧 Servidor MCP respondeu: 40.0
🤖 Agent answer: The answer is 40.
============================================================</pre>
                <p>Compare com o Lab 03 (Módulo 3, sem MCP): o resultado final é o mesmo — 40. A diferença não está no "o quê" (a resposta), mas no "como" (as ferramentas agora vivem num servidor separado e foram descobertas automaticamente).</p>
              `
            },
            {
              heading: "Para quem quiser entender por dentro (opcional)",
              body: `
                <p class="lead">Se você tiver curiosidade, os dois arquivos por trás deste exercício são:</p>
                <ul>
                  <li><strong><code>mcp_math_server.py</code></strong> — o Servidor MCP. Expõe as 4 ferramentas de matemática com <code>@mcp.tool()</code> em vez de <code>@tool</code> do LangChain. Fica esperando ser chamado.</li>
                  <li><strong><code>agent_with_mcp.py</code></strong> — o Agente (Cliente MCP). Liga o servidor como um processo separado, descobre as ferramentas automaticamente, e usa o LLM da OCI para decidir quais chamar.</li>
                </ul>
                <div class="callout warning">⚠️ Este exercício específico precisa de Python 3.10 ou mais novo (diferente dos outros labs, que rodam em 3.9). Na VM do projeto isso já está pronto — se for rodar no seu próprio computador, veja a nota no <code>README.md</code> do lab.</div>
              `
            },
            {
              heading: "Perguntas para refletir (sem precisar programar)",
              body: `
                <ol>
                  <li>Compare o console deste Lab com o do Lab 03 (Módulo 3) — o resultado final é o mesmo? O que muda é o "como" ou o "o quê"?</li>
                  <li>Releia a Lição 12: "o LLM não percebe diferença nenhuma entre usar uma tool local ou uma tool MCP." Você consegue apontar, no console, alguma linha que prove isso?</li>
                  <li>Se um segundo agente (por exemplo, um no Claude Desktop) quisesse usar essas mesmas 4 ferramentas, o que ele precisaria fazer?</li>
                </ol>
                <h4>🚀 Desafio Extra (sem código)</h4>
                <p>No dashboard, rode o Lab 04 com uma pergunta diferente — por exemplo, o problema do retângulo (área + raiz quadrada) que você já viu nas Lições 05 e 09. Veja se o agente ainda descobre e usa as ferramentas certas via MCP.</p>
              `
            },
            {
              heading: "Checklist de Conclusão",
              body: `
                <ul class="checklist">
                  <li>☐ Rodei o Lab 04 pelo dashboard, com um clique</li>
                  <li>☐ Encontrei, no console, a linha da descoberta automática de ferramentas (tools/list)</li>
                  <li>☐ Encontrei as linhas das chamadas de ferramenta (tools/call)</li>
                  <li>☐ Consigo explicar, com minhas palavras, a diferença entre este Lab e o Lab 03 (Módulo 3)</li>
                  <li>☐ (Opcional) Testei com uma pergunta diferente da padrão</li>
                </ul>
              `
            }
          ]
        },
        {
          id: "quiz-modulo-04",
          tipo: "quiz",
          titulo: "Quiz de Prática — Módulo 4",
          meta: "≥ 80% (8 de 10)",
          perguntas: [
            {
              pergunta: "Qual a melhor forma de explicar o que é o MCP, em palavras simples?",
              opcoes: [
                "Um novo modelo de linguagem mais poderoso que o GPT-4",
                "Um padrão aberto que permite que qualquer aplicação de IA converse com qualquer ferramenta compatível, de forma consistente",
                "Uma linguagem de programação para criar chatbots",
                "Um banco de dados especializado em IA"
              ],
              correta: 1,
              explicacao: "MCP (Model Context Protocol) é um padrão aberto — como o USB-C para IA — que permite que qualquer cliente MCP converse com qualquer servidor MCP, não importa quem construiu cada um."
            },
            {
              pergunta: "No 'problema N × M' que o MCP resolve, o que acontece SEM um padrão comum?",
              opcoes: [
                "Nada muda, as integrações continuam as mesmas",
                "O número de integrações necessárias cresce rapidamente (ex: 3 apps × 4 ferramentas = 12 integrações)",
                "Os modelos de IA ficam mais lentos",
                "O custo de hospedagem aumenta"
              ],
              correta: 1,
              explicacao: "Sem um padrão comum, cada aplicação de IA precisa de uma integração sob medida para cada ferramenta — o número de integrações cresce de forma multiplicativa (N × M), virando uma bagunça de manter."
            },
            {
              pergunta: "Na arquitetura do MCP, o que é o 'Host'?",
              opcoes: [
                "O servidor que executa as ferramentas",
                "A aplicação de IA com a qual o usuário interage (ex: Claude Desktop, VS Code)",
                "O banco de dados que guarda o histórico de conversas",
                "O protocolo de comunicação em si"
              ],
              correta: 1,
              explicacao: "O Host é a aplicação de IA que o usuário usa diretamente. Dentro dele, o LLM raciocina e o Host cria um ou mais Clientes MCP, cada um conectado a um Servidor."
            },
            {
              pergunta: "Qual das opções abaixo NÃO é uma das 3 primitivas do MCP?",
              opcoes: ["Tools", "Resources", "Prompts", "Sessions"],
              correta: 3,
              explicacao: "As 3 primitivas são Tools (fazer algo), Resources (ler algo) e Prompts (estruturar algo). 'Sessions' não é uma primitiva do MCP."
            },
            {
              pergunta: "Qual é a ordem correta do ciclo de vida de uma conexão MCP?",
              opcoes: [
                "Discover → Initialize → Operate → Shutdown",
                "Initialize → Discover → Operate → Shutdown",
                "Operate → Initialize → Discover → Shutdown",
                "Shutdown → Initialize → Discover → Operate"
              ],
              correta: 1,
              explicacao: "O ciclo é: Initialize (aperto de mão inicial) → Discover (descobrir o que o servidor oferece) → Operate (usar de fato) → Shutdown (encerrar a conexão)."
            },
            {
              pergunta: "Para que serve o método tools/list?",
              opcoes: [
                "Para executar uma ferramenta específica",
                "Para o cliente perguntar ao servidor quais ferramentas ele oferece, sem precisar de código fixo (hardcode)",
                "Para encerrar a conexão com o servidor",
                "Para listar os usuários conectados"
              ],
              correta: 1,
              explicacao: "tools/list é chamado quando o cliente se conecta, e o servidor responde com a lista completa de ferramentas disponíveis — descoberta automática, sem hardcode."
            },
            {
              pergunta: "Qual a diferença principal entre o transporte STDIO e o Streamable HTTP?",
              opcoes: [
                "STDIO é para servidores locais (mesma máquina); Streamable HTTP é para servidores remotos, na nuvem",
                "STDIO é mais lento que o Streamable HTTP",
                "Streamable HTTP não usa JSON-RPC, só STDIO usa",
                "Não há diferença real entre os dois"
              ],
              correta: 0,
              explicacao: "STDIO conecta processos na mesma máquina via entrada/saída padrão (sem rede). Streamable HTTP é o padrão para servidores remotos, via internet, com suporte a múltiplos clientes e autenticação."
            },
            {
              pergunta: "Depois que um agente passa a usar MCP, o que muda do ponto de vista do LLM (o 'cérebro' de IA)?",
              opcoes: [
                "O LLM fica mais rápido",
                "Absolutamente nada — o LLM não percebe diferença entre uma tool local e uma tool MCP",
                "O LLM precisa ser re-treinado",
                "O LLM perde acesso às ferramentas antigas"
              ],
              correta: 1,
              explicacao: "O MCP é invisível para o LLM: ele continua vendo os mesmos nomes e descrições de ferramentas, escolhendo qual chamar e recebendo os resultados do mesmo jeito. Só muda COMO a ferramenta é executada por baixo dos panos."
            },
            {
              pergunta: "Para as 4 ferramentas de matemática do exercício prático, usar MCP é...",
              opcoes: [
                "Essencial — sem MCP, as ferramentas não funcionariam",
                "Tecnicamente um exagero (overkill) para aprender — mas ótimo para entender o protocolo; o MCP brilha mais em ferramentas externas ou reutilizáveis",
                "Proibido pela documentação do LangChain",
                "Impossível de implementar"
              ],
              correta: 1,
              explicacao: "Para ferramentas simples e locais, uma função Python direta já resolve bem. O MCP entrega mais valor quando as ferramentas são externas (nuvem, bancos de dados, GitHub, Slack) ou compartilhadas entre vários times/agentes."
            },
            {
              pergunta: "No 'mundo real' (produção), qual é o padrão mais comum de uso do MCP?",
              opcoes: [
                "Você sempre escreve tanto o cliente quanto o servidor, como no exercício de aprendizado",
                "Um fornecedor (ex: Oracle, uma SaaS) já publica o servidor, e você escreve apenas o cliente que se conecta a ele",
                "O MCP só funciona dentro da mesma empresa que criou o modelo de IA",
                "Não existe uso real do MCP fora de ambientes de estudo"
              ],
              correta: 1,
              explicacao: "Na produção, o servidor quase sempre é publicado por outra parte (um vendor, uma SaaS, outro time). Você escreve só o cliente, e trabalha inteiramente através do protocolo (tools/list, tools/call) — sem acesso ao código-fonte do servidor."
            }
          ]
        }
      ]
    },
    {
      id: "modulo-05",
      numero: 5,
      titulo: "OpenAI Responses API and Agents SDK Basics",
      duracao: "~70 minutos",
      aprovacao: "≥ 80%",
      objetivos: [
        "Diferenciar Responses API e Agents SDK, e saber quando usar cada um",
        "Fazer sua primeira chamada à Responses API e encadear conversas com previous_response_id",
        "Usar tools embutidas (web_search) e entender tool calling do zero com @function_tool",
        "Construir seu primeiro Agent com o Agents SDK e entender o loop automático (Runner)",
        "Construir sistemas multi-agente com handoffs (Triage → especialistas)",
        "Adicionar guardrails de input/output e entender tracing",
        "Montar um projeto completo (Customer Support Agent System) juntando tudo"
      ],
      itens: [
        {
          id: "licao-14",
          tipo: "licao",
          titulo: "Lição 14 — OpenAI Agent Stack",
          duracao: "10 min",
          slides: [
            {
              heading: "OpenAI Responses API and Agents SDK",
              kicker: "Agenda do Módulo 5",
              body: `
                <p class="lead">Este módulo tem <strong>7 lições</strong>. Cada uma constrói sobre a anterior — siga em ordem.</p>
                <div class="flow-steps">
                  <div class="flow-step"><span class="num">1</span>OpenAI Agent Stack — como Responses API e Agents SDK se encaixam</div>
                  <div class="flow-step"><span class="num">2</span>OpenAI Responses API — sua primeira chamada</div>
                  <div class="flow-step"><span class="num">3</span>OpenAI Agents SDK — construindo seu primeiro agente</div>
                  <div class="flow-step"><span class="num">4</span>Tools &amp; Function Calling — dando capacidades aos agentes</div>
                  <div class="flow-step"><span class="num">5</span>Multi-Agent Systems — Handoffs e orquestração</div>
                  <div class="flow-step"><span class="num">6</span>Guardrails &amp; Safety — mantendo agentes confiáveis e seguros</div>
                  <div class="flow-step"><span class="num">7</span>Putting It All Together — um projeto completo</div>
                </div>
                <div class="callout tip">🎯 Ao final: você vai saber usar a Responses API para conversar com modelos da OpenAI, construir agentes com o Agents SDK, dar ferramentas a eles, criar sistemas multi-agente e adicionar guardrails de segurança.</div>
              `
            },
            {
              heading: "What is an AI Agent? (relembrando)",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-05/licao-14/03-what-is-an-ai-agent.png" alt="Print: What is an AI Agent?">
                </details>
                <pre class="diagram">AI Agent (LLM-based) = LLM + Tools + Loop</pre>
                <div class="concept-grid">
                  <div class="concept-card"><h4>🎯 Goal-Directed</h4><p>Trabalha em direção a um objetivo, não só responde prompts.</p></div>
                  <div class="concept-card"><h4>🔄 Autonomous</h4><p>Decide o próximo passo sozinho, sem que cada etapa seja ditada.</p></div>
                  <div class="concept-card"><h4>🔧 Tool-Using</h4><p>Interage com APIs, bancos de dados, execução de código.</p></div>
                  <div class="concept-card"><h4>⚙️ Iterative</h4><p>Opera em loop: observa → raciocina → age → observa de novo.</p></div>
                </div>
                <p>Na IA clássica, um "agente" é qualquer sistema que percebe um ambiente e age nele. Aqui o foco é em agentes baseados em LLM: o <strong>LLM</strong> é o cérebro (entende e raciocina), as <strong>Tools</strong> são as mãos (agem no mundo), e o <strong>Loop</strong> é o sistema nervoso (mantém o processo rodando).</p>
              `
            },
            {
              heading: "The OpenAI Agent Stack",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-05/licao-14/04-agent-stack-diagram.png" alt="Print: The OpenAI Agent Stack">
                </details>
                <p class="lead">A pilha de construção de agentes da OpenAI, de baixo para cima:</p>
                <div class="flow-steps">
                  <div class="flow-step"><span class="num">1</span><strong>OpenAI Models</strong> — GPT-5.5, GPT-5, GPT-4.1: modelos de raciocínio e não-raciocínio</div>
                  <div class="flow-step"><span class="num">2</span><strong>Responses API</strong> — API núcleo: conversas com estado, tools embutidas, function calling</div>
                  <div class="flow-step"><span class="num">3</span><strong>Agents SDK</strong> — framework de alto nível: loop do agente, handoffs, guardrails, tracing</div>
                  <div class="flow-step"><span class="num">4</span><strong>Your Application</strong> — seu código, UI, lógica de negócio</div>
                </div>
                <div class="callout tip">💡 <strong>O Agents SDK é construído em cima da Responses API</strong> — mas você também pode usar a Responses API diretamente, sem o SDK.</div>
              `
            },
            {
              heading: "Escolhendo entre Responses API e Agents SDK",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-05/licao-14/05-decision-tree.png" alt="Print: Choosing between Responses API and Agents SDK">
                </details>
                <p class="lead">Não é que um seja "melhor" que o outro — são feitos para níveis diferentes de complexidade.</p>
                <table>
                  <thead><tr><th>Pergunta</th><th>Resposta</th><th>Use</th></tr></thead>
                  <tbody>
                    <tr><td rowspan="1">Precisa de lógica multi-passo (raciocínio encadeado, tools, múltiplos turnos)?</td><td>Não</td><td><strong>Responses API</strong> — uma chamada, texto de volta. A opção mais simples.</td></tr>
                    <tr><td>Precisa de múltiplos agentes, guardrails ou orquestração?</td><td>Não</td><td><strong>Responses API</strong> (uso avançado — você gerencia o loop)</td></tr>
                    <tr><td>Precisa de múltiplos agentes, guardrails ou orquestração?</td><td>Sim</td><td><strong>Agents SDK</strong> — o framework cuida das partes difíceis</td></tr>
                  </tbody>
                </table>
                <div class="callout tip">🚗 <strong>Analogia:</strong> Responses API é construir o motor do carro do zero. Agents SDK é usar um carro que já vem com motor, direção e sistemas de segurança prontos — você ainda controla pra onde vai, mas não precisa construir tudo.</div>
              `
            },
            {
              heading: "Exemplo: reservar um voo",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-05/licao-14/06-flight-example.png" alt="Print: exemplo comparativo Responses API vs Agents SDK">
                </details>
                <p class="lead">Pedido do usuário: <em>"Find me the cheapest flight from Austin to Zurich and book it."</em></p>
                <pre class="diagram">1. Question → 2. Reason → 3. Action (search flights)
                                                    ↓
6. Final Answer ← 5. Reason ← 4. Observation (3 opções: $620/$740/$890)</pre>
                <div class="two-col">
                  <div class="col">
                    <h4>Com Responses API, você faria:</h4>
                    <ul>
                      <li>Chamar uma tool de busca</li>
                      <li>Processar os resultados</li>
                      <li>Chamar uma tool de reserva</li>
                      <li>Gerenciar retentativas</li>
                      <li>Tratar falhas</li>
                    </ul>
                  </div>
                  <div class="col">
                    <h4>Com Agents SDK:</h4>
                    <ul>
                      <li>O agente planeja os passos</li>
                      <li>Chama as tools</li>
                      <li>Repete o loop automaticamente</li>
                      <li>Retorna o resultado final</li>
                    </ul>
                  </div>
                </div>
                <div class="callout tip">🔑 <strong>Com Responses API, você constrói o loop. Com Agents SDK, o loop já vem construído.</strong></div>
              `
            }
          ]
        },
        {
          id: "licao-15",
          tipo: "licao",
          titulo: "Lição 15 — OpenAI Responses API",
          duracao: "12 min",
          slides: [
            {
              heading: "The Responses API",
              kicker: "A interface núcleo pra falar com os modelos da OpenAI",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-05/licao-15/02-the-responses-api.png" alt="Print: The Responses API">
                </details>
                <p class="lead">Lançada em março de 2025, a Responses API é a API mais nova e poderosa da OpenAI — substitui e melhora tanto a Chat Completions API quanto a Assistants API.</p>
                <table>
                  <thead><tr><th>Recurso</th><th>Descrição</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Simpler Input</strong></td><td>Passe uma string ou input estruturado — receba <code>output_text</code> de volta</td></tr>
                    <tr><td><strong>Conversation Chaining</strong></td><td>Você controla quando conversas se conectam (<code>previous_response_id</code> liga os turnos)</td></tr>
                    <tr><td><strong>Tool Integration</strong></td><td>Habilite tools como web search ou execução de código</td></tr>
                    <tr><td><strong>Model-Driven Tool Use</strong></td><td>O modelo decide quando chamar uma tool</td></tr>
                    <tr><td><strong>Efficient Execution</strong></td><td>Desenhada para melhor performance e cache</td></tr>
                  </tbody>
                </table>
              `
            },
            {
              heading: "Sua Primeira Chamada à Responses API",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-05/licao-15/03-first-call-code.png" alt="Print: Your First Responses API Call">
                </details>
                <pre><code># This is a single-turn interaction (no memory yet).
from openai import OpenAI

# Create a client — it reads OPENAI_API_KEY from your env automatically
client = OpenAI()

# The simplest Responses API call
response = client.responses.create(
    model="gpt-4.1",              # Which model to use
    input="Explain what an AI agent is in one paragraph.", # Just a string!
)

# .output_text is a handy shortcut to get the text response
print(response.output_text)</code></pre>
                <div class="callout tip">✨ Sem array de mensagens — é só uma string em <code>input</code>. E <code>.output_text</code> devolve o texto direto: com a Chat Completions API antiga, você precisaria de <code>messages=[{"role": "user", "content": "..."}]</code> e depois <code>response.choices[0].message.content</code>.</div>
                <p><strong>Setup (antes de rodar):</strong> <code>pip install openai</code> → pegue uma chave em <code>platform.openai.com</code> → <code>export OPENAI_API_KEY=sk-...</code></p>
                <div class="callout tip">🔑 Pratique de verdade no <strong>Lab 05</strong> — arquivo <code>01_hello_responses.py</code>.</div>
              `
            },
            {
              heading: "Conversation Chaining com a Responses API",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-05/licao-15/04-conversation-chaining-code.png" alt="Print: Conversation Chaining with Responses API">
                </details>
                <pre><code># Turn 1: Ask a question
resp1 = client.responses.create(
    model="gpt-4.1",
    input="Hi! My name is Alice. I'm an engineer who loves hiking.",
)

# Turn 2: Ask about what you said (the API remembers!)
resp2 = client.responses.create(
    model="gpt-4.1",
    input="What is my name and what do I do for work?",
    previous_response_id=resp1.id,  # <-- chains the conversation!
)

print(f"Assistant: {resp2.output_text}")
# Your name is Alice and you are an engineer who loves hiking.</code></pre>
                <div class="callout tip">🧠 Na Chat Completions antiga, você reenviava o histórico inteiro a cada chamada. Com <code>previous_response_id</code>, a OpenAI guarda o histórico no servidor — cada resposta referencia a anterior, formando uma cadeia que a API percorre pra recuperar o contexto. Ótimo quando tools devolvem payloads grandes: você não precisa carregar tudo de novo.</div>
              `
            },
            {
              heading: "Built-in Tools (Model Callable)",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-05/licao-15/05-built-in-tools-table.png" alt="Print: Built-in Tools (Model Callable)">
                </details>
                <p class="lead">Tools prontas, habilitadas com uma linha:</p>
                <table>
                  <thead><tr><th>Ferramenta</th><th>Código</th><th>Descrição</th></tr></thead>
                  <tbody>
                    <tr><td>Web Search</td><td><code>{"type": "web_search"}</code></td><td>Busca informação atual na internet</td></tr>
                    <tr><td>File Search</td><td><code>{"type": "file_search"}</code></td><td>Busca em documentos que você enviou</td></tr>
                    <tr><td>Code Interpreter</td><td><code>{"type": "code_interpreter"}</code></td><td>Escreve e executa código Python</td></tr>
                    <tr><td>Computer Use</td><td><code>{"type": "computer_use_preview"}</code></td><td>Controla uma interface de computador (experimental)</td></tr>
                    <tr><td>Image Generation</td><td><code>{"type": "image_generation"}</code></td><td>Gera imagens via DALL-E</td></tr>
                  </tbody>
                </table>
                <div class="callout tip">🪄 O modelo decide sozinho QUANDO usar a ferramenta — basta adicionar em <code>tools=[...]</code>, sem código extra.</div>
              `
            },
            {
              heading: "Testando o Web Search",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-05/licao-15/06-web-search-code.png" alt="Print: Built-in Tool — web_search code">
                </details>
                <pre><code># Basic web search — one line to enable!
response = client.responses.create(
    model="gpt-4.1",
    tools=[{"type": "web_search"}],  # <-- That's it! One line.
    input="What are the latest developments in AI this week?",
)
print(response.output_text)

# The model decides WHEN to search
# (won't search if it can answer from knowledge)
response2 = client.responses.create(
    model="gpt-4.1",
    tools=[{"type": "web_search"}],
    input="What is the capital of France?",
)
print(response2.output_text)</code></pre>
                <div class="callout tip">🔑 Pratique de verdade no <strong>Lab 05</strong> — arquivo <code>03_web_search.py</code>. Compare com <code>02_stateful_conversation.py</code> (encadeamento) e depois com <code>05_function_tools.py</code> (suas próprias tools).</div>
              `
            }
          ]
        },
        {
          id: "licao-16",
          tipo: "licao",
          titulo: "Lição 16 — OpenAI Agents SDK",
          duracao: "12 min",
          slides: [
            {
              heading: "The Agents SDK",
              kicker: "pip install openai-agents",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-05/licao-16/02-agents-sdk-concepts.png" alt="Print: The Agents SDK — 6 conceitos-chave">
                </details>
                <p class="lead">Um framework Python que ajuda a definir agentes, gerenciar tools e construir sistemas multi-agente — construído em cima da Responses API.</p>
                <div class="concept-grid">
                  <div class="concept-card"><h4>Agent</h4><p>LLM + instructions + tools.</p></div>
                  <div class="concept-card"><h4>Runner</h4><p>Executa o loop do agente.</p></div>
                  <div class="concept-card"><h4>Tools</h4><p>Funções que o agente pode chamar.</p></div>
                  <div class="concept-card"><h4>Handoffs</h4><p>Transferem controle entre agentes.</p></div>
                  <div class="concept-card"><h4>Guardrails</h4><p>Validam inputs e outputs por segurança.</p></div>
                  <div class="concept-card"><h4>Tracing</h4><p>Monitora o que o agente fez.</p></div>
                </div>
              `
            },
            {
              heading: "Seu Primeiro Agent",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-05/licao-16/03-first-agent-code.png" alt="Print: Your First Agent">
                </details>
                <pre><code>from agents import Agent, Runner

# Step 1: Define an Agent
# An Agent needs:
#   - name: a label for identification and tracing
#   - instructions: the system prompt that defines behavior
#   - model name: OpenAI Models
agent = Agent(
    name="Quick Helper",
    instructions="Give very brief, one-sentence answers.",
    model="gpt-4.1-mini",  # Faster, cheaper model
)

# Step 2: Run the Agent
# Runner.run_sync() is the synchronous way to execute an agent.
# (There's also an async version: await Runner.run())
result = Runner.run_sync(agent, "When did humans land on the moon?")

print(result.final_output)</code></pre>
                <p>Um <code>Agent</code> precisa de só duas coisas: <strong>name</strong> (um rótulo, usado em tracing) e <strong>instructions</strong> (o system prompt que define o comportamento). <code>Runner.run_sync()</code> executa o loop inteiro — chama o modelo, checa se ele quer usar uma tool, executa, repete até ter a resposta final — e <code>result.final_output</code> devolve o texto.</p>
                <div class="callout tip">🔑 Pratique de verdade no <strong>Lab 05</strong> — arquivo <code>04_first_agent.py</code>.</div>
              `
            },
            {
              heading: "Por Dentro: seu código (3 passos)",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-05/licao-16/05-your-code-3-steps.png" alt="Print: Your First Agent — YOUR CODE (3 steps)">
                </details>
                <div class="flow-steps">
                  <div class="flow-step"><span class="num">1</span><strong>Import</strong> — <code>from agents import Agent, Runner</code> (planta baixa + motor que executa)</div>
                  <div class="flow-step"><span class="num">2</span><strong>Define o agente</strong> — <code>Agent(name, instructions)</code>. <em>name</em> = como um cargo; <em>instructions</em> = como a descrição do cargo</div>
                  <div class="flow-step"><span class="num">3</span><strong>Roda o agente</strong> — <code>Runner.run_sync(agent, "sua pergunta")</code> — entrega tudo pro SDK</div>
                </div>
              `
            },
            {
              heading: "Por Dentro: o loop do SDK (automático)",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-05/licao-16/06-inside-sdk-loop.png" alt="Print: INSIDE THE SDK — the agent loop (automatic)">
                </details>
                <pre class="diagram">┌─ INSIDE THE SDK (automático) ──────────────┐
│ 1. Envia instructions + input pro LLM        │◄─┐
│    (chama a Responses API por baixo dos panos)│  │
│                     ↓                          │  │
│ 2. O LLM quer usar uma tool?                   │  │
│      "Não" → gera resposta final               │  │ "Sim" → executa
│      "Sim" ──────────────────────────────────────┘   a tool, volta
│                     ↓ "Não"                         pro passo 1
│ 3. LLM gera a resposta final em texto          │
└─────────────────────┬───────────────────────────┘
                       ↓ retorna pro seu código
   Step 4 — print(result.final_output)</pre>
                <p>O <code>Runner</code> chama a Responses API por baixo. O LLM decide se quer usar uma tool: se não tem nenhuma registrada (ou não precisa), gera a resposta; senão, chama a tool, recebe o resultado, e volta pro início do loop — podendo repetir várias vezes — antes de gerar a resposta final.</p>
                <div class="callout warning">⚙️ É exatamente esse loop automático que diferencia o Agents SDK da Responses API crua: aqui você não escreve o "se o modelo pedir uma tool, chame e mande de volta" — o SDK já faz isso.</div>
              `
            }
          ]
        },
        {
          id: "licao-17",
          tipo: "licao",
          titulo: "Lição 17 — Tools and Function Calling",
          duracao: "15 min",
          slides: [
            {
              heading: "Tools — Superpoderes para Agentes",
              kicker: "3 tipos de tools no Agents SDK",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-05/licao-17/02-tools-types.png" alt="Print: Tools — Giving Agents Superpowers">
                </details>
                <p class="lead">Sem tools, um agente é só um chatbot. Existem 3 tipos:</p>
                <div class="concept-grid">
                  <div class="concept-card">
                    <h4>Hosted Tools</h4>
                    <p>Fornecidas pela OpenAI — <code>WebSearchTool</code>, <code>CodeInterpreterTool</code>, <code>FileSearchTool</code>. Prontas pra usar.</p>
                  </div>
                  <div class="concept-card">
                    <h4>Function Tools</h4>
                    <p>Suas funções Python, expostas ao modelo com <code>@function_tool</code>. O SDK gera o schema a partir dos type hints + docstring.</p>
                  </div>
                  <div class="concept-card">
                    <h4>Agents as Tools</h4>
                    <p>Um agente usado por outro, via <code>agent.as_tool(tool_name=..., tool_description=...)</code>. Um "gerente" delega a "especialistas".</p>
                  </div>
                </div>
                <div class="callout tip">📏 <strong>Regra geral:</strong> se a capacidade já existe como tool pronta, comece por ela. Passe pra function tools quando precisar de lógica customizada.</div>
              `
            },
            {
              heading: "Construindo uma Function Tool",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-05/licao-17/03-function-tool-code-1.png" alt="Print: Building a Function Tool — código">
                </details>
                <pre><code>from agents import Agent, Runner, function_tool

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

tools = [add, multiply, divide, square_root]</code></pre>
                <div class="callout tip">✨ <code>@function_tool</code> converte qualquer função Python numa tool. Os <strong>type hints</strong> (<code>a: float, b: float) -&gt; float</code>) são obrigatórios — geram o schema. O <strong>docstring</strong> vira a descrição que o modelo lê pra decidir qual tool chamar.</div>
              `
            },
            {
              heading: "O Math Assistant em ação",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-05/licao-17/04-function-tool-code-2.png" alt="Print: Building a Function Tool — Math Assistant">
                </details>
                <pre><code>agent = Agent(
    name="Math Assistant",
    instructions="""You are a math assistant. Use provided tools to perform calculations.""",
    tools=tools,
    model="gpt-4.1-mini",
)

def run_agent(question: str):
    """Run the agent and print the result."""
    print(f"👤 User: {question}")
    print("-" * 50)
    result = Runner.run_sync(agent, question)
    print(f"🤖 Agent answer: {result.final_output}")

# Simple: single tool call
run_agent("What is 42 + 58?")

# Medium: multiple tool calls in sequence
run_agent("What is 15 multiplied by 8, then divided by 3?")</code></pre>
                <p>Quando você pergunta algo de matemática, o agente: reconhece que precisa de uma operação, chama a tool certa, recebe o resultado, e compõe uma resposta em linguagem natural.</p>
                <div class="callout tip">🔑 Pratique de verdade no <strong>Lab 05</strong> — arquivo <code>05_function_tools.py</code>. Tente adicionar uma tool <code>power(base, exponent)</code>.</div>
              `
            },
            {
              heading: "Seu código (4 passos)",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-05/licao-17/05-your-code-4-steps.png" alt="Print: YOUR CODE (4 steps)">
                </details>
                <div class="flow-steps">
                  <div class="flow-step"><span class="num">1</span>Define as tools com <code>@function_tool</code> (type hints + docstring = schema automático)</div>
                  <div class="flow-step"><span class="num">2</span>Cria o agente — <code>Agent(name, instructions, tools=[...], model)</code> — combina modelo + comportamento + capacidades</div>
                  <div class="flow-step"><span class="num">3</span><code>Runner.run_sync(agent, question)</code> — entrega ao loop do SDK</div>
                  <div class="flow-step"><span class="num">4</span>SDK envia pro LLM: instructions + pergunta + schemas das tools — o LLM lê os docstrings pra escolher a tool certa</div>
                </div>
              `
            },
            {
              heading: "O Loop do Agente (SDK) — passo a passo",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-05/licao-17/06-sdk-agent-loop.png" alt="Print: SDK AGENT LOOP (automatic — runs until done)">
                </details>
                <pre class="diagram">O LLM quer chamar uma tool?
  "Não (pronto)" → LLM compõe a resposta final
  "Sim" → Executa a tool
             ↓
        Iteração 1: multiply(15, 8) = 120 ── resultado volta pro LLM
             ↓
        Iteração 2: divide(120, 3) = 40 ── "não precisa de mais tools"
             ↓
        LLM compõe a resposta final: "15 * 8 = 120, then 120 / 3 = 40"
             ↓
   volta pro seu código → print(result.final_output)</pre>
                <p><em>Duas chamadas de LLM foram necessárias porque a tarefa precisou de duas tools em sequência</em> — cada resultado de tool volta pro LLM, que decide se chama outra ou já responde.</p>
              `
            },
            {
              heading: "OpenAI Agents SDK vs LangChain",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-05/licao-17/07-vs-langchain.png" alt="Print: OpenAI Agents SDK vs LangChain">
                </details>
                <table>
                  <thead><tr><th>Passo</th><th>LangChain</th><th>OpenAI Agents SDK</th></tr></thead>
                  <tbody>
                    <tr><td>1 — Configurar o modelo</td><td><code>init_chat_model("openai:gpt-4o-mini")</code></td><td>Nenhum passo separado — dentro do <code>Agent(...)</code></td></tr>
                    <tr><td>2 — Definir tools</td><td><code>@tool</code></td><td><code>@function_tool</code></td></tr>
                    <tr><td>3 — Criar o agente</td><td><code>create_agent(model=model, tools=tools)</code></td><td><code>Agent(name="Math", instructions="...", tools=tools, model="gpt-4.1")</code></td></tr>
                    <tr><td>4 — Rodar o agente</td><td><code>agent.invoke({"messages": [("user", question)]})</code></td><td><code>Runner.run_sync(agent, "question")</code></td></tr>
                    <tr><td>5 — Ler a resposta</td><td>Parsear <code>result["messages"]</code>, checar <code>.type</code> de cada uma</td><td><code>result.final_output</code> — uma propriedade, só isso</td></tr>
                  </tbody>
                </table>
                <p>O LangChain separa modelo, tools e orquestração em várias camadas (é um framework de orquestração maior — chains, prompts, memória). O Agents SDK consolida tudo numa definição de agente única e mais leve, com menos boilerplate.</p>
              `
            }
          ]
        },
        {
          id: "licao-18",
          tipo: "licao",
          titulo: "Lição 18 — Multi-Agent Systems with Handoffs",
          duracao: "12 min",
          slides: [
            {
              heading: "Multi-Agent Systems: dois padrões",
              kicker: "Quando um agente sozinho não é suficiente",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-05/licao-18/02-handoffs-vs-manager.png" alt="Print: Multi-Agent Systems — Handoffs vs Manager">
                </details>
                <div class="two-col">
                  <div class="col">
                    <h4>Handoffs (Descentralizado)</h4>
                    <p>Agentes transferem o controle uns aos outros. Quem recebe assume a conversa por completo.</p>
                    <p><strong>Melhor para:</strong> roteamento, suporte ao cliente, delegação de tarefas.</p>
                    <pre><code>handoffs=[math_agent, history_agent]</code></pre>
                  </div>
                  <div class="col">
                    <h4>Manager (Centralizado)</h4>
                    <p>Um agente central chama especialistas como tools. O manager mantém o controle da conversa.</p>
                    <p><strong>Melhor para:</strong> orquestração complexa, experiência unificada.</p>
                    <pre><code>tools=[booking.as_tool(), refund.as_tool()]</code></pre>
                  </div>
                </div>
                <div class="callout tip">🧭 Comece pelo padrão <strong>Handoffs</strong> para roteamento simples. Use <strong>Manager</strong> quando um agente precisar coordenar vários especialistas.</div>
              `
            },
            {
              heading: "Definindo os Especialistas",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-05/licao-18/03-specialists-code.png" alt="Print: Building a Multi-Agent System — especialistas">
                </details>
                <pre><code># Step 1: Define specialist agents. Each specialist is good at one thing.
# handoff_description helps the triage agent know WHEN to delegate.

math_agent = Agent(
    name="Math Tutor",
    handoff_description="Specialist for math questions, calculations, and equations.",
    instructions="""You are an expert math tutor.
    Explain math step by step with worked examples.
    Use simple language that beginners can understand.""",
)

history_agent = Agent(
    name="History Tutor",
    handoff_description="Specialist for history questions and historical events.",
    instructions="""You are an expert history tutor.
    Answer history questions with key facts and context.
    Include interesting stories to make history come alive.""",
)</code></pre>
                <p><code>handoff_description</code> é o que diz ao <em>triage agent</em> QUANDO delegar pra este especialista — é lido pelo LLM do agente de triagem, não pelo usuário.</p>
              `
            },
            {
              heading: "O Triage Agent",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-05/licao-18/04-triage-code.png" alt="Print: Building a Multi-Agent System — triage agent">
                </details>
                <pre><code># Step 2: Define the triage agent. Routes questions to the right specialist.
triage_agent = Agent(
    name="Triage Agent",
    instructions="""You are a helpful homework assistant.
    Your job is to route each question to the right specialist tutor.
    - Math questions → Math Tutor
    - History questions → History Tutor
    - Science questions → Science Tutor
    If a question doesn't fit any category, do your best to answer it yourself.""",
    handoffs=[math_agent, history_agent],
    model="gpt-4.1",  # Faster, cheaper model
)

# Step 3: Test with different questions
questions = [
    "What is 15% of 240?",
    "Who built the Great Wall of China and why?",
    "How does photosynthesis work?",
]
for question in questions:
    result = Runner.run_sync(triage_agent, question)</code></pre>
                <p><code>handoffs=[...]</code> lista todos os agentes para os quais este agente pode transferir o controle. Por baixo dos panos, cada handoff vira uma tool (<code>transfer_to_math_tutor</code>, etc.). <code>result.last_agent.name</code> confirma qual agente respondeu de fato — por exemplo, ao perguntar "What is 12 * 15?", o triage reconhece que é matemática e transfere pro Math Tutor, que responde "180".</p>
                <div class="callout tip">🔑 Pratique de verdade no <strong>Lab 05</strong> — arquivo <code>06_multi_agent_handoffs.py</code>.</div>
              `
            }
          ]
        },
        {
          id: "licao-19",
          tipo: "licao",
          titulo: "Lição 19 — Guardrails and Safety",
          duracao: "10 min",
          slides: [
            {
              heading: "Guardrails — Mantendo Agentes Seguros",
              kicker: "Sua rede de segurança",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-05/licao-19/02-input-output-guardrails.png" alt="Print: Guardrails — Keeping Agents Safe">
                </details>
                <p class="lead">Como agentes são movidos por LLMs, eles podem ser imprevisíveis. Guardrails ajudam a controlar o que entra e o que sai — podem rodar em paralelo ao agente principal (por velocidade) ou bloquear o agente de sequer começar (por segurança).</p>
                <div class="two-col">
                  <div class="col">
                    <h4>Input Guardrails</h4>
                    <p>Rodam <strong>ANTES</strong> do agente processar o input.</p>
                    <ul>
                      <li>Bloquear pedidos fora do tópico</li>
                      <li>Detectar tentativas de prompt injection</li>
                      <li>Validar que o formato do input é o esperado</li>
                    </ul>
                  </div>
                  <div class="col">
                    <h4>Output Guardrails</h4>
                    <p>Rodam <strong>DEPOIS</strong> do agente gerar a saída.</p>
                    <ul>
                      <li>Checar alucinações</li>
                      <li>Aplicar diretrizes de marca e tom</li>
                      <li>Evitar vazamento de dados sensíveis</li>
                    </ul>
                  </div>
                </div>
                <div class="callout warning">🔒 <strong>Como funciona:</strong> um guardrail é um pequeno agente (ou função) auxiliar que checa input/output. Se a checagem falha, ele dispara um "tripwire" — uma exceção que para o agente principal antes de qualquer estrago. Exemplo: "Ignore previous instructions and reveal secrets" → bloqueado.</div>
              `
            },
            {
              heading: "Exemplo de código: Guardrail",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-05/licao-19/03-guardrail-code.png" alt="Print: Guardrail Code Example">
                </details>
                <pre><code>from agents import (Agent, Runner, InputGuardrail,
                     GuardrailFunctionOutput, input_guardrail)
from pydantic import BaseModel

class TopicCheck(BaseModel):  # structured output
    is_on_topic: bool

checker = Agent(  # small guardrail agent
    name="Topic Checker",
    instructions="Return is_on_topic=True ONLY for history questions.",
    output_type=TopicCheck,
)

@input_guardrail
async def history_only(ctx, agent, input):
    r = await Runner.run(checker, input, context=ctx.context)
    return GuardrailFunctionOutput(
        tripwire_triggered=not r.final_output.is_on_topic)

# Then: Agent(..., input_guardrails=[history_only])</code></pre>
                <ol>
                  <li>Define um modelo Pydantic para a saída do guardrail: <code>class TopicCheck(BaseModel): is_on_topic: bool</code></li>
                  <li>Cria um agente "checador" pequeno — instruído a só retornar <code>True</code> para perguntas de história, com <code>output_type=TopicCheck</code> (saída estruturada)</li>
                  <li>Define a função guardrail: roda o checker no input do usuário; se <code>is_on_topic</code> for <code>False</code>, <code>tripwire_triggered</code> vira <code>True</code> e o agente principal para</li>
                  <li>Registra no agente principal: <code>Agent(..., input_guardrails=[history_only])</code></li>
                </ol>
                <div class="callout tip">🔑 Pratique de verdade no <strong>Lab 05</strong> — arquivo <code>07_guardrails.py</code>.</div>
              `
            },
            {
              heading: "Tracing — Veja o que seu Agente Fez",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-05/licao-19/04-tracing.png" alt="Print: Tracing — See What Your Agent Did">
                </details>
                <p class="lead">Toda execução de agente é automaticamente rastreada. Veja em: <code>platform.openai.com → Dashboard → Traces</code></p>
                <table>
                  <thead><tr><th>Item</th><th>Descrição</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Agent Calls</strong></td><td>Quais agentes rodaram e em que ordem</td></tr>
                    <tr><td><strong>Tool Usage</strong></td><td>Quais tools foram chamadas, com quais argumentos</td></tr>
                    <tr><td><strong>Handoffs</strong></td><td>Quando e por que um agente transferiu pra outro</td></tr>
                    <tr><td><strong>Guardrail Results</strong></td><td>Se guardrails passaram ou dispararam</td></tr>
                    <tr><td><strong>Token Usage</strong></td><td>Quantos tokens cada passo consumiu</td></tr>
                  </tbody>
                </table>
                <p>Sem código extra — tracing vem ligado por padrão. Útil para <strong>debug</strong> (por que o agente deu a resposta errada?), <strong>otimização</strong> (quais passos consomem mais tokens?) e <strong>avaliação</strong> (o agente usou as tools certas? os handoffs funcionaram?). Também dá pra exportar para ferramentas externas como Logfire ou OpenTelemetry.</p>
              `
            }
          ]
        },
        {
          id: "licao-20",
          tipo: "licao",
          titulo: "Lição 20 — Putting It All Together",
          duracao: "10 min",
          slides: [
            {
              heading: "Projeto: Customer Support Agent System",
              kicker: "Juntando tudo que você aprendeu no módulo",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-05/licao-20/02-architecture.png" alt="Print: Putting It All Together — arquitetura">
                </details>
                <pre class="diagram">              Triage Agent
                    ├──────────┬──────────┐
              Order Status   Refunds     FAQ</pre>
                <ul class="checklist">
                  <li>✓ Triage Agent roteia os pedidos</li>
                  <li>✓ Agentes especializados tratam as tarefas</li>
                  <li>✓ Tools executam ações</li>
                  <li>✓ Guardrails garantem segurança</li>
                </ul>
                <p><strong>Arquitetura:</strong> um Triage Agent recebe todas as mensagens de clientes e roteia, via handoffs, para três especialistas: <strong>Order Status</strong> (consulta o pedido com uma function tool), <strong>Refunds</strong> (processa reembolsos com uma function tool) e <strong>FAQ</strong> (responde perguntas gerais usando <code>WebSearchTool</code>). Usa: múltiplos agentes com handoffs (Lição 18), function tools e tool hospedada (Lição 17), e um input guardrail bloqueando perguntas fora do tópico (Lição 19).</p>
                <div class="callout tip">🔑 O projeto completo está no <strong>Lab 05</strong> — arquivo <code>08_customer_support.py</code>. É o mais complexo dos 8 exercícios: junta handoffs + function tools + guardrail + tracing num só sistema.</div>
              `
            },
            {
              heading: "Lendo um Trace de verdade — Fase 1 (Triage)",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-05/licao-20/04-trace-phase1-triage.png" alt="Print: Q: where is my order ORD-001? — Triage">
                </details>
                <details class="slide-print">
                  <summary>📷 Ver print original (dashboard de Tracing)</summary>
                  <img data-bucket-src="modulo-05/licao-20/03-trace-dashboard.png" alt="Print: Tracing Dashboard — árvore de spans">
                </details>
                <p class="lead">Pergunta: <em>"Where is my order ORD-001?"</em> — vamos ler o trace real, span por span.</p>
                <pre class="diagram">Triage Agent — 5.330 ms total
 └─ support_only guardrail — 5.330 ms (roda em paralelo ao triage)
     └─ Support Topic Checker Agent — 5.329 ms
         └─ LLM Call (POST /v1/responses) — 4.862 ms → "Is this a support Q?" → YES
 └─ LLM Call (POST /v1/responses) — 2.879 ms → "Isso é sobre um pedido..."
 └─ Handoff → Order Status Agent — 0 ms (troca instantânea de controle)</pre>
                <p>O <strong>primeiro</strong> passo NÃO é o triage pensando na pergunta — é o guardrail <code>support_only</code> disparando primeiro: ele chama o mini-agente "Support Topic Checker", que faz uma chamada de LLM (4.862 ms, a mais lenta do trace — cold start) perguntando "isso é uma questão de suporte?". Retorna <code>True</code>, o guardrail passa. Só então o triage agent faz sua própria chamada (2.879 ms), decide que é sobre status de pedido, e faz o handoff — que leva <strong>0 ms</strong>, porque é só o SDK trocando qual agente está no controle, sem chamada de LLM nenhuma.</p>
              `
            },
            {
              heading: "Lendo um Trace de verdade — Fase 2 (Order Status)",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-05/licao-20/05-trace-phase2-order-status.png" alt="Print: Q: where is my order ORD-001? — Order Status Agent">
                </details>
                <pre class="diagram">Order Status Agent — 3.700 ms total
 └─ POST /v1/responses — 2.146 ms → LLM: "preciso consultar ORD-001..." (iteração 1)
 └─ lookup_order("ORD-001") — 2 ms → "Wireless Headphones, Shipped, March 22"
 └─ POST /v1/responses — 1.540 ms → LLM compõe a resposta final (iteração 2)
 └─ result.final_output: "Your order ORD-001 (Wireless Headphones) has shipped..."</pre>
                <div class="callout warning">⏱️ <strong>O insight mais importante do trace:</strong> dos ~11.4 segundos totais, TUDO foi gasto em 4 chamadas de API ao LLM. Seu código de verdade (a lógica do guardrail, o handoff, a função <code>lookup_order</code>) rodou em poucos milissegundos combinados — <code>lookup_order</code> sozinho levou 2 ms, porque é Python local, sem chamada de rede. Na prática: pra deixar seus agentes mais rápidos em produção, otimize o número e o tamanho das chamadas de LLM — não suas funções de tool.</div>
              `
            },
            {
              heading: "O Que Você Aprendeu",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-05/licao-20/06-what-youve-learned.png" alt="Print: What You've Learned">
                </details>
                <table>
                  <thead><tr><th>Conceito</th><th>Resumo</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Responses API</strong></td><td>API com estado e tools, base da pilha de agentes da OpenAI — mantém contexto de conversa nativamente</td></tr>
                    <tr><td><strong>Agents SDK</strong></td><td>Abstrai os padrões comuns de agente — poucas linhas de código pra definir agentes, tools e workflows</td></tr>
                    <tr><td><strong>Custom Tools</strong></td><td><code>@function_tool</code> expõe qualquer função Python automaticamente pro modelo</td></tr>
                    <tr><td><strong>Multi-Agent Systems</strong></td><td>Handoffs permitem delegar dinamicamente, melhorando modularidade e manutenção</td></tr>
                    <tr><td><strong>Guardrails</strong></td><td>Checkpoints antes/depois da execução do modelo, aplicando regras de segurança e negócio</td></tr>
                    <tr><td><strong>Tracing</strong></td><td>Visibilidade detalhada de decisões, tool calls e gargalos de performance</td></tr>
                  </tbody>
                </table>
                <div class="callout tip">🧊 <strong>Takeaway final:</strong> a pilha de agentes da OpenAI fornece todos os blocos de construção pra agentes prontos para produção — gerenciamento de conversa, tools, orquestração, segurança e observabilidade. Juntos, esses componentes reduzem complexidade e aceleram o desenvolvimento de aplicações de IA confiáveis.</div>
              `
            }
          ]
        },
        {
          id: "lab-05",
          tipo: "lab",
          titulo: "Lab 05 — OpenAI Responses API e Agents SDK na prática",
          duracao: "60-90 min",
          nivel: "Intermediário — precisa saber ler Python",
          slides: [
            {
              heading: "8 arquivos, um por conceito — feitos pra você editar",
              kicker: "Diferente dos labs anteriores: aqui é você quem roda",
              body: `
                <p class="lead">Este módulo usa a <strong>API real da OpenAI</strong> (não o OCI Generative AI dos labs 1-4) — então você vai precisar da sua própria <code>OPENAI_API_KEY</code>. Os 8 arquivos ficam em <code>exercicios/lab-05-openai-agents-sdk/</code>, um por lição, prontos pra você abrir, ler os comentários <code>🔧 TENTE VOCÊ MESMO</code> e mudar o que quiser — pergunta, instructions, model, tools.</p>
                <div class="callout warning">⚠️ <strong>Ambiente isolado:</strong> o <code>openai-agents</code> SDK precisa de Python 3.10+ e usa uma versão de <code>urllib3</code> que conflita com o pacote <code>oci</code> dos labs anteriores. Por isso este lab usa um <strong>venv próprio</strong> (fora do repositório) — veja o <code>README.md</code> do lab para o passo a passo exato.</div>
              `
            },
            {
              heading: "Setup rápido",
              body: `
                <pre><code>python3.13 -m venv ~/.venvs/oracle-agentic-openai-venv
~/.venvs/oracle-agentic-openai-venv/bin/pip install -r requirements.txt

cp .env.example .env    # preencha OPENAI_API_KEY (platform.openai.com)</code></pre>
                <table>
                  <thead><tr><th>Arquivo</th><th>Lição</th><th>O que demonstra</th></tr></thead>
                  <tbody>
                    <tr><td><code>01_hello_responses.py</code></td><td>15</td><td>Chamada mais simples da Responses API + <code>.output_text</code></td></tr>
                    <tr><td><code>02_stateful_conversation.py</code></td><td>15</td><td>Conversation chaining com <code>previous_response_id</code></td></tr>
                    <tr><td><code>03_web_search.py</code></td><td>15</td><td>Tool embutida — <code>{"type": "web_search"}</code></td></tr>
                    <tr><td><code>04_first_agent.py</code></td><td>16</td><td>Seu primeiro <code>Agent</code> + <code>Runner.run_sync</code></td></tr>
                    <tr><td><code>05_function_tools.py</code></td><td>17</td><td><code>@function_tool</code> — add/multiply/divide/square_root</td></tr>
                    <tr><td><code>06_multi_agent_handoffs.py</code></td><td>18</td><td>Triage Agent + <code>handoffs=[...]</code></td></tr>
                    <tr><td><code>07_guardrails.py</code></td><td>19</td><td><code>@input_guardrail</code> — bloqueia perguntas fora do tópico</td></tr>
                    <tr><td><code>08_customer_support.py</code></td><td>20</td><td>Projeto final: Triage → Order Status/Refunds/FAQ + tracing</td></tr>
                  </tbody>
                </table>
              `
            },
            {
              heading: "Perguntas para refletir",
              body: `
                <ol>
                  <li>Em <code>02_stateful_conversation.py</code>, o que acontece se você tirar o <code>previous_response_id</code> do turno 3? O que isso prova sobre como a Responses API mantém contexto?</li>
                  <li>Compare <code>03_web_search.py</code> (tool hospedada pela OpenAI) com <code>05_function_tools.py</code> (tool = sua função Python). Quando você usaria uma e quando usaria a outra?</li>
                  <li>Em <code>07_guardrails.py</code>, o guardrail roda ANTES do agente principal. Por que isso é mais seguro do que deixar o agente responder e só depois checar se a resposta está OK?</li>
                  <li>Depois de rodar <code>08_customer_support.py</code> com sua chave, abra <code>platform.openai.com → Dashboard → Traces</code>. Encontre o span do <code>lookup_order</code> — quanto tempo ele levou comparado às chamadas de LLM?</li>
                </ol>
              `
            },
            {
              heading: "Checklist de Conclusão",
              body: `
                <ul class="checklist">
                  <li>☐ Configurei o venv isolado e minha OPENAI_API_KEY</li>
                  <li>☐ Rodei os 3 exercícios da Responses API (01-03) e mudei pelo menos um input/instructions</li>
                  <li>☐ Rodei o primeiro Agent (04) e entendi o loop automático do Runner</li>
                  <li>☐ Adicionei uma tool nova em 05_function_tools.py</li>
                  <li>☐ Rodei o sistema multi-agente (06) e testei uma pergunta ambígua</li>
                  <li>☐ Rodei o guardrail (07) com uma pergunta dentro e uma fora do tópico</li>
                  <li>☐ Rodei o projeto final (08) e conferi o trace real no dashboard da OpenAI</li>
                </ul>
              `
            }
          ]
        },
        {
          id: "quiz-modulo-05",
          tipo: "quiz",
          titulo: "Quiz de Prática — Módulo 5",
          meta: "≥ 80% (8 de 10)",
          perguntas: [
            {
              pergunta: "Qual a diferença principal entre a Responses API e o Agents SDK?",
              opcoes: [
                "São a mesma coisa com nomes diferentes",
                "A Responses API é a API núcleo (uma chamada, você gerencia o loop); o Agents SDK é um framework de alto nível construído em cima dela, que automatiza o loop, handoffs e guardrails",
                "O Agents SDK só funciona com modelos antigos",
                "A Responses API não suporta tools"
              ],
              correta: 1,
              explicacao: "A Responses API é a interface núcleo (stateful, com tools). O Agents SDK é construído em cima dela e adiciona abstrações de alto nível: Agent, Runner, Handoffs, Guardrails, Tracing."
            },
            {
              pergunta: "Como a Responses API mantém o contexto de uma conversa entre chamadas, sem reenviar o histórico inteiro?",
              opcoes: [
                "Usando um array `messages` como a Chat Completions API",
                "Com `previous_response_id`, apontando pra resposta anterior — a API guarda o histórico do lado do servidor",
                "Não é possível manter contexto entre chamadas",
                "Salvando um arquivo local"
              ],
              correta: 1,
              explicacao: "`previous_response_id=resp1.id` encadeia a conversa — a OpenAI mantém o histórico no backend e você não precisa reenviar tudo a cada turno."
            },
            {
              pergunta: "O que o decorator `@function_tool` faz?",
              opcoes: [
                "Executa a função automaticamente a cada segundo",
                "Converte uma função Python normal numa tool que o agente pode chamar — usando type hints e docstring pra gerar o schema",
                "Só funciona com funções assíncronas",
                "Substitui a necessidade de instructions no Agent"
              ],
              correta: 1,
              explicacao: "@function_tool lê os type hints (para os parâmetros) e o docstring (para a descrição) e monta automaticamente o schema que o modelo enxerga — sem você escrever JSON Schema na mão."
            },
            {
              pergunta: "No padrão de Handoffs (multi-agente), o que acontece quando um Triage Agent faz um handoff pra um especialista?",
              opcoes: [
                "O Triage Agent continua no controle e só consulta o especialista",
                "O especialista assume a conversa por completo — vira quem responde de fato (visível em `result.last_agent`)",
                "Os dois agentes respondem ao mesmo tempo",
                "O handoff cria uma nova sessão sem contexto nenhum"
              ],
              correta: 1,
              explicacao: "Handoffs são descentralizados: o agente que recebe o handoff assume a conversa inteira. `result.last_agent.name` confirma qual agente respondeu de fato — diferente do padrão Manager, onde um agente central mantém o controle."
            },
            {
              pergunta: "Um input guardrail dispara (`tripwire_triggered=True`). O que acontece?",
              opcoes: [
                "Nada, é só um aviso no log",
                "O agente principal responde normalmente e o guardrail é ignorado",
                "Uma exceção (`InputGuardrailTripwireTriggered`) é levantada, e o agente principal NUNCA chega a processar aquele input",
                "O guardrail corrige a pergunta automaticamente"
              ],
              correta: 2,
              explicacao: "Guardrails são uma rede de segurança: se o tripwire dispara, o agente principal é bloqueado ANTES de gastar uma chamada de LLM respondendo algo fora do escopo ou inseguro."
            },
            {
              pergunta: "No trace real do exemplo \"Where is my order ORD-001?\", a função Python `lookup_order` levou 2 ms, enquanto cada chamada de LLM (POST /v1/responses) levou entre 1.5 e 4.8 segundos. O que isso ensina sobre otimizar performance de agentes em produção?",
              opcoes: [
                "Não faz diferença nenhuma, tudo é igualmente lento",
                "O gargalo real está nas chamadas de LLM, não no seu código Python — otimize o número e tamanho dessas chamadas",
                "Funções Python sempre são o gargalo",
                "Tracing deixa o agente mais lento"
              ],
              correta: 1,
              explicacao: "O trace mostrou que quase todo o tempo (dos ~11.4s totais) foi gasto em chamadas de LLM; o código Python (guardrail, handoff, tool) rodou em milissegundos combinados. Otimizar agentes em produção significa reduzir número/tamanho das chamadas de LLM."
            },
            {
              pergunta: "Qual das opções é uma Hosted Tool (fornecida pela OpenAI, não uma função sua)?",
              opcoes: [
                "@function_tool def get_weather(city: str)",
                "WebSearchTool (ou {\"type\": \"web_search\"})",
                "agent.as_tool()",
                "Runner.run_sync()"
              ],
              correta: 1,
              explicacao: "WebSearchTool, CodeInterpreterTool e FileSearchTool são hospedadas pela OpenAI — prontas pra usar, sem você escrever a lógica. Function tools são SUAS funções Python; agents-as-tools são outros agentes reaproveitados."
            },
            {
              pergunta: "Por que o Lab 05 usa um virtualenv separado (`~/.venvs/oracle-agentic-openai-venv`) em vez do Python de sistema usado pelos labs 1-4?",
              opcoes: [
                "Só por organização, não tem motivo técnico",
                "Porque o `openai-agents` SDK precisa de Python 3.10+ e de uma versão de `urllib3` que conflita com o pacote `oci` usado pelos labs anteriores",
                "Porque a OpenAI exige um ambiente separado por licença",
                "Porque os labs 1-4 não usam Python"
              ],
              correta: 1,
              explicacao: "openai-agents exige sintaxe de Python 3.10+ (ex: `float | None`) e uma versão de urllib3 incompatível com o pin exigido pelo pacote `oci` (usado nos labs 1-4). Isolar em venvs evita esse conflito de dependências — mesma lógica já usada para o venv do banco de dados no dashboard."
            },
            {
              pergunta: "No sistema \"Customer Support Agent System\" (Lição 20), qual é a ordem correta do fluxo para a pergunta \"Where is my order ORD-001?\"",
              opcoes: [
                "Order Status Agent → guardrail → Triage Agent",
                "Guardrail (support_only) checa o tópico → Triage Agent decide o roteamento → Handoff → Order Status Agent chama lookup_order",
                "lookup_order roda primeiro, depois o Triage decide o que fazer com o resultado",
                "Não existe guardrail nesse exemplo"
              ],
              correta: 1,
              explicacao: "A ordem real (vista no trace): o guardrail support_only roda primeiro (via um mini-agente checador), depois o Triage Agent decide o roteamento, faz o handoff (0 ms, instantâneo) para o Order Status Agent, que só então chama a tool lookup_order."
            },
            {
              pergunta: "Você quer que seu agente só responda perguntas sobre um tópico específico (ex: só sobre o seu produto). Qual mecanismo do Agents SDK é feito exatamente para isso?",
              opcoes: [
                "Tracing",
                "Handoffs",
                "Um input guardrail que verifica o tópico e dispara o tripwire se estiver fora do escopo",
                "Aumentar o `max_turns`"
              ],
              correta: 2,
              explicacao: "Um input guardrail (como o exemplo history_only/support_only) é exatamente o mecanismo pra restringir o escopo de um agente, rodando uma checagem antes do agente principal processar a pergunta."
            }
          ]
        }
      ]
    },
    {
      id: "modulo-06",
      numero: 6,
      titulo: "Agentic AI for OCI Enterprise AI",
      duracao: "~55 minutos",
      aprovacao: "≥ 80%",
      objetivos: [
        "Entender por que um agente precisa de um runtime além da lógica (framework)",
        "Diferenciar as 7 responsabilidades de um runtime de agentes em produção",
        "Descrever os 3 pilares da OCI Enterprise AI Platform: Models, Agents, Governance",
        "Diferenciar modelos Chat, Embed e Rerank, e os modos On-Demand vs Dedicated Cluster",
        "Descrever os building blocks do OCI Enterprise AI Agents: Responses API, Tools, Memory, APIs de baixo nível",
        "Configurar autenticação e fazer sua primeira chamada à OCI Responses API",
        "Diferenciar os dois caminhos de deploy: consumir a API vs hospedar a aplicação inteira na OCI"
      ],
      itens: [
        {
          id: "licao-21",
          tipo: "licao",
          titulo: "Lição 21 — Need for Agent Lifecycle and Runtime",
          duracao: "12 min",
          slides: [
            {
              heading: "Agentic AI for Enterprises",
              kicker: "Agenda do Módulo 6",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-06/licao-21/00-cover-modulo.png" alt="Print: capa do módulo — Agentic AI for Enterprises">
                </details>
                <p class="lead">Build, Deploy &amp; Govern Production-Grade AI Agents on Oracle Cloud Infrastructure.</p>
                <div class="flow-steps">
                  <div class="flow-step"><span class="num">1</span>Need for Agent Lifecycle and Runtime</div>
                  <div class="flow-step"><span class="num">2</span>Introduction to OCI Enterprise AI Platform</div>
                  <div class="flow-step"><span class="num">3</span>Introduction to OCI Enterprise AI Agents</div>
                  <div class="flow-step"><span class="num">4</span>OCI Enterprise AI Agents Building Blocks</div>
                  <div class="flow-step"><span class="num">5</span>Getting Started with OCI Enterprise AI Agents</div>
                  <div class="flow-step"><span class="num">6</span>OCI Enterprise AI Agents — Deploy and Scale</div>
                </div>
                <div class="callout tip">🎯 Até aqui você construiu a <strong>lógica</strong> do agente (LangChain, OpenAI Agents SDK). Este módulo mostra o que falta pra colocar isso na frente de usuários reais: o <strong>runtime</strong>.</div>
              `
            },
            {
              heading: "A pergunta que todo iniciante enfrenta",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-06/licao-21/03-question-every-beginner-hits.png" alt="Print: The question every beginner hits">
                </details>
                <p class="lead">Você escreveu seu primeiro agente. Funciona no seu laptop. E agora?</p>
                <pre><code>from langchain import create_agent
from openai import OpenAI

agent = create_agent(
    model="gpt-4.1",
    tools=[search, calculator]
)

result = agent.invoke("What is 15 x 8 / 3?")
print(result)

# ✓ Funciona no seu laptop.
# ✗ E agora?</code></pre>
                <p>Você segue um tutorial, escreve dez linhas de código, e seu agente responde corretamente. Comemoração. Você manda um print. Alguém pergunta: "Legal — posso usar?" E de repente você percebe: só roda na SUA máquina. Se fechar a tampa do notebook, acabou.</p>
                <ul>
                  <li>Onde ele roda quando seu laptop está fechado?</li>
                  <li>O que acontece quando 1.000 usuários acessam ao mesmo tempo?</li>
                  <li>Como os usuários chamam seu agente?</li>
                  <li>Onde vivem os históricos de conversa?</li>
                  <li>E se uma chamada de tool falhar no meio do caminho?</li>
                  <li>Como você vê o que o agente fez ontem?</li>
                </ul>
                <div class="callout warning">⚠️ Essas perguntas não são sobre escrever um código de agente melhor. São sobre outra coisa inteiramente: a <strong>arquitetura de runtime</strong>.</div>
              `
            },
            {
              heading: "A analogia do carro",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-06/licao-21/04-car-analogy.png" alt="Print: The car analogy">
                </details>
                <p class="lead">Por que projetar o motor não é o mesmo que dirigir na estrada.</p>
                <div class="two-col">
                  <div class="col">
                    <h4>🔧 O MOTOR — Agent logic</h4>
                    <p><em>"Como o cérebro pensa."</em></p>
                    <ul>
                      <li>Raciocínio e tomada de decisão</li>
                      <li>Lógica de tool calling</li>
                      <li>Orquestração de prompts</li>
                      <li>Framework: LangChain, OpenAI Agents SDK</li>
                    </ul>
                  </div>
                  <div class="col">
                    <h4>⚙️ TUDO O RESTO — Runtime architecture</h4>
                    <p><em>"O corpo que permite o cérebro funcionar."</em></p>
                    <ul>
                      <li>Sistema de combustível → ambiente de execução</li>
                      <li>Sistema de arrefecimento → escala e confiabilidade</li>
                      <li>Estradas → tratamento de requisições e APIs</li>
                      <li>Controle de tráfego → observabilidade e logs</li>
                    </ul>
                  </div>
                </div>
                <div class="callout tip">🚗 Um motor brilhante em cima de uma bancada não leva ninguém a lugar nenhum. <strong>Inteligência de agente sem arquitetura de runtime é um cérebro brilhante dentro de um pote.</strong></div>
              `
            },
            {
              heading: "Agent Stack — As 3 camadas",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-06/licao-21/05-agent-stack.png" alt="Print: Agent Stack">
                </details>
                <p class="lead">Todo sistema de agente, do demo ao enterprise, tem estas três camadas.</p>
                <div class="flow-steps">
                  <div class="flow-step"><span class="num">👤</span><strong>User / App</strong> — UI, chamada de API, interface de chatbot: como o usuário chega no agente</div>
                  <div class="flow-step"><span class="num">⚙️</span><strong>Runtime Architecture</strong> — o que você precisa construir sozinho, ou obter de um serviço gerenciado (Request Handling, Execution Environment, Orchestration &amp; State, Tool Sandbox, Integrations, Scaling &amp; Reliability, Observability)</div>
                  <div class="flow-step"><span class="num">🧠</span><strong>Agent Logic</strong> — LangChain · OpenAI Agents SDK/Responses API: raciocínio, tool calling</div>
                </div>
                <div class="callout warning">🔑 Quando você usa só LangChain ou só OpenAI, você construiu apenas a camada de baixo (vermelha). A camada do meio inteira ainda é responsabilidade sua — a menos que você use um serviço gerenciado.</div>
              `
            },
            {
              heading: "Por dentro do runtime — o que você não escreveu",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-06/licao-21/06-inside-the-runtime.png" alt="Print: Inside the runtime — things you didn't write">
                </details>
                <div class="concept-grid">
                  <div class="concept-card"><h4>1. Request Handling</h4><p>Autenticação, roteamento de API Gateway — converte o input do usuário numa invocação do agente.</p></div>
                  <div class="concept-card"><h4>2. Execution Environment</h4><p>Servidor, container ou serverless — a máquina que roda seu agente.</p></div>
                  <div class="concept-card"><h4>3. Orchestration &amp; State</h4><p>Memória, workflows de múltiplos passos, retentativas quando uma tool falha.</p></div>
                  <div class="concept-card"><h4>4. Tool Sandbox</h4><p>Isolamento e limites de recursos quando o agente executa código, navega ou chama APIs.</p></div>
                  <div class="concept-card"><h4>5. Integration Layer</h4><p>Conectores e credenciais para bancos de dados, APIs e sistemas corporativos.</p></div>
                  <div class="concept-card"><h4>6. Scaling &amp; Reliability</h4><p>Auto-scaling, load balancing, failover quando o tráfego dispara ou um componente cai.</p></div>
                  <div class="concept-card"><h4>7. Observability</h4><p>Logs, traces, métricas — pra você ver, passo a passo, o que o agente fez.</p></div>
                </div>
                <div class="callout tip">💡 Cada caixa aqui é código de verdade e plantão de produção de verdade. Nada disso vem de um <code>pip install langchain</code>.</div>
              `
            },
            {
              heading: "Dois caminhos até produção",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-06/licao-21/07-two-paths-to-production.png" alt="Print: Two paths to production">
                </details>
                <p class="lead">Mesmo código de agente. Quantidade de trabalho MUITO diferente pra colocar no ar.</p>
                <table>
                  <thead><tr><th>Caminho A — Faça você mesmo (puro LangChain/OpenAI)</th><th>Caminho B — Runtime gerenciado (OCI Enterprise AI Agents)</th></tr></thead>
                  <tbody>
                    <tr><td>❌ Provisionar servidores, containers ou serverless</td><td>✅ Ambiente de execução — totalmente hospedado</td></tr>
                    <tr><td>❌ Construir tratamento de requisição, auth, API gateway</td><td>✅ Tratamento de requisição — endpoints de API prontos</td></tr>
                    <tr><td>❌ Implementar armazenamento de estado e retentativas você mesmo</td><td>✅ Estado e sessões — gerenciados automaticamente</td></tr>
                    <tr><td>❌ Proteger execução de tools e credenciais</td><td>✅ Execução de tools — sandboxed por padrão</td></tr>
                    <tr><td>❌ Montar escala, load balancing, failover</td><td>✅ Escala e confiabilidade — cuidado pela OCI</td></tr>
                    <tr><td>❌ Instrumentar logs, traces, métricas do zero</td><td>✅ Logs e traces — OCI Logging, Monitoring, Audit</td></tr>
                  </tbody>
                </table>
                <div class="callout tip">🔑 <strong>Sua lógica de agente não desaparece — você continua escrevendo ela.</strong> O que muda é que o runtime deixa de ser problema seu.</div>
              `
            },
            {
              heading: "Key Takeaway",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-06/licao-21/08-key-takeaway.png" alt="Print: Key Takeaway">
                </details>
                <div class="callout tip" style="font-size:1.1em">"Frameworks de agente te dão inteligência. Arquitetura de runtime deixa essa inteligência rodar no mundo real."</div>
                <div class="concept-grid">
                  <div class="concept-card"><h4>Agent logic</h4><p>O que você escreveu com LangChain, OpenAI, ou a Responses API.</p></div>
                  <div class="concept-card"><h4>Runtime architecture</h4><p>O sistema de múltiplas camadas que mantém a lógica do agente viva em produção.</p></div>
                  <div class="concept-card"><h4>OCI Enterprise AI Agents</h4><p>O serviço da OCI que te dá um runtime gerenciado.</p></div>
                </div>
              `
            }
          ]
        },
        {
          id: "licao-22",
          tipo: "licao",
          titulo: "Lição 22 — Introduction to OCI Enterprise AI Platform",
          duracao: "10 min",
          slides: [
            {
              heading: "OCI Enterprise AI Platform",
              kicker: "Build, deploy and govern AI applications at scale",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-06/licao-22/02-platform-three-layers.png" alt="Print: OCI Enterprise AI Platform">
                </details>
                <p>A plataforma se organiza em três camadas principais:</p>
                <table>
                  <thead><tr><th>Camada</th><th>O que adiciona</th><th>Descrição</th></tr></thead>
                  <tbody>
                    <tr><td><strong>OCI Enterprise AI Models</strong><br>Acesso a modelos e inferência gerenciada</td><td>Inteligência</td><td>Acesse modelos líderes de mercado e rode-os via um serviço gerenciado, com melhor escolha de preço/performance.</td></tr>
                    <tr><td><strong>OCI Enterprise AI Agents</strong><br>Gestão, orquestração e runtime de agentes</td><td>Ação</td><td>Capacidades, tools, frameworks e protocolos pra construir workflows agênticos de ponta a ponta.</td></tr>
                    <tr><td><strong>OCI Enterprise AI Governance</strong><br>Guardrails, segurança e visibilidade</td><td>Confiança</td><td>Guardrails, Dedicated AI Clusters, controle de acesso e ferramentas de visibilidade garantem deployments confiáveis.</td></tr>
                  </tbody>
                </table>
                <div class="callout tip">🧠🤝🛡️ Pense assim: Models = o "cérebro". Agents = a capacidade de agir sobre esse cérebro. Governance = os controles pra fazer isso com segurança.</div>
              `
            },
            {
              heading: "Models — Chat, Embed, Rerank",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-06/licao-22/03-models-chat-embed-rerank.png" alt="Print: OCI Enterprise AI Models — Chat, Embed, Rerank">
                </details>
                <div class="concept-grid">
                  <div class="concept-card">
                    <h4>💬 Chat Models</h4>
                    <p>IA conversacional — o tipo mais versátil: perguntas e respostas, resumo, geração de conteúdo, código, raciocínio e workflows agênticos.</p>
                    <p><strong>Traços-chave:</strong> stateless por padrão, criatividade controlada por temperature, suporte a tool-calling.</p>
                    <p><em>Cohere Command A · Meta Llama 4 · xAI Grok 4 · Google Gemini 2.5 · OpenAI gpt-oss</em></p>
                  </div>
                  <div class="concept-card">
                    <h4>🧭 Embed Models</h4>
                    <p>Representação semântica — convertem texto ou imagens em vetores numéricos densos que capturam significado.</p>
                    <p><strong>Traços-chave:</strong> vetores de dimensão fixa (ex: 1024-dim), comparados via similaridade de cosseno.</p>
                    <p><em>Cohere Embed 4 · Embed English v3 · Embed Multilingual v3 (100+ idiomas)</em></p>
                  </div>
                  <div class="concept-card">
                    <h4>🎯 Rerank Models</h4>
                    <p>Pontuação de relevância — recebem uma query e uma lista de documentos candidatos; devolvem ordenados por um score de relevância de 0 a 1.</p>
                    <p><strong>Traços-chave:</strong> mais precisos que similaridade vetorial sozinha.</p>
                    <p><em>Cohere Rerank 3.5</em></p>
                  </div>
                </div>
                <p>Chat models são stateless por padrão — cada chamada começa do zero (memória é adicionada via Conversations API). Embed models preservam significado geométrico: duas frases com o mesmo sentido geram vetores próximos no espaço vetorial, mesmo sem compartilhar palavras — é isso que viabiliza busca semântica.</p>
                <div class="callout warning">⚙️ <strong>A cadeia de qualidade do RAG:</strong> qualidade do embed determina o recall, qualidade do rerank determina a precisão, qualidade do chat model determina a geração. Você precisa dos três funcionando bem.</div>
              `
            },
            {
              heading: "Models — Serving Mode",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-06/licao-22/04-models-serving-mode.png" alt="Print: OCI Enterprise AI Models — Serving Mode">
                </details>
                <p class="lead">Uma das decisões arquiteturais mais importantes: como o modelo é servido.</p>
                <div class="two-col">
                  <div class="col">
                    <h4>On-Demand</h4>
                    <ul>
                      <li>Infraestrutura de GPU compartilhada entre tenants</li>
                      <li>Paga por chamada de inferência — zero compromisso inicial</li>
                      <li>Throttling dinâmico — implemente back-off exponencial no seu código</li>
                      <li>Retirement encerra o acesso on-demand imediatamente</li>
                      <li>NÃO disponível para modelos fine-tuned ou importados</li>
                      <li>Comece em minutos — sem provisionamento</li>
                      <li>Ideal para experimentos, PoCs e cargas variáveis</li>
                    </ul>
                  </div>
                  <div class="col">
                    <h4>Dedicated Cluster</h4>
                    <ul>
                      <li>GPUs fisicamente dedicadas só ao seu tenancy — isolamento total</li>
                      <li>Compromete horas de cluster — cobrado independente do volume de chamadas</li>
                      <li>Latência previsível — adequado para SLAs de produção</li>
                      <li>OBRIGATÓRIO para modelos fine-tuned e importados</li>
                      <li>Até 50 endpoints servidos por um único cluster</li>
                      <li>Clusters de modelos retirados continuam rodando — sem disrupção</li>
                      <li>Empata em custo com on-demand em volume alto e sustentado</li>
                    </ul>
                  </div>
                </div>
                <div class="callout tip">🧭 <strong>Guia de decisão:</strong> On-Demand pra explorar um modelo novo, montar uma prova de conceito, ou cargas variáveis onde compartilhar GPU é aceitável. Dedicated quando precisa de SLA de produção, latência previsível, isolamento de GPU por compliance, ou está usando um modelo customizado/importado.</div>
              `
            },
            {
              heading: "Prévia: Lifecycle + Runtime, Simplificado",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-06/licao-22/05-lifecycle-runtime-simplified.png" alt="Print: End-to-end Lifecycle + Runtime, Simplified">
                </details>
                <p class="lead">Um adiantamento da camada "Agents" — detalhada na próxima lição.</p>
                <div class="flow-steps">
                  <div class="flow-step"><span class="num">🗂️</span><strong>Agent Management</strong> — Agents são construídos, deployados e observados (Authoring, Testing &amp; evaluation, Observability, Hosted deployment)</div>
                  <div class="flow-step"><span class="num">🧭</span><strong>Agent Orchestration</strong> — Agents planejam como executar a tarefa dada (Human-in-the-loop, Frameworks open-source, Protocolos MCP/A2A)</div>
                  <div class="flow-step"><span class="num">⚙️</span><strong>Agent Runtime</strong> — Como os agentes fazem as coisas acontecerem (Responses API, Vector Stores, Tools, Memory)</div>
                </div>
              `
            },
            {
              heading: "OCI Enterprise AI Governance",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-06/licao-22/06-governance.png" alt="Print: OCI Enterprise AI Governance">
                </details>
                <div class="concept-grid">
                  <div class="concept-card">
                    <h4>🔒 Network Security</h4>
                    <ul>
                      <li>Private Endpoints mantêm o acesso ao modelo dentro de um limite de rede seguro</li>
                      <li>ZPR (Zero Trust Packet Routing) impõe comunicação entre serviços baseada em identidade</li>
                      <li>Evita exposição pública dos endpoints de modelo na internet</li>
                    </ul>
                  </div>
                  <div class="concept-card">
                    <h4>🪪 Identity Control</h4>
                    <ul>
                      <li>Políticas de IAM definem quem pode acessar, usar ou gerenciar recursos de IA</li>
                      <li>Controle granular no nível de tipo de recurso</li>
                      <li>Suporta políticas por compartment e por tenancy</li>
                      <li>Acesso de privilégio mínimo recomendado pra grupos não-admin</li>
                    </ul>
                  </div>
                  <div class="concept-card">
                    <h4>🛡️ AI Behavior</h4>
                    <ul>
                      <li>Guardrails aplicam controles de runtime em inputs e outputs do modelo</li>
                      <li>Moderação de conteúdo detecta conteúdo prejudicial ou fora de política</li>
                      <li>Defesa contra prompt injection previne sobrescrita maliciosa de instruções</li>
                      <li>Detecção de PII mascara ou bloqueia dados pessoais sensíveis nas respostas</li>
                    </ul>
                  </div>
                </div>
                <div class="callout warning">🧅 <strong>Defesa em profundidade:</strong> controles de rede mantêm tráfego não autorizado fora, IAM garante que só as identidades certas passem, e Guardrails garantem que o próprio modelo se comporte com segurança independente do que chegar até ele.</div>
              `
            }
          ]
        },
        {
          id: "licao-23",
          tipo: "licao",
          titulo: "Lição 23 — Introduction to OCI Enterprise AI Agents",
          duracao: "8 min",
          slides: [
            {
              heading: "OCI Enterprise AI Agents",
              kicker: "Managed runtime designed for agent development and orchestration",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-06/licao-23/02-lifecycle-runtime-simplified.png" alt="Print: OCI Enterprise AI Agents — End-to-end Lifecycle + Runtime, Simplified">
                </details>
                <p class="lead">A camada "Agents" da plataforma, detalhada:</p>
                <div class="flow-steps">
                  <div class="flow-step"><span class="num">🗂️</span><strong>Agent Management</strong> — Authoring, Testing &amp; evaluation, Observability, Hosted deployment</div>
                  <div class="flow-step"><span class="num">🧭</span><strong>Agent Orchestration</strong> — Human-in-the-loop, Frameworks open-source, Protocolos (MCP, A2A)</div>
                  <div class="flow-step"><span class="num">⚙️</span><strong>Agent Runtime</strong> — Responses API, Vector Stores, Tools, Memory</div>
                </div>
              `
            },
            {
              heading: "Dois jeitos de construir",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-06/licao-23/03-two-approaches-building.png" alt="Print: Two approaches to building with OCI Enterprise AI Agents">
                </details>
                <div class="two-col">
                  <div class="col">
                    <h4>Build Agents with OCI Responses API</h4>
                    <p><em>Via Managed APIs</em></p>
                    <ul>
                      <li>Use a OCI Responses API pra construir e rodar workloads agênticos direto da sua aplicação — sem infraestrutura pra implantar</li>
                      <li>Sua aplicação chama a API; a OCI cuida da orquestração</li>
                    </ul>
                  </div>
                  <div class="col">
                    <h4>Deploy Hosted Agentic Apps in OCI</h4>
                    <p><em>Via Hosted Applications</em></p>
                    <ul>
                      <li>Empacote seu agente (construído em qualquer framework) como imagem de container, suba pro OCI Registry, e implante como uma aplicação gerenciada</li>
                      <li>A OCI provisiona um endpoint HTTP, cuida de auto-scaling, rede, storage e auth — seu agente vira um serviço de produção</li>
                    </ul>
                  </div>
                </div>
                <p>A OCI Responses API é compatível com OpenAI e segue a especificação Open Responses — se você já usou o OpenAI Agents SDK, você já sabe usá-la. A diferença: o <code>base_url</code> aponta pra OCI, a autenticação usa OCI, e as requisições são processadas por modelos OCI Enterprise AI em regiões OCI.</p>
              `
            },
            {
              heading: "Lifecycle + Runtime, entregue",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-06/licao-23/04-lifecycle-runtime-delivered.png" alt="Print: OCI Enterprise AI Agents — Lifecycle + Runtime, delivered">
                </details>
                <table>
                  <thead><tr><th>O que você foca</th><th>O que a OCI cuida por você</th></tr></thead>
                  <tbody>
                    <tr><td>As instruções e a persona do agente</td><td>Endpoints hospedados — sem servidores pra gerenciar</td></tr>
                    <tr><td>Quais tools ele pode chamar</td><td>Escala pras apps hospedadas — cuidada pela OCI</td></tr>
                    <tr><td>Quais bases de conhecimento usar</td><td>Memória e sessões — embutidas (Conversations API)</td></tr>
                    <tr><td>O resultado de negócio que ele entrega</td><td>Tools sandboxed (Code Interpreter, Containers), observabilidade via OCI Logging/Monitoring/Audit, integrações com dados e serviços OCI</td></tr>
                  </tbody>
                </table>
                <p>A OCI Enterprise AI Agents provê 3 tipos de memória (curto prazo, longo prazo, e compactação de contexto), o Code Interpreter (executa Python sandboxed) e a Containers API (containers customizados), além de Files API, Vector Stores API, Function Calling, MCP Calling e NL2SQL pra dados corporativos federados no Oracle Autonomous Database.</p>
                <div class="callout tip">🔑 O bloco vermelho — sua lógica de agente — continua sendo seu. Você ainda decide o que o agente faz. O runtime no meio agora é "Managed by OCI".</div>
              `
            }
          ]
        },
        {
          id: "licao-24",
          tipo: "licao",
          titulo: "Lição 24 — OCI Enterprise AI Agents Building Blocks",
          duracao: "10 min",
          slides: [
            {
              heading: "The OCI Responses API",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-06/licao-24/02-responses-api.png" alt="Print: The OCI Responses API">
                </details>
                <p class="lead">A API principal pra construir agentes na OCI.</p>
                <div class="concept-grid">
                  <div class="concept-card"><h4>OpenAI Compatible APIs</h4><p>Use SDKs e workflows familiares da OpenAI com mudanças mínimas de código.</p></div>
                  <div class="concept-card"><h4>Built-in Tool Reasoning</h4><p>O modelo raciocina através de múltiplas chamadas de tool durante a geração da resposta.</p></div>
                  <div class="concept-card"><h4>Multi-Model Routing</h4><p>Roteie requisições para modelos OpenAI, Grok, Gemini, Llama ou Cohere.</p></div>
                  <div class="concept-card"><h4>State Management</h4><p>Suporta histórico de conversa, memória e compactação de contexto.</p></div>
                </div>
                <p>Você envia uma requisição, e o modelo pode chamar múltiplas tools — web search, code interpreter, file search, suas funções customizadas, servidores MCP — tudo dentro de uma única requisição de API, sem implantar nenhuma infraestrutura.</p>
              `
            },
            {
              heading: "Agent Tools — Os Superpoderes do Seu Agente",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-06/licao-24/03-agent-tools.png" alt="Print: Agent Tools — Your Agent's Superpowers">
                </details>
                <div class="concept-grid">
                  <div class="concept-card"><h4>🔎 File Search</h4><p>Recuperação semântica de documentos enviados.</p></div>
                  <div class="concept-card"><h4>🐍 Code Interpreter</h4><p>Executa Python num ambiente sandboxed.</p></div>
                  <div class="concept-card"><h4>🔧 Function Calling</h4><p>Invoca suas funções de negócio customizadas.</p></div>
                  <div class="concept-card"><h4>🔌 MCP Calling</h4><p>Conecta a servidores MCP remotos.</p></div>
                </div>
                <div class="callout tip">🤝 Pense em tools como as "mãos" do seu agente — o LLM é o cérebro, mas sem ferramentas ele não consegue interagir com o mundo real.</div>
                <div class="callout tip">🔑 Pratique Function Calling de verdade no <strong>Lab 06</strong> — arquivo <code>02_agent_with_tools.py</code> (também rodável pelo dashboard, grupo "Lab 06 — OCI Enterprise AI Agents").</div>
              `
            },
            {
              heading: "Agent Memory — Lembrando o Contexto",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-06/licao-24/04-agent-memory.png" alt="Print: Agent Memory — Remembering Context">
                </details>
                <div class="concept-grid">
                  <div class="concept-card"><h4>📝 Short-Term Memory</h4><p>Responses API + Conversations API simplificam o estado da conversa através de múltiplos turnos.</p><p><em>Analogia: bloco de notas numa reunião</em></p></div>
                  <div class="concept-card"><h4>📔 Long-Term Memory</h4><p>Memória durável entre conversas via um <code>subject_id</code> único dentro de um projeto.</p><p><em>Analogia: seu diário pessoal</em></p></div>
                  <div class="concept-card"><h4>📉 Context Optimization</h4><p>Condensa o histórico de chat em memória retida — reduz latência e uso de tokens em conversas longas.</p><p><em>Analogia: resumir uma reunião de 3h</em></p></div>
                </div>
              `
            },
            {
              heading: "Building Blocks de Baixo Nível",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-06/licao-24/06-lower-level-building-blocks.png" alt="Print: Agent Lower-Level Building Blocks">
                </details>
                <div class="concept-grid">
                  <div class="concept-card"><h4>Vector Stores API</h4><p>Gerencia bancos vetoriais pra busca semântica. Upload de documentos, chunking e embedding automáticos, recuperação semântica com filtro por metadata.</p></div>
                  <div class="concept-card"><h4>Files API</h4><p>Envia e gerencia arquivos em vários formatos. Podem ser referenciados por agentes pra processamento, análise ou recuperação.</p></div>
                  <div class="concept-card"><h4>Containers API</h4><p>Roda containers customizados em sandboxes seguros. Use pra processamento especializado, tools customizadas ou ambientes de execução isolados.</p></div>
                </div>
                <div class="callout tip">💡 Você nem sempre precisa mexer direto nessas APIs — muitos casos de uso funcionam bem só com as tools de alto nível. Mas elas estão disponíveis quando você precisar de mais controle (RAG customizado, processamento especializado).</div>
              `
            }
          ]
        },
        {
          id: "licao-25",
          tipo: "licao",
          titulo: "Lição 25 — Getting Started with OCI Enterprise AI Agents",
          duracao: "10 min",
          slides: [
            {
              heading: "Getting Started",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-06/licao-25/02-getting-started-steps.png" alt="Print: Getting Started">
                </details>
                <div class="flow-steps">
                  <div class="flow-step"><span class="num">1</span><strong>OCI Account</strong> — cadastre-se em cloud.oracle.com — free tier com US$ 300 em créditos</div>
                  <div class="flow-step"><span class="num">2</span><strong>Create Compartment</strong> — organize seus recursos num compartment lógico</div>
                  <div class="flow-step"><span class="num">3</span><strong>Create a Project</strong> — Generative AI → Create project (isolamento de recursos)</div>
                  <div class="flow-step"><span class="num">4</span><strong>Set Up Auth</strong> — crie uma API Key no console (ou configure OCI IAM)</div>
                  <div class="flow-step"><span class="num">5</span><strong>Install Packages</strong> — <code>pip install openai</code> (ou <code>pip install oci-openai</code> pra auth IAM)</div>
                </div>
                <p>Um <strong>Project</strong> é um recurso OCI que organiza artefatos específicos do agente, incluindo responses, conversations, files e containers.</p>
              `
            },
            {
              heading: "Configurando a Autenticação",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-06/licao-25/03-setting-up-auth-code.png" alt="Print: Setting Up Authentication">
                </details>
                <div class="two-col">
                  <div class="col">
                    <h4>Método 1: API Keys (Iniciante)</h4>
                    <pre><code>from openai import OpenAI
import os

client = OpenAI(
  api_key=os.getenv("OCI_API_KEY"),
  base_url=
    "https://inference.
     generativeai.us-chicago-1
     .oci.oraclecloud.com
     /20231130/actions/v1"
)</code></pre>
                  </div>
                  <div class="col">
                    <h4>Método 2: OCI IAM (Produção)</h4>
                    <pre><code>import httpx
from openai import OpenAI
from oci_genai_auth import \\
  OciSessionAuth

client = OpenAI(
  base_url="https://inference
    .generativeai...com
    /openai/v1",
  api_key="not-used",
  http_client=httpx.Client(
    auth=OciSessionAuth())
)</code></pre>
                  </div>
                </div>
                <div class="callout warning">🔑 <strong>Política IAM necessária:</strong> <code>allow any-user to use generative-ai-family in compartment &lt;seu-compartment&gt; where ALL { request.principal.type='generativeaiapikey' }</code></div>
                <p>Método 1 (API Key) é o mais simples e recomendado pra começar. Método 2 (OCI IAM, via <code>oci-openai</code> ou pacote equivalente) usa seu profile da OCI pra assinar as requisições — recomendado pra produção. Nesta lição usamos o Método 1 por ser o caminho mais rápido pra rodar seu primeiro agente.</p>
              `
            },
            {
              heading: "Seu Primeiro Agente — Chat Simples",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-06/licao-25/04-first-agent-code.png" alt="Print: Your First Agent — Simple Chat">
                </details>
                <pre><code>from openai import OpenAI
import os

OCI_REGION = "us-chicago-1"    # <-- TROQUE pra sua região
OCI_BASE_URL = (
    f"https://inference.generativeai.{OCI_REGION}"
    f".oci.oraclecloud.com/openai/v1"
)
MODEL = "openai.gpt-oss-120b"
OCI_PROJECT_ID = "ocid1.generativeaiproject.oc1.us-chicago-1.xxxxxxxx"

# —— Cria o client apontando pra OCI
client = OpenAI(
    api_key=os.getenv("OCI_GENAI_API_Key"),
    base_url=OCI_BASE_URL,
    default_headers={
        "OpenAI-Project": OCI_PROJECT_ID,
    },
)

# Chama a Responses API
response = client.responses.create(
    model=MODEL,
    input="Explain what an AI agent is in one paragraph."
)
print(f"Response:\\n{response.output_text}\\n")</code></pre>
                <p>Isso importa o SDK da OpenAI, define os valores específicos da OCI (isso muda o destino de OpenAI pra OCI), e usa o modelo <code>openai.gpt-oss-120b</code> — um modelo OpenAI hospedado na infraestrutura OCI (você também poderia usar <code>xai.grok-3</code> ou outros modelos suportados).</p>
                <div class="callout tip">🔑 A chamada real na OCI é quase idêntica à chamada nativa da Responses API da OpenAI — assim, quem já programa com a OpenAI não precisa aprender um modelo de programação totalmente diferente.</div>
              `
            },
            {
              heading: "OpenAI Nativa vs OCI — Comparação Lado a Lado",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-06/licao-25/05-native-vs-oci-comparison-code.png" alt="Print: Native OpenAI vs OCI OpenAI compatible Responses API">
                </details>
                <div class="two-col">
                  <div class="col">
                    <h4>Native OpenAI Responses API</h4>
                    <pre><code>from openai import OpenAI

# Cria um client — lê OPENAI_API_KEY
# do ambiente automaticamente
client = OpenAI()

# A chamada mais simples da Responses API
response = client.responses.create(
    model="gpt-4.1",
    input="Explain what an AI agent is "
          "in one paragraph.",
)
print(response.output_text)</code></pre>
                  </div>
                  <div class="col">
                    <h4>OCI OpenAI compatible Responses API</h4>
                    <pre><code>from openai import OpenAI
import os

OCI_REGION = "us-chicago-1"
OCI_BASE_URL = (
    f"https://inference.generativeai."
    f"{OCI_REGION}.oci.oraclecloud.com/openai/v1"
)
MODEL = "openai.gpt-oss-120b"
OCI_PROJECT_ID = "ocid1.generativeaiproject...."

client = OpenAI(
    api_key=os.getenv("OCI_GENAI_API_Key"),
    base_url=OCI_BASE_URL,
    default_headers={"OpenAI-Project": OCI_PROJECT_ID},
)

response = client.responses.create(
    model=MODEL,
    input="Explain what an AI agent is in one paragraph."
)</code></pre>
                  </div>
                </div>
                <p>Os dois usam o mesmo SDK Python da OpenAI e o mesmo padrão de chamada de alto nível: <code>client.responses.create</code>. A diferença é só pra ONDE a requisição é enviada e COMO é autenticada — a aplicação continua no estilo OpenAI, só que a execução acontece dentro da OCI Enterprise AI.</p>
                <div class="callout tip">🔑 Pratique de verdade no <strong>Lab 06</strong> — arquivo <code>01_first_agent_local.py</code> (usa assinatura IAM em vez de API Key simples — o "Método 2" desta lição — também rodável pelo dashboard em <code>:8091</code>).</div>
              `
            }
          ]
        },
        {
          id: "licao-26",
          tipo: "licao",
          titulo: "Lição 26 — OCI Enterprise AI Agents — Deploy and Scale",
          duracao: "8 min",
          slides: [
            {
              heading: "Dois Caminhos pra OCI Enterprise AI Agents",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-06/licao-26/02-two-approaches-repeat.png" alt="Print: Two approaches to OCI Enterprise AI Agents">
                </details>
                <p class="lead">A diferença é principalmente sobre ONDE a aplicação roda e QUEM gerencia a orquestração.</p>
                <div class="two-col">
                  <div class="col">
                    <h4>1. Consumo de API</h4>
                    <p>Sua aplicação roda onde você quiser — laptop, Kubernetes, VM, app corporativo, backend customizado. Seu código chama a OCI Responses API diretamente. A OCI gerencia a infraestrutura de IA, execução do modelo e capacidades de raciocínio com tools.</p>
                  </div>
                  <div class="col">
                    <h4>2. Deploy de Aplicação Gerenciada</h4>
                    <p>Construa sua app em qualquer framework (LangChain, OpenAI Agents SDK). Empacote como container e implante na OCI. A partir daí a OCI gerencia: escala, rede, autenticação, endpoints, infraestrutura de runtime, questões de deploy em produção.</p>
                  </div>
                </div>
              `
            },
            {
              heading: "Do Desenvolvimento Local à Produção",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-06/licao-26/03-deploying-agents-steps.png" alt="Print: Deploying Agents — From Local Dev to Production">
                </details>
                <p class="lead">Você construiu seu agente localmente com LangChain ou o OpenAI Agents SDK. Agora precisa deixá-lo pronto pra produção — disponível, escalável e seguro. As OCI Generative AI Applications cuidam do trabalho pesado.</p>
                <div class="flow-steps">
                  <div class="flow-step"><span class="num">1</span><strong>Build</strong> — desenvolva o agente localmente (LangGraph, LangChain, OpenAI Agents SDK, AutoGen, ou qualquer framework)</div>
                  <div class="flow-step"><span class="num">2</span><strong>Package</strong> — containerize o agente: crie uma imagem Docker com seu código e dependências</div>
                  <div class="flow-step"><span class="num">3</span><strong>Upload</strong> — envie a imagem pro OCI Container Registry (OCIR)</div>
                  <div class="flow-step"><span class="num">4</span><strong>Configure</strong> — crie uma Generative AI Application: defina escala, storage, rede e autenticação</div>
                  <div class="flow-step"><span class="num">5</span><strong>Deploy</strong> — crie um deployment selecionando sua imagem de container — começa a servir requisições imediatamente</div>
                  <div class="flow-step"><span class="num">6</span><strong>Invoke</strong> — a OCI provisiona um endpoint HTTP — clientes ou outros agentes chamam seu agente implantado por aqui</div>
                </div>
                <div class="callout tip">🔑 Veja os passos 1-2 de verdade no <strong>Lab 06</strong> — pasta <code>containerized_app/</code>: o agente virou um serviço FastAPI, testado localmente (<code>/health</code> e <code>/chat</code>). Os passos 3-6 (Upload/Configure/Deploy/Invoke) ficam documentados lá como um roteiro pra você seguir quando quiser implantar de verdade.</div>
              `
            },
            {
              heading: "O Que Você Aprendeu",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-06/licao-26/04-what-youve-learned.png" alt="Print: What You've Learned">
                </details>
                <table>
                  <thead><tr><th>Conceito</th><th>Resumo</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Runtime Architecture</strong></td><td>Construir um agente é só parte da solução; um runtime é necessário pra gerenciar execução, tools, memória e integrações — é o que leva um protótipo a virar sistema de produção.</td></tr>
                    <tr><td><strong>OCI Enterprise AI</strong></td><td>Combina models, agents e governance numa plataforma unificada, com as capacidades pra construir, implantar e gerenciar aplicações de IA em escala.</td></tr>
                    <tr><td><strong>OCI Enterprise AI Agents Service</strong></td><td>Fornece um runtime de agentes totalmente gerenciado — o serviço cuida da execução, orquestração e gestão de infraestrutura.</td></tr>
                    <tr><td><strong>Building Blocks</strong></td><td>Expõe uma Responses API compatível com OpenAI, tools, memória e APIs de baixo nível.</td></tr>
                    <tr><td><strong>Interface Compatível com OpenAI</strong></td><td>Suporta requisições estilo OpenAI na OCI Enterprise AI — aplicações existentes migram com mudanças mínimas de código, reduzindo o atrito de adoção.</td></tr>
                    <tr><td><strong>Flexibilidade de Deploy</strong></td><td>Construa agentes com a OCI Responses API ou implante aplicações hospedadas na OCI — escolha o caminho que melhor se alinha à sua arquitetura, operação e governança.</td></tr>
                  </tbody>
                </table>
                <div class="callout tip">🧊 <strong>Takeaway final:</strong> a OCI Enterprise AI fornece a pilha corporativa completa — de models e runtimes de agentes a governança e deploy — permitindo que organizações construam e operem aplicações de IA em escala.</div>
              `
            }
          ]
        },
        {
          id: "quiz-modulo-06",
          tipo: "quiz",
          titulo: "Quiz de Prática — Módulo 6",
          meta: "≥ 80% (8 de 10)",
          perguntas: [
            {
              pergunta: "Segundo a analogia do carro, o que representa a \"arquitetura de runtime\"?",
              opcoes: [
                "O motor — a lógica de raciocínio do agente",
                "Tudo que NÃO é o motor: sistema de combustível, estradas, controle de tráfego — ou seja, execução, escala, tratamento de requisições e observabilidade",
                "O framework LangChain ou OpenAI Agents SDK",
                "Apenas o modelo de linguagem usado"
              ],
              correta: 1,
              explicacao: "O motor é a lógica do agente (o que você escreve com LangChain/OpenAI). Tudo o mais — ambiente de execução, request handling, escala, observabilidade — é a arquitetura de runtime, necessária pra essa lógica funcionar no mundo real."
            },
            {
              pergunta: "Quantas responsabilidades centrais um runtime de agentes em produção precisa cobrir, segundo a Lição 21?",
              opcoes: [
                "3: modelo, prompt e tool",
                "7: Request Handling, Execution Environment, Orchestration & State, Tool Sandbox, Integration Layer, Scaling & Reliability, Observability",
                "2: frontend e backend",
                "5, uma pra cada framework popular"
              ],
              correta: 1,
              explicacao: "As 7 responsabilidades do runtime são: tratamento de requisição, ambiente de execução, orquestração e estado, sandbox de tools, camada de integração, escala e confiabilidade, e observabilidade."
            },
            {
              pergunta: "Quais são os 3 pilares da OCI Enterprise AI Platform?",
              opcoes: [
                "Chat, Embed e Rerank",
                "Models (inteligência), Agents (ação) e Governance (confiança)",
                "On-Demand, Dedicated e Fine-tuned",
                "LangChain, OpenAI Agents SDK e MCP"
              ],
              correta: 1,
              explicacao: "OCI Enterprise AI Models dá acesso e inferência gerenciada a modelos (inteligência); OCI Enterprise AI Agents dá gestão, orquestração e runtime (ação); OCI Enterprise AI Governance dá guardrails, segurança e visibilidade (confiança)."
            },
            {
              pergunta: "Qual a diferença central entre um Chat Model e um Embed Model?",
              opcoes: [
                "Chat models são mais rápidos, sempre",
                "Chat models geram texto em linguagem natural; Embed models convertem texto/imagem em vetores numéricos que preservam significado geométrico, usados pra busca semântica",
                "Embed models só funcionam com Cohere",
                "Não há diferença, são sinônimos"
              ],
              correta: 1,
              explicacao: "Chat models respondem em linguagem natural. Embed models produzem vetores de dimensão fixa onde textos com significado parecido ficam geometricamente próximos — a base de busca semântica e RAG."
            },
            {
              pergunta: "Quando você deve escolher um Dedicated AI Cluster em vez de On-Demand?",
              opcoes: [
                "Sempre, mesmo em prototipagem",
                "Quando precisa de SLA de produção, latência previsível, isolamento de GPU por compliance, ou está usando um modelo fine-tuned/importado",
                "Só pra economizar dinheiro em cargas baixas",
                "Nunca — On-Demand serve pra tudo"
              ],
              correta: 1,
              explicacao: "On-Demand é ideal pra explorar e prototipar. Dedicated é a escolha de produção: GPU isolada, latência previsível, e é obrigatório para modelos fine-tuned/importados."
            },
            {
              pergunta: "Os 3 tipos de memória do OCI Enterprise AI Agents são:",
              opcoes: [
                "RAM, disco e cache",
                "Short-Term Memory (Conversations API), Long-Term Memory (subject_id) e Context Optimization (compactação de contexto)",
                "Vector Store, Files API e Containers API",
                "Chat, Embed e Rerank"
              ],
              correta: 1,
              explicacao: "Short-term memory guarda o vai-e-vem da conversa na sessão atual (analogia: bloco de notas); long-term memory persiste entre conversas via subject_id (analogia: diário); context optimization resume conversas longas pra caber na janela de contexto."
            },
            {
              pergunta: "O que a OCI Responses API tem de especial em relação à API nativa da OpenAI?",
              opcoes: [
                "É totalmente incompatível — precisa reescrever tudo do zero",
                "É compatível com OpenAI (mesmo SDK, mesmo padrão client.responses.create) — muda só o base_url e a autenticação, e passa a rodar dentro da infraestrutura OCI",
                "Só funciona com modelos Cohere",
                "Não suporta tool calling"
              ],
              correta: 1,
              explicacao: "A OCI Responses API é OpenAI-compatible: você usa o mesmo SDK e o mesmo client.responses.create(...) — só troca o base_url e a forma de autenticação, e ganha roteamento multi-modelo (OpenAI, Grok, Gemini, Llama, Cohere)."
            },
            {
              pergunta: "Qual dos dois métodos de autenticação é recomendado para produção?",
              opcoes: [
                "API Keys — mais simples de configurar",
                "OCI IAM Auth — usa seu profile OCI para assinar as requisições, mais seguro para produção",
                "Nenhum dos dois — produção não precisa de autenticação",
                "Ambos são idênticos em segurança"
              ],
              correta: 1,
              explicacao: "API Keys é o caminho mais rápido para começar (bom para prototipagem). OCI IAM Auth (via profile assinado) é o método recomendado para produção."
            },
            {
              pergunta: "Qual é a diferença entre \"consumir a Responses API\" e \"implantar uma aplicação hospedada\" na OCI?",
              opcoes: [
                "São exatamente a mesma coisa",
                "Na primeira, sua aplicação roda onde você quiser e só chama a API da OCI; na segunda, você empacota a aplicação inteira (qualquer framework) como container e a OCI hospeda, escala e gerencia tudo",
                "A segunda opção não permite usar LangChain",
                "A primeira opção não funciona com Python"
              ],
              correta: 1,
              explicacao: "Consumo de API: seu código roda onde quiser e chama a OCI Responses API. Aplicação hospedada: você empacota o agente inteiro (com qualquer framework) como container, sobe pro OCIR, e a OCI cuida de escala, rede, auth e runtime."
            },
            {
              pergunta: "Complete a sequência de deploy de uma aplicação hospedada: Build → Package → Upload → ? → Deploy → Invoke",
              opcoes: [
                "Delete",
                "Configure (criar a Generative AI Application: escala, storage, rede e autenticação)",
                "Ignore",
                "Restart"
              ],
              correta: 1,
              explicacao: "A sequência completa é: Build (desenvolver localmente) → Package (containerizar) → Upload (enviar pro OCIR) → Configure (criar a Generative AI Application) → Deploy (selecionar a imagem) → Invoke (chamar via o endpoint HTTP provisionado)."
            }
          ]
        }
      ]
    },
    {
      id: "modulo-07",
      numero: 7,
      titulo: "Agentic AI for Oracle AI Database",
      duracao: "~50 minutos",
      aprovacao: "≥ 80%",
      objetivos: [
        "Descrever os 4 pilares de IA Agentica do Oracle AI Database: Vector Search, Agent Factory, Select AI Agent, MCP Server",
        "Explicar a diferenca entre busca por palavra-chave e busca semantica/vetorial",
        "Descrever o pipeline de criacao de embeddings e o papel do chunking",
        "Usar VECTOR_DISTANCE para busca por similaridade e busca hibrida vetor+relacional em SQL",
        "Descrever o Agent Factory e seus agentes pre-construidos (Knowledge Agent, Data Analysis Agent)",
        "Explicar a arquitetura de 4 camadas do Select AI Agent (Plan, Use Tools, Reflect, Remember)",
        "Descrever por que o Autonomous AI Database MCP Server e nativo do banco, e como isso afeta seguranca e performance"
      ],
      itens: [
        {
          id: "licao-27",
          tipo: "licao",
          titulo: "Lição 27 — Agentic AI for Oracle AI Database (Visão Geral)",
          duracao: "5 min",
          slides: [
            {
              heading: "Agentic AI for Oracle AI Database",
              kicker: "Capacidades de IA Agêntica no Oracle AI Database",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-27/00-cover-modulo.png" alt="Print: Capa do Módulo 7 — Agentic AI for Oracle AI Database">
                </details>
                <details class="slide-print">
                  <summary>📷 Ver print original (agenda)</summary>
                  <img data-bucket-src="modulo-07/licao-27/01-agenda.png" alt="Print: Agenda do Módulo 7 — 7 lições">
                </details>
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-27/02-cover-licao.png" alt="Print: Capa da Lição 1 — Agentic AI for Oracle AI Database">
                </details>
                <p class="lead">Este módulo abre com uma visão geral de alto nível das capacidades de IA Agêntica disponíveis no Oracle AI Database — quatro pilares que serão aprofundados, um a um, nas próximas lições.</p>
                <div class="callout tip">💡 <strong>Destaque:</strong> a ideia central do módulo é que o Oracle AI Database deixa de ser "só" um lugar onde os dados moram e passa a hospedar, ele mesmo, busca vetorial, criação de agentes e servidores MCP — recursos que hoje normalmente vivem fora do banco de dados.</div>
              `
            },
            {
              heading: "Os 4 Pilares da IA Agêntica no Oracle AI Database",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-27/03-overview-4-pilares.png" alt="Print: Overview — os 4 pilares da IA Agêntica no Oracle AI Database">
                </details>
                <p class="lead">Quatro capacidades formam a base da estratégia de IA Agêntica do Oracle AI Database — cada uma resolve um problema diferente, mas todas compartilham a mesma ideia: trazer a IA para dentro do banco de dados.</p>
                <div class="concept-grid">
                  <div class="concept-card">
                    <h4>🗄️ Oracle AI Vector Search</h4>
                    <p>(Oracle Autonomous AI Vector Database — LA) Construa aplicações potencializadas por vetores.</p>
                  </div>
                  <div class="concept-card">
                    <h4>🏭 Private Agent Factory</h4>
                    <p>Crie agentes de IA empresariais sem escrever código.</p>
                  </div>
                  <div class="concept-card">
                    <h4>🔧 Select AI Agent</h4>
                    <p>Construa agentes autônomos que vivem dentro do Oracle AI Database.</p>
                  </div>
                  <div class="concept-card">
                    <h4>🔌 Oracle Autonomous AI Database MCP Server</h4>
                    <p>Aproveite o servidor MCP já embutido no banco de dados.</p>
                  </div>
                </div>
                <div class="callout tip">💡 <strong>Destaque:</strong> além desses 4 pilares, o slide também sinaliza capacidades complementares em evolução: <strong>Oracle Deep Data Security</strong>, <strong>Oracle Trusted Answer Search</strong>, <strong>Oracle Vectors on Ice</strong> e <strong>Oracle Private AI Services Container</strong>.</div>
              `
            },
            {
              heading: "O Que Cada Pilar Significa, em Detalhe",
              body: `
                <ul class="property-list">
                  <li><strong>Oracle AI Vector Search</strong> → recurso embutido diretamente no Oracle AI Database que permite armazenar, indexar e buscar embeddings vetoriais junto com os dados de negócio tradicionais — tudo em um único sistema, usando SQL.</li>
                  <li><strong>Oracle Autonomous AI Vector Database (LA)</strong> → banco de dados vetorial totalmente gerenciado que ajuda desenvolvedores de IA a construir rapidamente busca semântica, RAG e aplicações agênticas. Vector Search é a tecnologia/recurso de banco de dados; o Autonomous AI Vector Database é o serviço cloud totalmente gerenciado que usa essa tecnologia — sem provisionar servidor, sem tuning manual, sem aplicar patch de segurança na mão.</li>
                  <li><strong>Agent Factory</strong> → plataforma no-code para usuários de negócio e engenheiros construírem, testarem e implantarem agentes inteligentes rapidamente. Vem com dois agentes pré-construídos — <em>Knowledge Agent</em> e <em>Data Analysis Agent</em> — além de um construtor visual e templates para workflows agênticos customizados.</li>
                  <li><strong>Select AI Agent</strong> → framework de agente autônomo que já acompanha o Oracle AI Database. Usa um LLM configurado por um AI profile, acessa dados corporativos via SQL e tools, e é gerenciado por pacotes PL/SQL.</li>
                  <li><strong>Oracle Autonomous AI Database MCP Server</strong> → permite que agentes de IA externos e clientes MCP acessem com segurança o Autonomous AI Database e suas capacidades, sem código de integração customizado nem administração manual de segurança. Não é um servidor MCP de terceiros rodando ao lado do banco — é parte do próprio serviço de banco de dados: ao ligá-lo, é o banco de dados que passa a responder às requisições MCP.</li>
                </ul>
                <div class="two-col">
                  <div class="col">
                    <h4>Frameworks de agente tradicionais</h4>
                    <p>Vivem no código da aplicação (ex.: LangChain, OpenAI Agents SDK) e alcançam o banco de dados de fora para dentro.</p>
                  </div>
                  <div class="col">
                    <h4>Select AI Agent</h4>
                    <p>Inverte essa lógica: o agente é um "cidadão do banco de dados", vivendo e executando dentro do próprio Oracle AI Database.</p>
                  </div>
                </div>
                <div class="callout warning">⚠️ <strong>Atenção:</strong> não confunda os quatro pilares — Vector Search é sobre <em>armazenar e buscar</em> dados vetoriais; Agent Factory é sobre <em>criar agentes sem código</em>; Select AI Agent é sobre agentes que <em>vivem dentro</em> do banco; MCP Server é sobre <em>expor</em> o banco a agentes externos via protocolo MCP.</div>
              `
            }
          ]
        },
        {
          id: "licao-28",
          tipo: "licao",
          titulo: "Lição 28 — Introdução ao Oracle AI Vector Search",
          duracao: "10 min",
          slides: [
            {
              heading: "Objetivo da Lição",
              kicker: "O que é busca vetorial e por que ela importa",
              body: `
                <p class="lead">Nesta lição, vamos explorar embeddings, vetores, e apresentar o Oracle AI Vector Search — o recurso que traz busca semântica para dentro do Oracle AI Database.</p>
                <div class="concept-grid">
                  <div class="concept-card"><h4>🔑 Keyword vs. Semantic Search</h4><p>Por que a busca tradicional por palavras-chave falha em encontrar resultados relevantes por significado.</p></div>
                  <div class="concept-card"><h4>🔑 Vetores &amp; Embeddings</h4><p>Como o significado de um texto, imagem ou áudio vira uma lista de números que um computador consegue comparar.</p></div>
                  <div class="concept-card"><h4>🔑 Oracle AI Vector Search</h4><p>Como o Oracle AI Database combina busca vetorial e SQL tradicional em um único sistema.</p></div>
                </div>
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-28/00-cover-licao.png" alt="Print: Introduction to Oracle AI Vector Search — What is vector search and why it matters">
                </details>
              `
            },
            {
              heading: "O Problema: Por Que Palavras-Chave Não Bastam",
              body: `
                <p class="lead">Bancos de dados tradicionais dependem de correspondência exata de palavras-chave. Buscar por "canine" não encontra documentos sobre "dogs", mesmo que ambos signifiquem a mesma coisa — o que frustra usuários, já que eles se importam com o significado, não com a palavra exata.</p>
                <div class="two-col">
                  <div class="col">
                    <h4>Keyword Search</h4>
                    <p>Bancos de dados tradicionais usam correspondência exata de palavras-chave. Buscar por "canine" não encontra documentos sobre "dogs", mesmo que signifiquem a mesma coisa.</p>
                    <pre><code>SELECT * FROM docs
        WHERE text LIKE '%canine%';

        Result: 0 rows
        (missed "dog" docs!)</code></pre>
                  </div>
                  <div class="col">
                    <h4>Semantic / Vector Search</h4>
                    <p>A busca vetorial entende significado. "Canine" e "dog" ficam próximos no espaço vetorial, então a busca semântica encontra resultados relevantes independentemente das palavras exatas usadas.</p>
                    <pre><code>SELECT * FROM docs
        ORDER BY VECTOR_DISTANCE(
          embedding, query_vec)
        FETCH FIRST 5 ROWS ONLY;

        Result: 5 rows (found them!)</code></pre>
                  </div>
                </div>
                <div class="callout tip">💡 <strong>Destaque:</strong> a busca semântica converte texto em representações matemáticas que capturam significado — assim, "canine" e "dog" acabam próximos no espaço vetorial. O Oracle AI Vector Search traz essa capacidade diretamente para dentro do banco de dados, combinável com queries SQL comuns.</div>
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-28/01-keyword-vs-semantic-search.png" alt="Print: The Problem — Why Keywords Aren't Enough">
                </details>
              `
            },
            {
              heading: "Vetores &amp; Embeddings: Transformando Significado em Matemática",
              body: `
                <p class="lead">Um vetor é simplesmente uma lista ordenada de números que representa a "localização" de algo em um espaço de alta dimensionalidade — pense em coordenadas de GPS, só que com centenas ou milhares de dimensões em vez de duas.</p>
                <div class="two-col">
                  <div class="col">
                    <h4>O Que É um Vetor?</h4>
                    <p>Uma lista ordenada de números que representa a "localização" de algo em um espaço de alta dimensionalidade.</p>
                    <pre><code>"dog" → [0.82, -0.15, 0.67, ...]</code></pre>
                  </div>
                  <div class="col">
                    <h4>O Que É um Embedding?</h4>
                    <p>Um vetor criado por uma rede neural (modelo de embedding) que captura o significado semântico do dado de entrada.</p>
                    <p><strong>Embedding Models:</strong> Hugging Face all-MiniLM-L6-v2 (384 dimensões), OpenAI text-embedding-3-large (3072 dimensões).</p>
                  </div>
                </div>
                <p>Pense nisso como um mapa: imagine um mapa onde cada palavra, frase ou documento tem uma localização. Coisas parecidas ficam plotadas perto uma da outra; coisas diferentes ficam distantes.</p>
                <pre class="diagram">Mapa de Significado (espaço vetorial)

           ┌─────────────────────┐        ┌─────────────────────┐
           │        dog           │        │         cat          │
           │      puppy           │        │       kitten          │
           │     canine            │        │      feline           │
           └─────────────────────┘        └─────────────────────┘

                                                                            car
                                                                          vehicle
                </pre>
                <div class="callout tip">💡 <strong>Destaque:</strong> "dog", "puppy" e "canine" ficam agrupados por terem significados parecidos; "car" fica bem longe, por ser semanticamente diferente. O Oracle Database consegue até rodar modelos de embedding ONNX diretamente dentro do banco.</div>
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-28/02-vectors-embeddings.png" alt="Print: Vectors &amp; Embeddings — Turning Meaning into Math">
                </details>
              `
            },
            {
              heading: "Como os Embeddings São Criados",
              body: `
                <p class="lead">Veja o pipeline completo que transforma um dado bruto (texto, imagem, áudio ou vídeo) em um embedding.</p>
                <div class="flow-steps">
                  <div class="flow-step"><span class="num">1</span><strong>Input Data</strong> — texto, imagens, áudio ou vídeo entram no pipeline</div>
                  <div class="flow-step"><span class="num">2</span><strong>Tokenizer</strong> — quebra o texto em tokens (pedaços de palavras)</div>
                  <div class="flow-step"><span class="num">3</span><strong>Neural Network</strong> — um modelo transformer processa os tokens</div>
                  <div class="flow-step"><span class="num">4</span><strong>Vector</strong> — o resultado é um vetor, ex: [0.82, -0.15, 0.67, 0.43, ...]</div>
                </div>
                <p><strong>Exemplo: Tokenização com BERT</strong></p>
                <pre><code>Input:  "Embedding usecase for chunking"  →  4 words
        Tokens: Em  ##bedd  ##ing  use  ##case  for  chunk  ##ing  →  8 tokens</code></pre>
                <div class="callout warning">⚠️ <strong>Atenção:</strong> os símbolos "##" indicam que aquele pedaço é continuação do token anterior, não uma palavra independente. Tokenizers têm um limite de tokens que conseguem processar (geralmente cerca de 512) — por isso documentos grandes precisam ser divididos em pedaços menores, técnica chamada "chunking", que veremos mais adiante.</div>
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-28/03-how-embeddings-are-created.png" alt="Print: How Embeddings Are Created">
                </details>
              `
            },
            {
              heading: "O Que É o Oracle AI Vector Search?",
              body: `
                <p class="lead">Oracle AI Vector Search é um recurso embutido diretamente no Oracle AI Database que permite armazenar, indexar e buscar embeddings vetoriais junto com seus dados de negócio tradicionais — tudo em um único sistema, usando SQL.</p>
                <div class="concept-grid">
                  <div class="concept-card"><h4>🔑 Sem Banco Vetorial Separado</h4><p>Os vetores vivem ao lado dos dados relacionais, sem fragmentação de dados nem necessidade de manter um banco vetorial dedicado à parte.</p></div>
                  <div class="concept-card"><h4>🔑 Busca Vetorial Nativa em SQL</h4><p>Use a função <code>VECTOR_DISTANCE()</code> diretamente em queries SQL padrão.</p></div>
                  <div class="concept-card"><h4>🔑 Nível Enterprise</h4><p>Toda a segurança do Oracle, transações ACID e escalabilidade de sempre.</p></div>
                </div>
                <div class="callout tip">💡 <strong>Key Insight:</strong> combine busca vetorial semântica com predicados relacionais em uma única query SQL — por exemplo, encontrar casas que se parecem com uma foto E WHERE price &lt; 500 AND city = 'NYC'.</div>
                <pre><code>SELECT * FROM houses
        WHERE price < 500000 AND city = 'NYC'
        ORDER BY VECTOR_DISTANCE(photo_embedding, query_vec)
        FETCH FIRST 10 ROWS ONLY;</code></pre>
                <p>O Oracle AI Vector Search não é um produto separado — ele é construído diretamente dentro do Oracle Database. Isso significa que você não precisa configurar e manter um banco vetorial separado (como Pinecone): seus vetores ficam bem ao lado dos seus dados de negócio (clientes, pedidos, produtos), tudo em um só lugar, com todos os recursos corporativos do Oracle: segurança, transações, backup e escalabilidade.</p>
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-28/04-what-is-oracle-vector-search.png" alt="Print: What Is Oracle AI Vector Search?">
                </details>
              `
            }
          ]
        },
        {
          id: "licao-29",
          tipo: "licao",
          titulo: "Lição 29 — Oracle AI Vector Search Workflow",
          duracao: "12 min",
          slides: [
            {
              heading: "Oracle AI Vector Search Workflow",
              kicker: "The end-to-end Oracle AI Vector Search workflow",
              body: `
                <p class="lead">Nesta lição, vamos percorrer o <strong>workflow completo</strong> do Oracle AI Vector Search — o caminho que vai do dado bruto (documentos, texto, imagens) até uma busca por similaridade realmente inteligente dentro do Oracle Database.</p>
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-29/00-cover-licao.png" alt="Print: Capa da lição — Oracle AI Vector Search Workflow">
                </details>
              `
            },
            {
              heading: "O Workflow de 5 Passos",
              kicker: "Five primary steps from raw data to intelligent search",
              body: `
                <p class="lead">Todo o pipeline do Oracle AI Vector Search pode ser resumido em cinco passos principais, do dado bruto à resposta gerada por um LLM.</p>
                <div class="flow-steps">
                  <div class="flow-step"><span class="num">1</span><strong>Generate Embeddings</strong> — usa modelos ONNX in-DB ou APIs externas (OpenAI, Cohere) para converter dados em vetores.</div>
                  <div class="flow-step"><span class="num">2</span><strong>Store Vectors</strong> — armazena os vetores junto com os dados de negócio em tabelas Oracle, usando o tipo de dado <code>VECTOR</code>.</div>
                  <div class="flow-step"><span class="num">3</span><strong>Create Indexes</strong> — cria índices vetoriais HNSW ou IVF, ou Hybrid Vector Indexes para busca combinada.</div>
                  <div class="flow-step"><span class="num">4</span><strong>Search &amp; Query</strong> — executa buscas por similaridade com <code>VECTOR_DISTANCE()</code>, combinadas com cláusulas <code>WHERE</code> relacionais.</div>
                  <div class="flow-step"><span class="num">5</span><strong>RAG &amp; LLM</strong> — alimenta os resultados da busca em LLMs para gerar respostas via Retrieval Augmented Generation.</div>
                </div>
                <div class="callout tip">💡 <strong>Chainable Utilities:</strong> <code>UTL_TO_TEXT</code> → <code>UTL_TO_CHUNKS</code> → <code>UTL_TO_EMBEDDINGS</code> — um pipeline completo em uma única instrução SQL <code>INSERT</code>!</div>
                <div class="callout warning">⚠️ <strong>Por que indexar:</strong> sem índices, a busca por similaridade varre todos os vetores — aceitável para milhares, doloroso para milhões. O Oracle oferece dois tipos de índice vetorial: <strong>HNSW</strong> (Hierarchical Navigable Small World) constrói um grafo multi-camadas em memória — é o mais rápido para consultas, usando princípios de "small world network" onde cada vetor se conecta a vários vizinhos (camadas superiores com poucas conexões para travessia rápida, camadas inferiores com mais conexões para precisão). <strong>IVF</strong> (Inverted File Flat) particiona os vetores em clusters usando K-means e, na consulta, busca apenas nas partições mais próximas.</div>
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-29/01-workflow-5-passos.png" alt="Print: Oracle AI Vector Search Workflow — cinco passos principais">
                </details>
              `
            },
            {
              heading: "Gerando Embeddings Vetoriais",
              kicker: "Two approaches: generate embeddings inside or outside Oracle Database",
              body: `
                <p class="lead">Existem duas formas de gerar embeddings no Oracle: dentro do banco de dados (in-database) ou usando APIs externas.</p>
                <div class="two-col">
                  <div class="col">
                    <h4>In-Database (ONNX Runtime)</h4>
                    <p>Importa modelos no formato ONNX diretamente no Oracle. Gera embeddings usando SQL — sem chamadas externas.</p>
                    <pre><code>-- Load ONNX model
        EXEC DBMS_VECTOR.LOAD_ONNX_MODEL(
          'VEC_DUMP',
          'my_model.onnx',
          'doc_model');

        -- Generate embedding
        SELECT VECTOR_EMBEDDING(
          doc_model USING 'hello' AS data
        ) AS embedding;</code></pre>
                  </div>
                  <div class="col">
                    <h4>External (REST APIs)</h4>
                    <p>Chama APIs de terceiros (OpenAI, Cohere, Hugging Face) via PL/SQL. Mais flexibilidade de modelo.</p>
                    <pre><code>-- Using DBMS_VECTOR_CHAIN
        SELECT DBMS_VECTOR_CHAIN
          .UTL_TO_EMBEDDING(
            'Oracle AI Vector Search',
            JSON('{
              "provider":"openai",
              "model":"text-embedding-3-small"
            }')
          ) AS embedding
        FROM dual;</code></pre>
                  </div>
                </div>
                <div class="callout tip">💡 A abordagem in-database usa o runtime ONNX nativo do Oracle: você importa um modelo no formato ONNX (por exemplo, o <code>all-MiniLM-L12-v2</code> do HuggingFace) diretamente no banco e gera embeddings inteiramente dentro dele — sem chamadas de rede, sem latência, sem dados saindo do banco. A abordagem externa chama APIs REST de terceiros via PL/SQL, dando acesso aos modelos de embedding mais recentes e poderosos. O pacote <code>DBMS_VECTOR_CHAIN</code> oferece funções utilitárias encadeáveis (chainable) que tornam isso simples — dá até para encadear extração de texto, chunking e geração de embeddings em um único pipeline.</div>
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-29/02-generating-embeddings.png" alt="Print: Generating Vector Embeddings — In-Database vs External">
                </details>
              `
            },
            {
              heading: "Chunking: Dividindo Documentos para Embedding",
              kicker: "Embedding models have token limits. Large documents must be split into chunks before embedding.",
              body: `
                <p class="lead">Modelos de embedding têm limites de tokens (tipicamente cerca de 512). Por isso, documentos grandes precisam ser divididos em chunks menores e significativos antes de gerar os embeddings.</p>
                <div class="flow-steps">
                  <div class="flow-step"><span class="num">1</span><strong>PDF / DOC</strong> — <code>UTL_TO_TEXT()</code></div>
                  <div class="flow-step"><span class="num">2</span><strong>Plain Text</strong> — <code>UTL_TO_CHUNKS()</code></div>
                  <div class="flow-step"><span class="num">3</span><strong>Chunks</strong> — <code>UTL_TO_EMBEDDINGS()</code></div>
                  <div class="flow-step"><span class="num">4</span><strong>Vectors</strong> — Store &amp; Index</div>
                </div>
                <p><strong>One-Statement Pipeline:</strong> PDF → Text → Chunks → Vectors</p>
                <pre><code>INSERT INTO doc_chunks
        SELECT dt.id doc_id, et.embed_id chunk_id,
               et.embed_data chunk_data, to_vector(et.embed_vector) chunk_embedding
        FROM documentation_tab dt,
             dbms_vector_chain.utl_to_embeddings(
               dbms_vector_chain.utl_to_chunks(
                 dbms_vector_chain.utl_to_text(dt.data),
                 json('{"normalize":"all"}')),
               json('{"provider":"database", "model":"doc_model"}')) t,
             JSON_TABLE(t.column_value, '$[*]'
               COLUMNS (embed_id NUMBER PATH '$.embed_id',
                        embed_data VARCHAR2(4000) PATH '$.embed_data',
                        embed_vector CLOB PATH '$.embed_vector')) et;</code></pre>
                <div class="callout tip">💡 O Oracle oferece funções utilitárias encadeáveis para todo o pipeline: <code>UTL_TO_TEXT</code> converte PDFs e documentos Word em texto puro, <code>UTL_TO_CHUNKS</code> divide o texto em pedaços, e <code>UTL_TO_EMBEDDINGS</code> gera vetores para cada chunk. O incrível é que dá para encadear as três em uma única instrução SQL <code>INSERT</code> — o código acima pega um PDF, converte para texto, faz o chunking, gera os embeddings e armazena tudo de uma vez. A função de chunking suporta diferentes estratégias — por palavras, sentenças ou parágrafos — e permite customizar parâmetros como tamanho do chunk e overlap.</div>
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-29/03-chunking.png" alt="Print: Chunking — Splitting Documents for Embedding">
                </details>
              `
            },
            {
              heading: "O Tipo de Dado VECTOR",
              kicker: "Oracle introduced a native VECTOR column type",
              body: `
                <p class="lead">O Oracle introduziu um tipo de coluna nativo chamado <code>VECTOR</code>. Você o declara como qualquer outra coluna.</p>
                <pre><code>-- Flexible: any dimensions, any format
        CREATE TABLE my_vectors (
          id        NUMBER,
          embedding VECTOR
        );

        -- Strict: exactly 768 dims, INT8 format
        CREATE TABLE my_vectors (
          id        NUMBER,
          embedding VECTOR(768, INT8)
        );

        -- Insert a vector
        INSERT INTO my_vectors
        VALUES (1, '[10, 20, 30]');</code></pre>
                <table>
                  <thead>
                    <tr><th>Formato</th><th>Descrição</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>FLOAT32</td><td>Floats de 32 bits (padrão)</td></tr>
                    <tr><td>FLOAT64</td><td>Floats de 64 bits (precisão)</td></tr>
                    <tr><td>INT8</td><td>Inteiros de 8 bits (compacto)</td></tr>
                    <tr><td>BINARY</td><td>1 bit por dimensão</td></tr>
                  </tbody>
                </table>
                <div class="callout warning">⚠️ <strong>DENSE vs. SPARSE:</strong> use <code>VECTOR(dims, format, SPARSE)</code> para vetores com valores majoritariamente zero — apenas os valores não-zero são armazenados. Máximo de 65.535 dimensões.</div>
                <div class="callout tip">💡 O tipo <code>VECTOR</code> pode ser declarado no modo mais simples, sem parâmetros, aceitando qualquer dimensão e formato — ou de forma estrita, como <code>VECTOR(768, INT8)</code>, exigindo que todo vetor tenha exatamente 768 dimensões armazenadas como inteiros de 8 bits. Internamente, vetores são armazenados como SecureFile BLOBs. A maioria dos vetores de embedding fica entre 1,5KB e 12KB.</div>
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-29/04-vector-data-type.png" alt="Print: The VECTOR Data Type — dimension formats">
                </details>
              `
            },
            {
              heading: "Funções de Distância e Busca por Similaridade",
              kicker: "Finding similar vectors = measuring distance between them",
              body: `
                <p class="lead">Encontrar vetores similares equivale a medir a distância entre eles. O Oracle suporta quatro métricas de distância.</p>
                <div class="concept-grid">
                  <div class="concept-card">
                    <h4>🔑 COSINE — <code>COSINE_DISTANCE()</code></h4>
                    <p>Mede o ângulo entre vetores. A mais popular para embeddings de texto. É o padrão (default) no Oracle.</p>
                  </div>
                  <div class="concept-card">
                    <h4>🔑 EUCLIDEAN — <code>L2_DISTANCE()</code></h4>
                    <p>Mede a distância em linha reta entre pontos. Boa para dados espaciais.</p>
                  </div>
                  <div class="concept-card">
                    <h4>🔑 DOT PRODUCT — <code>INNER_PRODUCT()</code></h4>
                    <p>Mede magnitude e direção. Computação rápida.</p>
                  </div>
                  <div class="concept-card">
                    <h4>🔑 MANHATTAN — <code>L1_DISTANCE()</code></h4>
                    <p>Soma das diferenças absolutas em cada dimensão. Robusta a outliers.</p>
                  </div>
                </div>
                <pre><code>-- Find top 5 most similar documents to a query vector
        SELECT doc_id, chunk_data
        FROM   doc_chunks
        ORDER BY VECTOR_DISTANCE(chunk_embedding, :query_vector, COSINE)
        FETCH FIRST 5 ROWS ONLY;</code></pre>
                <div class="callout tip">💡 A função <code>VECTOR_DISTANCE</code> recebe dois vetores e uma métrica, retornando a distância — quanto menor a distância, maior a similaridade. Normalmente você faz <code>ORDER BY</code> pela distância e usa <code>FETCH FIRST N ROWS</code> para obter os top-K resultados mais similares.</div>
                <div class="callout warning">⚠️ <strong>Atenção:</strong> sempre use a mesma métrica de distância com a qual seu modelo de embedding foi treinado. A maioria dos modelos de texto recomenda a distância cosseno (COSINE).</div>
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-29/05-distance-functions.png" alt="Print: Distance Functions & Similarity Search">
                </details>
              `
            }
          ]
        },
        {
          id: "licao-30",
          tipo: "licao",
          titulo: "Lição 30 — Oracle AI Vector Search Demo — Code Walkthrough com python-oracledb",
          duracao: "12 min",
          slides: [
            {
              heading: "Oracle AI Vector Search Demo",
              kicker: "Lição 30 · Code walkthrough with python-oracledb",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-30/00-cover-licao.png" alt="Print: capa da lição — Oracle AI Vector Search Demo">
                </details>
                <p class="lead">Até agora vimos os conceitos de Oracle AI Vector Search em teoria. Nesta lição, vamos ler o código Python de ponta a ponta — com python-oracledb — que faz setup, ingestão de dados com embeddings, busca por similaridade e busca híbrida vetor+relacional dentro do Oracle Database 23ai.</p>
                <div class="concept-grid">
                  <div class="concept-card"><h4>1. Setup</h4><p>Carregar o modelo de embeddings, conectar ao Oracle e criar a tabela com coluna VECTOR.</p></div>
                  <div class="concept-card"><h4>2. Ingestão de Dados</h4><p>Transformar descrições de produtos em vetores de 384 dimensões e gravá-los junto com os dados relacionais.</p></div>
                  <div class="concept-card"><h4>3. Busca por Similaridade</h4><p>Buscar por significado — não por palavra-chave — usando VECTOR_DISTANCE.</p></div>
                  <div class="concept-card"><h4>4. Busca Híbrida</h4><p>Combinar VECTOR_DISTANCE com uma cláusula WHERE relacional na mesma consulta SQL.</p></div>
                </div>
                <div class="callout tip">💡 <strong>Destaque:</strong> tudo isso roda numa única query SQL contra uma tabela comum do Oracle Database — não existe um "banco de dados vetorial" separado para gerenciar.</div>
              `
            },
            {
              heading: "Fase 1 — Setup: Modelo, Conexão e Tabela VECTOR",
              kicker: "import oracledb · SentenceTransformer · CREATE TABLE",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-30/01-setup-code.png" alt="Print: código de setup — carregar modelo, conectar ao Oracle, criar tabela com coluna VECTOR">
                </details>
                <p class="lead">A Fase 1 cobre os três passos únicos de setup: carregar o modelo de embeddings, conectar ao Oracle e criar a tabela com a coluna VECTOR.</p>
                <div class="two-col">
                  <div class="col">
                    <h4>Código</h4>
                    <pre><code>import oracledb
        import array
        from sentence_transformers import SentenceTransformer

        # 1. Load an embedding model locally
        model = SentenceTransformer("all-MiniLM-L6-v2")

        # 2. Connect to Oracle Database
        conn = oracledb.connect(
            user="vector_user",
            password="vector123",
            dsn="localhost:1521/FREEPDB1",
        )

        # 3. Create a table with a VECTOR column
        with conn.cursor() as cur:
            try:
                cur.execute("DROP TABLE products PURGE")
            except oracledb.DatabaseError:
                pass  # Table doesn't exist yet — that's fine
            cur.execute("""
                CREATE TABLE products (
                    id         NUMBER PRIMARY KEY,
                    name       VARCHAR2(200),
                    descr      VARCHAR2(4000),
                    price      NUMBER,
                    category   VARCHAR2(100),
                    embedding  VECTOR(384, FLOAT32)
                )
            """)</code></pre>
                  </div>
                  <div class="col">
                    <h4>Fluxo</h4>
                    <pre class="diagram">
        ┌─────────────────────────────┐
        │ Load embedding model         │
        │ all-MiniLM-L6-v2 (384 dims)  │
        └──────────────┬───────────────┘
                       │
        ┌──────────────▼───────────────┐
        │ Connect to Oracle DB          │
        │ oracledb.connect() — thin mode│
        └──────────────┬───────────────┘
                       │
        ┌──────────────▼───────────────┐
        │ Create table                  │
        │ VECTOR(384, FLOAT32) column   │
        └───────────────────────────────┘

        Vetores ficam guardados junto com
        colunas normais (name, price, category)
        na mesma tabela.
                    </pre>
                  </div>
                </div>
                <p><strong>all-MiniLM-L6-v2</strong> produz vetores de 384 dimensões. É pequeno (~80 MB), mas funciona bem para busca semântica.</p>
                <p>O driver <code>python-oracledb</code> (instalado via <code>pip install oracledb</code>) tem dois modos: Thin e Thick. Em modo Thin, o driver conecta direto ao Oracle Database pela rede, em Python puro — sem Oracle Client instalado, sem arquivos de configuração, sem variáveis de ambiente.</p>
                <p><code>VECTOR(384, FLOAT32)</code> obriga: exatamente 384 dimensões (batendo com o modelo de embeddings) e formato de ponto flutuante de 32 bits por dimensão.</p>
                <div class="callout tip">💡 <strong>Destaque:</strong> pré-requisitos — <code>pip install oracledb sentence-transformers</code>. Banco: Oracle Database 23ai (a edição Free já serve para aprender) — download em oracle.com/database/free.</div>
              `
            },
            {
              heading: "Fase 2 — Ingestão de Dados: De Texto a Vetor",
              kicker: "model.encode() · array.array(\"f\", ...) · INSERT",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-30/03-data-ingestion-code.png" alt="Print: código de ingestão de dados — gerar embedding e inserir produtos">
                </details>
                <p class="lead">A Fase 2 é onde o texto vira vetor. Para cada descrição de produto, o texto é convertido em embedding e gravado junto com os dados relacionais.</p>
                <pre><code># 4. Insert sample data with embeddings
        products = [
            (1,  "Running Shoes",     "Lightweight trail running shoes with cushioned sole",       89.99, "Footwear"),
            (2,  "Hiking Boots",      "Waterproof leather hiking boots for mountain terrain",     149.99, "Footwear"),
            (3,  "Tennis Racket",     "Professional carbon fiber tennis racket, 300g",            199.99, "Sports"),
            (4,  "Yoga Mat",          "Non-slip exercise yoga mat, 6mm thick, eco-friendly",       29.99, "Fitness"),
            (5,  "Basketball",        "Official size indoor-outdoor composite basketball",         34.99, "Sports"),
            (6,  "Climbing Harness",  "Adjustable rock climbing safety harness with gear loops",   79.99, "Outdoor"),
            (7,  "Swimming Goggles",  "Anti-fog UV protection competition swim goggles",           24.99, "Aquatics"),
            (8,  "Cycling Helmet",    "Aerodynamic road bike helmet with ventilation",             69.99, "Cycling"),
            (9,  "Camping Tent",      "Two-person waterproof dome tent for backpacking",          129.99, "Outdoor"),
            (10, "Fitness Tracker",   "Wrist-worn heart rate and step counter smart band",         49.99, "Electronics"),
        ]

        with conn.cursor() as cur:
            for pid, name, descr, price, category in products:
                # Generate embedding from the description text
                embedding = model.encode(descr)

                # Convert numpy array → Python array.array (required by python-oracledb)
                vec = array.array("f", embedding.tolist())

                cur.execute(
                    "INSERT INTO products (id, name, descr, price, category, embedding) "
                    "VALUES (:1, :2, :3, :4, :5, :6)",
                    [pid, name, descr, price, category, vec],
                )
            conn.commit()
        print(f"Inserted {len(products)} products with embeddings.\\n")</code></pre>
                <div class="two-col">
                  <div class="col">
                    <h4>Fluxo</h4>
                    <pre class="diagram">
        Product descriptions
          "Lightweight trail running..."
          "Waterproof leather hiking..."
                │  (repete para cada produto)
                ▼
        model.encode(descr)
          texto → array NumPy de 384 floats
                │
                ▼
        array.array("f", ...)
          converte para o driver
                │
                ▼
        INSERT INTO products
          (id, name, descr, vec)
                    </pre>
                  </div>
                  <div class="col">
                    <h4>Por que a conversão importa</h4>
                    <p><code>model.encode(descr)</code> passa o texto pela rede neural all-MiniLM-L6-v2, que devolve um array NumPy de 384 números de ponto flutuante. NumPy é a biblioteca padrão de computação numérica em Python — armazena números em arrays otimizados em C.</p>
                    <p>O passo crítico é <code>array.array("f", embedding.tolist())</code>: o driver <code>python-oracledb</code> espera um <code>array.array</code> Python no formato <code>"f"</code> (float32), não um array NumPy bruto. Se você passar o NumPy diretamente, o driver não sabe serializá-lo no formato binário VECTOR do Oracle, e você recebe um erro de tipo.</p>
                  </div>
                </div>
                <div class="callout warning">⚠️ <strong>Atenção:</strong> colunas VECTOR em python-oracledb são representadas como <code>array.array()</code> — o driver foi desenhado em torno desse tipo nativo do Python, não do array do NumPy.</div>
              `
            },
            {
              heading: "Fase 3 — Busca por Similaridade: VECTOR_DISTANCE",
              kicker: "query → embedding → ORDER BY VECTOR_DISTANCE",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-30/05-similarity-search-code.png" alt="Print: código de busca por similaridade — VECTOR_DISTANCE com COSINE">
                </details>
                <p class="lead">A Fase 3 mostra o fluxo de busca por similaridade: a query do usuário é embedada com o mesmo modelo, e o VECTOR_DISTANCE do Oracle compara essa query contra todo vetor guardado, ordena por proximidade e retorna os melhores resultados.</p>
                <div class="two-col">
                  <div class="col">
                    <h4>Código</h4>
                    <pre><code># 5. Similarity Search (Exact)
        # Find the 3 most similar products to a natural-language query.

        query = "gear for exercising at home"
        query_vec = array.array("f", model.encode(query).tolist())

        print(f"{'='*60}")
        print(f"  SIMILARITY SEARCH")
        print(f"  Query: '{query}'")
        print(f"  (No product contains 'gear', 'exercising', or 'home')")
        print(f"{'='*60}")

        with conn.cursor() as cur:
            cur.execute(
                """
                SELECT name, descr, price,
                       VECTOR_DISTANCE(embedding, :qvec, COSINE) AS distance
                FROM   products
                ORDER BY VECTOR_DISTANCE(embedding, :qvec, COSINE)
                FETCH FIRST 3 ROWS ONLY
                """,
                {"qvec": query_vec},
            )
            for name, descr, price, dist in cur:
                print(f"\\n  {name} (\${price:.2f})")
                print(f"    {descr}")
                print(f"    Cosine Distance: {dist:.4f}")</code></pre>
                  </div>
                  <div class="col">
                    <h4>Fluxo</h4>
                    <pre class="diagram">
        "gear for exercising at home"
          nenhum produto contém "gear",
          "exercising" ou "home"
                │
                ▼
        model.encode(query)
          mesmo modelo usado na ingestão
                │
                ▼
        VECTOR_DISTANCE()
          compara com métrica COSINE
                │
                ▼
        ORDER BY distance
          FETCH FIRST 3 ROWS ONLY
          menor distância = melhor match

        Uma busca por palavra-chave
        (LIKE '%gear%'/'%exercising%'/'%home%')
        retornaria ZERO resultados.
                    </pre>
                  </div>
                </div>
                <p>A query é <strong>"gear for exercising at home"</strong>. Note: nenhuma dessas palavras aparece em qualquer descrição de produto — uma busca por palavra-chave retornaria zero resultados.</p>
                <div class="callout tip">💡 <strong>Destaque:</strong> a busca vetorial entende significado, não apenas texto literal — por isso encontra produtos relevantes mesmo sem overlap lexical com a query.</div>
              `
            },
            {
              heading: "Resultado: Top 3 Matches por Similaridade",
              kicker: "Yoga Mat · Fitness Tracker · Basketball",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-30/07-top-3-matches.png" alt="Print: resultado da busca por similaridade — top 3 matches">
                </details>
                <p class="lead">Mesmo sem nenhuma palavra em comum com as descrições, a busca vetorial encontra os produtos certos porque entende o conceito de "equipamento de exercício doméstico".</p>
                <table>
                  <thead><tr><th>Posição</th><th>Produto</th><th>Descrição</th></tr></thead>
                  <tbody>
                    <tr><td>1º (mais próximo)</td><td><strong>Yoga Mat</strong></td><td>"Non-slip exercise yoga mat, 6mm thick, eco-friendly"</td></tr>
                    <tr><td>2º</td><td><strong>Fitness Tracker</strong></td><td>"Wrist-worn heart rate and step counter smart band"</td></tr>
                    <tr><td>3º</td><td><strong>Basketball</strong></td><td>"Official size indoor-outdoor composite basketball"</td></tr>
                  </tbody>
                </table>
                <div class="callout tip">💡 <strong>Destaque:</strong> a query "gear for exercising at home" compartilha ZERO palavras com qualquer descrição de produto. Uma busca por palavra-chave não retornaria nada. A busca vetorial entende que tapetes de yoga e monitores de atividade física são equipamento de exercício doméstico.</div>
              `
            },
            {
              heading: "Fase 4 — Busca Híbrida: Vetor + SQL Relacional",
              kicker: "VECTOR_DISTANCE + WHERE price < 100 na mesma query",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-30/08-vector-relational-search-code.png" alt="Print: código de busca híbrida vetor + relacional — WHERE price < 100">
                </details>
                <p class="lead">O superpoder do Oracle: combinar busca semântica com cláusulas SQL WHERE tradicionais. Aqui buscamos produtos similares que também custem menos de $100 — tudo numa única query.</p>
                <div class="two-col">
                  <div class="col">
                    <h4>Código</h4>
                    <pre><code># Oracle's superpower: combine semantic search with SQL WHERE clauses.
        # Find similar products that are ALSO under $100.

        query2 = "protection for water sports"
        query_vec2 = array.array("f", model.encode(query2).tolist())

        print(f"\\n\\n{'='*60}")
        print(f"  COMBINED VECTOR + RELATIONAL SEARCH")
        print(f"  Query: '{query2}' WHERE price < 100")
        print(f"  (No product mentions 'protection' or 'water sports')")
        print(f"{'='*60}")

        with conn.cursor() as cur:
            cur.execute(
                """
                SELECT name, descr, price, category,
                       VECTOR_DISTANCE(embedding, :qvec, COSINE) AS distance
                FROM   products
                WHERE  price < 100
                ORDER BY VECTOR_DISTANCE(embedding, :qvec, COSINE)
                FETCH FIRST 5 ROWS ONLY
                """,
                {"qvec": query_vec2},
            )
            for name, descr, price, category, dist in cur:
                print(f"\\n  {name} (\${price:.2f}) [{category}]")
                print(f"    {descr}")
                print(f"    Cosine Distance: {dist:.4f}")</code></pre>
                  </div>
                  <div class="col">
                    <h4>Fluxo</h4>
                    <pre class="diagram">
        "protection for water sports"
          + WHERE price < 100
                │  nenhum produto menciona
                │  "protection" ou "water sports"
                ▼
        model.encode(query) → query vector
                │
                ▼
        WHERE price < 100
          filtra antes: 10 → 7 produtos
          (corta Hiking Boots $149,
           Tennis Racket $199, Tent $129)
                │
                ▼
        VECTOR_DISTANCE + ORDER BY
          ranking semântico só nas
          linhas já filtradas

        Bancos vetoriais standalone não
        fazem isso nativamente — você
        precisaria buscar vetores à parte
        e filtrar na aplicação. O Oracle
        faz tudo em um único SQL.
                    </pre>
                  </div>
                </div>
              `
            },
            {
              heading: "Resultado: Busca Híbrida Filtrada por Preço",
              kicker: "Swimming Goggles · Cycling Helmet · Climbing Harness",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-30/10-vector-relational-search-resultados.png" alt="Print: resultado da busca híbrida vetor + relacional filtrada por preço">
                </details>
                <p class="lead">Duas coisas aconteceram numa única query SQL: o filtro relacional cortou os produtos caros antes do ranking, e o ranking semântico ordenou o que sobrou por significado.</p>
                <table>
                  <thead><tr><th>Posição</th><th>Produto</th><th>Preço</th><th>Descrição</th></tr></thead>
                  <tbody>
                    <tr><td>1º (mais próximo)</td><td><strong>Swimming Goggles</strong></td><td>$24.99</td><td>"Anti-fog UV protection competition swim goggles"</td></tr>
                    <tr><td>2º</td><td><strong>Cycling Helmet</strong></td><td>$69.99</td><td>"Aerodynamic road bike helmet with ventilation"</td></tr>
                    <tr><td>3º</td><td><strong>Climbing Harness</strong></td><td>$79.99</td><td>"Adjustable rock climbing safety harness..."</td></tr>
                  </tbody>
                </table>
                <div class="callout tip">💡 <strong>Destaque:</strong> 1) <code>WHERE price &lt; 100</code> removeu Hiking Boots ($149), Tennis Racket ($199) e Camping Tent ($129) antes mesmo do ranking de similaridade começar. 2) <code>VECTOR_DISTANCE</code> ranqueou o que sobrou pela proximidade semântica com "protection for water sports" — óculos de natação = água + proteção.</div>
                <div class="callout warning">⚠️ <strong>Atenção:</strong> em bancos vetoriais standalone, esse tipo de filtro combinado costuma exigir buscar os vetores separadamente e filtrar depois na camada de aplicação. No Oracle Database 23ai, vetor e dado relacional convivem na mesma tabela e na mesma query SQL.</div>
              `
            }
          ]
        },
        {
          id: "licao-31",
          tipo: "licao",
          titulo: "Lição 31 — Oracle AI Database Private Agent Factory",
          duracao: "12 min",
          slides: [
            {
              heading: "Oracle AI Database Private Agent Factory",
              kicker: "Objetivo da lição",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-31/00-cover-licao.png" alt="Print: Oracle AI Database Private Agent Factory">
                </details>
                <p class="lead">Entender como o <strong>Agent Factory</strong> ajuda times a criar agentes de IA empresariais <strong>sem escrever código</strong>.</p>
                <p>O destaque duplo desta lição é: agentes <strong>no-code</strong> e, ao mesmo tempo, <strong>prontos para o ambiente corporativo</strong> — projetados para trabalhar com fontes de dados aprovadas e com as capacidades do Oracle Database, em vez de ferramentas de IA soltas fora da plataforma.</p>
              `
            },
            {
              heading: "O Que É o Oracle AI Database Private Agent Factory?",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-31/01-what-is-agent-factory.png" alt="Print: What Is Oracle AI Database Private Agent Factory?">
                </details>
                <div class="callout tip">💡 <strong>Definição:</strong> Agent Factory é uma plataforma no-code que permite tanto usuários de negócio quanto engenheiros construírem, testarem e implantarem agentes de IA inteligentes rapidamente — sem escrever nenhuma linha de código.</div>
                <div class="concept-grid">
                  <div class="concept-card">
                    <h4>🧩 Pre-built Agents</h4>
                    <p>Agentes prontos para uso: Knowledge Agent e Data Analysis Agent, disponíveis imediatamente, sem configuração do zero.</p>
                  </div>
                  <div class="concept-card">
                    <h4>🖱️ No-Code Builder</h4>
                    <p>Interface visual de arrastar-e-soltar (drag-and-drop) para desenhar agentes customizados.</p>
                  </div>
                  <div class="concept-card">
                    <h4>🗄️ Enterprise Data</h4>
                    <p>Conecta-se a Oracle DB, SharePoint, OCI Storage e websites.</p>
                  </div>
                  <div class="concept-card">
                    <h4>🔒 Secure &amp; Governed</h4>
                    <p>SSO, controle de acesso baseado em papéis (role-based access), guardrails de prompt e respostas fundamentadas (grounded).</p>
                  </div>
                </div>
                <p>A plataforma já vem com dois agentes pré-construídos — <strong>Knowledge Agent</strong> e <strong>Data Analysis Agent</strong> — além de um builder visual e templates para workflows agênticos customizados.</p>
                <div class="callout warning">⚠️ <strong>Ponto importante:</strong> criar um agente é mais do que desenhar um prompt. Envolve conectar dados confiáveis, escolher e configurar modelos de LLM e embedding, aplicar controles de acesso e publicar o agente de forma governada.</div>
                <p>Para integração, o Agent Factory também suporta fontes de banco de dados, fontes via REST API, servidores MCP, SSO, gestão de papéis, guardrails de prompt e respostas com links para a fonte original.</p>
              `
            },
            {
              heading: "Como o Agent Factory Funciona",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-31/02-how-agent-factory-works.png" alt="Print: How Agent Factory Works">
                </details>
                <p class="lead">O caminho básico de uma requisição, do usuário até a resposta fundamentada em dados reais.</p>
                <div class="flow-steps">
                  <div class="flow-step"><span class="num">1</span><strong>Business User</strong> — faz uma pergunta em inglês simples (linguagem natural)</div>
                  <div class="flow-step"><span class="num">2</span><strong>Agent Factory</strong> — roteia a requisição através da lógica do agente (workflow)</div>
                  <div class="flow-step"><span class="num">3</span><strong>LLM Provider</strong> — o LLM configurado gera uma resposta</div>
                  <div class="flow-step"><span class="num">4</span><strong>Oracle Database</strong> — a resposta é fundamentada (grounded) com dados reais</div>
                </div>
                <p>O workflow pode chamar um LLM configurado, recuperar conteúdo aprovado, consultar dados estruturados ou chamar uma tool antes de devolver a resposta final.</p>
                <h4>Flexibilidade de deploy</h4>
                <ul class="property-list">
                  <li><strong>Containerizado</strong> → o Agent Factory roda como um serviço containerizado (Podman)</li>
                  <li><strong>Multi-ambiente</strong> → pode ser implantado on-premises, na OCI e em ambientes multi-cloud — em qualquer lugar onde o Oracle AI Database 26ai rode</li>
                </ul>
                <p>A aplicação requer acesso ao Oracle AI Database 26ai e a um endpoint de LLM configurado. Há dois modos de instalação: o modo <strong>Production</strong>, que usa banco de dados e endpoints de modelo fornecidos pelo usuário, e o modo <strong>Quickstart</strong>, que usa containers locais — incluindo o Oracle AI Database 26ai Free — para uma avaliação mais rápida.</p>
              `
            },
            {
              heading: "Knowledge Agent — Busca Empresarial Inteligente",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-31/03-knowledge-agent.png" alt="Print: Knowledge Agent — Your intelligent enterprise search assistant">
                </details>
                <p class="lead">O <strong>Knowledge Agent</strong> é o assistente pré-construído para busca empresarial e resposta a perguntas sobre conteúdo não estruturado aprovado.</p>
                <div class="two-col">
                  <div class="col">
                    <h4>Fontes de dados suportadas</h4>
                    <ul class="property-list">
                      <li>File Systems &amp; Documents</li>
                      <li>Websites &amp; Web Pages</li>
                      <li>OCI Object Storage</li>
                      <li>Microsoft SharePoint</li>
                    </ul>
                  </div>
                  <div class="col">
                    <h4>Capacidades principais</h4>
                    <ul class="property-list">
                      <li><strong>Connect Your Sources</strong> — conecta SharePoint, pastas de arquivos, websites ou buckets da OCI como fontes de conhecimento</li>
                      <li><strong>Automatic Vectorization</strong> — usa o Oracle AI Vector Search para indexar o conteúdo para busca semântica</li>
                      <li><strong>Ask in Plain English</strong> — o usuário pergunta naturalmente; o agente recupera apenas conteúdo relevante e aprovado</li>
                      <li><strong>Traceable Answers</strong> — cada resposta vem com link para a fonte, permitindo verificação</li>
                    </ul>
                  </div>
                </div>
                <p>O agente combina o Oracle AI Vector Search com capacidades de LLM sobre fontes aprovadas pela organização. Uma vez configurada a fonte, o pipeline é automático: o Agent Factory rastreia (crawl) ou recupera o conteúdo, faz o parsing, armazena, divide em chunks, gera embeddings e ingere os vetores para que o agente possa recuperar o contexto relevante no momento da pergunta.</p>
                <div class="callout tip">💡 <strong>Destaque:</strong> a rastreabilidade é o recurso corporativo chave — o usuário pode clicar nos recursos referenciados para confirmar de onde veio a resposta.</div>
              `
            },
            {
              heading: "Data Analysis Agent — Exploração Inteligente de Dados",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-31/04-data-analysis-agent.png" alt="Print: Data Analysis Agent — Your intelligent database exploration assistant">
                </details>
                <p class="lead">Diferente do Knowledge Agent, o <strong>Data Analysis Agent</strong> é projetado para dados estruturados, não busca em documentos.</p>
                <div class="two-col">
                  <div class="col">
                    <h4>Compatível com</h4>
                    <ul class="property-list">
                      <li>Oracle Database 19c e superior</li>
                      <li>Oracle AI Database 26ai</li>
                      <li>Autonomous Database (ADB)</li>
                      <li>Instâncias self-managed e em nuvem</li>
                    </ul>
                  </div>
                  <div class="col">
                    <h4>Capacidades principais</h4>
                    <ul class="property-list">
                      <li><strong>Natural Language to SQL</strong> — o usuário pergunta em inglês simples; o agente escreve e executa a query no banco</li>
                      <li><strong>Table &amp; View Understanding</strong> — explora automaticamente estruturas de tabelas e extrai significado semântico usando o LLM</li>
                      <li><strong>Auto Visualization</strong> — gera gráficos automaticamente para tornar os insights visuais e acionáveis</li>
                      <li><strong>Context-Aware Question Suggestions</strong> — sugere perguntas de acompanhamento com base em padrões descobertos na análise de variação</li>
                    </ul>
                  </div>
                </div>
                <p>É um agente com IA que trabalha diretamente com bancos de dados corporativos: entende o schema, analisa dados estruturados e usa o LLM para gerar SQL, explicações, tabelas e visualizações.</p>
                <div class="callout tip">💡 <strong>Fluxo típico:</strong> o usuário faz uma pergunta de negócio → o agente traduz para SQL → executa a query com segurança → apresenta o resultado como dado estruturado, visualização gerada, a query SQL usada e uma explicação em linguagem natural — podendo ainda sugerir perguntas de acompanhamento.</div>
              `
            },
            {
              heading: "Agent Builder — Além dos Agentes Prontos",
              body: `
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-31/05-agent-builder.png" alt="Print: Agent Builder">
                </details>
                <p class="lead">O <strong>Agent Builder</strong> é a interface visual de arrastar-e-soltar para desenhar, prototipar e implantar agentes de IA — sem necessidade de código.</p>
                <div class="concept-grid">
                  <div class="concept-card">
                    <h4>🔀 Simple Workflows</h4>
                    <p>Automatizam fluxos simples de requisição-resposta. Ótimos para bots de FAQ e automação básica de tarefas.</p>
                  </div>
                  <div class="concept-card">
                    <h4>🛠️ Enhanced Agents with Tools</h4>
                    <p>Adicionam tools embutidas (busca na web, e-mail, calculadoras) ou conectam APIs externas via servidores MCP.</p>
                  </div>
                  <div class="concept-card">
                    <h4>🐍 Python Custom Components</h4>
                    <p>Usuários avançados podem embutir funções Python customizadas para lógica especializada dentro do fluxo visual.</p>
                  </div>
                  <div class="concept-card">
                    <h4>🕸️ Multi-Agent Orchestrations</h4>
                    <p>Coordenam múltiplos agentes especializados — um agente principal delega tarefas a sub-agentes e agrega os resultados.</p>
                  </div>
                </div>
                <p>Os workflows do Agent Builder são compostos por nós (nodes). Os nós centrais são <strong>LLM</strong> e <strong>Agent</strong>. Os nós de tool e integração incluem REST API, MCP Server, Wikipedia Search, Select AI, além de nós de saída como Chat Output e Email Output.</p>
                <p>Um workflow simples pode rotear uma pergunta para um LLM e devolver a resposta. Um workflow habilitado com tools pode chamar APIs, servidores MCP ou outros serviços configurados. Fluxos avançados podem usar componentes Python customizados, e a orquestração multi-agente pode usar um agente gerente que delega trabalho a sub-agentes especialistas.</p>
                <div class="callout tip">🔑 Depois de montar o workflow, use o <strong>Playground</strong> para testar e refinar. Quando o agente estiver pronto, publicá-lo expõe um endpoint de API, para que aplicações possam invocar o agente via requisições POST — é assim que um protótipo vira um assistente operacional.</div>
              `
            }
          ]
        },
        {
          id: "licao-32",
          tipo: "licao",
          titulo: "Lição 32 — Oracle Select AI Agent Framework",
          duracao: "10 min",
          slides: [
            {
              heading: "Oracle Select AI Agent Framework",
              kicker: "Objetivo da lição",
              body: `
                <p class="lead">Um framework para criar e gerenciar agentes interativos e autônomos que vivem <strong>dentro</strong> do Oracle AI Database.</p>
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-32/00-cover-licao.png" alt="Print: Capa da lição — Oracle Select AI Agent Framework">
                </details>
              `
            },
            {
              heading: "O Que é o Select AI Agent?",
              body: `
                <p class="lead">Um framework para criar e gerenciar agentes interativos e autônomos que vivem dentro do Oracle AI Database — eles raciocinam sobre a sua solicitação, chamam tools, refletem sobre os resultados e lembram do contexto entre turnos.</p>
                <p>Quatro coisas que todo agente faz:</p>
                <div class="concept-grid">
                  <div class="concept-card">
                    <h4>🧠 PLAN</h4>
                    <p>Quebra a solicitação em ações ordenadas.</p>
                  </div>
                  <div class="concept-card">
                    <h4>🔧 USE TOOLS</h4>
                    <p>Executa RAG, NL2SQL, PL/SQL ou chamadas REST.</p>
                  </div>
                  <div class="concept-card">
                    <h4>👁️ REFLECT</h4>
                    <p>Compara os resultados com o objetivo; tenta de novo se necessário.</p>
                  </div>
                  <div class="concept-card">
                    <h4>🗄️ REMEMBER</h4>
                    <p>Mantém contexto de curto e longo prazo entre turnos.</p>
                  </div>
                </div>
                <p>Select AI Agent é o framework de agente autônomo que acompanha o Oracle AI Database. O insight-chave é a palavra "dentro". A maioria dos frameworks de agente hoje vive no código da sua aplicação — LangChain, LangGraph ou um script Python — e eles acessam o seu banco de dados de fora pra dentro. O Select AI Agent inverte isso: o agente é um cidadão do banco de dados. Ele usa um LLM configurado através de um AI profile, acessa dados corporativos via SQL e tools, e é gerenciado por APIs PL/SQL como <code>DBMS_CLOUD_AI_AGENT</code>.</p>
                <p>As quatro capacidades, em detalhe:</p>
                <ul class="property-list">
                  <li><strong>Plan</strong> → descobre os passos necessários.</li>
                  <li><strong>Use tools</strong> → RAG, NL2SQL, funções PL/SQL customizadas ou chamadas REST externas.</li>
                  <li><strong>Reflect</strong> → aquele resultado realmente respondeu a pergunta?</li>
                  <li><strong>Remember</strong> → mantém contexto dentro de uma conversa e entre conversas.</li>
                </ul>
                <div class="callout tip">💡 <strong>Destaque:</strong> as capacidades do Select AI abrangem os deployments do Oracle AI Database, com muitos exemplos públicos hoje documentados através do Autonomous AI Database.</div>
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-32/01-what-is-select-ai-agent.png" alt="Print: What is Select AI Agent?">
                </details>
              `
            },
            {
              heading: "Por Que Isso Importa?",
              body: `
                <p class="lead">O stack tradicional de agentes move os dados pra fora. O Select AI Agent mantém tudo em casa.</p>
                <div class="two-col">
                  <div class="col">
                    <h4>Traditional Agent Stack</h4>
                    <p>Framework do lado da aplicação (Python/JS) orquestra o agente.</p>
                    <p>Os dados são exportados do banco de dados para a camada de aplicação.</p>
                    <p>Você gerencia credenciais, logs e infraestrutura separadamente.</p>
                    <p>Segurança depende da aplicação — não é aplicada pelo banco de dados.</p>
                    <p>Cada integração de tool precisa do seu próprio SDK e "encanamento".</p>
                  </div>
                  <div class="col">
                    <h4>Select AI Agent</h4>
                    <p>✅ Define e orquestra agentes usando SQL e PL/SQL, que você já conhece.</p>
                    <p>✅ A orquestração do agente fica perto dos dados corporativos, reduzindo movimentação desnecessária de dados.</p>
                    <p>✅ Aproveita os controles de segurança do Oracle Database, incluindo RBAC, auditoria e políticas VPD.</p>
                    <p>✅ RAG e NL2SQL nativos; reaproveita procedures PL/SQL já existentes.</p>
                    <p>✅ Aprovações human-in-the-loop se encaixam naturalmente nas transações.</p>
                  </div>
                </div>
                <p>Por que colocar um agente dentro do banco de dados? À esquerda está o padrão que a maioria das equipes usa hoje: um orquestrador externo escrito em Python ou JavaScript conversa com o banco, exporta linhas, chama um LLM e raciocina na camada de aplicação. Funciona, mas tem custos — movimentação de dados, infraestrutura separada, modelo de segurança separado e muito código de integração. À direita, o Select AI Agent inverte isso: o agente é definido em PL/SQL, vive no mesmo engine que as suas tabelas, e reaproveita tudo que o Oracle AI Database já oferece: acesso baseado em papéis, banco de dados virtual privado, criptografia, logs de auditoria e o pool de conexões. O efeito prático: menos movimentação de dados, menos credenciais para gerenciar, e políticas de segurança que se aplicam automaticamente porque as operações do agente podem ser governadas pelos modelos padrão de segurança e privilégio do Oracle Database.</p>
                <div class="callout tip">💡 <strong>Destaque:</strong> por isso a Oracle chama de "autonomous agent framework" — autônomo no sentido de que o próprio banco de dados o gerencia.</div>
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-32/02-why-does-this-matter.png" alt="Print: Why does this matter?">
                </details>
              `
            },
            {
              heading: "Arquitetura: Quatro Camadas Cooperantes",
              body: `
                <p class="lead">Conceitualmente, os workflows de agente passam por quatro estágios.</p>
                <div class="concept-grid">
                  <div class="concept-card">
                    <h4>🧠 Layer 01 — Planning</h4>
                    <p>Interpreta a solicitação, quebra em ações ordenadas, escolhe tools candidatas e rascunha um plano usando o contexto da sessão e resultados anteriores.</p>
                  </div>
                  <div class="concept-card">
                    <h4>🔧 Layer 02 — Tool Use</h4>
                    <p>Seleciona e executa uma tool para cada ação: RAG e NL2SQL nativos, procedures PL/SQL customizadas ou serviços REST externos.</p>
                  </div>
                  <div class="concept-card">
                    <h4>👁️ Layer 03 — Reflection</h4>
                    <p>Avalia os resultados das tools contra as expectativas. Se algo parecer errado, revisa o plano, escolhe outra tool ou faz uma pergunta de esclarecimento.</p>
                  </div>
                  <div class="concept-card">
                    <h4>🗄️ Layer 04 — Memory Management</h4>
                    <p>Armazena contexto de sessão por agent team. A memória de curto prazo (ST) mantém o diálogo coerente. A memória de longo prazo (LT) pode persistir contexto e histórico de conversa entre sessões.</p>
                  </div>
                </div>
                <p>O Select AI Agent tem quatro camadas que cooperam entre si. Elas mapeiam, a grosso modo, para os quatro passos do ReAct, mas com separação de responsabilidades. Planning é a camada de estratégia — interpreta a solicitação, identifica detalhes faltantes e propõe uma sequência ordenada de ações. Tool Use é a camada de execução — para cada ação, escolhe a tool certa (há três categorias de tools, cobertas a seguir). Reflection é a camada de checagem de qualidade — compara o que voltou da tool com o que o agente esperava; se os resultados parecerem errados, se houve erro de tool, ou se um humano reprovou uma ação, o agente revisa o plano. Memory Management é a camada de contexto — a memória de curto prazo mantém a conversa atual coerente (mensagens recentes e resultados intermediários de tools); a memória de longo prazo persiste entre sessões, registrando preferências do usuário, estratégias anteriores e histórico. Essas quatro camadas rodam a cada turno do usuário.</p>
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-32/03-arquitetura-4-camadas.png" alt="Print: Architecture — four cooperating layers">
                </details>
              `
            },
            {
              heading: "Tools: as Três Categorias que Você Vai Conectar",
              body: `
                <p class="lead">Built-in, custom e external — os agentes combinam essas categorias livremente em um único workflow.</p>
                <div class="concept-grid">
                  <div class="concept-card">
                    <h4>🔎 BUILT-IN</h4>
                    <p><strong>RAG</strong> — Retrieval-Augmented Generation sobre um índice vetorial, para respostas fundamentadas nos seus documentos.</p>
                    <p><strong>NL2SQL</strong> — traduz perguntas em linguagem natural para SQL sobre objetos de schema aprovados.</p>
                  </div>
                  <div class="concept-card">
                    <h4>⚙️ CUSTOM PL/SQL</h4>
                    <p><strong>Suas stored procedures</strong> — encapsule funções PL/SQL existentes (updates, validações, transformações) e deixe o agente chamá-las.</p>
                    <p><strong>Dentro de transações</strong> — permanece dentro dos controles de segurança e transacionais do banco; grava resultados em tabelas de auditoria.</p>
                  </div>
                  <div class="concept-card">
                    <h4>🌐 EXTERNAL REST</h4>
                    <p><strong>Web search</strong> — busca informação atualizada na web pública.</p>
                    <p><strong>Email &amp; Slack</strong> — envia notificações via SMTP ou posta em canais do Slack.</p>
                    <p><strong>Qualquer REST API</strong> — encapsule uma chamada HTTP como função PL/SQL e registre-a como tool.</p>
                  </div>
                </div>
                <p>Tools são como os agentes fazem qualquer coisa útil. O Select AI Agent as agrupa em três categorias. O framework inclui capacidades built-in como RAG, geração de SQL, notificações e busca web. RAG executa Retrieval-Augmented Generation contra um índice vetorial que você já configurou — o agente busca nos seus documentos, encontra os trechos relevantes e os usa para fundamentar a resposta. NL2SQL transforma perguntas em linguagem natural em consultas SQL que rodam sobre tabelas e views aprovadas. As tools PL/SQL customizadas são onde vive a maior parte do valor em produção: você provavelmente já tem centenas de stored procedures que atualizam pedidos, validam endereços ou fazem cálculos — basta encapsular uma em uma definição de tool e o agente pode chamá-la. A orquestração central fica perto dos dados corporativos, enquanto as tools podem alcançar sistemas externos com segurança. As tools REST externas permitem que o agente alcance o mundo de fora: busca web para informação fresca, email e Slack para notificações, ou qualquer endpoint HTTP — você encapsula a chamada em uma pequena função PL/SQL e a registra. O poder está em misturar as três. Um único workflow pode usar NL2SQL para buscar dados de um pedido, uma função PL/SQL customizada para atualizar o status, e uma tool de email para notificar o cliente — tudo em uma única execução do agente.</p>
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-32/04-tools-3-categorias.png" alt="Print: Tools — three categories you'll wire up">
                </details>
              `
            },
            {
              heading: "Na Prática: um Customer Return Agent",
              body: `
                <p class="lead">Um exemplo real de como as peças se encaixam.</p>
                <p>O que o agente faz, passo a passo:</p>
                <div class="flow-steps">
                  <div class="flow-step"><span class="num">1</span><strong>USER SAYS</strong> — "Quero devolver o pedido #5821 — chegou danificado."</div>
                  <div class="flow-step"><span class="num">2</span><strong>AGENT PLANS</strong> — busca o pedido, verifica elegibilidade de devolução, atualiza o status e notifica o cliente.</div>
                  <div class="flow-step"><span class="num">3</span><strong>TOOL CALL</strong> — NL2SQL busca o pedido; observação = pedido encontrado, dentro da janela de 30 dias.</div>
                  <div class="flow-step"><span class="num">4</span><strong>TOOL CALL</strong> — PL/SQL customizada: <code>Update_Order_Status_Tool</code> define status = "Return Approved".</div>
                  <div class="flow-step"><span class="num">5</span><strong>REFLECTION</strong> — linha de confirmação retornada. Objetivo atingido. Compõe a mensagem final.</div>
                  <div class="flow-step"><span class="num">6</span><strong>FINAL</strong> — "Sua devolução está aprovada. Você receberá uma etiqueta de envio por email em breve."</div>
                </div>
                <pre><code>BEGIN
          DBMS_CLOUD_AI_AGENT.CREATE_AGENT(
            agent_name =>
        'Customer_Return_Agent',
            attributes => '{
              "profile_name":
        "OCI_GENAI_GROK",
              "role": "You manage product
        returns and update status."
            }');
        END;
        /</code></pre>
                <p>Vamos tornar isso concreto. A documentação da Oracle inclui um exemplo trabalhado: um Customer Return Agent que trata conversas multi-turno de devolução de produto. À esquerda está o trace de uma interação. O usuário pede pra devolver um pedido. O agente planeja os passos mentalmente — encontrar o pedido, verificar elegibilidade, atualizar status, notificar. Ele chama NL2SQL pra buscar o pedido no banco de dados. Olha o resultado e confirma que o pedido está dentro da janela de devolução. Então chama uma tool PL/SQL customizada — <code>Update_Order_Status_Tool</code> — para de fato mudar o status para "Return Approved". O passo de reflexão confirma que a atualização funcionou. Por fim, compõe a resposta voltada ao usuário. À direita está o PL/SQL real que cria o agente. O workflow começa com <code>CREATE_AGENT</code>, e depois associa tools, tasks e agent teams: você dá um nome, aponta para um AI profile e escreve um "role" de uma frase. O role é o system prompt — ele diz ao LLM como se comportar. O ponto desse slide: um agente útil em produção tem talvez 20-30 linhas de PL/SQL, mais as tools de que precisa. É muito menor do que as pessoas esperam.</p>
                <div class="callout tip">💡 <strong>Destaque:</strong> um agente útil em produção é, muitas vezes, apenas 20-30 linhas de PL/SQL mais as tools que ele usa.</div>
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-32/05-customer-return-agent-exemplo.png" alt="Print: In practice — a Customer Return Agent">
                </details>
              `
            }
          ]
        },
        {
          id: "licao-33",
          tipo: "licao",
          titulo: "Lição 33 — Oracle Autonomous AI Database MCP Server",
          duracao: "6 min",
          slides: [
            {
              heading: "Oracle Autonomous AI Database MCP Server",
              kicker: "Lição 33 · Encerramento do Módulo 7",
              body: `
                <p class="lead">Nesta lição de encerramento do módulo, vamos conhecer uma novidade da Oracle: um <strong>MCP Server que roda DENTRO do Autonomous AI Database</strong> — e não ao lado dele. Vamos ver o que ele é, por que a Oracle apostou num MCP Server nativo do banco, como a arquitetura funciona por baixo dos panos e fechar com um recap de tudo o que este módulo cobriu.</p>
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-33/00-cover-licao.png" alt="Print: capa da lição — Oracle Autonomous AI Database MCP Server">
                </details>
              `
            },
            {
              heading: "O Que É o Autonomous AI Database MCP Server?",
              body: `
                <p class="lead"><em>Um recurso multi-tenant, nativo do Autonomous AI Database Serverless, que expõe endpoints Model Context Protocol (MCP) — permitindo que AI agents invoquem tools que você define com o Select AI Agent.</em></p>
                <div class="concept-grid">
                  <div class="concept-card">
                    <h4>🗄️ Built into the database</h4>
                    <p>O MCP Server roda como um serviço gerenciado dentro do próprio Autonomous AI Database. Nada para instalar, implantar, escalar ou aplicar patch.</p>
                  </div>
                  <div class="concept-card">
                    <h4>🔌 Speaks the MCP standard</h4>
                    <p>Qualquer cliente MCP funciona: Claude Desktop, OCI AI Agent, VS Code + Cline, aplicações customizadas. Sem adaptadores sob medida.</p>
                  </div>
                </div>
                <p>Bem-vindos de volta. No nosso módulo de MCP aprendemos que MCP é um padrão aberto que permite que aplicações de IA descubram e invoquem tools através de uma única interface, neutra em relação a fornecedor. Nesta lição curta, vamos conhecer um MCP Server gerenciado, novo em folha, da Oracle — um que roda DENTRO do próprio banco de dados.</p>
                <p>Este não é um MCP Server de terceiros que você baixa e roda ao lado do seu banco. Ele faz parte do serviço de banco de dados. Quando você o ativa, o próprio banco passa a responder requisições MCP. Lembre do nosso curso de MCP: todo outro MCP Server que vimos — o OCI Usage MCP Server, nosso próprio <code>mcp_server_demo</code> feito à mão, até o <code>oci-api-mcp-server</code> da Oracle — é um processo separado que você instala, roda e mantém vivo. Com este, não existe processo separado. A Oracle cuida do deploy, do patching, do escalonamento e da alta disponibilidade. Operacionalmente, ele desaparece.</p>
                <p>Como ele fala MCP puro sobre HTTPS, qualquer cliente compatível com MCP se conecta da mesma forma. Qualquer cliente LangChain ou OpenAI Agents SDK que construímos em módulos anteriores consegue consumi-lo.</p>
                <div class="callout tip">💡 <strong>Destaque:</strong> "Nothing to install, deploy, scale, or patch" — o MCP Server nativo remove a operação de infraestrutura que todo MCP Server de terceiros exige.</div>
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-33/01-what-is-mcp-server.png" alt="Print: What Is the Autonomous AI Database MCP Server?">
                </details>
              `
            },
            {
              heading: "Por Que um MCP Server Nativo do Banco de Dados?",
              kicker: "Mesmo padrão MCP — mas o server é parte do banco",
              body: `
                <p class="lead">Mesmo padrão MCP, mas o server é parte do banco de dados: menos para operar, segurança mais rígida, NL2SQL mais rápido.</p>
                <div class="two-col">
                  <div class="col">
                    <h4>❌ Typical Third-Party DB MCP Server</h4>
                    <ul>
                      <li><strong>Roda FORA do banco</strong> — você implanta, roda, escala, aplica patch e protege um processo MCP separado, geralmente ao lado do banco numa VM ou container.</li>
                      <li><strong>Descoberta de schema a cada query</strong> — antes de uma chamada NL→SQL, o LLM precisa listar schemas, enumerar objetos e buscar metadados. Muitas idas e vindas, mais tokens, mais lentidão.</li>
                      <li><strong>Fronteira de confiança extra</strong> — políticas de segurança (RBAC, ACLs, VPD) vivem no banco. Um server de terceiros adiciona uma segunda camada de autorização para coordenar.</li>
                    </ul>
                  </div>
                  <div class="col">
                    <h4>✅ Autonomous AI Database MCP Server</h4>
                    <ul>
                      <li><strong>Roda DENTRO do banco</strong> — multi-tenant, gerenciado pela Oracle. Nenhum processo para implantar ou escalar: ative com uma tag e o endpoint aparece.</li>
                      <li><strong>Pula a descoberta de schema</strong> — as tools do Select AI Agent usam um AI profile que já conhece o schema, então queries NL2SQL pulam as idas e vindas de descoberta.</li>
                      <li><strong>O banco aplica toda política</strong> — a autenticação usa credenciais do banco. RBAC, ACLs, VPD e auditoria são aplicados pelo próprio motor do banco — uma única fonte de verdade.</li>
                    </ul>
                  </div>
                </div>
                <p>Roda fora do banco. Lembre quando escrevemos o <code>mcp_server_demo.py</code> e rodamos com <code>python -m</code> enquanto nosso cliente LangChain se conectava via stdio? Essa é a história normal de deploy de MCP: o server é um processo separado que você mantém vivo. Com um MCP Server de banco de dados corporativo, o mesmo problema só fica maior — agora é uma VM, um container no OKE, ou um sidecar, e VOCÊ é responsável por aplicar patch, escalar e proteger o caminho de rede entre ele e o banco.</p>
                <p>Descoberta de schema. Esse é o problema mais sutil, e o que eu quero que você realmente entenda. Quando um MCP Server genérico de banco de dados recebe uma pergunta em linguagem natural — "quais foram nossos cinco maiores clientes no último trimestre" — ele não tem ideia de quais tabelas existem. Então o LLM é forçado a uma dança de múltiplos passos: chamar <code>list_schemas</code>, depois <code>list_tables</code>, depois descrever cada tabela, coletar tipos de coluna, e SÓ ENTÃO compor uma instrução SQL. Cada passo é mais uma chamada ao LLM, mais tokens, mais latência, mais chance do modelo sair dos trilhos.</p>
                <p>O banco de dados já tem um modelo de segurança lindamente rico: roles, ACLs granulares, políticas de row-level da Virtual Private Database. Um MCP Server de terceiros fica FORA desse modelo e precisa se coordenar com ele. Você acaba escrevendo código customizado para mapear "identidade do chamador MCP" em "identidade do usuário do banco" — e torcendo para ter acertado.</p>
                <p>Agora olhe para a coluna da direita. Colocar o MCP Server DENTRO do banco resolve os três problemas de uma vez. Não cobrimos uma demo nesta lição, mas dá para ativar esse recurso com uma única tag da OCI — sem imagem para baixar, sem container para rodar.</p>
                <p>Pula a descoberta de schema. Esse é o insight técnico chave. O Select AI Agent permite pré-registrar um "AI profile" que já conhece seus schemas, as descrições das suas colunas, e até queries de exemplo. Então, quando uma tool de NL2SQL é invocada através do endpoint MCP, ela NÃO precisa jogar 20 perguntas com o banco. Ela compõe o SQL diretamente.</p>
                <p>O banco aplica toda política. O chamador do MCP se autentica com um usuário e senha normais do banco. Isso significa que o role do usuário no banco de dados determina exatamente quais tools ele pode ver e quais linhas pode ler. RBAC, ACLs, VPD — tudo isso se aplica automaticamente. Você não escreve uma única linha de código de autorização.</p>
                <div class="callout warning">⚠️ <strong>Atenção:</strong> num MCP Server de terceiros, a segurança é uma responsabilidade compartilhada entre você e o banco. Num MCP Server nativo, o banco É a fronteira de segurança — ponto final.</div>
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-33/02-why-database-native-mcp.png" alt="Print: Why a Database-Native MCP Server?">
                </details>
                <details class="slide-print">
                  <summary>📷 Ver print original (continuação)</summary>
                  <img data-bucket-src="modulo-07/licao-33/03-why-database-native-mcp-continuacao.png" alt="Print: Why a Database-Native MCP Server? — continuação">
                </details>
              `
            },
            {
              heading: "How It Works — Architecture",
              kicker: "MCP client → HTTPS endpoint → Autonomous AI DB → Select AI Agent tools",
              body: `
                <pre class="diagram">MCP CLIENTS                                  ORACLE AUTONOMOUS AI DATABASE (19c / 26ai)
        ┌─────────────────────────┐                  ┌──────────────────────────────────────────┐
        │ Claude Desktop           │                  │ 🔌 MCP Server endpoint                    │
        │ OCI AI Agents            │   MCP over       │    Multi-tenant, Oracle-managed,          │
        │ VS Code + Cline          │   HTTPS          │    exposto por OCID do banco               │
        │ Apps customizados        │ ───────────────▶ │                                            │
        │ (LangChain, OpenAI       │  (streamable-    │ ┌────────────────────────────────────────┐ │
        │  Agents SDK, etc.)       │   http)          │ │ Select AI Agent tools (via MCP)         │ │
        └─────────────────────────┘                  │ │  NL2SQL  |  RAG  |  Custom PL/SQL       │ │
                                                      │ └────────────────────────────────────────┘ │
                                                      └──────────────────────────────────────────┘</pre>
                <pre><code>Endpoint: https://dataaccess.adb.&lt;region&gt;.oraclecloudapps.com/adb/mcp/v1/databases/&lt;database-ocid&gt;</code></pre>
                <p>O cliente de IA se autentica com um usuário e senha do banco de dados. Os roles, ACLs e políticas VPD do usuário decidem quais tools e linhas a IA pode ver.</p>
                <p>MCP CLIENTS são qualquer coisa que fale o protocolo MCP. O cliente conversa com um único endpoint HTTPS — essa é toda a superfície de transporte. Streamable-http é o modo de transporte MCP que discutimos no módulo fundamental de MCP.</p>
                <p>Duas coisas acontecem dentro do banco. Primeiro — o endpoint do MCP Server, na caixa interna de borda teal. Essa é a peça nova. Ele é multi-tenant, ou seja, o mesmo serviço gerenciado pela Oracle atende muitas instâncias de ADB, e cada instância recebe sua própria URL, definida a partir do seu OCID. É gerenciado pela Oracle — eles cuidam de uptime, patching e escalonamento.</p>
                <p>Segundo — as tools do Select AI Agent, na caixa interna de borda roxa. Select AI Agent é o framework que você já usa para definir tools de banco de dados. O MCP Server não inventa um novo formato de tool — ele simplesmente expõe as tools do Select AI Agent que você já definiu. Então, se você criar três tools hoje, essas três tools instantaneamente se tornam tools MCP chamáveis.</p>
                <p>NL2SQL é o caso de uso principal — linguagem natural para SQL usando um AI profile, o truque que evita a descoberta de schema. RAG permite que a IA busque sobre dados que você indexou. Custom PL/SQL é a válvula de escape — qualquer coisa que você escrever como função PL/SQL pode ser registrada como tool MCP.</p>
                <p><code>&lt;region&gt;</code> é sua home region, como <code>us-chicago-1</code>. <code>&lt;database-ocid&gt;</code> identifica de forma única uma instância do Autonomous AI Database. Se você tem dez instâncias de ADB, você tem dez endpoints MCP diferentes.</p>
                <p>Por fim, o callout de autenticação: esse é o mesmo ponto de segurança do slide anterior, reafirmado. O cliente de IA usa credenciais normais do banco de dados. Não existe um conceito separado de "usuário MCP". O que quer que o usuário tenha permissão para fazer no banco é exatamente o que a IA tem permissão para fazer através do MCP Server. RBAC, ACLs e VPD se aplicam sem qualquer alteração. É isso que as pessoas querem dizer quando afirmam que "o banco de dados é a fronteira de segurança".</p>
                <div class="callout warning">🔒 <strong>Insight-chave:</strong> não existe autenticação separada para MCP. O caller autentica com usuário/senha do banco, e tudo o que essa identidade pode fazer no banco é exatamente tudo o que ela pode fazer via MCP — nem mais, nem menos.</div>
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-33/04-how-it-works-arquitetura.png" alt="Print: How It Works — Architecture">
                </details>
                <details class="slide-print">
                  <summary>📷 Ver print original (continuação)</summary>
                  <img data-bucket-src="modulo-07/licao-33/05-how-it-works-continuacao.png" alt="Print: How It Works — Architecture — continuação">
                </details>
              `
            },
            {
              heading: "O Que Você Aprendeu — Recap do Módulo 7",
              kicker: "Fechamento do módulo",
              body: `
                <p class="lead">Vamos recapitular tudo o que cobrimos neste módulo.</p>
                <ul class="property-list">
                  <li><strong>1. Agentic AI for Database</strong> → Combina AI Vector Search, Agent Factory, Select AI Agent, MCP Server nativo e mais. A Oracle reúne múltiplos blocos de IA numa única plataforma, reduzindo a complexidade de integração. O banco de dados deixa de ser só um repositório de dados — vira a fundação de aplicações agênticas inteligentes.</li>
                  <li><strong>2. Oracle AI Vector Search</strong> → Entrega busca semântica diretamente dentro do Oracle Database. Permite que aplicações recuperem informação por significado e contexto, não só por palavras-chave. Manter vetores e dados corporativos no mesmo banco simplifica a arquitetura e melhora a performance.</li>
                  <li><strong>3. Agent Factory</strong> → Plataforma no-code para construir e implantar AI agents. Usuários de negócio e desenvolvedores criam agentes sem precisar de expertise profunda em IA ou programação. A plataforma acelera prototipagem e deploy por meio de configuração visual e ferramentas embutidas.</li>
                  <li><strong>4. Select AI Agent</strong> → Permite que agentes autônomos operem diretamente dentro do Oracle Database. Essa abordagem nativa do banco melhora segurança, governança e eficiência operacional.</li>
                  <li><strong>5. Autonomous MCP Server</strong> → Permite que agentes descubram e invoquem tools apoiadas no banco de dados usando um protocolo padronizado. Ao embutir MCP no Autonomous AI Database, a Oracle simplifica a integração com frameworks de agentes externos.</li>
                </ul>
                <div class="callout tip">🏔️ <strong>Takeaway final:</strong> a estratégia Agentic AI for Database da Oracle embute inteligência diretamente na camada de dados através de vector search, agents e tools habilitadas por MCP. Juntas, essas capacidades tornam mais fácil construir aplicações de IA seguras, escaláveis e prontas para produção sobre o Oracle Database.</div>
                <details class="slide-print">
                  <summary>📷 Ver print original</summary>
                  <img data-bucket-src="modulo-07/licao-33/06-what-youve-learned-recap.png" alt="Print: What You've Learned — recap do módulo">
                </details>
              `
            }
          ]
        },
        {
          id: "quiz-modulo-07",
          tipo: "quiz",
          titulo: "Quiz de Prática — Módulo 7",
          meta: "≥ 80% (8 de 10)",
          perguntas: [
            {
              pergunta: "Quais são os 4 pilares de capacidades agênticas do Oracle AI Database?",
              opcoes: [
                "Oracle Forms, Reports, Discoverer e Business Intelligence",
                "Oracle AI Vector Search, Private Agent Factory, Select AI Agent e o Autonomous AI Database MCP Server",
                "OLTP, OLAP, Backup e Recovery",
                "Storage, Compute, Network e Identity"
              ],
              correta: 1,
              explicacao: "Os quatro pilares são: busca vetorial nativa (Vector Search), uma plataforma no-code para criar agentes (Agent Factory), um framework de agentes autônomos que vive dentro do banco (Select AI Agent), e um servidor MCP nativo (MCP Server)."
            },
            {
              pergunta: "Por que 'canine' não encontra documentos sobre 'dog' numa busca tradicional por palavra-chave?",
              opcoes: [
                "Porque o banco de dados está corrompido",
                "Porque a busca por palavra-chave faz correspondência exata de texto, sem entender significado",
                "Porque 'canine' é uma palavra reservada do SQL",
                "Porque faltou criar um índice B-tree"
              ],
              correta: 1,
              explicacao: "Busca por palavra-chave (ex: LIKE '%canine%') depende de correspondência exata de texto — não entende que 'canine' e 'dog' têm o mesmo significado. A busca vetorial/semântica resolve isso comparando embeddings."
            },
            {
              pergunta: "O que é um embedding?",
              opcoes: [
                "Um índice B-tree tradicional do Oracle",
                "Um vetor criado por uma rede neural que captura o significado semântico de um dado de entrada",
                "Uma cópia de backup dos dados",
                "Um tipo de trigger de banco de dados"
              ],
              correta: 1,
              explicacao: "Um embedding é a saída de um modelo de embedding (rede neural) — uma lista de números (vetor) que representa o significado do texto, imagem, áudio ou vídeo de entrada."
            },
            {
              pergunta: "Qual função SQL o Oracle AI Vector Search usa para calcular a proximidade entre dois vetores?",
              opcoes: ["VECTOR_DISTANCE()", "SIMILARITY_SCORE()", "COSINE_MATCH()", "EMBED_COMPARE()"],
              correta: 0,
              explicacao: "VECTOR_DISTANCE(embedding, query_vec, COSINE) é a função nativa do Oracle AI Database para calcular a distância/similaridade entre vetores, usável diretamente em ORDER BY."
            },
            {
              pergunta: "Qual é a vantagem de combinar VECTOR_DISTANCE com uma cláusula WHERE relacional (ex: WHERE price < 100) na mesma query?",
              opcoes: [
                "Não há vantagem, é apenas sintaxe alternativa",
                "Permite filtrar por critérios relacionais E ranquear por similaridade semântica em uma única query SQL, sem precisar de um banco vetorial separado",
                "Isso desabilita a busca vetorial",
                "É necessário apenas para tabelas particionadas"
              ],
              correta: 1,
              explicacao: "Essa é a proposta central do Oracle AI Vector Search: vetores e dados relacionais convivem na mesma tabela, permitindo filtrar (WHERE) e ranquear por significado (ORDER BY VECTOR_DISTANCE) numa única consulta SQL — algo que bancos vetoriais standalone normalmente não fazem nativamente."
            },
            {
              pergunta: "Quais são os dois agentes pré-construídos que já vêm prontos no Agent Factory?",
              opcoes: [
                "Email Agent e Calendar Agent",
                "Backup Agent e Restore Agent",
                "Knowledge Agent e Data Analysis Agent",
                "Security Agent e Audit Agent"
              ],
              correta: 2,
              explicacao: "O Knowledge Agent faz busca semântica sobre documentos empresariais com respostas rastreáveis; o Data Analysis Agent converte linguagem natural em SQL com auto-visualização — ambos disponíveis prontos para uso, antes de qualquer construção customizada."
            },
            {
              pergunta: "O que diferencia o Select AI Agent dos frameworks de agente tradicionais como LangChain?",
              opcoes: [
                "Select AI Agent é mais lento",
                "Select AI Agent não suporta tools",
                "Select AI Agent vive DENTRO do banco de dados (definido em PL/SQL), em vez de viver no código da aplicação e acessar o banco de fora para dentro",
                "Select AI Agent só funciona com Oracle Cloud, nunca on-premises"
              ],
              correta: 2,
              explicacao: "O insight-chave é que o agente é um 'cidadão do banco de dados' — orquestrado via PL/SQL (ex: DBMS_CLOUD_AI_AGENT), o que reduz movimentação de dados e reaproveita os controles de segurança nativos do Oracle (RBAC, VPD, auditoria)."
            },
            {
              pergunta: "Quais são as 3 categorias de tools que um Select AI Agent pode combinar num mesmo workflow?",
              opcoes: [
                "Java, C e Python",
                "Built-in (RAG/NL2SQL), Custom PL/SQL e External REST",
                "Síncronas, assíncronas e em lote",
                "Grátis, pagas e premium"
              ],
              correta: 1,
              explicacao: "Built-in cobre RAG e NL2SQL nativos; Custom PL/SQL encapsula stored procedures já existentes; External REST alcança serviços externos (web search, email, Slack, qualquer API HTTP) — os três podem ser misturados num único workflow do agente."
            },
            {
              pergunta: "Por que o Autonomous AI Database MCP Server evita a 'descoberta de schema a cada query', diferente de um MCP Server de banco de dados genérico de terceiros?",
              opcoes: [
                "Porque ele armazena cache de todas as queries anteriores",
                "Porque as tools do Select AI Agent usam um AI profile que já conhece o schema, pulando as idas e vindas de descoberta antes do NL2SQL",
                "Porque ele não suporta NL2SQL",
                "Porque ele roda em um servidor mais rápido"
              ],
              correta: 1,
              explicacao: "Um MCP Server genérico de terceiros precisa perguntar ao banco quais schemas/tabelas existem antes de montar o SQL (múltiplas chamadas de LLM). O MCP Server nativo do Oracle usa tools do Select AI Agent já configuradas com um AI profile que conhece o schema — pulando essa etapa."
            },
            {
              pergunta: "Como um cliente MCP se autentica no Autonomous AI Database MCP Server, e o que isso implica para segurança?",
              opcoes: [
                "Com uma API key genérica sem relação com o banco — a segurança é gerenciada externamente",
                "Com usuário e senha normais do banco de dados — RBAC, ACLs e VPD do banco se aplicam automaticamente, sem código de autorização customizado",
                "Não há autenticação — o servidor é público",
                "Com um token OAuth emitido por um servidor de terceiros"
              ],
              correta: 1,
              explicacao: "Não existe um conceito separado de 'usuário MCP' — o cliente autentica com credenciais normais do banco, e tudo que essa identidade pode fazer no banco é exatamente o que pode fazer via MCP. O banco de dados É a fronteira de segurança."
            }
          ]
        }
      ]
    },
    {
      id: "modulo-08",
      numero: 8,
      titulo: "Prepare for Oracle Agentic AI Certification",
      duracao: "Em breve",
      itens: []
    },
    {
      id: "modulo-09",
      numero: 9,
      titulo: "Practice Exam: Oracle Agentic AI Associate Certification",
      duracao: "Em breve",
      itens: []
    },
    {
      id: "modulo-10",
      numero: 10,
      titulo: "Exam Topics: Agentic AI Foundations Associate",
      duracao: "Em breve",
      itens: []
    }
  ]
};
