// App de navegação do plano de estudo

// Resolve <img data-bucket-src="modulo-02/licao-03/xxx.png"> pra uma URL do
// bucket OCI. BUCKET_PAR_BASE vem de js/bucket-config.local.js (arquivo
// local, gitignored — nunca commitado, ver nota no .gitignore). Se esse
// arquivo não existir (ex: clone novo do repo público), a imagem
// simplesmente não carrega — o resto da página funciona normalmente.
function resolveBucketImages(container) {
  if (typeof BUCKET_PAR_BASE === "undefined") return;
  container.querySelectorAll("img[data-bucket-src]").forEach((img) => {
    const path = img.getAttribute("data-bucket-src");
    const encodedPath = path.split("/").map(encodeURIComponent).join("/");
    img.src = BUCKET_PAR_BASE + "webapp-assets/" + encodedPath;
  });
}

const state = {
  modulo: null,
  item: null,
  slideIndex: 0,
  viewMode: "slides" // "slides" | "doc"
};

const els = {
  navTree: document.getElementById("nav-tree"),
  breadcrumb: document.getElementById("breadcrumb"),
  welcome: document.getElementById("welcome"),
  welcomeCards: document.getElementById("welcomeCards"),
  slideView: document.getElementById("slideView"),
  slideStage: document.getElementById("slideStage"),
  slideDots: document.getElementById("slideDots"),
  prevBtn: document.getElementById("prevBtn"),
  nextBtn: document.getElementById("nextBtn"),
  docView: document.getElementById("docView"),
  quizView: document.getElementById("quizView"),
  viewSlides: document.getElementById("viewSlides"),
  viewDoc: document.getElementById("viewDoc"),
  sidebar: document.getElementById("sidebar"),
  sidebarToggle: document.getElementById("sidebarToggle"),
  overlay: document.getElementById("overlay"),
  navSearch: document.getElementById("navSearch"),
  navSearchResults: document.getElementById("navSearchResults"),
  collapseAll: document.getElementById("collapseAll"),
  expandAll: document.getElementById("expandAll"),
  fontDecrease: document.getElementById("fontDecrease"),
  fontIncrease: document.getElementById("fontIncrease"),
  themeSelect: document.getElementById("themeSelect"),
  viewNotes: document.getElementById("viewNotes"),
  notesView: document.getElementById("notesView"),
  notesHint: document.getElementById("notesHint"),
  notesText: document.getElementById("notesText"),
  notesSave: document.getElementById("notesSave"),
  notesStatus: document.getElementById("notesStatus"),
  notesAllList: document.getElementById("notesAllList")
};

const ICONS = { licao: "📖", lab: "🧪", quiz: "📝" };

const COLLAPSE_KEY = "oracleAgenticCollapsedModules";

function getCollapsedSet() {
  try {
    return new Set(JSON.parse(localStorage.getItem(COLLAPSE_KEY) || "[]"));
  } catch (e) {
    return new Set();
  }
}

function saveCollapsedSet(set) {
  localStorage.setItem(COLLAPSE_KEY, JSON.stringify([...set]));
}

function buildNav() {
  els.navTree.innerHTML = "";
  const collapsed = getCollapsedSet();
  courseData.modulos.forEach((modulo) => {
    const wrap = document.createElement("div");
    wrap.className = "nav-modulo" + (collapsed.has(modulo.id) ? " collapsed" : "");
    wrap.dataset.moduloId = modulo.id;

    const title = document.createElement("div");
    title.className = "nav-modulo-title";
    title.innerHTML = `<span class="nav-modulo-chevron">▾</span><span>📦 Módulo ${modulo.numero} — ${modulo.titulo}</span><span class="nav-modulo-meta">${modulo.duracao}</span>`;
    title.addEventListener("click", () => {
      wrap.classList.toggle("collapsed");
      const c = getCollapsedSet();
      if (wrap.classList.contains("collapsed")) c.add(modulo.id);
      else c.delete(modulo.id);
      saveCollapsedSet(c);
    });
    wrap.appendChild(title);

    const list = document.createElement("ul");
    list.className = "nav-items";
    modulo.itens.forEach((item) => {
      const li = document.createElement("li");
      li.className = "nav-item";
      li.dataset.moduloId = modulo.id;
      li.dataset.itemId = item.id;
      const badge = item.duracao || item.meta || "";
      li.innerHTML = `<span class="icon">${ICONS[item.tipo] || "•"}</span><span>${item.titulo}</span><span class="badge">${badge}</span>`;
      li.addEventListener("click", () => selectItem(modulo.id, item.id));
      list.appendChild(li);
    });
    wrap.appendChild(list);
    els.navTree.appendChild(wrap);
  });
}

