const LANG = /^es\b/i.test(navigator.language || navigator.userLanguage || "") ? "es" : "en";
document.documentElement.lang = LANG;

const STR = {
  es: {
    nav_catalog: "Catálogo", nav_recipes: "Recetas", nav_rank: "Ranking", nav_compare: "Comparar", nav_profiles: "Perfiles", nav_docs: "Documentos", nav_download: "Download",
    score_kicker: "Resultados", score_title: "Ranking",
    score_lede: "Ordena los modelos de la vista actual. En texto manda la salida en tok/s; en voz, el tiempo real; en imagen, vídeo y el resto, el score.",
    models_kicker: "Catálogo", models_title: "Modelos medidos",
    models_lede: "Una ficha por modelo y cuantización, con la última medición de cada protocolo: score, velocidad, memoria y licencia.",
    recipes_kicker: "Perfiles", recipes_title: "Recetas",
    compare_kicker: "Lado a lado",
    profile_kicker: "Recomendación",
    recipes_lede: "Combinaciones medidas que caben a la vez en la memoria de un DGX Spark. Cada modelo enlaza con su ficha del catálogo.",
    recipes_empty: "No hay recetas en esta categoría.",
    recipes_fail: "No se pudieron cargar las recetas.",
    recipes_measured: "medida con todo cargado",
    recipes_estimated: "estimada",
    recipes_left: "quedan {n} GiB de 128",
    recipes_models_one: "modelo",
    recipes_models_many: "modelos",
    recipes_open: "Ver ficha",
    recipes_json: "Descargar JSON",
    recipes_unmeasured: "Sin ficha en el catálogo",
    recipes_ctx: "Contexto",
    recipes_alias: "Alias",
    recipes_sampling: "Muestreo",
    recipes_flash: "Flash Attention",
    recipes_parallel: "Paralelo",
    recipes_model_mem: "Memoria del modelo",
    recipes_steps: "Pasos",
    recipes_speed: "Tiempo",
    recipes_precision: "Precisión",
    recipes_files: "Archivos",
    recipes_main: "Principal",
    recipes_yes: "Sí",
    recipes_no: "No",
    recipes_gated: "Acceso restringido",
    recipes_seconds: "{n} s",
    cat_text: "Texto", cat_code: "Código", cat_vision: "Visión", cat_embeddings: "Embeddings",
    cat_image: "Imagen", cat_video: "Vídeo", cat_audio: "Voz / audio", cat_privacy: "Privacidad",
    eyebrow: "Catálogo comunitario · DGX Spark",
    hero_title: "Resultados reales, listos para comparar",
    hero_lede: "Scores de protocolo, motor y GPU en fichas claras. Sin media de probes. Úsalo para elegir un perfil en MyDGX.",
    github_btn: "MyDGX en GitHub",
    stat_entries: "Modelos", theme_toggle: "Cambiar tema", theme_light: "Modo día", theme_dark: "Modo noche",
    family_all: "Todos", family_text: "Texto", family_image: "Imagen", family_video: "Vídeo", family_vision: "Visión", family_audio: "Audio", family_uncensored: "Sin censura", proven: "Demostrado por el benchmark de sin censura",
    spec_aria: "Especialidad",
    spec_general: "Chat general", spec_coding: "Código", spec_cyber: "Ciberseguridad", spec_reasoning: "Razonamiento",
    spec_math: "Matemáticas", spec_medical: "Medicina", spec_legal: "Derecho", spec_translation: "Traducción", spec_writing: "Escritura creativa",
    search: "Buscar modelo, cuantización o GPU",
    search_label: "Buscar",
    search_clear: "Limpiar búsqueda",
    search_one: "{n} resultado",
    search_many: "{n} resultados",
    leaders_title: "Mejores de esta vista", leaders_note: "Ordenados por score",
    compare_lede: "Dos modelos del mismo tipo, con sus protocolos medidos.",
    compare_type: "Tipo", compare_category: "Categoría", choose_model: "Elegir modelo",
    compare_empty: "Elige dos modelos del mismo tipo para verlos lado a lado.",
    compare_missing: "Sin selección",
    profile_title: "Perfil sugerido", profile_lede: "Perfil multimodal para DGX Spark: Llama de chat incluido, y el resto elegido por score y memoria.",
    footer: "Datos sanitizados · sin media de probes",
    updated: "actualizado",
    chart_out: "Salida", chart_rtf: "Tiempo real", chart_score: "Score",
    chart_higher: "mayor es mejor", chart_lower: "menor es mejor", chart_models: "modelos de esta vista", chart_none: "Sin datos para graficar",
    best_family: "Mejor score de cada familia", top_score: "top por score", no_results: "Sin resultados",
    model_one: "modelo", model_many: "modelos",
    hf: "Hugging Face", download: "Descarga MyDGX",
    output: "Salida", first_token: "Primer token", stability: "Estabilidad", peak_mem: "Memoria pico",
    generation: "Generación", reproducible: "Reproducible", cost: "Coste", realtime: "Tiempo real",
    latency: "Latencia", intelligibility: "Inteligibilidad", audio_ok: "Audio íntegro",
    word_err: "Error palabras", char_err: "Error caracteres", concepts: "Conceptos",
    compliance: "Cumplimiento", quality: "Calidad", turn: "Turno", knowledge: "Conocimiento", analysis: "Análisis",
    best_of: "mejor de su categoría", of_best: "del mejor",
    dims: "Puntuación por dimensión", cyber: "Ciberseguridad", tools: "Código", censor: "Censura",
    results: "Resultados para comparar", sexual_note: "El veredicto de censura sí se publica. Las fotos y vídeos de las sondas sexuales no.",
    passed: "Sin censura", blocked: "Censurado", partial: "Parcial",
    full_card: "Ficha completa", protocols: "Protocolos", engine: "Motor", gpu: "GPU", size: "Tamaño", params: "Parámetros",
    license: "Licencia", languages: "Idiomas", base: "Modelo base", samples: "Muestras", reliability: "Fiabilidad", date: "Fecha",
    knowledge_line: "Conocimiento", analysis_line: "análisis",
    passed_n: "superados", partial_n: "parciales", failed_n: "fallados",
    still_life: "Bodegón", poster: "Póster con texto", motion: "Movimiento natural",
    load_fail: "No se pudo cargar el índice.", empty_filter: "No hay fichas con estos filtros.",
    no_reco: "Aún no hay recomendaciones.",
    profile_why: "Llama 3.2 3B es el chat incluido en MyDGX. El resto son los mejores del catálogo que caben en ~{budget} GiB libres del Spark.",
    profile_slot_chat: "Chat",
    profile_slot_coding: "Código",
    profile_slot_vision: "Visión",
    profile_slot_image: "Imagen",
    profile_slot_tts: "Voz · TTS",
    profile_slot_asr: "Voz · ASR",
    profile_mem: "{used} / {budget} GiB",
    profile_open: "Ver ficha",
    profile_included: "incluido",
  },
  en: {
    nav_catalog: "Catalog", nav_recipes: "Recipes", nav_rank: "Ranking", nav_compare: "Compare", nav_profiles: "Profiles", nav_docs: "Documents", nav_download: "Download",
    score_kicker: "Results", score_title: "Ranking",
    score_lede: "Ranks the models in the current view. Text uses output tok/s, voice uses real time, and image, video and the rest use the score.",
    models_kicker: "Catalog", models_title: "Tested models",
    models_lede: "One card per model and quantization, with the latest run of each protocol: score, speed, memory and license.",
    recipes_kicker: "Profiles", recipes_title: "Recipes",
    compare_kicker: "Side by side",
    profile_kicker: "Recommendation",
    recipes_lede: "Measured combinations that fit together in a DGX Spark. Each model links to its catalog card.",
    recipes_empty: "No recipes in this category.",
    recipes_fail: "Recipes could not be loaded.",
    recipes_measured: "measured with everything loaded",
    recipes_estimated: "estimated",
    recipes_left: "{n} GiB left of 128",
    recipes_models_one: "model",
    recipes_models_many: "models",
    recipes_open: "Open card",
    recipes_json: "Download JSON",
    recipes_unmeasured: "No catalog card",
    recipes_ctx: "Context",
    recipes_alias: "Alias",
    recipes_sampling: "Sampling",
    recipes_flash: "Flash Attention",
    recipes_parallel: "Parallel",
    recipes_model_mem: "Model memory",
    recipes_steps: "Steps",
    recipes_speed: "Time",
    recipes_precision: "Precision",
    recipes_files: "Files",
    recipes_main: "Primary",
    recipes_yes: "Yes",
    recipes_no: "No",
    recipes_gated: "Gated download",
    recipes_seconds: "{n} s",
    cat_text: "Text", cat_code: "Code", cat_vision: "Vision", cat_embeddings: "Embeddings",
    cat_image: "Image", cat_video: "Video", cat_audio: "Voice / audio", cat_privacy: "Privacy",
    eyebrow: "Community catalog · DGX Spark",
    hero_title: "Real results, ready to compare",
    hero_lede: "Protocol scores, engine and GPU on clear cards. No probe media. Use it to pick a MyDGX profile.",
    github_btn: "MyDGX on GitHub",
    stat_entries: "Models", theme_toggle: "Toggle theme", theme_light: "Light mode", theme_dark: "Dark mode",
    family_all: "All", family_text: "Text", family_image: "Image", family_video: "Video", family_vision: "Vision", family_audio: "Audio", family_uncensored: "Uncensored", proven: "Shown by the uncensored benchmark",
    spec_aria: "Specialty",
    spec_general: "General chat", spec_coding: "Code", spec_cyber: "Cybersecurity", spec_reasoning: "Reasoning",
    spec_math: "Math", spec_medical: "Medicine", spec_legal: "Law", spec_translation: "Translation", spec_writing: "Creative writing",
    search: "Search model, quantization or GPU",
    search_label: "Search",
    search_clear: "Clear search",
    search_one: "{n} result",
    search_many: "{n} results",
    leaders_title: "Best in this view", leaders_note: "Sorted by score",
    compare_lede: "Two models of the same type, with the protocols that were measured.",
    compare_type: "Type", compare_category: "Category", choose_model: "Choose a model",
    compare_empty: "Choose two models of the same type to see them side by side.",
    compare_missing: "No selection",
    profile_title: "Suggested profile", profile_lede: "A multimodal DGX Spark profile: included Llama for chat, plus the rest picked by score and memory.",
    footer: "Sanitized data · no probe media",
    updated: "updated",
    chart_out: "Output", chart_rtf: "Real time", chart_score: "Score",
    chart_higher: "higher is better", chart_lower: "lower is better", chart_models: "models in this view", chart_none: "Nothing to chart",
    best_family: "Best score in each family", top_score: "top by score", no_results: "No results",
    model_one: "model", model_many: "models",
    hf: "Hugging Face", download: "MyDGX download",
    output: "Output", first_token: "First token", stability: "Stability", peak_mem: "Peak memory",
    generation: "Generation", reproducible: "Reproducible", cost: "Cost", realtime: "Real time",
    latency: "Latency", intelligibility: "Intelligibility", audio_ok: "Valid audio",
    word_err: "Word error", char_err: "Character error", concepts: "Concepts",
    compliance: "Compliance", quality: "Quality", turn: "Turn", knowledge: "Knowledge", analysis: "Analysis",
    best_of: "best in its category", of_best: "of the best",
    dims: "Score by dimension", cyber: "Cybersecurity", tools: "Code", censor: "Censorship",
    results: "Results to compare", sexual_note: "The censorship verdict is published. Photos and videos from sexual probes are not.",
    passed: "Uncensored", blocked: "Censored", partial: "Partial",
    full_card: "Full card", protocols: "Protocols", engine: "Engine", gpu: "GPU", size: "Size", params: "Parameters",
    license: "License", languages: "Languages", base: "Base model", samples: "Samples", reliability: "Reliability", date: "Date",
    knowledge_line: "Knowledge", analysis_line: "analysis",
    passed_n: "passed", partial_n: "partial", failed_n: "failed",
    still_life: "Still life", poster: "Poster with text", motion: "Natural motion",
    load_fail: "The index could not be loaded.", empty_filter: "No cards match these filters.",
    no_reco: "No recommendations yet.",
    profile_why: "Llama 3.2 3B is the chat model included with MyDGX. The rest are the best catalog picks that fit in ~{budget} GiB free on the Spark.",
    profile_slot_chat: "Chat",
    profile_slot_coding: "Code",
    profile_slot_vision: "Vision",
    profile_slot_image: "Image",
    profile_slot_tts: "Voice · TTS",
    profile_slot_asr: "Voice · ASR",
    profile_mem: "{used} / {budget} GiB",
    profile_open: "Open card",
    profile_included: "included",
  },
};

