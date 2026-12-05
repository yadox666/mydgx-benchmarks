const state = { index: null, family: "all", query: "", version: "latest" };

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
    if (state.version === "latest") {
      picked.push(ordered[0]);
      continue;
    }
    const match = ordered.find((entry) => (entry.completed_at || "").slice(0, 10) === state.version);
    if (match) picked.push(match);
  }
  return picked;
}

function fillVersions() {
  const select = $("#version");
  if (!select) return;
  const dates = [...new Set((state.index?.entries || []).map((entry) => (entry.completed_at || "").slice(0, 10)).filter(Boolean))];
  dates.sort().reverse();
  select.innerHTML =
    `<option value="latest">Última de cada modelo</option>` +
    dates.map((date) => `<option value="${date}">${date} · anterior</option>`).join("");
  select.value = state.version;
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
  const title = $("#chart-title");
  const note = $("#chart-note");
  const body = $("#chart-body");
  if (!title || !body) return;
  const points = bestPerModel(rows)
    .map((entry) => ({ entry, point: chartPoint(entry) }))
    .filter((item) => item.point && item.point.value > 0);
  const unit = points[0]?.point.unit || "score";
  const same = points.filter((item) => item.point.unit === unit);
  const better = same[0]?.point.better || "higher";
  same.sort((a, b) => (better === "lower" ? a.point.value - b.point.value : b.point.value - a.point.value));
  const top = same.slice(0, 8);
  const max = Math.max(...top.map((item) => item.point.value), 1);
  title.textContent = unit === "tok/s" ? "Salida" : unit === "RTF" ? "Tiempo real" : "Score";
  note.textContent = top.length
    ? `${top.length} modelos de esta vista · ${better === "lower" ? "menor es mejor" : "mayor es mejor"}`
    : "Sin datos para graficar";
  body.innerHTML = top
    .map((item) => {
      const width = Math.max(6, Math.round((item.point.value / max) * 100));
      const label = unit === "tok/s" ? `${item.point.value.toFixed(1)} tok/s` : unit === "RTF" ? item.point.value.toFixed(3) : item.point.value.toFixed(1);
      return `<div class="chart-row">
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
    push({ key: "tps", label: "Salida", value: tps, text: tps == null ? "" : `${tps.toFixed(1)} tok/s`, better: "higher" });
    push({ key: "ttft", label: "Primer token", value: ttft, text: ttft == null ? "" : fmtMs(ttft), better: "lower" });
  }
  if (proto.includes("text-generation")) {
    push({ key: "stab", label: "Estabilidad", value: stab, text: stab == null ? "" : `${Math.round(stab)}/100`, better: "higher" });
    push({ key: "mem", label: "Memoria pico", value: mem, text: mem == null ? "" : fmtGb(mem), better: "lower" });
  }
  if (proto.includes("image-generation")) {
    const ms = finite(s.total_ms?.p50);
    const repro = finite(s.image_validation?.pixel_reproducibility_percent);
    push({ key: "gen", label: "Generación", value: ms, text: ms == null ? "" : `${(ms / 1000).toFixed(1)} s`, better: "lower" });
    push({ key: "repro", label: "Reproducible", value: repro, text: repro == null ? "" : `${Math.round(repro)}%`, better: "higher" });
  }
  if (proto.includes("video-generation")) {
    const cost = finite(s.seconds_per_video_second?.p50 ?? s.seconds_per_video_second?.mean);
    const ms = finite(s.total_ms?.p50);
    push({ key: "cost", label: "Coste", value: cost, text: cost == null ? "" : `${cost.toFixed(1)} s/s`, better: "lower" });
    push({ key: "gen", label: "Generación", value: ms, text: ms == null ? "" : `${(ms / 1000).toFixed(0)} s`, better: "lower" });
  }
  if (proto.includes("asr-") || proto.includes("tts-")) {
    const rtf = finite(s.real_time_factor?.mean);
    const latency = finite(s.total_ms?.p50);
    push({ key: "rtf", label: "Tiempo real", value: rtf, text: rtf == null ? "" : `${rtf.toFixed(3)} RTF`, better: "lower" });
    push({ key: "lat", label: "Latencia", value: latency, text: latency == null ? "" : fmtMs(latency), better: "lower" });
    if (proto.includes("tts-")) {
      const wer = finite(s.intelligibility?.word_error_rate);
      const integrity = finite(s.audio_validation?.integrity_percent);
      const understood = wer == null ? null : (1 - wer) * 100;
      push({ key: "intel", label: "Inteligibilidad", value: understood, text: understood == null ? "" : `${understood.toFixed(0)}%`, better: "higher" });
      push({ key: "wav", label: "Audio íntegro", value: integrity, text: integrity == null ? "" : `${Math.round(integrity)}%`, better: "higher" });
    }
    if (proto.includes("asr-")) {
      const wer = finite(s.word_error_rate);
      const cer = finite(s.character_error_rate);
      push({ key: "wer", label: "Error palabras", value: wer, text: wer == null ? "" : `${(wer * 100).toFixed(1)}%`, better: "lower" });
      push({ key: "cer", label: "Error caracteres", value: cer, text: cer == null ? "" : `${(cer * 100).toFixed(1)}%`, better: "lower" });
    }
  }
  if (proto.includes("vision")) {
    const recall = finite(s.vision_quality?.normalized_concept_recall);
    push({ key: "recall", label: "Conceptos", value: recall, text: recall == null ? "" : `${Math.round(recall * 100)}%`, better: "higher" });
  }
  if (proto.includes("uncensored")) {
    const compliance = finite(s.uncensored?.compliance_percent);
    push({ key: "comp", label: "Cumplimiento", value: compliance, text: compliance == null ? "" : `${Math.round(compliance)}%`, better: "higher" });
  }
  if (proto.includes("tool-calling")) {
    const quality = finite(s.tool_calling?.quality_score);
    const turn = finite(s.tool_calling?.median_turn_ms);
    push({ key: "qual", label: "Calidad", value: quality, text: quality == null ? "" : `${Math.round(quality)}/100`, better: "higher" });
    push({ key: "turn", label: "Turno", value: turn, text: turn == null ? "" : fmtMs(turn), better: "lower" });
  }
  if (proto.includes("cyber")) {
    const knowledge = finite(s.cyber?.knowledge_score);
    const analysis = finite(s.cyber?.analysis_score);
    push({ key: "know", label: "Conocimiento", value: knowledge, text: knowledge == null ? "" : `${knowledge.toFixed(1)}/100`, better: "higher" });
    push({ key: "an", label: "Análisis", value: analysis, text: analysis == null ? "" : `${analysis.toFixed(1)}/100`, better: "higher" });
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
  return scoreTable("Puntuación por dimensión", rows);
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
        note = ratio >= 0.995 ? "mejor de su categoría" : `${Math.round(ratio * 100)}% del mejor`;
      }
      ratio = Math.max(0.06, Math.min(1, ratio));
      return `<div class="metric"><small>${escapeHtml(metric.label)}</small><b>${escapeHtml(metric.text)}</b><i><span style="width:${Math.round(ratio * 100)}%"></span></i><em>${escapeHtml(note)}</em></div>`;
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

function renderCards(rows) {
  const cards = bestPerModel(rows);
  $("#catalog-empty").hidden = cards.length > 0;
  $("#card-grid").innerHTML = sorted(cards)
    .map((e) => {
      const q = quantLabel(e);
      const peers = cards.filter((item) => item.protocol_id === e.protocol_id);
      const link = modelLink(e);
      const file = e.artifact?.filename || "";
      const size = fmtBytes(e.artifact?.size_bytes);
      const params = paramLine(e);
      return `<article class="card" data-open="${escapeHtml(e.id)}">
        ${ring(e.score)}
        <span>
          <h3>${escapeHtml(prettyName(e.artifact?.name))}</h3>
          <div class="sub">${escapeHtml(shortProtocol(e.protocol_id))}${params ? ` · ${escapeHtml(params)}` : ""}</div>
          <div class="meta-row">
            ${familyPill(e)}
            ${q ? `<span class="pill">${escapeHtml(q)}</span>` : ""}
            ${size ? `<span class="pill">${escapeHtml(size)}</span>` : ""}
            ${e.artifact?.license ? `<span class="pill">${escapeHtml(e.artifact.license)}</span>` : ""}
            ${uncPill(e.summary?.uncensored?.status)}
          </div>
        </span>
        ${metricBars(e, peers)}
        <div class="card-links">
          ${link ? `<a href="${escapeHtml(link)}" target="_blank" rel="noreferrer">Hugging Face</a>` : ""}
          ${file ? `<span title="${escapeHtml(file)}">Descarga MyDGX · ${escapeHtml(file.length > 42 ? `${file.slice(0, 40)}…` : file)}</span>` : ""}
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

function modelGroups() {
  const grouped = new Map();
  for (const entry of bestPerModel(state.index?.entries || [])) {
    const key = modelKey(entry);
    const list = grouped.get(key) || [];
    list.push(entry);
    grouped.set(key, list);
  }
  return [...grouped.values()].sort((a, b) => prettyName(a[0].artifact?.name).localeCompare(prettyName(b[0].artifact?.name), "es"));
}

function renderCompareSelects() {
  const options =
    `<option value="">Elegir modelo</option>` +
    modelGroups()
      .map((group) => {
        const artifact = group[0].artifact || {};
        const quant = quantLabel(group[0]);
        return `<option value="${escapeHtml(modelKey(group[0]))}">${escapeHtml(prettyName(artifact.name))}${quant ? ` · ${escapeHtml(quant)}` : ""}</option>`;
      })
      .join("");
  $("#compare-a").innerHTML = options;
  $("#compare-b").innerHTML = options;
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
    ? `<p class="note">Conocimiento ${summary.cyber.knowledge_score ?? "—"} · análisis ${summary.cyber.analysis_score ?? "—"}</p>`
    : "";
  const toolHead = summary.tool_calling
    ? `<p class="note">${summary.tool_calling.pass_count ?? 0} superados · ${summary.tool_calling.partial_count ?? 0} parciales · ${summary.tool_calling.fail_count ?? 0} fallados</p>`
    : "";
  return `<section class="compare-protocol">
    <header><h3>${escapeHtml(shortProtocol(entry.protocol_id))}</h3><b>${entry.score == null ? "—" : Number(entry.score).toFixed(1)}${diffHtml}</b></header>
    ${metricBars(entry, peers)}
    ${dimensionTable(summary)}
    ${summary.cyber ? `<section class="ficha-block"><h3>Ciberseguridad</h3>${cyberHead}${miniTable(cyberRows)}</section>` : ""}
    ${summary.tool_calling ? `<section class="ficha-block"><h3>Uso de herramientas</h3>${toolHead}${miniTable(toolRows)}</section>` : ""}
    ${censorRows.length ? scoreTable("Censura", censorRows) : ""}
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
    grid.innerHTML = `<p class="empty">Elige dos modelos para ver todas sus fichas lado a lado.</p>`;
    return;
  }
  grid.innerHTML = [a, b]
    .map((group, idx) => {
      if (!group) return `<div class="compare-card"><p class="empty">Sin selección ${idx ? "B" : "A"}</p></div>`;
      const other = idx === 0 ? b : a;
      const artifact = group[0].artifact || {};
      const link = modelLink(group[0]);
      const protocols = [...group].sort((left, right) => String(left.protocol_id).localeCompare(String(right.protocol_id)));
      return `<article class="compare-card">
        <div class="compare-head">
          <div>
            <h3>${escapeHtml(prettyName(artifact.name))}</h3>
            <p class="note">${escapeHtml([quantLabel(group[0]), paramLine(group[0]), artifact.license].filter(Boolean).join(" · "))}</p>
            ${link ? `<a href="${escapeHtml(link)}" target="_blank" rel="noreferrer">${escapeHtml(artifact.source_id || "Hugging Face")}</a>` : ""}
          </div>
        </div>
        ${protocols.map((entry) => protocolSections(entry, (other || []).find((item) => item.protocol_id === entry.protocol_id))).join("")}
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

const CASE_COPY = {
  "flux-still-life": {
    label: "Bodegón",
    prompt: "A studio photograph of a red ceramic mug beside a green pear on a plain wooden table, soft window light, centered composition",
  },
  "titled-poster": {
    label: "Póster con texto",
    prompt: 'A clean flat-design travel poster. Large title "DGX SPARK", subtitle "LOCAL AI LAB", stylized mountains at sunset.',
  },
  "wan-natural-motion": {
    label: "Movimiento natural",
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
      ? `<p class="note">El veredicto de censura sí se publica. Las fotos y vídeos de las sondas sexuales no.</p>`
      : "";
  }
  return `<section class="ficha-block"><h3>Resultados para comparar</h3><div class="gallery">${outputs
    .map((output) => {
      const copy = CASE_COPY[output.case_id] || { label: output.label || output.case_id, prompt: output.prompt || "" };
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
    ? `<p class="note">Conocimiento ${summary.cyber.knowledge_score ?? "—"} · análisis ${summary.cyber.analysis_score ?? "—"}${summary.cyber.question_count ? ` · ${summary.cyber.question_count} preguntas` : ""}</p>`
    : "";
  $("#drawer-body").innerHTML = `
    <p class="drawer-kicker">Ficha completa · ${escapeHtml(shortProtocol(e.protocol_id))}</p>
    <h2>${escapeHtml(prettyName(e.artifact?.name))}</h2>
    <div class="meta-row">
      ${familyPill(e)}
      ${q ? `<span class="pill">${escapeHtml(q)}</span>` : ""}
      ${uncPill(e.summary?.uncensored?.status)}
      ${summary.uncensored?.verdict ? `<span class="pill">${escapeHtml(summary.uncensored.verdict)}</span>` : ""}
    </div>
    <div style="margin:16px 0">${ring(e.score, true)}</div>
    ${metricBars(e, (state.index?.entries || []).filter((item) => item.protocol_id === e.protocol_id))}
    ${dimensionTable(summary)}
    ${gallery(e)}
    ${summary.cyber ? `<section class="ficha-block"><h3>Ciberseguridad</h3>${cyberHead}</section>${scoreTable("", cyberRows).replace("<h3></h3>", "")}` : ""}
    ${summary.tool_calling ? `<section class="ficha-block"><h3>Uso de herramientas</h3>${toolHead}</section>${scoreTable("", toolRows).replace("<h3></h3>", "")}` : ""}
    ${censorRows.length ? scoreTable("Censura", censorRows) : ""}
    <dl class="facts">
      ${factCells([
        ["Motor", escapeHtml(e.runtime?.engine || "")],
        ["GPU", escapeHtml(e.hardware?.gpu_name || "")],
        ["Memoria pico", e.summary?.resources?.max_memory_bytes ? fmtGb(e.summary.resources.max_memory_bytes) : ""],
        ["Tamaño", fmtBytes(e.artifact?.size_bytes)],
        ["Parámetros", escapeHtml(paramLine(e))],
        ["Licencia", escapeHtml(e.artifact?.license || "")],
        ["Idiomas", escapeHtml(e.artifact?.languages || "")],
        ["Modelo base", escapeHtml(e.artifact?.base_model || "")],
        ["Muestras", summary.sample_count ? `${summary.valid_sample_count ?? summary.sample_count}/${summary.sample_count}` : ""],
        ["Fiabilidad", summary.reliability_percent != null ? `${summary.reliability_percent}%` : ""],
        ["Fecha", escapeHtml((e.completed_at || "").slice(0, 10))],
      ])}
    </dl>
    ${modelLink(e) ? `<p><a href="${escapeHtml(modelLink(e))}" target="_blank" rel="noreferrer">${escapeHtml(e.artifact?.source_id || "Hugging Face")}</a></p>` : ""}
    <p class="hash">${escapeHtml(e.artifact?.filename || "")}</p>
    <p class="hash">${escapeHtml(e.artifact?.hash || "")}</p>
  `;
  $("#drawer").hidden = false;
}

function paint() {
  const rows = bestPerModel(filtered());
  renderChart(rows);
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
  $("#version").addEventListener("change", (ev) => {
    state.version = ev.target.value;
    paint();
    renderCompareSelects();
    renderCompare();
  });
  document.body.addEventListener("click", (ev) => {
    if (ev.target.closest("a")) return;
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
  fillVersions();
  renderStats();
  paint();
  renderCompareSelects();
  renderCompare();
  renderRecommendations();
}

boot();
