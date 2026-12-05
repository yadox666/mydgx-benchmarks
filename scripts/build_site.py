#!/usr/bin/env python3
"""Copy static site + index into dist/ for GitHub Pages."""

from __future__ import annotations

import json
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"
DATA = ROOT / "data"
DIST = ROOT / "dist"
RUNS = ROOT / "runs"


def main() -> int:
    index_path = DATA / "index.json"
    if not index_path.exists():
        print("error: data/index.json missing; run build_index.py first", file=sys.stderr)
        return 1
    if DIST.exists():
        shutil.rmtree(DIST)
    shutil.copytree(SITE, DIST)
    (DIST / "data").mkdir(parents=True, exist_ok=True)
    shutil.copy2(index_path, DIST / "data" / "index.json")
    # Publish raw entries for deep links (examples excluded)
    media = ROOT / "media"
    if media.is_dir():
        shutil.copytree(media, DIST / "media")
    recipes = ROOT / "recipes" / "recipes.json"
    if recipes.is_file():
        recipes_out = DIST / "recipes"
        recipes_out.mkdir(parents=True, exist_ok=True)
        shutil.copy2(recipes, recipes_out / "recipes.json")
    runs_out = DIST / "runs"
    runs_out.mkdir(parents=True, exist_ok=True)
    for path in RUNS.rglob("*.json"):
        if "examples" in path.parts:
            continue
        rel = path.relative_to(RUNS)
        target = runs_out / rel
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(path, target)
    # Stamp build meta
    index = json.loads(index_path.read_text(encoding="utf-8"))
    meta = {
        "generated_at": index.get("generated_at"),
        "counts": index.get("counts"),
    }
    (DIST / "data" / "meta.json").write_text(
        json.dumps(meta, indent=2) + "\n", encoding="utf-8"
    )
    print(f"Site ready at {DIST}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
