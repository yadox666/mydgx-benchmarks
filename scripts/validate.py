#!/usr/bin/env python3
"""Validate catalog entries under runs/ against schema + media policy."""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
RUNS = ROOT / "runs"
SCHEMA_PATH = ROOT / "schema" / "catalog-entry.v1.schema.json"
RECOMMENDATIONS = ROOT / "recommendations"

FORBIDDEN_KEY_RE = re.compile(
    r"(?i)(image|video|audio|media_b64|thumbnail|screenshot|frame_b64|payload_b64)$"
)
DATA_URL_RE = re.compile(r"data:(image|video|audio)/", re.I)
BIG_B64_RE = re.compile(r"^[A-Za-z0-9+/=\s]{8192,}$")


def load_schema() -> dict[str, Any]:
    return json.loads(SCHEMA_PATH.read_text(encoding="utf-8"))


def walk_forbidden(obj: Any, path: str = "$") -> list[str]:
    errors: list[str] = []
    if isinstance(obj, dict):
        for key, value in obj.items():
            key_path = f"{path}.{key}"
            if FORBIDDEN_KEY_RE.search(str(key)):
                errors.append(f"{key_path}: forbidden media key")
            errors.extend(walk_forbidden(value, key_path))
    elif isinstance(obj, list):
        for i, item in enumerate(obj):
            errors.extend(walk_forbidden(item, f"{path}[{i}]"))
    elif isinstance(obj, str):
        if DATA_URL_RE.search(obj):
            errors.append(f"{path}: data URL media not allowed")
        if BIG_B64_RE.match(obj.replace("\n", "")):
            errors.append(f"{path}: oversized base64 blob")
    return errors


def type_check(value: Any, expected: Any, path: str) -> list[str]:
    errors: list[str] = []
    if isinstance(expected, list):
        # union via anyOf simplified: list of type names in our schema we don't use that way
        return errors
    if expected == "object":
        if not isinstance(value, dict):
            errors.append(f"{path}: expected object")
    elif expected == "array":
        if not isinstance(value, list):
            errors.append(f"{path}: expected array")
    elif expected == "string":
        if not isinstance(value, str):
            errors.append(f"{path}: expected string")
    elif expected == "integer":
        if not isinstance(value, int) or isinstance(value, bool):
            errors.append(f"{path}: expected integer")
    elif expected == "number":
        if not isinstance(value, (int, float)) or isinstance(value, bool):
            errors.append(f"{path}: expected number")
    elif expected == "boolean":
        if not isinstance(value, bool):
            errors.append(f"{path}: expected boolean")
    return errors


def validate_against_schema(entry: dict[str, Any], schema: dict[str, Any]) -> list[str]:
    """Lightweight validator covering required/enum/const/additionalProperties used here."""
    errors: list[str] = []

    def check(node: Any, sch: dict[str, Any], path: str) -> None:
        if "const" in sch and node != sch["const"]:
            errors.append(f"{path}: expected const {sch['const']!r}")
            return
        if "enum" in sch and node not in sch["enum"]:
            errors.append(f"{path}: value {node!r} not in enum")
            return
        types = sch.get("type")
        if types is not None:
            allowed = types if isinstance(types, list) else [types]
            ok = False
            for t in allowed:
                if t == "null" and node is None:
                    ok = True
                elif t == "object" and isinstance(node, dict):
                    ok = True
                elif t == "array" and isinstance(node, list):
                    ok = True
                elif t == "string" and isinstance(node, str):
                    ok = True
                elif t == "integer" and isinstance(node, int) and not isinstance(node, bool):
                    ok = True
                elif t == "number" and isinstance(node, (int, float)) and not isinstance(node, bool):
                    ok = True
                elif t == "boolean" and isinstance(node, bool):
                    ok = True
            if not ok:
                errors.append(f"{path}: type mismatch (want {allowed})")
                return
        if node is None:
            return
        if isinstance(node, str):
            if "minLength" in sch and len(node) < sch["minLength"]:
                errors.append(f"{path}: string too short")
            if "maxLength" in sch and len(node) > sch["maxLength"]:
                errors.append(f"{path}: string too long")
            if "pattern" in sch and not re.fullmatch(sch["pattern"], node):
                errors.append(f"{path}: pattern mismatch")
            if sch.get("format") == "date-time":
                if not re.match(r"^\d{4}-\d{2}-\d{2}T", node):
                    errors.append(f"{path}: expected date-time")
        if isinstance(node, (int, float)) and not isinstance(node, bool):
            if "minimum" in sch and node < sch["minimum"]:
                errors.append(f"{path}: below minimum")
            if "maximum" in sch and node > sch["maximum"]:
                errors.append(f"{path}: above maximum")
        if isinstance(node, dict) and sch.get("type") in ("object", ["object"], None) or (
            isinstance(sch.get("type"), list) and "object" in sch["type"]
        ):
            if not isinstance(node, dict):
                return
            props = sch.get("properties") or {}
            if sch.get("additionalProperties") is False:
                for key in node:
                    if key not in props:
                        errors.append(f"{path}.{key}: additional property not allowed")
            for key in sch.get("required") or []:
                if key not in node:
                    errors.append(f"{path}: missing required {key}")
            for key, sub in props.items():
                if key in node:
                    check(node[key], sub, f"{path}.{key}")

    check(entry, schema, "$")
    return errors


