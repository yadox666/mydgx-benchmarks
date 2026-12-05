#!/usr/bin/env python3
"""Render selected MyDGX markdown docs into static HTML pages."""

from __future__ import annotations

import html
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "site" / "docs"
SOURCE = Path(__file__).resolve().parents[2] / "docs"

PAGES = [
    ("informes/Informe_DGX_Spark_25_Modelos_y_Perfiles_Memoria_Cyber_Harness_medido.md", "informe.html", "es"),
    ("es/benchmarks.md", "es/benchmarks.html", "es"),
    ("en/benchmarks.md", "en/benchmarks.html", "en"),
    ("es/modelos-probados.md", "es/modelos.html", "es"),
    ("en/modelos-probados.md", "en/modelos.html", "en"),
    ("es/cyber-harness-profiles.md", "es/cyber-harness.html", "es"),
    ("en/cyber-harness-profiles.md", "en/cyber-harness.html", "en"),
]


def inline(text: str) -> str:
    text = re.sub(r"<br\s*/?>", "\n", text, flags=re.I)
    text = re.sub(r"</?p[^>]*>", "", text, flags=re.I)
    text = re.sub(r"</?sub>", "", text, flags=re.I)
    text = re.sub(r"</?strong>", "**", text, flags=re.I)
    escaped = html.escape(text)
    escaped = re.sub(r"`([^`]+)`", r"<code>\1</code>", escaped)
    escaped = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", escaped)
    escaped = re.sub(r"(?<!\*)\*([^*]+)\*(?!\*)", r"<em>\1</em>", escaped)
    escaped = re.sub(
        r"\[([^\]]+)\]\(([^)]+)\)",
        lambda m: f'<a href="{html.escape(m.group(2), quote=True)}">{m.group(1)}</a>',
        escaped,
    )
    return escaped


def render(markdown: str) -> str:
    lines = markdown.replace("\r\n", "\n").split("\n")
    out: list[str] = []
    i = 0
    paragraph: list[str] = []

    def flush_paragraph() -> None:
        if paragraph:
            out.append(f"<p>{inline(' '.join(paragraph))}</p>")
            paragraph.clear()

    while i < len(lines):
        line = lines[i]
        stripped = line.strip()
        if not stripped:
            flush_paragraph()
            i += 1
            continue
        if stripped.startswith("```"):
            flush_paragraph()
            buff: list[str] = []
            i += 1
            while i < len(lines) and not lines[i].strip().startswith("```"):
                buff.append(html.escape(lines[i]))
                i += 1
            out.append(f"<pre><code>{chr(10).join(buff)}</code></pre>")
            i += 1
            continue
        if stripped.startswith("|") and stripped.endswith("|"):
            flush_paragraph()
            rows: list[str] = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                rows.append(lines[i].strip())
                i += 1
            parsed = []
            for row in rows:
                if re.fullmatch(r"\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?", row):
                    continue
                cells = [inline(cell.strip()) for cell in row.strip("|").split("|")]
                parsed.append(cells)
            if not parsed:
                continue
            head, body = parsed[0], parsed[1:]
            table = ["<div class=\"table-wrap\"><table><thead><tr>"]
            table.extend(f"<th>{cell}</th>" for cell in head)
            table.append("</tr></thead><tbody>")
            for cells in body:
                table.append("<tr>" + "".join(f"<td>{cell}</td>" for cell in cells) + "</tr>")
            table.append("</tbody></table></div>")
            out.append("".join(table))
            continue
        heading = re.match(r"^(#{1,4})\s+(.*)$", stripped)
        if heading:
            flush_paragraph()
            level = len(heading.group(1))
            out.append(f"<h{level}>{inline(heading.group(2))}</h{level}>")
            i += 1
            continue
        if stripped.startswith(">"):
            flush_paragraph()
            quote: list[str] = []
            while i < len(lines) and lines[i].strip().startswith(">"):
                quote.append(lines[i].strip().lstrip(">").strip())
                i += 1
            out.append(f"<blockquote><p>{inline(' '.join(quote))}</p></blockquote>")
            continue
        if re.match(r"^[-*]\s+", stripped):
            flush_paragraph()
            items: list[str] = []
            while i < len(lines) and re.match(r"^[-*]\s+", lines[i].strip()):
                items.append(re.sub(r"^[-*]\s+", "", lines[i].strip()))
                i += 1
            out.append("<ul>" + "".join(f"<li>{inline(item)}</li>" for item in items) + "</ul>")
            continue
        if re.match(r"^\d+\.\s+", stripped):
            flush_paragraph()
            items = []
            while i < len(lines) and re.match(r"^\d+\.\s+", lines[i].strip()):
                items.append(re.sub(r"^\d+\.\s+", "", lines[i].strip()))
                i += 1
            out.append("<ol>" + "".join(f"<li>{inline(item)}</li>" for item in items) + "</ol>")
            continue
        if stripped in {"---", "***"}:
            flush_paragraph()
            out.append("<hr>")
            i += 1
            continue
        paragraph.append(stripped)
        i += 1
    flush_paragraph()
    return "\n".join(out)


def page(title: str, body: str, lang: str, depth: int) -> str:
    prefix = "../" * depth
    back = "Catálogo" if lang == "es" else "Catalog"
    docs = "Documentos" if lang == "es" else "Documents"
    return f"""<!DOCTYPE html>
<html lang="{lang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>{html.escape(title)} · MyDGX Benchmarks</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@450;550;650;750&display=swap" rel="stylesheet" />
  <link rel="icon" href="{prefix}favicon.svg" type="image/svg+xml" />
  <link rel="stylesheet" href="{prefix}assets/app.css?v=docs" />
  <link rel="stylesheet" href="{prefix}assets/docs.css?v=docs" />
</head>
<body>
  <header class="top">
    <a class="brand" href="{prefix}index.html">
      <span class="brand-mark" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M4 16V8l8-4 8 4v8l-8 4-8-4z" stroke="#13200b" stroke-width="1.8"/><path d="M12 12l8-4M12 12v8M12 12L4 8" stroke="#13200b" stroke-width="1.8"/></svg>
      </span>
      <span><strong>MyDGX</strong><em>Benchmarks</em></span>
    </a>
    <nav>
      <a href="{prefix}index.html">{back}</a>
      <a href="{prefix}docs/index.html">{docs}</a>
      <a href="https://github.com/yadox666/MyDGX">Download</a>
    </nav>
  </header>
  <main class="doc">
    <article>
{body}
    </article>
  </main>
</body>
</html>
"""


def title_of(markdown: str, fallback: str) -> str:
    for line in markdown.splitlines():
        if line.startswith("# "):
            return re.sub(r"[*_`]", "", line[2:]).strip()
    return fallback


def main() -> int:
    for source_rel, target_rel, lang in PAGES:
        source = SOURCE / source_rel
        markdown = source.read_text(encoding="utf-8")
        target = DOCS / target_rel
        target.parent.mkdir(parents=True, exist_ok=True)
        depth = len(Path(target_rel).parts)
        target.write_text(
            page(title_of(markdown, target.stem), render(markdown), lang, depth),
            encoding="utf-8",
        )
        print(target.relative_to(ROOT))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