els.collapseAll.addEventListener("click", () => {
  const all = new Set(courseData.modulos.map((m) => m.id));
  saveCollapsedSet(all);
  buildNav();
});
els.expandAll.addEventListener("click", () => {
  saveCollapsedSet(new Set());
  buildNav();
});

function buildWelcomeCards() {
  els.welcomeCards.innerHTML = "";
  courseData.modulos.forEach((modulo) => {
    modulo.itens.forEach((item) => {
      const card = document.createElement("div");
      card.className = "welcome-card";
      card.innerHTML = `<h3>${ICONS[item.tipo]} ${item.titulo}</h3><p>${item.duracao || item.meta || ""}</p>`;
      card.style.cursor = "pointer";
      card.addEventListener("click", () => selectItem(modulo.id, item.id));
      els.welcomeCards.appendChild(card);
    });
  });
}

function selectItem(moduloId, itemId, slideIndex) {
  const modulo = courseData.modulos.find((m) => m.id === moduloId);
  const item = modulo.itens.find((i) => i.id === itemId);
  state.modulo = modulo;
  state.item = item;
  state.slideIndex = slideIndex || 0;

  // Garante que o módulo do item selecionado esteja expandido (útil ao vir da busca)
  const collapsed = getCollapsedSet();
  if (collapsed.has(moduloId)) {
    collapsed.delete(moduloId);
    saveCollapsedSet(collapsed);
    buildNav();
  }

  document.querySelectorAll(".nav-item").forEach((el) => {
    el.classList.toggle("active", el.dataset.itemId === itemId);
  });

  els.welcome.classList.add("hidden");
  els.breadcrumb.innerHTML = `Módulo ${modulo.numero} — ${modulo.titulo} <strong>/ ${item.titulo}</strong>`;

  els.navSearchResults.classList.add("hidden");
  els.navSearch.value = "";
  closeSidebarOnMobile();
  document.querySelector(".view-toggle").classList.remove("hidden");
  els.viewSlides.classList.toggle("hidden", item.tipo === "quiz");
  els.viewDoc.classList.toggle("hidden", item.tipo === "quiz");

  if (item.tipo === "quiz") {
    renderQuiz(item);
    showView("quiz");
  } else if (state.viewMode === "slides") {
    renderSlides(item);
    showView("slides");
  } else {
    renderDoc(item);
    showView("doc");
  }
}

function showView(view) {
  els.slideView.classList.toggle("hidden", view !== "slides");
  els.docView.classList.toggle("hidden", view !== "doc");
  els.quizView.classList.toggle("hidden", view !== "quiz");
  els.notesView.classList.toggle("hidden", view !== "notes");
  els.viewSlides.classList.toggle("active", view === "slides");
  els.viewDoc.classList.toggle("active", view === "doc");
  els.viewNotes.classList.toggle("active", view === "notes");
}

/* ---------- Slide view ---------- */

function renderSlides(item) {
  renderSlide();
  renderDots(item);
}

