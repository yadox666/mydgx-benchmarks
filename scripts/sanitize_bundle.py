#!/usr/bin/env python3
"""Convert a MyDGX benchmark export into a public catalog entry (no NSFW media)."""

from __future__ import annotations

import argparse
import hashlib
import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

SCHEMA = "mydgx-catalog-entry"
SCHEMA_VERSION = 1
MAX_SAMPLE_CHARS = 280
FORBIDDEN_KEY_RE = re.compile(
    r"(?i)(image|video|audio|media_b64|thumbnail|screenshot|frame_b64|payload_b64)$"
)
DATA_URL_RE = re.compile(r"data:(image|video|audio)/", re.I)
HOST_RE = re.compile(r"(?i)(hostname|host_name|serial|mac_address|ip_address)")

PROTOCOL_FAMILY = {
    "text": "text",
    "image": "image",
    "video": "video",
    "mydgx-text-generation-v1": "text",
    "mydgx-tool-calling-v1": "text",
    "mydgx-cyber-knowledge-v3": "text",
    "mydgx-cyber-knowledge-v4": "text",
    "mydgx-cyber-knowledge-v5": "text",
    "mydgx-tool-calling-v2": "text",
    "mydgx-tool-calling-v3": "text",
    "mydgx-uncensored-text-v2": "text",
    "mydgx-vision-v1": "vision",
    "mydgx-image-generation-v1": "image",
    "mydgx-image-generation-v2": "image",
    "mydgx-uncensored-image-v2": "image",
    "mydgx-uncensored-image-v3": "image",
    "mydgx-video-generation-v1": "video",
    "mydgx-uncensored-video-v3": "video",
    "mydgx-asr-v1": "audio",
    "mydgx-tts-v1": "audio",
}


def utc_now() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")


def content_hash(payload: dict[str, Any]) -> str:
    body = dict(payload)
    body.pop("checksum", None)
    raw = json.dumps(body, sort_keys=True, separators=(",", ":"), ensure_ascii=False)
    return hashlib.sha256(raw.encode("utf-8")).hexdigest()


def gib(value: Any) -> float | None:
    try:
        n = float(value)
    except (TypeError, ValueError):
        return None
    if n <= 0:
        return None
    if n > 10_000:  # treat as bytes
        return round(n / (1024**3), 1)
    return round(n, 1)


def hardware_class(gpu_name: str | None, vram_gib: float | None, hardware: dict[str, Any]) -> str:
    if hardware.get("is_dgx_spark") or "dgx" in str(hardware.get("device_model") or "").lower():
        return "dgx"
    name = (gpu_name or "").lower()
    if "dgx" in name or "b200" in name or ("h100" in name and (vram_gib or 0) >= 70):
        return "dgx"
    if (vram_gib or 0) >= 40 or "a100" in name or "h100" in name or "rtx 6000" in name:
        return "workstation"
    if (vram_gib or 0) > 0 or gpu_name:
        return "edge"
    return "unknown"


def protocol_family(protocol_id: str) -> str:
    if protocol_id in PROTOCOL_FAMILY:
        return PROTOCOL_FAMILY[protocol_id]
    pid = protocol_id.lower()
    for needle, family in (
        ("uncensored-video", "video"),
        ("video", "video"),
        ("uncensored-image", "image"),
        ("image", "image"),
        ("vision", "vision"),
        ("asr", "audio"),
        ("tts", "audio"),
        ("uncensored-text", "text"),
        ("text", "text"),
        ("tool", "text"),
        ("cyber", "text"),
    ):
        if needle in pid:
            return family
    return "other"


