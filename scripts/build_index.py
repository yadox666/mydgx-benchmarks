#!/usr/bin/env python3
"""Build data/index.json from validated catalog entries."""

from __future__ import annotations

import json
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
RUNS = ROOT / "runs"
DATA = ROOT / "data"
RECOMMENDATIONS = ROOT / "recommendations"


def load_entries() -> list[dict[str, Any]]:
    entries: list[dict[str, Any]] = []
    for path in sorted(RUNS.rglob("*.json")):
        if "examples" in path.parts:
            continue
        entry = json.loads(path.read_text(encoding="utf-8"))
        entry["_path"] = str(path.relative_to(ROOT)).replace("\\", "/")
        entries.append(entry)
    entries.sort(
        key=lambda e: (
            -(float(e["score"]) if isinstance(e.get("score"), (int, float)) else -1),
            str(e.get("completed_at") or e.get("submitted_at") or ""),
        ),
        reverse=False,
    )
    # Highest score first
    entries.sort(
        key=lambda e: (
            float(e["score"]) if isinstance(e.get("score"), (int, float)) else -1.0,
            str(e.get("completed_at") or ""),
        ),
        reverse=True,
    )
    return entries



def _hay(entry: dict[str, Any]) -> str:
    artifact = entry.get("artifact") or {}
    return " ".join(
        str(part)
        for part in (
            artifact.get("source_id"),
            artifact.get("name"),
            artifact.get("filename"),
            artifact.get("base_model"),
        )
        if part
    )


def _mem_gib(entry: dict[str, Any]) -> float:
    artifact = entry.get("artifact") or {}
    size = float(artifact.get("size_bytes") or 0)
    if size > 0:
        return max(0.8, size / 1024**3 * 1.25)
    params = float(artifact.get("parameters_b") or 0)
    if params > 0:
        return max(0.8, params * 0.7)
    return 6.0


def build_suggested_profile(entries: list[dict[str, Any]]) -> dict[str, Any] | None:
    """Llama chat included + best general catalog fits under a Spark budget."""
    import re

    uncensored = re.compile(
        r"uncensored|abliterat|\bablit|heretic|derestrict|unrestrict|unleashed|unfiltered|nsfw|dolphin",
        re.I,
    )
    chat_included = re.compile(r"(?:^|[^a-z0-9])llama3\.2:3b(?:[^a-z0-9]|$)", re.I)
    coding = re.compile(
        r"(?:^|[^a-z0-9])(?:coder|codestral|starcoder|devstral|opencode|codegemma|codellama|deepseek[-_. ]?coder|qwen[-_. ]?coder|code)(?:[^a-z0-9]|$)",
        re.I,
    )
    medical = re.compile(r"medgemma|medical|medicine|biomed|clinical", re.I)
    budget = 96.0

    def ok(entry: dict[str, Any]) -> bool:
        if entry.get("valid") is False:
            return False
        protocol = str(entry.get("protocol_id") or "")
        if "uncensored" in protocol:
            return False
        return not uncensored.search(_hay(entry))

    def fit(entry: dict[str, Any], role: str) -> float:
        score = float(entry["score"]) if isinstance(entry.get("score"), (int, float)) else -1.0
        hay = _hay(entry)
        if role in {"vision", "chat"} and medical.search(hay):
            score -= 15
        score -= min(12.0, _mem_gib(entry) / 8)
        return score

    latest: dict[str, dict[str, Any]] = {}
    for entry in entries:
        if not ok(entry):
            continue
        artifact = entry.get("artifact") or {}
        key = f"{entry.get('protocol_id')}|{str(artifact.get('source_id') or artifact.get('name') or '').lower()}|{str(artifact.get('quantization') or '').lower()}"
        prev = latest.get(key)
        if not prev or str(entry.get("completed_at") or "") > str(prev.get("completed_at") or ""):
            latest[key] = entry
    rows = list(latest.values())

    used_keys: set[str] = set()
    used = 0.0
    slots: list[dict[str, Any]] = []

    def model_key(entry: dict[str, Any]) -> str:
        artifact = entry.get("artifact") or {}
        return f"{str(artifact.get('source_id') or artifact.get('name') or '').lower()}|{str(artifact.get('quantization') or '').lower()}"

    def take(role: str, candidates: list[dict[str, Any]], prefer: re.Pattern[str] | None = None) -> None:
        nonlocal used
        remaining = budget - used
        ranked = sorted(candidates, key=lambda entry: fit(entry, role), reverse=True)
        if prefer is not None:
            preferred = [entry for entry in ranked if prefer.search(_hay(entry))]
            if preferred:
                ranked = preferred + [entry for entry in ranked if not prefer.search(_hay(entry))]
        for entry in ranked:
            key = model_key(entry)
            if key in used_keys:
                continue
            mem = _mem_gib(entry)
            if mem > remaining + 0.05:
                continue
            used_keys.add(key)
            used += mem
            artifact = entry.get("artifact") or {}
            slots.append(
                {
                    "role": role,
                    "entry_id": entry.get("id"),
                    "source_id": artifact.get("source_id") or artifact.get("name"),
                    "quantization": artifact.get("quantization"),
                    "score": entry.get("score"),
                    "mem_gib": round(mem, 2),
                    "included": bool(prefer and prefer.search(_hay(entry))),
                }
            )
            return

    text = [e for e in rows if e.get("protocol_family") == "text" and "text-generation" in str(e.get("protocol_id") or "")]
    vision = [e for e in rows if e.get("protocol_family") == "vision"]
    image = [e for e in rows if e.get("protocol_family") == "image" and "image-generation" in str(e.get("protocol_id") or "")]
    tts = [e for e in rows if "tts-" in str(e.get("protocol_id") or "")]
    asr = [e for e in rows if "asr-" in str(e.get("protocol_id") or "")]
    code_rows = [e for e in text if coding.search(_hay(e))]

    take("chat", text, chat_included)
    if not any(slot["role"] == "chat" for slot in slots):
        take("chat", text)
    take("coding", code_rows)
    take("vision", vision)
    take("image", image)
    take("tts", tts)
    take("asr", asr)
    if not slots:
        return None
    return {
        "schema": "mydgx-profile-recommendation",
        "schema_version": 1,
        "id": "spark-starter-multimodal",
        "title": "DGX Spark starter · Llama chat + best fits",
        "protocol_id": "mydgx-text-generation-v1",
        "summary": (
            "Chat slot locked to the included llama3.2:3b. Other slots are the best measured "
            "catalog models that fit a ~96 GiB Spark budget, preferring general-purpose picks."
        ),
        "based_on_entry_ids": [slot["entry_id"] for slot in slots if slot.get("entry_id")],
        "profile_hints": {
            "engine": "mixed",
            "budget_gib": budget,
            "used_gib": round(used, 2),
            "slots": slots,
            "notes": "Generated from catalog scores and artifact size. Confirm in MyDGX before applying.",
        },
    }