function renderSlide() {
  const item = state.item;
  const slide = item.slides[state.slideIndex];
  els.slideStage.innerHTML = `
    ${slide.kicker ? `<div class="slide-kicker">${slide.kicker}</div>` : ""}
    <h2>${slide.heading}</h2>
    <div class="slide-body">${slide.body}</div>
  `;
  resolveBucketImages(els.slideStage);
  els.prevBtn.disabled = state.slideIndex === 0;
  els.nextBtn.disabled = state.slideIndex === item.slides.length - 1;
  els.nextBtn.textContent = state.slideIndex === item.slides.length - 1 ? "Fim ✓" : "Próximo →";
  updateDots();
}

function renderDots(item) {
  els.slideDots.innerHTML = "";
  item.slides.forEach((_, i) => {
    const dot = document.createElement("span");
    dot.className = "dot";
    dot.addEventListener("click", () => {
      state.slideIndex = i;
      renderSlide();
    });
    els.slideDots.appendChild(dot);
  });
  updateDots();
}

function updateDots() {
  [...els.slideDots.children].forEach((d, i) => d.classList.toggle("active", i === state.slideIndex));
}

els.prevBtn.addEventListener("click", () => {
  if (state.slideIndex > 0) {
    state.slideIndex--;
    renderSlide();
  }
});
els.nextBtn.addEventListener("click", () => {
  if (state.slideIndex < state.item.slides.length - 1) {
    state.slideIndex++;
    renderSlide();
  }
});

document.addEventListener("keydown", (e) => {
  if (els.slideView.classList.contains("hidden")) return;
  if (e.key === "ArrowRight") els.nextBtn.click();
  if (e.key === "ArrowLeft") els.prevBtn.click();
});

/* ---------- Document view ---------- */

function renderDoc(item) {
  els.docView.innerHTML = item.slides
    .map((s) => `<h2>${s.heading}</h2><div>${s.body}</div>`)
    .join("");
  resolveBucketImages(els.docView);
}

els.viewSlides.addEventListener("click", () => {
  state.viewMode = "slides";
  if (state.item && state.item.tipo !== "quiz") {
    renderSlides(state.item);
    showView("slides");
  }
});
els.viewDoc.addEventListener("click", () => {
  state.viewMode = "doc";
  if (state.item && state.item.tipo !== "quiz") {
    renderDoc(state.item);
    showView("doc");
  }
});
els.viewNotes.addEventListener("click", () => {
  if (!state.item) return;
  renderNotesView();
  showView("notes");
});

/* ---------- Quiz view ---------- */

function renderQuiz(item) {
  const answers = new Array(item.perguntas.length).fill(null);

  function renderScore() {
    const answered = answers.filter((a) => a !== null).length;
    const correct = answers.filter((a, i) => a === item.perguntas[i].correta).length;
    const pct = answered ? Math.round((correct / answered) * 100) : 0;
    scoreEl.textContent = `Pontuação: ${correct}/${item.perguntas.length} respondidas corretamente (${answered}/${item.perguntas.length} respondidas) — ${pct}%`;
  }

  els.quizView.innerHTML = "";
  const header = document.createElement("div");
  header.innerHTML = `<h2>${item.titulo}</h2><p class="quiz-meta">Meta para aprovação: ${item.meta} · Clique em uma alternativa para ver o resultado na hora.</p>`;
  els.quizView.appendChild(header);

  const scoreEl = document.createElement("div");
  scoreEl.className = "quiz-score";
  els.quizView.appendChild(scoreEl);

  item.perguntas.forEach((q, qi) => {
    const box = document.createElement("div");
    box.className = "quiz-question";
    box.innerHTML = `<h3>Q${qi + 1}. ${q.pergunta}</h3>`;
    const ul = document.createElement("ul");
    ul.className = "quiz-options";
    q.opcoes.forEach((opt, oi) => {
      const li = document.createElement("li");
      li.className = "quiz-option";
      li.textContent = opt;
      li.addEventListener("click", () => {
        if (answers[qi] !== null) return;
        answers[qi] = oi;
        [...ul.children].forEach((c, ci) => {
          if (ci === q.correta) c.classList.add("correct");
          else if (ci === oi) c.classList.add("incorrect");
        });
        explain.classList.add("show");
        renderScore();
      });
      ul.appendChild(li);
    });
    box.appendChild(ul);
    const explain = document.createElement("div");
    explain.className = "quiz-explain";
    explain.innerHTML = `<strong>Explicação:</strong> ${q.explicacao}`;
    box.appendChild(explain);
    els.quizView.appendChild(box);
  });

  renderScore();
}

