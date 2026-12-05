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


def load_recommendations() -> list[dict[str, Any]]:
    if not RECOMMENDATIONS.exists():
        return []
    out: list[dict[str, Any]] = []
    for path in sorted(RECOMMENDATIONS.glob("*.json")):
        item = json.loads(path.read_text(encoding="utf-8"))
        item["_path"] = str(path.relative_to(ROOT)).replace("\\", "/")
        out.append(item)
    return out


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
    index = {
        "schema": "mydgx-catalog-index",
        "schema_version": 1,
        "generated_at": datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z"),
        "counts": {
            "entries": len(entries),
            "text": sum(1 for e in entries if e.get("protocol_family") == "text"),
            "image": sum(1 for e in entries if e.get("protocol_family") == "image"),
            "video": sum(1 for e in entries if e.get("protocol_family") == "video"),
            "vision": sum(1 for e in entries if e.get("protocol_family") == "vision"),
            "audio": sum(1 for e in entries if e.get("protocol_family") == "audio"),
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
    print(f"Wrote {out} ({len(entries)} entries)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