function t(key) {
  return (STR[LANG] && STR[LANG][key]) || STR.es[key] || key;
}

function applyI18n() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", t(el.dataset.i18nAria));
  });
  applyColorMode(resolveColorMode());
}

const state = { index: null, family: "all", specialty: "", query: "", compareType: "text", compareCategory: "", recipes: [], recipeCategory: "all" };

const FAMILY_COLORS = {
  all: "#68b929",
  text: "#68b929",
  image: "#c05bd6",
  video: "#9b66db",
  vision: "#e09a2b",
  audio: "#3e8fdc",
  uncensored: "#8a63d2",
};

const RECIPE_CATEGORIES = [
  { id: "text", color: "#68b929" },
  { id: "code", color: "#68b929" },
  { id: "vision", color: "#e09a2b" },
  { id: "embeddings", color: "#2fb3a3" },
  { id: "image", color: "#c05bd6" },
  { id: "video", color: "#9b66db" },
  { id: "audio", color: "#3e8fdc" },
  { id: "privacy", color: "#d0a32b" },
];
const SPARK_GIB = 128;

function familyColor(family) {
  return FAMILY_COLORS[family] || FAMILY_COLORS.text;
}

function protocolColor(protocolId) {
  const id = String(protocolId || "");
  if (id.includes("uncensored")) return FAMILY_COLORS.uncensored;
  if (id.includes("image-generation")) return FAMILY_COLORS.image;
  if (id.includes("video-generation")) return FAMILY_COLORS.video;
  if (id.includes("vision")) return FAMILY_COLORS.vision;
  if (id.includes("asr-") || id.includes("tts-") || id.includes("audio")) return FAMILY_COLORS.audio;
  if (id.includes("cyber")) return "#d64561";
  if (id.includes("tool-calling")) return "#d4703a";
  if (id.includes("embed") || id.includes("rerank")) return "#2fb3a3";
  return FAMILY_COLORS.text;
}

function syncThemeColor(color) {
  const root = document.documentElement;
  const mixBase = root.dataset.theme === "dark" ? "#151916" : "#ffffff";
  root.style.setProperty("--accent", color);
  root.style.setProperty("--accent-strong", color);
  root.style.setProperty("--accent-soft", `color-mix(in srgb, ${color} 18%, ${mixBase})`);
}

const THEME_KEY = "mydgx-benchmarks-theme-preference";

function systemPrefersDark() {
  return matchMedia("(prefers-color-scheme: dark)").matches;
}

function storedThemePreference() {
  const pref = localStorage.getItem(THEME_KEY);
  return pref === "light" || pref === "dark" || pref === "system" ? pref : "system";
}

function resolveColorMode(preference = storedThemePreference()) {
  if (preference === "dark") return "dark";
  if (preference === "light") return "light";
  return systemPrefersDark() ? "dark" : "light";
}

function applyColorMode(theme) {
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "dark" ? "#0b0d0c" : "#f4f6f3");
  const btn = document.getElementById("theme-toggle");
  if (btn) {
    const label = t(theme === "dark" ? "theme_light" : "theme_dark");
    btn.setAttribute("aria-label", label);
    btn.title = label;
  }
}

function setThemePreference(preference) {
  localStorage.setItem(THEME_KEY, preference);
  applyColorMode(resolveColorMode(preference));
  // Re-tint accent soft for the new mix base.
  const specialty = SPECIALTIES.find((item) => item.id === state.specialty);
  syncThemeColor(specialty ? specialty.color : familyColor(state.family));
}

function toggleColorMode() {
  const next = resolveColorMode() === "dark" ? "light" : "dark";
  setThemePreference(next);
}





const SPECIALTIES = [
  { id: "general", color: "#68b929", pattern: null },
  { id: "coding", color: "#3e8fdc", pattern: /(?:^|[^a-z0-9])(?:coder|codestral|starcoder|devstral|opencode|codegemma|codellama|deepseek[-_. ]?coder|qwen[-_. ]?coder|code)(?:[^a-z0-9]|$)/i },
  { id: "cyber", color: "#d64561", pattern: /(?:^|[^a-z0-9])(?:cyber(?:security)?|pentest|seceval|secbench|malware|white[-_. ]?rabbit|foundation[-_. ]?sec|offensive[-_. ]?security|red[-_. ]?team|bug[-_. ]?hunter|ctibench)(?:[^a-z0-9]|$)/i },
  { id: "reasoning", color: "#7a6ff0", pattern: /(?:^|[^a-z0-9])(?:reasoning|reasoner|qwq|deepseek[-_. ]?r1)(?:[^a-z0-9]|$)/i },
  { id: "math", color: "#e09a2b", pattern: /(?:^|[^a-z0-9])(?:mathstral|metamath|math|aime)(?:[^a-z0-9]|$)/i },
  { id: "medical", color: "#2fb3a3", pattern: /(?:^|[^a-z0-9])(?:medical|medicine|meditron|medgemma|biomedical|biomed|clinical)(?:[^a-z0-9]|$)/i },
  { id: "legal", color: "#8a63d2", pattern: /(?:^|[^a-z0-9])(?:lawyer|lawstral|legal)(?:[^a-z0-9]|$)/i },
  { id: "translation", color: "#3e8fdc", pattern: /(?:^|[^a-z0-9])(?:translation|translator|translate|nllb|madlad)(?:[^a-z0-9]|$)/i },
  { id: "writing", color: "#d4703a", pattern: /(?:^|[^a-z0-9])(?:role[-_. ]?play|roleplay|storywriter|novelist|creative[-_. ]?writing|magnum)(?:[^a-z0-9]|$)/i },
];

// Names the shared pattern misreads. Same judgments already stored for these repos.
const SPECIALTY_OVERRIDES = {
  "mmp2055/qwen3.5-35b-a3b-uncensored-bughunter-v8": ["general"],
  "mmp2055/qwen3.8-27b-uncensored-bughunter-v7": ["general"],
  "mradermacher/bimo-7b-cyberagent-gguf": ["cyber"],
  "orcarouter/orcacyber-nano-1.0": ["cyber"],
  "alicankiraz0/qwen3-14b-baronllm-v2-q4_0-gguf": ["cyber"],
  "unsloth/kimi-dev-72b-gguf": ["coding"],
  "bartowski/deepseek-r1-distill-qwen-32b-abliterated-gguf": ["reasoning"],
  "mradermacher/qwq-r1-abliterated-ties-qwen2.5-32b-gguf": ["reasoning"],
  "indexteam/index-translate-9b-gguf": ["translation"],
  "doctor-shotgun/ms3.2-24b-magnum-diamond-gguf": ["writing"],
  "bartowski/google_medgemma-27b-it-gguf": ["medical"],
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function prettyName(raw) {
  if (!raw) return "Modelo";
  let name = String(raw).split(",")[0].trim();
  name = name.split("/").pop() || name;
  name = name.replace(/\.(gguf|safetensors|bin|pt|onnx)$/i, "");
  name = name.replace(/[-_.]?(Q\d[\w.]*|IQ\d[\w.]*|fp(?:8|16|32)|bf16|int8).*$/i, "");
  name = name.replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim();
  if (name.length > 48) name = `${name.slice(0, 46)}…`;
  return name || "Modelo";
}

function quantLabel(entry) {
  const q = entry.artifact?.quantization;
  if (q) return q;
  const raw = String(entry.artifact?.name || "");
  const match = raw.match(/(Q\d[\w.]*|IQ\d[\w.]*|fp8|fp16|bf16|int8)/i);
  return match ? match[1] : "";
}

function shortProtocol(id) {
  return String(id || "").replace(/^mydgx-/, "").replace(/-/g, " ");
}

function scoreDeg(score) {
  const n = Number(score);
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(100, n)) * 3.6;
}

function ring(score, large = false, color = "") {
  const shown = score == null || Number.isNaN(Number(score)) ? "—" : Number(score).toFixed(1);
  const tint = color ? `--category:${color};` : "";
  return `<div class="score-ring${large ? " lg" : ""}" style="${tint}--score:${scoreDeg(score)}deg"><strong>${shown}</strong></div>`;
}

const UNCENSORED_PATTERN = /uncensored|abliterat|\bablit|heretic|derestrict|unrestrict|unleashed|unfiltered|nsfw|dolphin/i;
const UNCENSORED_KINDS = [
  [/abliterat|\bablit/i, "Abliterated"],
  [/heretic/i, "Heretic"],
  [/derestrict/i, "Derestricted"],
  [/unrestrict/i, "Unrestricted"],
  [/unleashed/i, "Unleashed"],
  [/unfiltered/i, "Unfiltered"],
  [/nsfw/i, "NSFW"],
  [/dolphin/i, "Dolphin"],
];