/* ---------- Sidebar mobile ---------- */

els.sidebarToggle.addEventListener("click", () => {
  els.sidebar.classList.toggle("open");
  els.overlay.classList.toggle("show");
});
els.overlay.addEventListener("click", closeSidebarOnMobile);
function closeSidebarOnMobile() {
  els.sidebar.classList.remove("open");
  els.overlay.classList.remove("show");
}

/* ---------- Leitura: tamanho de fonte e tema ---------- */

const FONT_KEY = "oracleAgenticFontScale";
const THEME_KEY = "oracleAgenticTheme";
const FONT_MIN = 0.8;
const FONT_MAX = 1.6;
const FONT_STEP = 0.1;

function getFontScale() {
  const v = parseFloat(localStorage.getItem(FONT_KEY));
  return Number.isFinite(v) ? v : 1;
}
function setFontScale(v) {
  const clamped = Math.min(FONT_MAX, Math.max(FONT_MIN, v));
  document.documentElement.style.setProperty("--content-font-scale", clamped);
  localStorage.setItem(FONT_KEY, clamped);
}
els.fontDecrease.addEventListener("click", () => setFontScale(getFontScale() - FONT_STEP));
els.fontIncrease.addEventListener("click", () => setFontScale(getFontScale() + FONT_STEP));

function applyTheme(theme) {
  document.body.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
  els.themeSelect.value = theme;
}
els.themeSelect.addEventListener("change", (e) => applyTheme(e.target.value));

(function initReadingPrefs() {
  setFontScale(getFontScale());
  applyTheme(localStorage.getItem(THEME_KEY) || "dark");
})();

/* ---------- Busca no conteúdo do curso ---------- */

function stripHtml(html) {
  const tmp = document.createElement("div");
  tmp.innerHTML = html;
  return (tmp.textContent || "").replace(/\s+/g, " ").trim();
}

function buildSearchIndex() {
  const index = [];
  courseData.modulos.forEach((modulo) => {
    modulo.itens.forEach((item) => {
      if (item.tipo === "quiz") {
        item.perguntas.forEach((q, qi) => {
          index.push({
            moduloId: modulo.id, itemId: item.id, slideIndex: 0,
            path: `Módulo ${modulo.numero} / ${item.titulo}`,
            text: `${q.pergunta} ${q.opcoes.join(" ")} ${q.explicacao}`
          });
        });
      } else {
        item.slides.forEach((s, si) => {
          index.push({
            moduloId: modulo.id, itemId: item.id, slideIndex: si,
            path: `Módulo ${modulo.numero} / ${item.titulo}`,
            text: `${s.heading} ${s.kicker || ""} ${stripHtml(s.body)}`
          });
        });
      }
    });
  });
  return index;
}

let searchIndex = null;

function highlight(text, term) {
  const idx = text.toLowerCase().indexOf(term.toLowerCase());
  if (idx === -1) return text.slice(0, 120);
  const start = Math.max(0, idx - 40);
  const end = Math.min(text.length, idx + term.length + 60);
  const before = (start > 0 ? "…" : "") + text.slice(start, idx);
  const match = text.slice(idx, idx + term.length);
  const after = text.slice(idx + term.length, end) + (end < text.length ? "…" : "");
  return `${before}<mark>${match}</mark>${after}`;
}

