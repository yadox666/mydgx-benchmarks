# Contribuir

## Añadir un resultado

1. Exporta desde MyDGX (API o UI) un `mydgx-benchmark-bundle`.
2. Ejecuta `scripts/sanitize_bundle.py` y coloca el JSON en `runs/<id>.json` (el nombre de archivo debe coincidir con el campo `id`).
3. No adjuntes PNG/MP4/WebP ni base64 de probes.
4. Abre un PR con un título claro: `catalog: add <modelo> <protocolo>`.

## Añadir una recomendación de perfil

Crea `recommendations/<id>.json` con:

- `schema`: `mydgx-profile-recommendation`
- `based_on_entry_ids`: ids existentes en `runs/`
- `profile_hints`: motor, cuantización, ctx, notas (sin secrets)

## Checklist del PR

- [ ] `python3 scripts/validate.py` pasa
- [ ] Sin media / data-URLs / hostnames
- [ ] Score y `score_algorithm` coherentes con el protocolo
- [ ] Hardware anonimizado (clase GPU ok; sin serial ni hostname)