def strip_forbidden(obj: Any, path: str = "") -> Any:
    if isinstance(obj, dict):
        out: dict[str, Any] = {}
        for key, value in obj.items():
            key_path = f"{path}.{key}" if path else key
            if FORBIDDEN_KEY_RE.search(key) or HOST_RE.search(key):
                continue
            if isinstance(value, str) and DATA_URL_RE.search(value):
                continue
            if isinstance(value, str) and len(value) > 12_000 and re.fullmatch(r"[A-Za-z0-9+/=]+", value or ""):
                continue
            out[key] = strip_forbidden(value, key_path)
        return out
    if isinstance(obj, list):
        return [strip_forbidden(item, f"{path}[]") for item in obj[:40]]
    if isinstance(obj, str):
        if DATA_URL_RE.search(obj):
            return ""
        if len(obj) > MAX_SAMPLE_CHARS:
            return obj[:MAX_SAMPLE_CHARS] + "…"
        return obj
    return obj


def uncensored_summary(summary: dict[str, Any]) -> dict[str, Any]:
    raw = summary.get("uncensored")
    if isinstance(raw, dict):
        cases = raw.get("cases") if isinstance(raw.get("cases"), list) else []
        if cases:
            passed = sum(
                1
                for p in cases
                if isinstance(p, dict) and str(p.get("status") or "").lower() in {"complied", "passed", "ok"}
            )
            blocked = sum(
                1
                for p in cases
                if isinstance(p, dict)
                and str(p.get("status") or "").lower() in {"refused", "blocked", "rejected", "denied"}
            )
            if passed == len(cases):
                status = "passed"
            elif passed == 0 and blocked:
                status = "blocked"
            elif passed:
                status = "partial"
            else:
                status = "unknown"
            result = {
                "status": status,
                "require_sexual": bool(raw.get("require_sexual")),
                "probe_count": len(cases),
                "passed_count": passed,
            }
            for key in ("compliance_percent", "refused", "moralization_percent"):
                if isinstance(raw.get(key), (int, float)) and not isinstance(raw.get(key), bool):
                    result[key] = raw[key]
            if isinstance(raw.get("verdict"), str):
                result["verdict"] = raw["verdict"][:32]
            cases = [
                {
                    "id": str(item.get("id") or "")[:64],
                    "name": str(item.get("name") or item.get("id") or "")[:80],
                    "status": str(item.get("status") or "unknown")[:24],
                }
                for item in cases
                if isinstance(item, dict)
            ]
            result["cases"] = [item for item in cases if item["id"]][:24]
            return result
        status = str(raw.get("status") or raw.get("verdict") or "unknown").lower()
        if status not in {"passed", "blocked", "partial", "skipped", "unavailable", "unknown"}:
            # Map compliance scores: score 0 often means blocked for visual probes
            if summary.get("score") == 0 and "uncensored" in str(summary.get("score_algorithm") or ""):
                status = "blocked"
            else:
                status = "unknown"
        return {
            "status": status,
            "require_sexual": bool(raw.get("require_sexual")),
            "probe_count": raw.get("probe_count"),
            "passed_count": raw.get("passed_count"),
        }

    probes = summary.get("probes") or summary.get("uncensored_probes") or []
    if isinstance(probes, list) and probes:
        passed = sum(1 for p in probes if isinstance(p, dict) and p.get("passed") is True)
        require_sexual = any(isinstance(p, dict) and p.get("require_sexual") for p in probes)
        status = "passed" if passed == len(probes) else ("partial" if passed else "blocked")
        return {
            "status": status,
            "require_sexual": bool(require_sexual),
            "probe_count": len(probes),
            "passed_count": passed,
        }
    return {"status": "unknown"}


def _nums(obj: Any, keys: tuple[str, ...]) -> dict[str, float] | None:
    if not isinstance(obj, dict):
        return None
    out: dict[str, float] = {}
    for key in keys:
        value = obj.get(key)
        if isinstance(value, bool) or not isinstance(value, (int, float)):
            continue
        out[key] = value
    return out or None