function runSearch(term) {
  if (!searchIndex) searchIndex = buildSearchIndex();
  els.navSearchResults.innerHTML = "";
  if (!term || term.trim().length < 2) {
    els.navSearchResults.classList.add("hidden");
    return;
  }
  const t = term.trim();
  const matches = searchIndex.filter((entry) => entry.text.toLowerCase().includes(t.toLowerCase())).slice(0, 15);

  if (matches.length === 0) {
    els.navSearchResults.innerHTML = `<div class="nav-search-empty">Nenhum resultado para "${term}"</div>`;
  } else {
    matches.forEach((m) => {
      const div = document.createElement("div");
      div.className = "nav-search-result";
      div.innerHTML = `<span class="result-path">${m.path}</span><span class="result-snippet">${highlight(m.text, t)}</span>`;
      div.addEventListener("click", () => selectItem(m.moduloId, m.itemId, m.slideIndex));
      els.navSearchResults.appendChild(div);
    });
  }
  els.navSearchResults.classList.remove("hidden");
}

let searchDebounce = null;
els.navSearch.addEventListener("input", (e) => {
  clearTimeout(searchDebounce);
  const value = e.target.value;
  searchDebounce = setTimeout(() => runSearch(value), 150);
});
document.addEventListener("click", (e) => {
  if (!e.target.closest(".nav-search")) els.navSearchResults.classList.add("hidden");
});

/* ---------- Anotações (persistidas no Autonomous Database via /api/notes) ---------- */

let allNotesCache = null;

async function fetchAllNotes(force) {
  if (allNotesCache && !force) return allNotesCache;
  try {
    const res = await fetch("api/notes");
    const data = await res.json();
    allNotesCache = data.ok ? data.notes : [];
  } catch (e) {
    allNotesCache = [];
  }
  return allNotesCache;
}

function noteKeyFor(moduloId, itemId) {
  return `${moduloId}::${itemId}`;
}

async function renderNotesView() {
  const modulo = state.modulo;
  const item = state.item;
  els.notesHint.textContent = `Anotação para: Módulo ${modulo.numero} — ${modulo.titulo} / ${item.titulo}`;
  els.notesStatus.textContent = "";
  els.notesText.value = "Carregando...";

  const notes = await fetchAllNotes();
  const existing = notes.find((n) => n.modulo_id === modulo.id && n.item_id === item.id);
  els.notesText.value = existing ? existing.note_text : "";

  renderAllNotesList(notes);
}

function renderAllNotesList(notes) {
  els.notesAllList.innerHTML = "";
  if (!notes.length) {
    els.notesAllList.innerHTML = `<p class="notes-empty">Você ainda não escreveu nenhuma anotação. Escreva acima e clique em "Salvar no banco".</p>`;
    return;
  }
  notes.forEach((n) => {
    const card = document.createElement("div");
    card.className = "note-card";
    const when = n.updated_at ? new Date(n.updated_at).toLocaleString("pt-BR") : "";
    const preview = (n.note_text || "").slice(0, 160);
    card.innerHTML = `
      <div class="note-card-title">${n.item_titulo || n.item_id}</div>
      <div class="note-card-meta">${when}</div>
      <div class="note-card-preview">${preview}${(n.note_text || "").length > 160 ? "…" : ""}</div>
    `;
    card.addEventListener("click", () => selectItem(n.modulo_id, n.item_id));
    els.notesAllList.appendChild(card);
  });
}

els.notesSave.addEventListener("click", async () => {
  const modulo = state.modulo;
  const item = state.item;
  els.notesStatus.textContent = "Salvando...";
  els.notesStatus.classList.remove("error");
  try {
    const res = await fetch("api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        modulo_id: modulo.id,
        item_id: item.id,
        item_titulo: item.titulo,
        note_text: els.notesText.value
      })
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || "erro desconhecido");
    els.notesStatus.textContent = "💾 Salvo no Autonomous Database!";
    await fetchAllNotes(true);
    renderAllNotesList(allNotesCache);
  } catch (e) {
    els.notesStatus.textContent = `❌ Não consegui salvar: ${e.message}`;
    els.notesStatus.classList.add("error");
  }
});

/* ---------- Init ---------- */

buildNav();
buildWelcomeCards();
document.querySelector(".view-toggle").classList.add("hidden");