def validate_file(path: Path, schema: dict[str, Any], seen_ids: set[str]) -> list[str]:
    errors: list[str] = []
    try:
        entry = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        return [f"{path}: cannot parse JSON ({exc})"]
    if not isinstance(entry, dict):
        return [f"{path}: root must be object"]
    errors.extend(f"{path}: {e}" for e in validate_against_schema(entry, schema))
    errors.extend(f"{path}: {e}" for e in walk_forbidden(entry))
    entry_id = entry.get("id")
    if isinstance(entry_id, str):
        if entry_id in seen_ids:
            errors.append(f"{path}: duplicate id {entry_id}")
        seen_ids.add(entry_id)
        expected_name = f"{entry_id}.json"
        if path.name != expected_name and "examples" not in path.parts:
            errors.append(f"{path}: filename should be {expected_name}")
    return errors


def validate_recommendation(path: Path) -> list[str]:
    errors: list[str] = []
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        return [f"{path}: cannot parse JSON ({exc})"]
    if not isinstance(data, dict):
        return [f"{path}: root must be object"]
    if data.get("schema") != "mydgx-profile-recommendation":
        errors.append(f"{path}: schema must be mydgx-profile-recommendation")
    for key in ("id", "title", "protocol_id", "based_on_entry_ids", "profile_hints"):
        if key not in data:
            errors.append(f"{path}: missing {key}")
    errors.extend(f"{path}: {e}" for e in walk_forbidden(data))
    return errors


def main() -> int:
    schema = load_schema()
    files = sorted(
        p for p in RUNS.rglob("*.json") if p.is_file() and "examples" not in p.parts
    )
    if not files:
        print("warning: no runs/*.json found", file=sys.stderr)
    seen: set[str] = set()
    errors: list[str] = []
    for path in files:
        errors.extend(validate_file(path, schema, seen))
    example_bundle = RUNS / "examples" / "sample-bundle.json"
    if example_bundle.exists():
        try:
            import importlib.util

            spec = importlib.util.spec_from_file_location(
                "sanitize_bundle", ROOT / "scripts" / "sanitize_bundle.py"
            )
            mod = importlib.util.module_from_spec(spec)
            assert spec.loader is not None
            spec.loader.exec_module(mod)
            mod.sanitize(json.loads(example_bundle.read_text(encoding="utf-8")))
        except Exception as exc:  # noqa: BLE001 — surface any sanitize failure in CI
            errors.append(f"{example_bundle}: sanitize failed ({exc})")
    if RECOMMENDATIONS.exists():
        for path in sorted(RECOMMENDATIONS.glob("*.json")):
            errors.extend(validate_recommendation(path))
    if errors:
        print("Validation failed:", file=sys.stderr)
        for err in errors:
            print(f"  - {err}", file=sys.stderr)
        return 1
    print(f"OK: {len(files)} catalog entries, {len(seen)} unique ids")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