def load_recommendations() -> list[dict[str, Any]]:
    if not RECOMMENDATIONS.exists():
        return []
    out: list[dict[str, Any]] = []
    for path in sorted(RECOMMENDATIONS.glob("*.json")):
        item = json.loads(path.read_text(encoding="utf-8"))
        item["_path"] = str(path.relative_to(ROOT)).replace("\\", "/")
        out.append(item)
    return out



def model_key(entry: dict[str, Any]) -> str:
    artifact = entry.get("artifact") or {}
    who = str(artifact.get("source_id") or artifact.get("name") or "").lower()
    quant = str(artifact.get("quantization") or "").lower()
    return f"{who}|{quant}"


def model_counts(entries: list[dict[str, Any]]) -> dict[str, int]:
    """Unique models (source + quantization), not benchmark runs."""
    all_models: set[str] = set()
    by_family = {family: set() for family in ("text", "image", "video", "vision", "audio")}
    for entry in entries:
        key = model_key(entry)
        all_models.add(key)
        family = entry.get("protocol_family")
        if family in by_family:
            by_family[family].add(key)
    return {
        "models": len(all_models),
        "entries": len(all_models),  # legacy key used by older site builds
        "text": len(by_family["text"]),
        "image": len(by_family["image"]),
        "video": len(by_family["video"]),
        "vision": len(by_family["vision"]),
        "audio": len(by_family["audio"]),
    }


def leaderboard(
    entries: list[dict[str, Any]], *, protocol: str | None = None, family: str | None = None, limit: int = 20
) -> list[dict[str, Any]]:
    rows = [
        e
        for e in entries
        if e.get("valid")
        and (protocol is None or e.get("protocol_id") == protocol)
        and (family is None or e.get("protocol_family") == family)
    ]
    return [
        {
            "id": e["id"],
            "name": e["artifact"]["name"],
            "protocol_id": e.get("protocol_id"),
            "score": e.get("score"),
            "quantization": e["artifact"].get("quantization"),
            "engine": e["runtime"].get("engine"),
            "gpu": (e.get("hardware") or {}).get("gpu_name"),
            "vram_gib": (e.get("hardware") or {}).get("vram_gib"),
            "uncensored": ((e.get("summary") or {}).get("uncensored") or {}).get("status"),
        }
        for e in rows[:limit]
    ]


def main() -> int:
    entries = load_entries()
    recommendations = load_recommendations()
    suggested = build_suggested_profile(entries)
    if suggested:
        recommendations = [suggested] + [item for item in recommendations if item.get("id") != suggested["id"]]
        out_reco = RECOMMENDATIONS / "spark-starter-multimodal.json"
        out_reco.write_text(json.dumps(suggested, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    index = {
        "schema": "mydgx-catalog-index",
        "schema_version": 1,
        "generated_at": datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z"),
        "counts": {
            **model_counts(entries),
            "benchmarks": len(entries),
            "recommendations": len(recommendations),
        },
        "leaderboards": {
            "text": leaderboard(entries, family="text"),
            "image": leaderboard(entries, family="image"),
            "video": leaderboard(entries, family="video"),
            "vision": leaderboard(entries, family="vision"),
            "audio": leaderboard(entries, family="audio"),
        },
        "entries": [
            {
                "id": e["id"],
                "protocol_id": e["protocol_id"],
                "protocol_family": e.get("protocol_family"),
                "score": e.get("score"),
                "valid": e.get("valid"),
                "artifact": e.get("artifact"),
                "runtime": e.get("runtime"),
                "hardware": e.get("hardware"),
                "summary": e.get("summary"),
                "outputs": e.get("outputs") or [],
                "completed_at": e.get("completed_at"),
                "submitted_at": e.get("submitted_at"),
                "contributor": e.get("contributor"),
                "path": e.get("_path"),
            }
            for e in entries
        ],
        "recommendations": recommendations,
    }
    DATA.mkdir(parents=True, exist_ok=True)
    out = DATA / "index.json"
    out.write_text(json.dumps(index, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote {out} ({index['counts']['models']} models · {len(entries)} benchmarks)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
