const state = {
  index: null,
  family: "all",
  query: "",
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

function fmtScore(score) {
  if (score == null || Number.isNaN(Number(score))) return "—";
  return Number(score).toFixed(1);
}

function uncensoredBadge(status) {
  const s = (status || "unknown").toLowerCase();
  const cls =
    s === "passed" ? "ok" : s === "blocked" ? "bad" : s === "partial" ? "warn" : "";
  return `<span class="badge ${cls}">${s}</span>`;
}

function entryLabel(e) {
  const q = e.artifact?.quantization ? ` · ${e.artifact.quantization}` : "";
  return `${e.artifact?.name || e.id}${q} (${e.protocol_id})`;
}

function shortProtocol(id) {
  return String(id || "").replace(/^mydgx-/, "");
}

function filteredEntries() {
  const q = state.query.trim().toLowerCase();
  return (state.index?.entries || []).filter((e) => {
    if (state.family !== "all" && e.protocol_family !== state.family) return false;
    if (!q) return true;
    const hay = [
      e.artifact?.name,
      e.artifact?.quantization,
      e.runtime?.engine,
      e.hardware?.gpu_name,
      e.protocol_id,
      e.id,
      e.contributor?.label,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
}

function renderStats() {
  const counts = state.index?.counts || {};
  $$("[data-stat]").forEach((el) => {
    el.textContent = counts[el.dataset.stat] ?? "0";
  });
  const gen = state.index?.generated_at;
  $("#generated-at").textContent = gen ? `Generado ${gen}` : "";
}

function renderTable() {
  const tbody = $("#catalog-table tbody");
  const rows = filteredEntries();
  $("#catalog-empty").hidden = rows.length > 0;
  tbody.innerHTML = rows
    .map((e) => {
      const unc = e.summary?.uncensored?.status;
      return `<tr>
        <td>
          <span class="name">${escapeHtml(e.artifact?.name || e.id)}</span>
          <span class="meta">${escapeHtml(e.artifact?.quantization || "—")} · ${escapeHtml(e.artifact?.hash?.slice(0, 10) || "")}</span>
        </td>
        <td><span class="name">${escapeHtml(shortProtocol(e.protocol_id))}</span><span class="meta">${escapeHtml(e.protocol_family || "")}</span></td>
        <td class="score">${fmtScore(e.score)}</td>
        <td>${escapeHtml(e.runtime?.engine || "—")}</td>
        <td>${escapeHtml(e.hardware?.gpu_name || "—")}${e.hardware?.vram_gib != null ? ` <span class="meta">${e.hardware.vram_gib} GiB</span>` : ""}</td>
        <td>${uncensoredBadge(unc)}</td>
        <td><button type="button" class="linkish" data-open="${escapeAttr(e.id)}">Ver</button></td>
      </tr>`;
    })
    .join("");
}

function renderCompareSelects() {
  const entries = state.index?.entries || [];
  const options =
    `<option value="">—</option>` +
    entries.map((e) => `<option value="${escapeAttr(e.id)}">${escapeHtml(entryLabel(e))}</option>`).join("");
  $("#compare-a").innerHTML = options;
  $("#compare-b").innerHTML = options;
}

function findEntry(id) {
  return (state.index?.entries || []).find((e) => e.id === id);
}

function renderCompare() {
  const a = findEntry($("#compare-a").value);
  const b = findEntry($("#compare-b").value);
  const grid = $("#compare-grid");
  if (!a && !b) {
    grid.innerHTML = `<p class="empty">Selecciona dos fichas para comparar.</p>`;
    return;
  }
  grid.innerHTML = [a, b]
    .map((e, idx) => {
      if (!e) return `<div class="compare-card"><p class="empty">Sin selección ${idx ? "B" : "A"}</p></div>`;
      const other = idx === 0 ? b : a;
      const scoreDiff =
        other && typeof e.score === "number" && typeof other.score === "number"
          ? e.score - other.score
          : null;
      const diffClass =
        scoreDiff == null ? "" : scoreDiff > 0 ? "diff-up" : scoreDiff < 0 ? "diff-down" : "";
      const diffText =
        scoreDiff == null ? "" : ` <span class="${diffClass}">(${scoreDiff > 0 ? "+" : ""}${scoreDiff.toFixed(1)})</span>`;
      return `<div class="compare-card">
        <h3>${escapeHtml(e.artifact?.name || e.id)}</h3>
        <dl>
          <div><dt>Protocolo</dt><dd>${escapeHtml(e.protocol_id)}</dd></div>
          <div><dt>Score</dt><dd>${fmtScore(e.score)}${diffText}</dd></div>
          <div><dt>Cuantización</dt><dd>${escapeHtml(e.artifact?.quantization || "—")}</dd></div>
          <div><dt>Motor</dt><dd>${escapeHtml(e.runtime?.engine || "—")}</dd></div>
          <div><dt>GPU</dt><dd>${escapeHtml(e.hardware?.gpu_name || "—")}</dd></div>
          <div><dt>VRAM</dt><dd>${e.hardware?.vram_gib != null ? `${e.hardware.vram_gib} GiB` : "—"}</dd></div>
          <div><dt>Sin censura</dt><dd>${uncensoredBadge(e.summary?.uncensored?.status)}</dd></div>
          <div><dt>tps / latencia</dt><dd>${e.summary?.tokens_per_second != null ? Number(e.summary.tokens_per_second).toFixed(1) : "—"} / ${e.summary?.latency_ms != null ? Math.round(e.summary.latency_ms) + " ms" : "—"}</dd></div>
        </dl>
      </div>`;
    })
    .join("");
}

function renderRecommendations() {
  const list = state.index?.recommendations || [];
  $("#reco-empty").hidden = list.length > 0;
  $("#reco-list").innerHTML = list
    .map(
      (r) => `<li>
        <h3>${escapeHtml(r.title || r.id)}</h3>
        <p>${escapeHtml(r.summary || r.description || "")}</p>
        <p><code>${escapeHtml((r.based_on_entry_ids || []).join(", "))}</code></p>
      </li>`
    )
    .join("");
}

function openDrawer(id) {
  const e = findEntry(id);
  if (!e) return;
  $("#drawer-title").textContent = e.artifact?.name || e.id;
  $("#drawer-body").innerHTML = `
    <p><span class="badge">${escapeHtml(e.protocol_id)}</span> ${uncensoredBadge(e.summary?.uncensored?.status)}</p>
    <p><strong>Score</strong> ${fmtScore(e.score)} · <strong>Motor</strong> ${escapeHtml(e.runtime?.engine || "—")}</p>
    <p><strong>GPU</strong> ${escapeHtml(e.hardware?.gpu_name || "—")} · ${e.hardware?.vram_gib != null ? e.hardware.vram_gib + " GiB" : "—"}</p>
    <p><strong>Artefacto</strong> <code>${escapeHtml(e.artifact?.hash || "")}</code></p>
    <pre>${escapeHtml(JSON.stringify(e, null, 2))}</pre>
  `;
  $("#drawer").hidden = false;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeAttr(value) {
  return escapeHtml(value).replace(/'/g, "&#39;");
}

function bind() {
  $$("[data-filter-family]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.family = btn.dataset.filterFamily;
      $$("[data-filter-family]").forEach((b) => b.classList.toggle("active", b === btn));
      renderTable();
    });
  });
  $("#search").addEventListener("input", (ev) => {
    state.query = ev.target.value;
    renderTable();
  });
  $("#catalog-table").addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-open]");
    if (btn) openDrawer(btn.dataset.open);
  });
  $("#compare-a").addEventListener("change", renderCompare);
  $("#compare-b").addEventListener("change", renderCompare);
  $$("[data-close]").forEach((el) =>
    el.addEventListener("click", () => {
      $("#drawer").hidden = true;
    })
  );
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") $("#drawer").hidden = true;
  });
}

async function boot() {
  bind();
  const res = await fetch("data/index.json", { cache: "no-store" });
  if (!res.ok) {
    $("#catalog-empty").hidden = false;
    $("#catalog-empty").textContent = "No se pudo cargar data/index.json. Ejecuta scripts/build_index.py.";
    return;
  }
  state.index = await res.json();
  renderStats();
  renderTable();
  renderCompareSelects();
  renderCompare();
  renderRecommendations();
}

boot();