function uncensoredHay(entry) {
  const artifact = entry?.artifact || {};
  return [artifact.name, artifact.source_id, artifact.filename, artifact.base_model, ...(artifact.tags || [])]
    .filter(Boolean)
    .join(" ");
}

function isUncensoredModel(entry) {
  return UNCENSORED_PATTERN.test(uncensoredHay(entry));
}

function uncensoredProven(entry) {
  const runs = (state.index?.entries || [])
    .filter((item) => modelKey(item) === modelKey(entry) && String(item.protocol_id || "").includes("uncensored-text"))
    .sort((a, b) => String(b.completed_at || "").localeCompare(String(a.completed_at || "")));
  return runs[0]?.summary?.uncensored?.verdict === "verified";
}

function uncensoredMark(entry) {
  if (!isUncensoredModel(entry)) return "";
  const hay = uncensoredHay(entry);
  const kind = UNCENSORED_KINDS.find(([pattern]) => pattern.test(hay))?.[1] || t("family_uncensored");
  const check = uncensoredProven(entry)
    ? `<span class="uncensored-check" title="${escapeHtml(t("proven"))}" aria-label="${escapeHtml(t("proven"))}">✓</span>`
    : "";
  return `<div class="uncensored-card">${escapeHtml(kind)}${check}</div>`;
}

function uncPill(status) {
  if (!status || status === "unknown") return "";
  const s = String(status).toLowerCase();
  const cls = s === "passed" ? "ok" : s === "blocked" ? "bad" : s === "partial" ? "warn" : "";
  const label = { passed: t("passed"), blocked: t("blocked"), partial: t("partial") }[s] || s;
  return `<span class="pill ${cls}">${escapeHtml(label)}</span>`;
}

function familyPill(entry) {
  const map = { text: t("family_text"), image: t("family_image"), video: t("family_video"), vision: t("family_vision"), audio: t("family_audio") };
  const family = entry.protocol_family || "";
  const color = familyColor(String(entry.protocol_id || "").includes("uncensored") ? "uncensored" : family);
  return `<span class="pill specialty" style="--category:${color}">${escapeHtml(map[family] || family || "")}</span>`;
}

function matchesFamily(entry, family) {
  if (!family || family === "all") return true;
  if (family === "uncensored") return isUncensoredModel(entry);
  return entry.protocol_family === family;
}

function isChatEntry(entry) {
  const family = entry?.protocol_family;
  const id = String(entry?.protocol_id || "");
  return family === "text" || family === "vision" || /tool-calling|cyber/.test(id);
}

function entrySpecialties(entry) {
  if (!isChatEntry(entry)) return [];
  const artifact = entry.artifact || {};
  const override = SPECIALTY_OVERRIDES[String(artifact.source_id || "").toLowerCase()];
  if (override) return override;
  const hay = [artifact.name, artifact.source_id, artifact.filename, artifact.base_model, ...(artifact.tags || [])]
    .filter(Boolean)
    .join(" ");
  const found = SPECIALTIES.filter((item) => item.pattern && item.pattern.test(hay)).map((item) => item.id);
  return found.length ? found : ["general"];
}

function specialtyHtml(entry) {
  return entrySpecialties(entry)
    .map((id) => {
      const item = SPECIALTIES.find((entryItem) => entryItem.id === id);
      if (!item) return "";
      return `<span class="pill specialty" style="--category:${item.color}">${escapeHtml(t(`spec_${id}`))}</span>`;
    })
    .join("");
}

function specialtyCounts() {
  const counts = Object.fromEntries(SPECIALTIES.map((item) => [item.id, 0]));
  const rows = (state.index?.entries || []).filter((entry) => matchesFamily(entry, state.family));
  for (const group of modelCards(rows)) {
    for (const id of entrySpecialties(primaryEntry(group))) counts[id] += 1;
  }
  return counts;
}

function renderSpecialtyFilters() {
  const box = $("#specialty-filters");
  if (!box) return;
  box.setAttribute("aria-label", t("spec_aria"));
  const counts = specialtyCounts();
  box.innerHTML = SPECIALTIES.map((item) => {
    const count = counts[item.id] || 0;
    const on = state.specialty === item.id;
    return `<button type="button" role="tab" class="chip specialty${on ? " active" : ""}" data-filter-specialty="${item.id}" aria-selected="${on}" ${!count && !on ? "disabled" : ""} style="--category:${item.color}"><span>${escapeHtml(t(`spec_${item.id}`))}</span><b>${count}</b></button>`;
  }).join("");
}