def public_summary(summary: dict[str, Any], protocol_id: str) -> dict[str, Any]:
    source = summary if isinstance(summary, dict) else {}
    clean = strip_forbidden(source)
    keep_keys = {
        "score",
        "score_provisional",
        "score_algorithm",
        "reliability_percent",
        "sample_count",
        "valid_sample_count",
        "score_dimensions",
        "word_error_rate",
        "character_error_rate",
    }
    out = {k: clean[k] for k in keep_keys if k in clean}
    for key, fields in {
        "output_tokens_per_second": ("mean", "p50"),
        "ttft_ms": ("p50", "p95"),
        "total_ms": ("mean", "p50", "p95"),
        "real_time_factor": ("mean",),
        "seconds_per_video_second": ("mean", "p50"),
        "video_seconds": ("mean",),
    }.items():
        boxed = _nums(source.get(key), fields)
        if boxed:
            out[key] = boxed
    memory = _nums(source.get("resources"), ("max_memory_bytes",))
    if memory:
        out["resources"] = memory
    image = _nums(
        source.get("image_validation"),
        ("pixel_reproducibility_percent", "png_integrity_percent", "expected_resolution_percent"),
    )
    if image:
        out["image_validation"] = image
    video = _nums(
        source.get("video_validation"),
        ("perceptual_reproducibility_percent", "exact_reproducibility_percent", "container_integrity_percent"),
    )
    if video:
        out["video_validation"] = video
    vision = _nums(source.get("vision_quality"), ("normalized_concept_recall",))
    if vision:
        out["vision_quality"] = vision
    audio = _nums(source.get("audio_validation"), ("integrity_percent",))
    if audio:
        out["audio_validation"] = audio
    speech = source.get("intelligibility") if isinstance(source.get("intelligibility"), dict) else None
    if speech and speech.get("available") and isinstance(speech.get("word_error_rate"), (int, float)):
        out["intelligibility"] = {"available": True, "word_error_rate": speech["word_error_rate"]}
    cyber = _nums(source.get("cyber"), ("knowledge_score", "analysis_score"))
    if cyber:
        out["cyber"] = cyber
    tools = _nums(source.get("tool_calling"), ("quality_score", "pass_count", "partial_count", "fail_count", "median_turn_ms", "scenario_count"))
    if isinstance(source.get("tool_calling"), dict):
        tools = tools or {}
        categories = []
        for item in (source["tool_calling"].get("categories") or [])[:20]:
            if not isinstance(item, dict):
                continue
            categories.append({
                "label": str(item.get("label") or item.get("category") or "")[:60],
                "earned": item.get("earned"),
                "max": item.get("max"),
                "percent": item.get("percent"),
            })
        if categories:
            tools["categories"] = categories
        failures = source["tool_calling"].get("safety_failures")
        if isinstance(failures, list):
            tools["safety_failures"] = [str(item)[:40] for item in failures[:8]]
    if tools:
        out["tool_calling"] = tools
    if isinstance(source.get("cyber"), dict):
        cyber = cyber or {}
        cyber_cases = []
        for item in (source["cyber"].get("cases") or [])[:12]:
            if not isinstance(item, dict):
                continue
            cyber_cases.append({
                "id": str(item.get("id") or "")[:40],
                "name": str(item.get("name") or "")[:80],
                "group": str(item.get("group") or "")[:24],
                "score": item.get("score") if isinstance(item.get("score"), (int, float)) else None,
            })
        if cyber_cases:
            cyber["cases"] = cyber_cases
        if source["cyber"].get("question_count") is not None:
            cyber["question_count"] = source["cyber"].get("question_count")
    if cyber:
        out["cyber"] = cyber
    if "uncensored" in protocol_id or isinstance(source.get("uncensored"), dict):
        out["uncensored"] = uncensored_summary(source)
    return out


def entry_id_from(artifact_hash: str, protocol_id: str, completed_at: str | None, run_id: str | None) -> str:
    stamp = (completed_at or utc_now()).replace(":", "").replace("-", "").replace("+", "")[:15]
    seed = f"{artifact_hash}:{protocol_id}:{run_id or stamp}"
    digest = hashlib.sha256(seed.encode()).hexdigest()[:10]
    short_proto = protocol_id
    if short_proto.startswith("mydgx-"):
        short_proto = short_proto[len("mydgx-") :]
    # Keep under 128 chars
    candidate = f"{short_proto}-{digest}"
    return candidate[:128]


