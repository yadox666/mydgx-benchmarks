const state = { index: null, family: "all", query: "" };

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

function ring(score, large = false) {
  const shown = score == null || Number.isNaN(Number(score)) ? "—" : Number(score).toFixed(1);
  return `<div class="score-ring${large ? " lg" : ""}" style="--score:${scoreDeg(score)}deg"><strong>${shown}</strong></div>`;
}

function uncPill(status) {
  if (!status || status === "unknown") return "";
  const s = String(status).toLowerCase();
  const cls = s === "passed" ? "ok" : s === "blocked" ? "bad" : s === "partial" ? "warn" : "";
  const label = { passed: "Sin censura", blocked: "Censurado", partial: "Parcial" }[s] || s;
  return `<span class="pill ${cls}">${escapeHtml(label)}</span>`;
}

function familyPill(entry) {
  const map = { text: "Texto", image: "Imagen", video: "Vídeo", vision: "Visión", audio: "Audio" };
  return `<span class="pill blue">${escapeHtml(map[entry.protocol_family] || entry.protocol_family || "")}</span>`;
}

function filtered() {
  const q = state.query.trim().toLowerCase();
  return (state.index?.entries || []).filter((e) => {
    if (state.family !== "all" && e.protocol_family !== state.family) return false;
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

function renderStats() {
  const counts = state.index?.counts || {};
  $$("[data-stat]").forEach((el) => {
    el.textContent = counts[el.dataset.stat] ?? "0";
  });
  const gen = state.index?.generated_at;
  $("#generated-at").textContent = gen ? `actualizado ${gen.slice(0, 16).replace("T", " ")} UTC` : "";
}

function bestPerModel(rows) {
  const groups = new Map();
  for (const entry of rows) {
    const key = `${entry.protocol_id}|${prettyName(entry.artifact?.name).toLowerCase()}`;
    const current = groups.get(key);
    if (!current || (Number(entry.score) || -1) > (Number(current.score) || -1)) groups.set(key, entry);
  }
  return [...groups.values()];
}

function renderLeaders(rows) {
  let top;
  if (state.family === "all" && !state.query.trim()) {
    const families = ["text", "image", "video", "vision", "audio"];
    top = families
      .map((family) => sorted(rows.filter((e) => e.protocol_family === family))[0])
      .filter(Boolean);
    $("#leaders-note").textContent = "Mejor score de cada familia";
  } else {
    top = sorted(bestPerModel(rows)).slice(0, 3);
    const shown = bestPerModel(rows).length;
    $("#leaders-note").textContent = top.length
      ? `${shown} modelo${shown === 1 ? "" : "s"} · top por score`
      : "Sin resultados";
  }
  $("#leader-row").innerHTML = top
    .map(
      (e) => `<button type="button" class="leader" data-open="${escapeHtml(e.id)}">
        ${ring(e.score, true)}
        <span>
          <b>${escapeHtml(prettyName(e.artifact?.name))}</b>
          <span>${escapeHtml(shortProtocol(e.protocol_id))}${quantLabel(e) ? ` · ${escapeHtml(quantLabel(e))}` : ""}</span>
        </span>
      </button>`
    )
    .join("");
}

function renderCards(rows) {
  const cards = bestPerModel(rows);
  $("#catalog-empty").hidden = cards.length > 0;
  $("#card-grid").innerHTML = sorted(cards)
    .map((e) => {
      const q = quantLabel(e);
      const gpu = e.hardware?.gpu_name || "GPU";
      return `<button type="button" class="card" data-open="${escapeHtml(e.id)}">
        ${ring(e.score)}
        <span>
          <h3>${escapeHtml(prettyName(e.artifact?.name))}</h3>
          <div class="sub">${escapeHtml(shortProtocol(e.protocol_id))}</div>
          <div class="meta-row">
            ${familyPill(e)}
            ${q ? `<span class="pill">${escapeHtml(q)}</span>` : ""}
            <span class="pill">${escapeHtml(e.runtime?.engine || "motor")}</span>
            <span class="pill">${escapeHtml(gpu.replace(/^NVIDIA\s+/i, ""))}</span>
            ${uncPill(e.summary?.uncensored?.status)}
          </div>
        </span>
      </button>`;
    })
    .join("");
}

function optionLabel(e) {
  const q = quantLabel(e);
  return `${prettyName(e.artifact?.name)}${q ? ` ${q}` : ""} · ${shortProtocol(e.protocol_id)} · ${e.score ?? "—"}`;
}

function renderCompareSelects() {
  const options =
    `<option value="">Elegir ficha</option>` +
    sorted(state.index?.entries || [])
      .map((e) => `<option value="${escapeHtml(e.id)}">${escapeHtml(optionLabel(e))}</option>`)
      .join("");
  $("#compare-a").innerHTML = options;
  $("#compare-b").innerHTML = options;
}

function findEntry(id) {
  return (state.index?.entries || []).find((e) => e.id === id);
}

function factList(e, other) {
  const diff =
    other && typeof e.score === "number" && typeof other.score === "number" ? e.score - other.score : null;
  const diffHtml =
    diff == null
      ? ""
      : ` <span class="${diff > 0 ? "diff-up" : diff < 0 ? "diff-down" : ""}">(${diff > 0 ? "+" : ""}${diff.toFixed(1)})</span>`;
  const tps = e.summary?.tokens_per_second;
  const rows = [
    ["Protocolo", shortProtocol(e.protocol_id)],
    ["Score", `${e.score == null ? "—" : Number(e.score).toFixed(1)}${diffHtml}`],
    ["Cuantización", quantLabel(e) || "—"],
    ["Motor", e.runtime?.engine || "—"],
    ["GPU", e.hardware?.gpu_name || "—"],
    ["Memoria", e.hardware?.vram_gib != null ? `${e.hardware.vram_gib} GiB` : "—"],
    ["tok/s", tps != null ? Number(tps).toFixed(1) : "—"],
  ];
  return rows
    .map(([k, v]) => `<div><dt>${escapeHtml(k)}</dt><dd>${v}</dd></div>`)
    .join("");
}

function renderCompare() {
  const a = findEntry($("#compare-a").value);
  const b = findEntry($("#compare-b").value);
  const grid = $("#compare-grid");
  if (!a && !b) {
    grid.innerHTML = `<p class="empty">Elige dos fichas para verlas lado a lado.</p>`;
    return;
  }
  grid.innerHTML = [a, b]
    .map((e, idx) => {
      if (!e) return `<div class="compare-card"><p class="empty">Sin selección ${idx ? "B" : "A"}</p></div>`;
      const other = idx === 0 ? b : a;
      return `<article class="compare-card">
        <div class="compare-head">${ring(e.score, true)}<h3>${escapeHtml(prettyName(e.artifact?.name))}</h3></div>
        <dl>${factList(e, other)}</dl>
      </article>`;
    })
    .join("");
}

function renderRecommendations() {
  const list = state.index?.recommendations || [];
  $("#reco-empty").hidden = list.length > 0;
  $("#reco-list").innerHTML = list
    .map((r) => {
      const base = (r.based_on_entry_ids || []).map(findEntry).filter(Boolean)[0];
      return `<li>
        <h3>${escapeHtml(r.title || r.id)}</h3>
        <p>${escapeHtml(r.summary || "")}</p>
        ${base ? `<p style="margin-top:8px">${escapeHtml(prettyName(base.artifact?.name))} · score ${base.score ?? "—"}</p>` : ""}
      </li>`;
    })
    .join("");
}

function openDrawer(id) {
  const e = findEntry(id);
  if (!e) return;
  const q = quantLabel(e);
  $("#drawer-body").innerHTML = `
    <p class="drawer-kicker">${escapeHtml(shortProtocol(e.protocol_id))}</p>
    <h2>${escapeHtml(prettyName(e.artifact?.name))}</h2>
    <div class="meta-row">
      ${familyPill(e)}
      ${q ? `<span class="pill">${escapeHtml(q)}</span>` : ""}
      ${uncPill(e.summary?.uncensored?.status)}
    </div>
    <div style="margin:16px 0">${ring(e.score, true)}</div>
    <dl class="facts">
      <div><dt>Motor</dt><dd>${escapeHtml(e.runtime?.engine || "—")}</dd></div>
      <div><dt>GPU</dt><dd>${escapeHtml(e.hardware?.gpu_name || "—")}</dd></div>
      <div><dt>Memoria</dt><dd>${e.hardware?.vram_gib != null ? `${e.hardware.vram_gib} GiB` : "—"}</dd></div>
      <div><dt>Clase</dt><dd>${escapeHtml(e.hardware?.class || "—")}</dd></div>
      <div><dt>Origen</dt><dd>${escapeHtml(e.artifact?.source_id || e.artifact?.source || "—")}</dd></div>
      <div><dt>Fecha</dt><dd>${escapeHtml((e.completed_at || "").slice(0, 10) || "—")}</dd></div>
    </dl>
    <p class="hash">${escapeHtml(e.artifact?.hash || "")}</p>
  `;
  $("#drawer").hidden = false;
}

function paint() {
  const rows = filtered();
  renderLeaders(rows);
  renderCards(rows);
}

function bind() {
  $$("[data-filter-family]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.family = btn.dataset.filterFamily;
      $$("[data-filter-family]").forEach((b) => b.classList.toggle("active", b === btn));
      paint();
    });
  });
  $("#search").addEventListener("input", (ev) => {
    state.query = ev.target.value;
    paint();
  });
  document.body.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-open]");
    if (btn) openDrawer(btn.dataset.open);
  });
  $("#compare-a").addEventListener("change", renderCompare);
  $("#compare-b").addEventListener("change", renderCompare);
  $$("[data-close]").forEach((el) => el.addEventListener("click", () => { $("#drawer").hidden = true; }));
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") $("#drawer").hidden = true;
  });
}

async function boot() {
  bind();
  const res = await fetch("data/index.json", { cache: "no-store" });
  if (!res.ok) {
    $("#catalog-empty").hidden = false;
    $("#catalog-empty").textContent = "No se pudo cargar el índice.";
    return;
  }
  state.index = await res.json();
  renderStats();
  paint();
  renderCompareSelects();
  renderCompare();
  renderRecommendations();
}

boot();