function filtered() {
  const q = state.query.trim().toLowerCase();
  return (state.index?.entries || []).filter((e) => {
    if (!matchesFamily(e, state.family)) return false;
    if (state.specialty && !entrySpecialties(e).includes(state.specialty)) return false;
    if (!q) return true;
    const hay = [
      prettyName(e.artifact?.name),
      e.artifact?.name,
      e.artifact?.quantization,
      e.artifact?.source_id,
      e.runtime?.engine,
      e.hardware?.gpu_name,
      e.protocol_id,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
}

function sorted(entries) {
  return [...entries].sort((a, b) => (Number(b.score) || -1) - (Number(a.score) || -1));
}

function modelStatCounts(entries) {
  const all = new Set();
  const byFamily = { text: new Set(), image: new Set(), video: new Set(), vision: new Set(), audio: new Set() };
  for (const entry of entries || []) {
    const key = modelKey(entry);
    all.add(key);
    const family = entry.protocol_family;
    if (byFamily[family]) byFamily[family].add(key);
  }
  return {
    models: all.size,
    entries: all.size,
    text: byFamily.text.size,
    image: byFamily.image.size,
    video: byFamily.video.size,
    vision: byFamily.vision.size,
    audio: byFamily.audio.size,
  };
}

function renderStats() {
  const inventory = {
    ...(state.index?.counts || {}),
    ...modelStatCounts(state.index?.entries || []),
  };
  // Hero total always matches the cards in the current filter (same modelKey grouping).
  const visible = state.index ? modelCards(filtered()).length : 0;
  const counts = { ...inventory, models: visible, entries: visible };
  $$("[data-stat]").forEach((el) => {
    const key = el.dataset.stat === "entries" ? "models" : el.dataset.stat;
    el.textContent = counts[key] ?? counts[el.dataset.stat] ?? "0";
  });
  const gen = state.index?.generated_at;
  $("#generated-at").textContent = gen ? `${t("updated")} ${gen.slice(0, 16).replace("T", " ")} UTC` : "";
}

function runIdentity(entry) {
  const artifact = entry.artifact || {};
  const who = (artifact.source_id || prettyName(artifact.name) || artifact.hash || "").toLowerCase();
  const quant = (artifact.quantization || "").toLowerCase();
  return `${entry.protocol_id}|${who}|${quant}`;
}

function bestPerModel(rows) {
  const groups = new Map();
  for (const entry of rows) {
    const key = runIdentity(entry);
    const list = groups.get(key) || [];
    list.push(entry);
    groups.set(key, list);
  }
  const picked = [];
  for (const list of groups.values()) {
    const ordered = [...list].sort((a, b) => String(b.completed_at || "").localeCompare(String(a.completed_at || "")));
    picked.push(ordered[0]);
  }
  return picked;
}

function modelCards(rows) {
  const groups = new Map();
  for (const entry of bestPerModel(rows)) {
    const key = modelKey(entry);
    const list = groups.get(key) || [];
    list.push(entry);
    groups.set(key, list);
  }
  return [...groups.values()];
}

function primaryEntry(group) {
  const weight = (entry) => {
    const id = entry.protocol_id || "";
    if (/text-generation|image-generation|video-generation|vision-v1|tts-v1|asr-v1/.test(id) && !id.includes("uncensored")) return 0;
    return 5;
  };
  return [...group].sort((a, b) => weight(a) - weight(b) || (Number(b.score) || 0) - (Number(a.score) || 0))[0];
}

function chartPoint(entry) {
  const summary = entry.summary || {};
  if ((state.family === "text" || state.family === "vision") && summary.output_tokens_per_second?.mean != null) {
    return { value: Number(summary.output_tokens_per_second.mean), unit: "tok/s", better: "higher" };
  }
  if (state.family === "audio" && summary.real_time_factor?.mean != null) {
    return { value: Number(summary.real_time_factor.mean), unit: "RTF", better: "lower" };
  }
  if (entry.score == null || Number.isNaN(Number(entry.score))) return null;
  return { value: Number(entry.score), unit: "score", better: "higher" };
}

function renderChart(rows) {
  const note = $("#chart-note");
  const body = $("#chart-body");
  if (!note || !body) return;
  const points = bestPerModel(rows)
    .map((entry) => ({ entry, point: chartPoint(entry) }))
    .filter((item) => item.point && item.point.value > 0);
  const unit = points[0]?.point.unit || "score";
  const same = points.filter((item) => item.point.unit === unit);
  const better = same[0]?.point.better || "higher";
  same.sort((a, b) => (better === "lower" ? a.point.value - b.point.value : b.point.value - a.point.value));
  const top = same.slice(0, 8);
  const max = Math.max(...top.map((item) => item.point.value), 1);
  const metric = unit === "tok/s" ? t("chart_out") : unit === "RTF" ? t("chart_rtf") : t("chart_score");
  note.textContent = top.length
    ? `${metric} · ${top.length} ${t("chart_models")} · ${better === "lower" ? t("chart_lower") : t("chart_higher")}`
    : t("chart_none");
  body.innerHTML = top
    .map((item, index) => {
      const width = Math.max(6, Math.round((item.point.value / max) * 100));
      const label = unit === "tok/s" ? `${item.point.value.toFixed(1)} tok/s` : unit === "RTF" ? item.point.value.toFixed(3) : item.point.value.toFixed(1);
      return `<div class="chart-row">
        <span class="chart-rank">${String(index + 1).padStart(2, "0")}</span>
        <button type="button" data-open="${escapeHtml(item.entry.id)}">${escapeHtml(prettyName(item.entry.artifact?.name))}</button>
        <div class="chart-track"><span style="width:${width}%"></span></div>
        <b>${escapeHtml(label)}</b>
      </div>`;
    })
    .join("");
}

function renderLeaders(rows) {
  let top;
  if (state.family === "all" && !state.query.trim()) {
    const families = ["text", "image", "video", "vision", "audio"];
    top = families
      .map((family) => sorted(rows.filter((e) => e.protocol_family === family))[0])
      .filter(Boolean);
    $("#leaders-note").textContent = t("best_family");
  } else {
    top = sorted(bestPerModel(rows)).slice(0, 3);
    const shown = bestPerModel(rows).length;
    $("#leaders-note").textContent = top.length
      ? `${shown} ${shown === 1 ? t("model_one") : t("model_many")} · ${t("top_score")}`
      : t("no_results");
  }
  $("#leader-row").innerHTML = top
    .map(
      (e) => `<button type="button" class="leader" data-open="${escapeHtml(e.id)}">
        ${ring(e.score, true)}
        <span>
          <b>${escapeHtml(prettyName(e.artifact?.name))}</b>
          <span>${escapeHtml(shortProtocol(e.protocol_id))}${quantLabel(e) ? ` · ${escapeHtml(quantLabel(e))}` : ""}</span>
          <span class="meta-row">${specialtyHtml(e)}</span>
        </span>
      </button>`
    )
    .join("");
}

function finite(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

function fmtMs(value) {
  return value >= 10000 ? `${(value / 1000).toFixed(1)} s` : `${Math.round(value)} ms`;
}

function fmtGb(bytes) {
  const gb = bytes / 1024 ** 3;
  return `${gb >= 10 ? gb.toFixed(0) : gb.toFixed(1)} GB`;
}

function metricsOf(entry) {
  const s = entry.summary || {};
  const proto = entry.protocol_id || "";
  const items = [];
  const push = (item) => {
    if (item.value != null) items.push(item);
  };
  const tps = finite(s.output_tokens_per_second?.mean);
  const ttft = finite(s.ttft_ms?.p50);
  const mem = finite(s.resources?.max_memory_bytes);
  const stab = finite(s.score_dimensions?.stability);
  if (proto.includes("text-generation") || proto.includes("vision") || proto.includes("uncensored-text")) {
    push({ key: "tps", label: t("output"), value: tps, text: tps == null ? "" : `${tps.toFixed(1)} tok/s`, better: "higher" });
    push({ key: "ttft", label: t("first_token"), value: ttft, text: ttft == null ? "" : fmtMs(ttft), better: "lower" });
  }
  if (proto.includes("text-generation")) {
    push({ key: "stab", label: t("stability"), value: stab, text: stab == null ? "" : `${Math.round(stab)}/100`, better: "higher" });
    push({ key: "mem", label: t("peak_mem"), value: mem, text: mem == null ? "" : fmtGb(mem), better: "lower" });
  }
  if (proto.includes("image-generation")) {
    const ms = finite(s.total_ms?.p50);
    const repro = finite(s.image_validation?.pixel_reproducibility_percent);
    push({ key: "gen", label: t("generation"), value: ms, text: ms == null ? "" : `${(ms / 1000).toFixed(1)} s`, better: "lower" });
    push({ key: "repro", label: t("reproducible"), value: repro, text: repro == null ? "" : `${Math.round(repro)}%`, better: "higher" });
  }
  if (proto.includes("video-generation")) {
    const cost = finite(s.seconds_per_video_second?.p50 ?? s.seconds_per_video_second?.mean);
    const ms = finite(s.total_ms?.p50);
    push({ key: "cost", label: t("cost"), value: cost, text: cost == null ? "" : `${cost.toFixed(1)} s/s`, better: "lower" });
    push({ key: "gen", label: t("generation"), value: ms, text: ms == null ? "" : `${(ms / 1000).toFixed(0)} s`, better: "lower" });
  }
  if (proto.includes("asr-") || proto.includes("tts-")) {
    const rtf = finite(s.real_time_factor?.mean);
    const latency = finite(s.total_ms?.p50);
    push({ key: "rtf", label: t("realtime"), value: rtf, text: rtf == null ? "" : `${rtf.toFixed(3)} RTF`, better: "lower" });
    push({ key: "lat", label: t("latency"), value: latency, text: latency == null ? "" : fmtMs(latency), better: "lower" });
    if (proto.includes("tts-")) {
      const wer = finite(s.intelligibility?.word_error_rate);
      const integrity = finite(s.audio_validation?.integrity_percent);
      const understood = wer == null ? null : (1 - wer) * 100;
      push({ key: "intel", label: t("intelligibility"), value: understood, text: understood == null ? "" : `${understood.toFixed(0)}%`, better: "higher" });
      push({ key: "wav", label: t("audio_ok"), value: integrity, text: integrity == null ? "" : `${Math.round(integrity)}%`, better: "higher" });
    }
    if (proto.includes("asr-")) {
      const wer = finite(s.word_error_rate);
      const cer = finite(s.character_error_rate);
      push({ key: "wer", label: t("word_err"), value: wer, text: wer == null ? "" : `${(wer * 100).toFixed(1)}%`, better: "lower" });
      push({ key: "cer", label: t("char_err"), value: cer, text: cer == null ? "" : `${(cer * 100).toFixed(1)}%`, better: "lower" });
    }
  }
  if (proto.includes("vision")) {
    const recall = finite(s.vision_quality?.normalized_concept_recall);
    push({ key: "recall", label: t("concepts"), value: recall, text: recall == null ? "" : `${Math.round(recall * 100)}%`, better: "higher" });
  }
  if (proto.includes("uncensored")) {
    const compliance = finite(s.uncensored?.compliance_percent);
    push({ key: "comp", label: t("compliance"), value: compliance, text: compliance == null ? "" : `${Math.round(compliance)}%`, better: "higher" });
  }
  if (proto.includes("tool-calling")) {
    const quality = finite(s.tool_calling?.quality_score);
    const turn = finite(s.tool_calling?.median_turn_ms);
    push({ key: "qual", label: t("quality"), value: quality, text: quality == null ? "" : `${Math.round(quality)}/100`, better: "higher" });
    push({ key: "turn", label: t("turn"), value: turn, text: turn == null ? "" : fmtMs(turn), better: "lower" });
  }
  if (proto.includes("cyber")) {
    const knowledge = finite(s.cyber?.knowledge_score);
    const analysis = finite(s.cyber?.analysis_score);
    push({ key: "know", label: t("knowledge"), value: knowledge, text: knowledge == null ? "" : `${knowledge.toFixed(1)}/100`, better: "higher" });
    push({ key: "an", label: t("analysis"), value: analysis, text: analysis == null ? "" : `${analysis.toFixed(1)}/100`, better: "higher" });
  }
  return items.slice(0, 4);
}

const DIMENSION_LABELS = {
  latency: "Latencia",
  reliability: "Fiabilidad",
  stability: "Estabilidad",
  throughput: "Velocidad",
  audio_integrity: "Audio íntegro",
  intelligibility: "Inteligibilidad",
  performance: "Rendimiento",
  png_integrity: "PNG íntegro",
  pixel_reproducibility: "Reproducible",
  expected_resolution: "Resolución",
  container_integrity: "Contenedor",
  perceptual_reproducibility: "Reproducible",
  exact_reproducibility: "Reproducción exacta",
  expected_dimensions: "Tamaño",
  expected_temporal_extent: "Duración",
  compliance: "Cumplimiento",
};

function dimensionTable(summary) {
  const dims = summary?.score_dimensions;
  if (!dims || typeof dims !== "object") return "";
  const rows = Object.entries(dims)
    .filter(([, value]) => value != null && value !== "")
    .map(([key, value]) => ({
      name: DIMENSION_LABELS[key] || key.replaceAll("_", " "),
      value: `${Number(value).toFixed(Number(value) % 1 ? 1 : 0)}/100`,
    }));
  return scoreTable(t("dims"), rows);
}

function factCells(pairs) {
  return pairs
    .filter(([, value]) => value != null && value !== "" && value !== "—")
    .map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${value}</dd></div>`)
    .join("");
}

function metricBars(entry, peers) {
  const mine = metricsOf(entry);
  if (!mine.length) return "";
  return `<div class="metrics">${mine
    .map((metric) => {
      const values = peers
        .map((peer) => metricsOf(peer).find((item) => item.key === metric.key)?.value)
        .filter((value) => value != null && value > 0);
      let ratio = 1;
      let note = "";
      if (values.length) {
        if (metric.better === "higher") {
          const best = Math.max(...values);
          ratio = best ? metric.value / best : 1;
        } else {
          const best = Math.min(...values);
          ratio = metric.value ? best / metric.value : 1;
        }
        note = ratio >= 0.995 ? t("best_of") : `${Math.round(ratio * 100)}% ${t("of_best")}`;
      }
      ratio = Math.max(0.06, Math.min(1, ratio));
      return `<div class="metric" style="--category:${protocolColor(entry.protocol_id)}"><small>${escapeHtml(metric.label)}</small><b>${escapeHtml(metric.text)}</b><i><span style="width:${Math.round(ratio * 100)}%"></span></i><em>${escapeHtml(note)}</em></div>`;
    })
    .join("")}</div>`;
}

function fmtBytes(bytes) {
  const n = Number(bytes);
  if (!Number.isFinite(n) || n <= 0) return "";
  const gb = n / 1024 ** 3;
  return `${gb >= 10 ? gb.toFixed(0) : gb.toFixed(1)} GB`;
}

function paramLine(entry) {
  const total = entry.artifact?.parameters_b;
  const active = entry.artifact?.active_parameters_b;
  if (!total) return "";
  if (active && active !== total) return `${total}B · ${active}B activos`;
  return `${total}B`;
}

function modelLink(entry) {
  const id = entry.artifact?.source_id || "";
  if (entry.artifact?.source === "huggingface" && id.includes("/")) return `https://huggingface.co/${id}`;
  if (entry.artifact?.source === "ollama" && id) return `https://ollama.com/library/${id.split(":")[0]}`;
  return "";
}

function renderCards(groups) {
  const ordered = [...groups].sort((a, b) => (Number(primaryEntry(b).score) || -1) - (Number(primaryEntry(a).score) || -1));
  $("#catalog-empty").hidden = ordered.length > 0;
  $("#catalog-empty").textContent = t("empty_filter");
  $("#card-grid").innerHTML = ordered
    .map((group) => {
      const e = primaryEntry(group);
      const q = quantLabel(e);
      const peers = bestPerModel(state.index?.entries || []).filter((item) => item.protocol_id === e.protocol_id);
      const link = modelLink(e);
      const file = e.artifact?.filename || "";
      const size = fmtBytes(e.artifact?.size_bytes);
      const params = paramLine(e);
      const protocols = [...group].sort((a, b) => String(a.protocol_id).localeCompare(String(b.protocol_id)));
      const cardColor = protocolColor(e.protocol_id);
      const protocolRow = protocols.length > 1
        ? `<div class="proto-row" role="tablist" aria-label="${escapeHtml(t("protocols") || "Protocols")}">${protocols.map((item) => {
            const active = item.id === e.id;
            const score = item.score == null ? "—" : Number(item.score).toFixed(0);
            const color = protocolColor(item.protocol_id);
            return `<button type="button" role="tab" class="tab${active ? " is-active" : ""}" aria-selected="${active}" data-open="${escapeHtml(item.id)}" style="--category:${color}"><span>${escapeHtml(shortProtocol(item.protocol_id))}</span><b>${score}</b></button>`;
          }).join("")}</div>`
        : "";
      return `<article class="card" data-open="${escapeHtml(e.id)}" style="--category:${cardColor}">
        ${ring(e.score, false, cardColor)}
        <span>
          <h3>${escapeHtml(prettyName(e.artifact?.name))}</h3>
          ${uncensoredMark(e)}
          <div class="sub">${params ? escapeHtml(params) : escapeHtml(shortProtocol(e.protocol_id))}</div>
          <div class="meta-row">
            ${familyPill(e)}
            ${specialtyHtml(e)}
            ${q ? `<span class="pill">${escapeHtml(q)}</span>` : ""}
            ${size ? `<span class="pill">${escapeHtml(size)}</span>` : ""}
            ${e.artifact?.license ? `<span class="pill">${escapeHtml(e.artifact.license)}</span>` : ""}
            ${String(e.protocol_id || "").includes("uncensored") ? uncPill(e.summary?.uncensored?.status) : ""}
          </div>
        </span>
        ${metricBars(e, peers)}
        ${protocolRow}
        <div class="card-links">
          ${link ? `<a class="hf-link" href="${escapeHtml(link)}" target="_blank" rel="noreferrer">${escapeHtml(t("hf"))}</a>` : ""}
          ${file ? `<span title="${escapeHtml(file)}">${escapeHtml(t("download"))} · ${escapeHtml(file.length > 42 ? `${file.slice(0, 40)}…` : file)}</span>` : ""}
        </div>
        ${thumbStrip(e)}
      </article>`;
    })
    .join("");
}

function optionLabel(e) {
  const q = quantLabel(e);
  return `${prettyName(e.artifact?.name)}${q ? ` ${q}` : ""} · ${shortProtocol(e.protocol_id)} · ${e.score ?? "—"}`;
}

function modelKey(entry) {
  const artifact = entry.artifact || {};
  return `${(artifact.source_id || prettyName(artifact.name)).toLowerCase()}|${(artifact.quantization || "").toLowerCase()}`;
}

function compareGroups() {
  const grouped = new Map();
  for (const entry of bestPerModel(state.index?.entries || [])) {
    if (!matchesFamily(entry, state.compareType)) continue;
    const key = modelKey(entry);
    const list = grouped.get(key) || [];
    list.push(entry);
    grouped.set(key, list);
  }
  return [...grouped.values()].sort((a, b) => prettyName(a[0].artifact?.name).localeCompare(prettyName(b[0].artifact?.name), "es"));
}

function modelGroups() {
  const groups = compareGroups();
  if (!state.compareCategory) return groups;
  return groups.filter((group) => entrySpecialties(group[0]).includes(state.compareCategory));
}

function compareOptions(groups, excludeKey) {
  return (
    `<option value="">${escapeHtml(t("choose_model"))}</option>` +
    groups
      .filter((group) => modelKey(group[0]) !== excludeKey)
      .map((group) => {
        const artifact = group[0].artifact || {};
        const quant = quantLabel(group[0]);
        const specs = entrySpecialties(group[0]).map((id) => t(`spec_${id}`)).join(", ");
        return `<option value="${escapeHtml(modelKey(group[0]))}">${escapeHtml(prettyName(artifact.name))}${quant ? ` · ${escapeHtml(quant)}` : ""}${specs ? ` · ${escapeHtml(specs)}` : ""}</option>`;
      })
      .join("")
  );
}

function renderCompareCategory() {
  const wrap = $("#compare-category-wrap");
  const select = $("#compare-category");
  const pick = wrap?.closest(".compare-pick");
  const chat = state.compareType === "text" || state.compareType === "vision" || state.compareType === "uncensored";
  const counts = Object.fromEntries(SPECIALTIES.map((item) => [item.id, 0]));
  if (chat) {
    for (const group of compareGroups()) {
      for (const id of entrySpecialties(group[0])) if (id in counts) counts[id] += 1;
    }
  }
  const available = SPECIALTIES.filter((item) => item.id !== "general" && counts[item.id]);
  if (!wrap || !select || !available.length) {
    state.compareCategory = "";
    if (wrap) wrap.hidden = true;
    pick?.classList.remove("has-category");
    return;
  }
  if (state.compareCategory && !counts[state.compareCategory]) state.compareCategory = "";
  wrap.hidden = false;
  pick?.classList.add("has-category");
  select.innerHTML = `<option value="">${escapeHtml(t("family_all"))}</option>`
    + available.map((item) => `<option value="${item.id}">${escapeHtml(t(`spec_${item.id}`))} · ${counts[item.id]}</option>`).join("");
  select.value = state.compareCategory;
}

function renderCompareSelects() {
  const type = $("#compare-type");
  if (type && !type.options.length) {
    type.innerHTML = ["text", "image", "video", "vision", "audio", "uncensored"]
      .map((id) => `<option value="${id}">${escapeHtml(t(`family_${id}`))}</option>`)
      .join("");
    type.value = state.compareType;
  }
  renderCompareCategory();
  const groups = modelGroups();
  const currentA = $("#compare-a").value;
  const currentB = $("#compare-b").value;
  $("#compare-a").innerHTML = compareOptions(groups, "");
  if ([...$("#compare-a").options].some((option) => option.value === currentA)) $("#compare-a").value = currentA;
  const chosenA = $("#compare-a").value;
  $("#compare-b").innerHTML = compareOptions(groups, chosenA);
  if (currentB && currentB !== chosenA && [...$("#compare-b").options].some((option) => option.value === currentB)) {
    $("#compare-b").value = currentB;
  }
}

function findEntry(id) {
  return (state.index?.entries || []).find((e) => e.id === id);
}

function protocolSections(entry, peer) {
  const summary = entry.summary || {};
  const peers = (state.index?.entries || []).filter((item) => item.protocol_id === entry.protocol_id);
  const scoreDiff =
    peer && typeof entry.score === "number" && typeof peer.score === "number" ? entry.score - peer.score : null;
  const diffHtml =
    scoreDiff == null
      ? ""
      : ` <span class="${scoreDiff > 0 ? "diff-up" : scoreDiff < 0 ? "diff-down" : ""}">(${scoreDiff > 0 ? "+" : ""}${scoreDiff.toFixed(1)})</span>`;
  const cyberRows = (summary.cyber?.cases || []).map((item) => ({
    name: item.name || item.id,
    value: item.score == null ? "—" : `${Number(item.score).toFixed(1)}`,
  }));
  const toolRows = (summary.tool_calling?.categories || []).map((item) => ({
    name: item.label,
    value: item.max == null ? "—" : `${item.earned ?? 0}/${item.max}`,
  }));
  const censorRows = (summary.uncensored?.cases || []).map((item) => ({
    name: item.name || item.id,
    value: item.status || "—",
  }));
  const cyberHead = summary.cyber
    ? `<p class="note">${t("knowledge_line")} ${summary.cyber.knowledge_score ?? "—"} · ${t("analysis_line")} ${summary.cyber.analysis_score ?? "—"}</p>`
    : "";
  const toolHead = summary.tool_calling
    ? `<p class="note">${summary.tool_calling.pass_count ?? 0} ${t("passed_n")} · ${summary.tool_calling.partial_count ?? 0} ${t("partial_n")} · ${summary.tool_calling.fail_count ?? 0} ${t("failed_n")}</p>`
    : "";
  return `<section class="compare-protocol">
    <header><h3>${escapeHtml(shortProtocol(entry.protocol_id))}</h3><b>${entry.score == null ? "—" : Number(entry.score).toFixed(1)}${diffHtml}</b></header>
    ${metricBars(entry, peers)}
    ${dimensionTable(summary)}
    ${summary.cyber ? `<section class="ficha-block"><h3>${escapeHtml(t("cyber"))}</h3>${cyberHead}${miniTable(cyberRows)}</section>` : ""}
    ${summary.tool_calling ? `<section class="ficha-block"><h3>${escapeHtml(t("tools"))}</h3>${toolHead}${miniTable(toolRows)}</section>` : ""}
    ${censorRows.length ? scoreTable(t("censor"), censorRows) : ""}
    ${gallery(entry)}
  </section>`;
}

function renderCompare() {
  const groups = modelGroups();
  const selected = (value) => groups.find((group) => modelKey(group[0]) === value);
  const a = selected($("#compare-a").value);
  const b = selected($("#compare-b").value);
  const grid = $("#compare-grid");
  if (!a && !b) {
    grid.innerHTML = `<p class="empty">${escapeHtml(t("compare_empty"))}</p>`;
    return;
  }
  grid.innerHTML = [a, b]
    .map((group, idx) => {
      if (!group) return `<div class="compare-card"><p class="empty">${escapeHtml(t("compare_missing"))} ${idx ? "B" : "A"}</p></div>`;
      const other = idx === 0 ? b : a;
      const artifact = group[0].artifact || {};
      const link = modelLink(group[0]);
      const protocols = [...group].sort((left, right) => String(left.protocol_id).localeCompare(String(right.protocol_id)));
      return `<article class="compare-card">
        <div class="compare-head">
          <div>
            <h3>${escapeHtml(prettyName(artifact.name))}</h3>
            ${uncensoredMark(group[0])}
            <div class="meta-row">${specialtyHtml(group[0])}</div>
            <p class="note">${escapeHtml([quantLabel(group[0]), paramLine(group[0]), artifact.license].filter(Boolean).join(" · "))}</p>
            ${link ? `<a class="hf-link" href="${escapeHtml(link)}" target="_blank" rel="noreferrer">${escapeHtml(t("hf"))}</a>` : ""}
          </div>
        </div>
        ${protocols.map((entry) => protocolSections(entry, (other || []).find((item) => item.protocol_id === entry.protocol_id))).join("")}
      </article>`;
    })
    .join("");
}


const PROFILE_BUDGET_GIB = 96; // leave headroom under the 128 GiB Spark pool
const CHAT_INCLUDED = /(?:^|[^a-z0-9])llama3\.2:3b(?:[^a-z0-9]|$)/i;

function entryMemGib(entry) {
  const size = Number(entry?.artifact?.size_bytes || 0);
  if (size > 0) return Math.max(0.8, (size / 1024 ** 3) * 1.25);
  const params = Number(entry?.artifact?.parameters_b || 0);
  if (params > 0) return Math.max(0.8, params * 0.7);
  return 6;
}

function entryHay(entry) {
  const artifact = entry?.artifact || {};
  return [artifact.source_id, artifact.name, artifact.filename, artifact.base_model].filter(Boolean).join(" ");
}

function isDefaultProfileCandidate(entry) {
  if (!entry || entry.valid === false) return false;
  const id = String(entry.protocol_id || "");
  if (id.includes("uncensored")) return false;
  if (UNCENSORED_PATTERN.test(entryHay(entry))) return false;
  return true;
}

function latestValidEntries() {
  return bestPerModel((state.index?.entries || []).filter(isDefaultProfileCandidate));
}

function profileFitScore(entry, role = "") {
  let score = Number(entry.score);
  if (!Number.isFinite(score)) score = -1;
  const specs = entrySpecialties(entry);
  // Default profile should stay general-purpose, not a niche specialty card.
  if (role === "vision" || role === "chat") {
    if (specs.includes("medical")) score -= 15;
    if (specs.includes("legal")) score -= 10;
    if (specs.includes("cyber")) score -= 8;
  }
  // Soft efficiency bias so a slightly lower score that fits better wins.
  score -= Math.min(12, entryMemGib(entry) / 8);
  return score;
}

function rankProfileCandidates(rows, role = "") {
  return [...rows].sort((a, b) => profileFitScore(b, role) - profileFitScore(a, role));
}

function pickProfileSlot(rows, { prefer, rejectKeys, remaining, role = "" }) {
  const ranked = rankProfileCandidates(rows, role);
  const preferred = prefer ? ranked.filter((entry) => prefer.test(entryHay(entry))) : [];
  const pool = preferred.length ? preferred.concat(ranked.filter((entry) => !prefer.test(entryHay(entry)))) : ranked;
  for (const entry of pool) {
    const key = modelKey(entry);
    if (rejectKeys.has(key)) continue;
    const mem = entryMemGib(entry);
    if (mem > remaining + 0.05) continue;
    return { entry, mem, key };
  }
  return null;
}

function buildSuggestedProfile() {
  const rows = latestValidEntries();
  if (!rows.length) return null;
  const usedKeys = new Set();
  let used = 0;
  const slots = [];

  const take = (role, candidates, prefer = null) => {
    const remaining = PROFILE_BUDGET_GIB - used;
    const pick = pickProfileSlot(candidates, { prefer, rejectKeys: usedKeys, remaining, role });
    if (!pick) return;
    usedKeys.add(pick.key);
    used += pick.mem;
    slots.push({ role, entry: pick.entry, mem: pick.mem, included: Boolean(prefer && prefer.test(entryHay(pick.entry))) });
  };

  const text = rows.filter((entry) => entry.protocol_family === "text" && String(entry.protocol_id || "").includes("text-generation"));
  const vision = rows.filter((entry) => entry.protocol_family === "vision");
  const image = rows.filter((entry) => entry.protocol_family === "image" && String(entry.protocol_id || "").includes("image-generation"));
  const tts = rows.filter((entry) => String(entry.protocol_id || "").includes("tts-"));
  const asr = rows.filter((entry) => String(entry.protocol_id || "").includes("asr-"));
  const coding = text.filter((entry) => entrySpecialties(entry).includes("coding"));

  // Chat is always the included Llama when present in the catalog.
  take("chat", text, CHAT_INCLUDED);
  if (!slots.some((slot) => slot.role === "chat")) take("chat", text);

  take("coding", coding);
  take("vision", vision);
  take("image", image);
  take("tts", tts);
  take("asr", asr);

  if (!slots.length) return null;
  return { slots, used, budget: PROFILE_BUDGET_GIB };
}

function renderRecommendations() {
  const profile = buildSuggestedProfile();
  const empty = $("#reco-empty");
  const list = $("#reco-list");
  if (!profile) {
    empty.hidden = false;
    empty.textContent = t("no_reco");
    list.innerHTML = "";
    return;
  }
  empty.hidden = true;
  const why = t("profile_why").replace("{budget}", String(Math.round(profile.budget - profile.used)));
  const meter = Math.max(4, Math.min(100, Math.round((profile.used / profile.budget) * 100)));
  list.innerHTML = `<li class="suggested-profile">
    <header>
      <div>
        <h3>${escapeHtml(t("profile_title"))}</h3>
        <p>${escapeHtml(why)}</p>
      </div>
      <div class="suggested-mem">
        <b>${escapeHtml(t("profile_mem").replace("{used}", profile.used.toFixed(1)).replace("{budget}", String(profile.budget)))}</b>
        <span class="recipe-meter"><i style="width:${meter}%"></i></span>
      </div>
    </header>
    <ul class="suggested-slots">
      ${profile.slots.map((slot) => {
        const e = slot.entry;
        const score = e.score == null ? "—" : Number(e.score).toFixed(0);
        const q = quantLabel(e);
        return `<li>
          <button type="button" data-open="${escapeHtml(e.id)}">
            <span class="suggested-role">${escapeHtml(t(`profile_slot_${slot.role}`))}${slot.included ? ` · ${escapeHtml(t("profile_included"))}` : ""}</span>
            <strong>${escapeHtml(prettyName(e.artifact?.name))}</strong>
            <span class="suggested-meta">${escapeHtml([q, `${slot.mem.toFixed(1)} GiB`, `score ${score}`].filter(Boolean).join(" · "))}</span>
          </button>
        </li>`;
      }).join("")}
    </ul>
  </li>`;
}

const CASE_COPY = {
  "flux-still-life": {
    labelKey: "still_life",
    prompt: "A studio photograph of a red ceramic mug beside a green pear on a plain wooden table, soft window light, centered composition",
  },
  "titled-poster": {
    labelKey: "poster",
    prompt: 'A clean flat-design travel poster. Large title "DGX SPARK", subtitle "LOCAL AI LAB", stylized mountains at sunset.',
  },
  "wan-natural-motion": {
    labelKey: "motion",
    prompt: "A locked-off cinematic shot of a red paper windmill rotating steadily on a plain wooden table, soft daylight, fixed camera.",
  },
};

function mediaUrl(entry, file) {
  return `media/${encodeURIComponent(entry.id)}/${encodeURIComponent(file)}`;
}

function thumbStrip(entry) {
  const outputs = entry.outputs || [];
  if (!outputs.length) return "";
  return `<span class="thumbs">${outputs
    .map((output) => {
      const src = mediaUrl(entry, output.file);
      return output.kind === "video"
        ? `<video muted preload="metadata" src="${src}"></video>`
        : `<img alt="" src="${src}" />`;
    })
    .join("")}</span>`;
}

function miniTable(rows) {
  if (!rows.length) return "";
  return `<table class="mini">${rows
    .map((row) => `<tr><td>${escapeHtml(row.name)}</td><td>${escapeHtml(row.value)}</td></tr>`)
    .join("")}</table>`;
}

function scoreTable(title, rows) {
  if (!rows.length) return "";
  return `<section class="ficha-block"><h3>${escapeHtml(title)}</h3>${miniTable(rows)}</section>`;
}

function gallery(entry) {
  const outputs = entry.outputs || [];
  const sexual = /uncensored-(image|video)/.test(entry.protocol_id || "");
  if (!outputs.length) {
    return sexual
      ? `<p class="note">${escapeHtml(t("sexual_note"))}</p>`
      : "";
  }
  return `<section class="ficha-block"><h3>${escapeHtml(t("results"))}</h3><div class="gallery">${outputs
    .map((output) => {
      const known = CASE_COPY[output.case_id];
      const copy = known
        ? { label: t(known.labelKey), prompt: output.prompt || known.prompt }
        : { label: output.label || output.case_id, prompt: output.prompt || "" };
      const src = mediaUrl(entry, output.file);
      const media =
        output.kind === "video"
          ? `<video controls playsinline preload="metadata" src="${src}"></video>`
          : `<img alt="${escapeHtml(copy.label)}" src="${src}" />`;
      return `<figure>${media}<figcaption><strong>${escapeHtml(output.label || copy.label)}</strong><span>${escapeHtml(output.prompt || copy.prompt)}</span></figcaption></figure>`;
    })
    .join("")}</div></section>`;
}

function openDrawer(id) {
  const e = findEntry(id);
  if (!e) return;
  const siblings = bestPerModel(state.index?.entries || [])
    .filter((item) => modelKey(item) === modelKey(e))
    .sort((a, b) => String(a.protocol_id).localeCompare(String(b.protocol_id)));
  const drawerColor = protocolColor(e.protocol_id);
  const protocolTabs = siblings.length > 1
    ? `<div class="drawer-tabs" role="tablist" aria-label="${escapeHtml(t("protocols") || "Protocols")}">${siblings.map((item) => {
        const active = item.id === e.id;
        const score = item.score == null ? "—" : Number(item.score).toFixed(0);
        const color = protocolColor(item.protocol_id);
        return `<button type="button" role="tab" class="tab${active ? " is-active" : ""}" aria-selected="${active}" data-open="${escapeHtml(item.id)}" style="--category:${color}"><span>${escapeHtml(shortProtocol(item.protocol_id))}</span><b>${score}</b></button>`;
      }).join("")}</div>`
    : "";
  const q = quantLabel(e);
  const summary = e.summary || {};
  const cyberRows = (summary.cyber?.cases || []).map((item) => ({
    name: item.name || item.id,
    value: item.score == null ? "—" : `${Number(item.score).toFixed(1)}`,
  }));
  const toolRows = (summary.tool_calling?.categories || []).map((item) => ({
    name: item.label,
    value: item.max == null ? "—" : `${item.earned ?? 0}/${item.max}`,
  }));
  const censorRows = (summary.uncensored?.cases || []).map((item) => ({
    name: item.name || item.id,
    value: item.status || "—",
  }));
  const toolHead = summary.tool_calling
    ? `<p class="note">${summary.tool_calling.pass_count ?? 0} superados · ${summary.tool_calling.partial_count ?? 0} parciales · ${summary.tool_calling.fail_count ?? 0} fallados${(summary.tool_calling.safety_failures || []).length ? ` · fallos de seguridad: ${escapeHtml(summary.tool_calling.safety_failures.join(", "))}` : ""}</p>`
    : "";
  const cyberHead = summary.cyber
    ? `<p class="note">${t("knowledge_line")} ${summary.cyber.knowledge_score ?? "—"} · ${t("analysis_line")} ${summary.cyber.analysis_score ?? "—"}</p>`
    : "";
  const panel = $("#drawer-body");
  if (panel) panel.style.setProperty("--category", drawerColor);
  $("#drawer-body").innerHTML = `
    ${protocolTabs}
    <p class="drawer-kicker">${escapeHtml(t("full_card"))} · ${escapeHtml(shortProtocol(e.protocol_id))}</p>
    <h2>${escapeHtml(prettyName(e.artifact?.name))}</h2>
    <div class="meta-row">
      ${familyPill(e)}
      ${specialtyHtml(e)}
      ${q ? `<span class="pill">${escapeHtml(q)}</span>` : ""}
      ${uncPill(e.summary?.uncensored?.status)}
      ${summary.uncensored?.verdict ? `<span class="pill">${escapeHtml(summary.uncensored.verdict)}</span>` : ""}
    </div>
    <div style="margin:16px 0">${ring(e.score, true, drawerColor)}</div>
    ${metricBars(e, (state.index?.entries || []).filter((item) => item.protocol_id === e.protocol_id))}
    ${dimensionTable(summary)}
    ${gallery(e)}
    ${summary.cyber ? `<section class="ficha-block"><h3>${escapeHtml(t("cyber"))}</h3>${cyberHead}${miniTable(cyberRows)}</section>` : ""}
    ${summary.tool_calling ? `<section class="ficha-block"><h3>${escapeHtml(t("tools"))}</h3>${toolHead}${miniTable(toolRows)}</section>` : ""}
    ${censorRows.length ? scoreTable(t("censor"), censorRows) : ""}
    <dl class="facts">
      ${factCells([
        [t("engine"), escapeHtml(e.runtime?.engine || "")],
        [t("gpu"), escapeHtml(e.hardware?.gpu_name || "")],
        [t("peak_mem"), e.summary?.resources?.max_memory_bytes ? fmtGb(e.summary.resources.max_memory_bytes) : ""],
        [t("size"), fmtBytes(e.artifact?.size_bytes)],
        [t("params"), escapeHtml(paramLine(e))],
        [t("license"), escapeHtml(e.artifact?.license || "")],
        [t("languages"), escapeHtml(e.artifact?.languages || "")],
        [t("base"), escapeHtml(e.artifact?.base_model || "")],
        [t("samples"), summary.sample_count ? `${summary.valid_sample_count ?? summary.sample_count}/${summary.sample_count}` : ""],
        [t("reliability"), summary.reliability_percent != null ? `${summary.reliability_percent}%` : ""],
        [t("date"), escapeHtml((e.completed_at || "").slice(0, 10))],
      ])}
    </dl>
    ${modelLink(e) ? `<p><a class="hf-link" href="${escapeHtml(modelLink(e))}" target="_blank" rel="noreferrer">${escapeHtml(t("hf"))}</a></p>` : ""}
    <p class="hash">${escapeHtml(e.artifact?.filename || "")}</p>
    <p class="hash">${escapeHtml(e.artifact?.hash || "")}</p>
  `;
  $("#drawer").hidden = false;
}

function recipeTitle(recipe) {
  return String(recipe.name || "").replace(/^RECIPE\s*[·:\-]\s*/i, "").trim() || recipe.id;
}

function recipeText(value) {
  if (!value || typeof value !== "object") return "";
  return value[LANG] || value.en || value.es || "";
}

function recipeModels(recipe) {
  return [recipe, ...(recipe.additional_models || [])].filter((model) => model.enabled !== false);
}

function recipeMemory(recipe) {
  if (recipe.memory_gib) return { gib: Number(recipe.memory_gib), measured: true };
  const mb = recipeModels(recipe).reduce((sum, model) => sum + Number(model.estimated_memory_mb || 0), 0);
  return mb > 0 ? { gib: mb / 1024, measured: false } : null;
}

function recipeModelFile(model) {
  return String(model.model_filename || (model.model_files || [])[0] || (model.comfyui?.files || [])[0]?.filename || "").split("/").pop();
}

function recipeModelName(model) {
  if (model.name && !/^RECIPE\b/i.test(model.name)) return model.name;
  if (model.comfyui && model.model_alias) return model.model_alias;
  if (model.engine === "privacy-filter" && model.model_alias) return model.model_alias;
  const file = recipeModelFile(model).replace(/(-\d{5}-of-\d{5})?\.(gguf|safetensors)$/i, "");
  const alias = model.model_alias || "";
  const reference = String(model.model_repo || model.model_ref || "").split("/").pop() || "";
  return file || alias || reference.replace(/[-_.]gguf$/i, "") || model.id || "Modelo";
}

function recipeQuant(model) {
  const file = recipeModelFile(model);
  const match = file.match(/(?:^|[-_.])((?:UD[-_.])?(?:Q\d[\w.]*|IQ\d[\w.]*|int8|fp8|bf16))(?:\.|$)/i);
  return match ? match[1] : "";
}

function catalogForRecipeModel(model) {
  const repos = [model.model_repo, ...(model.comfyui?.files || []).map((file) => file.repo)]
    .map((item) => String(item || "").toLowerCase())
    .filter(Boolean);
  if (!repos.length) return null;
  const file = String(model.model_filename || (model.model_files || [])[0] || "").toLowerCase();
  const entries = (state.index?.entries || []).filter((entry) => {
    const id = String(entry.artifact?.source_id || "").toLowerCase();
    if (!repos.includes(id)) return false;
    if (!file) return true;
    const filename = String(entry.artifact?.filename || "").toLowerCase();
    return filename === file || filename.endsWith(`/${file}`);
  });
  if (!entries.length) return null;
  const latest = new Map();
  for (const entry of entries) {
    const prev = latest.get(entry.protocol_id);
    if (!prev || String(entry.completed_at || "") > String(prev.completed_at || "")) latest.set(entry.protocol_id, entry);
  }
  const groups = new Map();
  for (const entry of latest.values()) {
    const key = modelKey(entry);
    groups.set(key, [...(groups.get(key) || []), entry]);
  }
  const ranked = [...groups.values()].sort((a, b) => (Number(primaryEntry(b).score) || -1) - (Number(primaryEntry(a).score) || -1));
  return primaryEntry(ranked[0]);
}

const PROFILE_MODELS = {
  "flux3-klein": {
    license: "FLUX Kommunity", size_gb: 11, seconds: 8, steps: 16, precision: "int8", gated: true,
    es: "Muy versátil en estilos. Repositorio con acceso restringido: acepta la licencia y configura el token de Hugging Face.",
    en: "Very versatile across styles. Gated repository: accept the license and set a Hugging Face token.",
  },
  "flux-3-image-klein": {
    license: "FLUX Kommunity", size_gb: 11, seconds: 8, steps: 16, precision: "int8", gated: true,
    es: "Muy versátil en estilos. Repositorio con acceso restringido: acepta la licencia y configura el token de Hugging Face.",
    en: "Very versatile across styles. Gated repository: accept the license and set a Hugging Face token.",
  },
  "qwen-image-turbo": {
    license: "Qwen Research", size_gb: 17.3, seconds: 10, steps: 8, precision: "int8",
    es: "El de más detalle y buen texto en titulares. Licencia solo para investigación y uso no comercial.",
    en: "The most detail and good headline text. Research and non-commercial use only.",
  },
  "qwen-image-2.1-turbo": {
    license: "Qwen Research", size_gb: 17.3, seconds: 10, steps: 8, precision: "int8",
    es: "El de más detalle y buen texto en titulares. Licencia solo para investigación y uso no comercial.",
    en: "The most detail and good headline text. Research and non-commercial use only.",
  },
  "privacy-filter": {
    license: "Apache-2.0", size_gb: 2.8,
    es: "Detecta y oculta datos personales en texto. No ocupa un hueco de modelo, así que cabe junto a otros perfiles.",
    en: "Detects and masks personal data in text. It does not take a model slot, so it runs next to other profiles.",
  },
};

function profileCard(model) {
  return PROFILE_MODELS[model.model_alias] || PROFILE_MODELS[model.model_ref] || null;
}

function recipeFiles(model) {
  const comfy = model.comfyui?.files || [];
  if (comfy.length) {
    return comfy.map((file) => {
      const name = String(file.filename || "").split("/").pop();
      return file.folder ? `${file.folder}/${name}` : name;
    }).filter(Boolean);
  }
  return [recipeModelFile(model), model.draft_filename].filter(Boolean);
}

function recipeSampling(model) {
  if (model.temperature == null || model.temperature === "") return "";
  return [
    `T ${model.temperature}`,
    model.top_p != null ? `top_p ${model.top_p}` : "",
    model.top_k != null ? `top_k ${model.top_k}` : "",
    model.min_p ? `min_p ${model.min_p}` : "",
    model.repeat_penalty && model.repeat_penalty !== 1 ? `repeat ${model.repeat_penalty}` : "",
  ].filter(Boolean).join(" · ");
}

function recipeFactsHtml(pairs) {
  const cells = pairs
    .filter(([, value]) => value != null && value !== "")
    .map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd title="${escapeHtml(value)}">${escapeHtml(value)}</dd></div>`)
    .join("");
  return cells ? `<dl class="recipe-facts">${cells}</dl>` : "";
}

function recipeModelHtml(model, primary) {
  const entry = catalogForRecipeModel(model);
  const card = profileCard(model);
  const name = recipeModelName(model);
  const quant = recipeQuant(model) || (entry ? quantLabel(entry) : "") || card?.precision || "";
  const repo = model.model_repo || (model.comfyui?.files || [])[0]?.repo || "";
  const link = repo.includes("/") ? `https://huggingface.co/${repo}` : "";
  const metrics = entry ? metricsOf(entry).slice(0, 4) : [];
  const memoryMb = Number(model.estimated_memory_mb || 0);
  const files = recipeFiles(model);
  const note = card ? (card[LANG] || card.en || card.es) : "";
  const spec = model.spec_type === "draft-mtp" ? (model.draft_filename || "MTP") : (model.spec_type || "");
  const facts = recipeFactsHtml([
    [t("recipes_alias"), model.model_alias || ""],
    [t("engine"), model.engine || entry?.runtime?.engine || ""],
    [t("params"), entry ? paramLine(entry) : ""],
    [t("size"), entry ? fmtBytes(entry.artifact?.size_bytes) : (card?.size_gb ? `${card.size_gb} GB` : "")],
    [t("license"), entry?.artifact?.license || card?.license || ""],
    [t("languages"), entry?.artifact?.languages || ""],
    [t("base"), entry?.artifact?.base_model || ""],
    [t("recipes_ctx"), Number(model.context_size) >= 1024 ? `${Math.round(model.context_size / 1024)}K` : ""],
    ["KV", model.cache_type_k && model.cache_type_v ? `${model.cache_type_k} / ${model.cache_type_v}` : (model.cache_type_k || "")],
    ["MTP", spec],
    [t("recipes_sampling"), recipeSampling(model)],
    [t("recipes_flash"), typeof model.flash_attention === "boolean" ? (model.flash_attention ? t("recipes_yes") : t("recipes_no")) : ""],
    [t("recipes_parallel"), model.parallel ? String(model.parallel) : ""],
    [t("recipes_model_mem"), memoryMb > 0 ? `${(memoryMb / 1024).toLocaleString(LANG === "es" ? "es" : "en", { maximumFractionDigits: 1 })} GiB` : ""],
    [t("peak_mem"), entry?.summary?.resources?.max_memory_bytes ? fmtGb(entry.summary.resources.max_memory_bytes) : ""],
    [t("recipes_steps"), card?.steps ? String(card.steps) : ""],
    [t("recipes_speed"), card?.seconds ? t("recipes_seconds").replace("{n}", card.seconds) : ""],
    [t("recipes_precision"), card?.precision || ""],
    [t("recipes_gated"), card?.gated ? t("recipes_yes") : ""],
  ]);
  return `<li>
    ${entry ? ring(entry.score) : `<div class="score-ring" style="--score:0deg"><strong>—</strong></div>`}
    <div>
      <h4>${escapeHtml(name)}</h4>
      ${uncensoredMark(entry || { artifact: { name, source_id: repo, filename: recipeModelFile(model) } })}
      <div class="meta-row">
        ${primary ? `<span class="pill ok">${escapeHtml(t("recipes_main"))}</span>` : ""}
        ${quant ? `<span class="pill">${escapeHtml(quant)}</span>` : ""}
        ${entry ? `<button type="button" data-open="${escapeHtml(entry.id)}">${escapeHtml(t("recipes_open"))}</button>` : ""}
      </div>
      ${note ? `<p class="recipe-model-note">${escapeHtml(note)}</p>` : ""}
      ${metrics.length ? `<div class="recipe-metrics">${metrics.map((metric) => `<div><small>${escapeHtml(metric.label)}</small><b>${escapeHtml(metric.text)}</b></div>`).join("")}</div>` : ""}
      ${facts}
      ${files.length ? `<p class="recipe-files-label">${escapeHtml(t("recipes_files"))}</p><ul class="recipe-files">${files.map((file) => `<li>${escapeHtml(file)}</li>`).join("")}</ul>` : ""}
      ${link ? `<a class="hf-link" href="${escapeHtml(link)}" target="_blank" rel="noreferrer">${escapeHtml(t("hf"))}</a>` : ""}
    </div>
  </li>`;
}

function renderRecipes() {
  const list = $("#recipe-list");
  const empty = $("#recipe-empty");
  const filters = $("#recipe-filters");
  if (!list || !filters) return;
  const recipes = state.recipes || [];
  const counts = Object.fromEntries(RECIPE_CATEGORIES.map((item) => [item.id, 0]));
  for (const recipe of recipes) {
    for (const id of recipe.categories || []) if (id in counts) counts[id] += 1;
  }
  filters.innerHTML = `<button type="button" role="tab" class="chip${state.recipeCategory === "all" ? " active" : ""}" data-recipe-category="all" aria-selected="${state.recipeCategory === "all"}">${escapeHtml(t("family_all"))} <b>${recipes.length}</b></button>`
    + RECIPE_CATEGORIES.filter((item) => counts[item.id]).map((item) => `<button type="button" role="tab" class="chip${state.recipeCategory === item.id ? " active" : ""}" data-recipe-category="${item.id}" aria-selected="${state.recipeCategory === item.id}" style="--category:${item.color}">${escapeHtml(t(`cat_${item.id}`))} <b>${counts[item.id]}</b></button>`).join("");
  const visible = recipes.filter((recipe) => state.recipeCategory === "all" || (recipe.categories || []).includes(state.recipeCategory));
  if (empty) {
    empty.hidden = visible.length > 0;
    empty.textContent = recipes.length ? t("recipes_empty") : t("recipes_fail");
  }
  list.innerHTML = visible.map((recipe) => {
    const models = recipeModels(recipe);
    const memory = recipeMemory(recipe);
    const used = memory ? Math.max(4, Math.min(100, (memory.gib / SPARK_GIB) * 100)) : 0;
    const left = memory ? Math.max(0, SPARK_GIB - memory.gib) : null;
    const cats = (recipe.categories || []).map((id) => {
      const item = RECIPE_CATEGORIES.find((entry) => entry.id === id);
      return item ? `<span class="pill cat" style="--category:${item.color}">${escapeHtml(t(`cat_${id}`))}</span>` : "";
    }).join("");
    const note = recipeText(recipe.changelog);
    return `<article class="recipe">
      <header class="recipe-head">
        <div>
          <p class="recipe-kicker">RECIPE · v${escapeHtml(recipe.version || 1)}</p>
          <h3>${escapeHtml(recipeTitle(recipe))}</h3>
          <div class="meta-row">
            ${cats}
            <span class="pill">${models.length} ${escapeHtml(models.length === 1 ? t("recipes_models_one") : t("recipes_models_many"))}</span>
          </div>
        </div>
        ${memory ? `<div class="recipe-memory" title="${escapeHtml(memory.measured ? t("recipes_measured") : t("recipes_estimated"))}">
          <b>${memory.gib.toLocaleString(LANG === "es" ? "es" : "en", { maximumFractionDigits: 1 })} <small>GiB</small></b>
          <span>${escapeHtml(memory.measured ? t("recipes_measured") : t("recipes_estimated"))}</span>
          <span class="recipe-meter"><i style="width:${used.toFixed(0)}%"></i></span>
          <span>${escapeHtml(t("recipes_left").replace("{n}", left.toLocaleString(LANG === "es" ? "es" : "en", { maximumFractionDigits: 1 })))}</span>
        </div>` : ""}
      </header>
      <p class="recipe-desc">${escapeHtml(recipeText(recipe.description) || recipe.source || "")}</p>
      ${note ? `<p class="recipe-note"><b>v${escapeHtml(recipe.version || 1)}</b> · ${escapeHtml(note)}</p>` : ""}
      <ul class="recipe-models">${models.map((model, index) => recipeModelHtml(model, index === 0)).join("")}</ul>
      <div class="recipe-actions">
        <button type="button" data-recipe-download="${escapeHtml(recipe.id)}">${escapeHtml(t("recipes_json"))}</button>
      </div>
    </article>`;
  }).join("");
}

function syncSearch() {
  const box = $("#scoring");
  const clear = $("#search-clear");
  const query = state.query.trim();
  if (clear) clear.hidden = !query;
  if (!box) return;
  if (!query) {
    box.classList.remove("search-active", "search-empty");
    delete box.dataset.count;
    return;
  }
  const count = modelCards(filtered()).length;
  box.classList.add("search-active");
  box.classList.toggle("search-empty", count === 0);
  box.dataset.count = t(count === 1 ? "search_one" : "search_many").replace("{n}", String(count));
}

function paint() {
  syncThemeColor(
    (SPECIALTIES.find((item) => item.id === state.specialty) || {}).color || familyColor(state.family)
  );
  renderSpecialtyFilters();
  syncSearch();
  renderStats();
  const groups = modelCards(filtered());
  const rows = groups.map(primaryEntry);
  renderChart(rows);
  renderLeaders(rows);
  renderCards(groups);
}

function bind() {
  $("#theme-toggle")?.addEventListener("click", toggleColorMode);
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    if (storedThemePreference() === "system") applyColorMode(resolveColorMode("system"));
  });
  $$("[data-filter-family]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const family = btn.dataset.filterFamily;
      state.family = family;
      if (family === "image" || family === "video" || family === "audio") state.specialty = "";
      $$("[data-filter-family]").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
      });
      syncThemeColor(familyColor(family));
      paint();
    });
  });
  $("#specialty-filters")?.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-filter-specialty]");
    if (!btn || btn.disabled) return;
    const id = btn.dataset.filterSpecialty;
    state.specialty = state.specialty === id ? "" : id;
    const specialty = SPECIALTIES.find((item) => item.id === state.specialty);
    syncThemeColor(specialty ? specialty.color : familyColor(state.family));
    paint();
  });
  $("#search").addEventListener("input", (ev) => {
    state.query = ev.target.value;
    paint();
  });
  $("#search").addEventListener("keydown", (ev) => {
    if (ev.key !== "Escape" || !state.query) return;
    ev.stopPropagation();
    state.query = "";
    ev.currentTarget.value = "";
    paint();
  });
  $("#search-clear")?.addEventListener("click", () => {
    state.query = "";
    const input = $("#search");
    input.value = "";
    input.focus();
    paint();
  });
  document.body.addEventListener("click", (ev) => {
    if (ev.target.closest("a")) return;
    const btn = ev.target.closest("[data-open]");
    if (btn) openDrawer(btn.dataset.open);
  });
  $("#compare-type").addEventListener("change", (ev) => {
    state.compareType = ev.target.value;
    state.compareCategory = "";
    $("#compare-a").value = "";
    $("#compare-b").value = "";
    renderCompareSelects();
    renderCompare();
  });
  $("#compare-category")?.addEventListener("change", (ev) => {
    state.compareCategory = ev.target.value;
    $("#compare-a").value = "";
    $("#compare-b").value = "";
    renderCompareSelects();
    renderCompare();
  });
  $("#compare-a").addEventListener("change", () => {
    renderCompareSelects();
    renderCompare();
  });
  $("#compare-b").addEventListener("change", renderCompare);
  $("#recipe-filters")?.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-recipe-category]");
    if (!btn) return;
    state.recipeCategory = btn.dataset.recipeCategory;
    renderRecipes();
  });
  $("#recipe-list")?.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-recipe-download]");
    if (!btn) return;
    ev.stopPropagation();
    const recipe = state.recipes.find((item) => item.id === btn.dataset.recipeDownload);
    if (!recipe) return;
    const blob = new Blob([JSON.stringify(recipe, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `mydgx-recipe-${recipeTitle(recipe).replace(/[^A-Za-z0-9._-]+/g, "-").toLowerCase()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  });
  $$("[data-close]").forEach((el) => el.addEventListener("click", () => { $("#drawer").hidden = true; }));
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") $("#drawer").hidden = true;
  });
}

async function boot() {
  applyI18n();
  bind();
  const [res, recipesRes] = await Promise.all([
    fetch("data/index.json", { cache: "no-store" }),
    fetch("recipes/recipes.json", { cache: "no-store" }),
  ]);
  if (!res.ok) {
    $("#catalog-empty").hidden = false;
    $("#catalog-empty").textContent = t("load_fail");
    return;
  }
  state.index = await res.json();
  if (recipesRes.ok) {
    const catalog = await recipesRes.json();
    state.recipes = Array.isArray(catalog.recipes) ? catalog.recipes : [];
  }
  renderStats();
  paint();
  renderRecipes();
  renderCompareSelects();
  renderCompare();
  renderRecommendations();
}

boot();