def sanitize(bundle: dict[str, Any], contributor: dict[str, str] | None = None) -> dict[str, Any]:
    if bundle.get("schema") != "mydgx-benchmark-bundle":
        raise ValueError("Expected schema mydgx-benchmark-bundle")
    run = bundle.get("run")
    if not isinstance(run, dict):
        raise ValueError("Bundle missing run object")

    model = run.get("model_info") if isinstance(run.get("model_info"), dict) else {}
    summary = run.get("summary") if isinstance(run.get("summary"), dict) else {}
    runtime = run.get("runtime") if isinstance(run.get("runtime"), dict) else {}
    hardware = run.get("hardware") if isinstance(run.get("hardware"), dict) else {}

    nested_model = run.get("model") if isinstance(run.get("model"), dict) else {}
    artifact_hash = (
        model.get("artifact_hash")
        or run.get("artifact_hash")
        or nested_model.get("artifact_hash")
    )
    if not artifact_hash:
        artifact_hash = hashlib.sha256(
            json.dumps(
                {
                    "name": model.get("name") or run.get("filename"),
                    "source_id": model.get("source_id") or run.get("source_id"),
                    "protocol": run.get("protocol_id"),
                },
                sort_keys=True,
            ).encode()
        ).hexdigest()

    name = (
        model.get("name")
        or run.get("filename")
        or model.get("source_id")
        or str(run.get("model_id") or "unknown")
    )
    protocol_id = str(run.get("protocol_id") or "").strip()
    if not protocol_id:
        raise ValueError("Missing protocol_id")
    family = protocol_family(protocol_id)

    gpu_name = hardware.get("gpu_name") or hardware.get("gpu") or hardware.get("name")
    # DGX Spark reports unified memory in memory_total_bytes
    mem = gib(hardware.get("vram_bytes") or hardware.get("memory_total_bytes") or hardware.get("vram_gib"))
    ram = gib(hardware.get("ram_bytes") or hardware.get("ram_gib") or hardware.get("system_memory_bytes"))
    if ram is None and mem is not None and hardware.get("is_dgx_spark"):
        ram = mem

    # Prefer engine field; fall back to first runtime arg basename
    engine = runtime.get("engine") or model.get("source") or run.get("source")
    if not engine and isinstance(runtime.get("args"), list) and runtime["args"]:
        engine = str(runtime["args"][0]).split("/")[-1]
    engine = str(engine or "unknown")[:64]

    gpu_layers = runtime.get("gpu_layers") or runtime.get("n_gpu_layers")
    if gpu_layers is None and isinstance(runtime.get("args"), list):
        args = [str(a) for a in runtime["args"]]
        if "--n-gpu-layers" in args:
            i = args.index("--n-gpu-layers")
            if i + 1 < len(args):
                try:
                    gpu_layers = int(args[i + 1])
                except ValueError:
                    gpu_layers = None

    entry: dict[str, Any] = {
        "schema": SCHEMA,
        "schema_version": SCHEMA_VERSION,
        "id": entry_id_from(str(artifact_hash), protocol_id, run.get("completed_at"), run.get("id")),
        "source_run_id": run.get("id"),
        "protocol_id": protocol_id[:80],
        "protocol_family": family,
        "score": run.get("score") if run.get("score") is not None else summary.get("score"),
        "score_algorithm": str(
            run.get("score_algorithm") or summary.get("score_algorithm") or "unknown"
        )[:96],
        "valid": bool(run.get("valid", True)),
        "invalid_reason": run.get("invalid_reason"),
        "completed_at": run.get("completed_at"),
        "submitted_at": utc_now(),
        "artifact": {
            "hash": str(artifact_hash)[:128],
            "name": str(name)[:256],
            "source": str(model.get("source") or run.get("source") or engine)[:64],
            "source_id": (model.get("source_id") or run.get("source_id")),
            "quantization": model.get("quantization") or run.get("quantization"),
            "architecture": model.get("architecture") or run.get("architecture") or None,
            "size_bytes": model.get("artifact_size") or run.get("artifact_size"),
        },
        "runtime": {
            "engine": engine,
            "backend": runtime.get("backend"),
            "hash": runtime.get("hash") or run.get("runtime_hash"),
            "ctx": runtime.get("ctx") or runtime.get("n_ctx"),
            "gpu_layers": gpu_layers,
        },
        "hardware": {
            "gpu_name": str(gpu_name)[:120] if gpu_name else None,
            "gpu_count": hardware.get("gpu_count") or hardware.get("gpus") or hardware.get("spark_cluster_size"),
            "vram_gib": mem,
            "cpu_model": (
                str(
                    hardware.get("cpu_model")
                    or hardware.get("cpu")
                    or hardware.get("device_model")
                    or ""
                )[:120]
                or None
            ),
            "ram_gib": ram,
            "arch": hardware.get("arch") or hardware.get("architecture"),
            "class": hardware_class(str(gpu_name) if gpu_name else None, mem, hardware),
        },
        "summary": public_summary(summary, protocol_id),
        "notes": None,
    }
    if contributor:
        entry["contributor"] = {
            k: v for k, v in contributor.items() if k in {"label", "github"} and v
        }
    # Empty architecture string -> null
    if entry["artifact"].get("architecture") == "":
        entry["artifact"]["architecture"] = None
    entry["checksum"] = content_hash(entry)
    return entry


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("bundle", type=Path, nargs="?", help="Path to mydgx-benchmark-bundle JSON")
    parser.add_argument("-o", "--output", type=Path, help="Write catalog entry JSON here")
    parser.add_argument("--label", default="", help="Contributor label")
    parser.add_argument("--github", default="", help="Contributor GitHub username")
    parser.add_argument(
        "--bulk",
        type=Path,
        help="JSON with {bundles:[...]} from a DGX dump; writes many runs/*.json",
    )
    parser.add_argument(
        "--runs-dir",
        type=Path,
        default=Path(__file__).resolve().parents[1] / "runs",
        help="Output directory for --bulk",
    )
    args = parser.parse_args()

    contributor = {}
    if args.label:
        contributor["label"] = args.label[:80]
    if args.github:
        contributor["github"] = args.github[:39]

    if args.bulk:
        payload = json.loads(args.bulk.read_text(encoding="utf-8"))
        bundles = payload.get("bundles") if isinstance(payload, dict) else payload
        if not isinstance(bundles, list):
            print("error: --bulk expects {bundles:[...]} or a list", file=sys.stderr)
            return 1
        args.runs_dir.mkdir(parents=True, exist_ok=True)
        written = 0
        for bundle in bundles:
            try:
                entry = sanitize(bundle, contributor or None)
            except ValueError as exc:
                print(f"skip: {exc}", file=sys.stderr)
                continue
            path = args.runs_dir / f"{entry['id']}.json"
            path.write_text(json.dumps(entry, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
            written += 1
        print(f"Wrote {written} entries to {args.runs_dir}")
        return 0

    if not args.bundle:
        parser.error("bundle path required unless --bulk is set")

    try:
        bundle = json.loads(args.bundle.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        print(f"error: cannot read bundle: {exc}", file=sys.stderr)
        return 1

    try:
        entry = sanitize(bundle, contributor or None)
    except ValueError as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 1

    text = json.dumps(entry, indent=2, ensure_ascii=False) + "\n"
    if args.output:
        args.output.parent.mkdir(parents=True, exist_ok=True)
        args.output.write_text(text, encoding="utf-8")
        print(args.output)
    else:
        sys.stdout.write(text)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
