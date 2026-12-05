# MyDGX Community Benchmarks

Catálogo **versionado en git** de resultados MyDGX: fichas sanitizadas, comparables entre DGX, publicadas con **GitHub Pages** y validadas por **Actions**.

- Repo: https://github.com/yadox666/mydgx-benchmarks
- Sitio: https://yadox666.github.io/mydgx-benchmarks/

No almacena media de probes sexuales ni hostnames. Ver [POLICY.md](POLICY.md).

## Estructura

```
runs/                  # fichas públicas (mydgx-catalog-entry)
runs/examples/         # bundle de ejemplo para sanitizar
recommendations/       # sugerencias de perfil para MyDGX
recipes/recipes.json   # recetas de ejemplo: perfiles que caben juntos
schema/                # JSON Schema v1
scripts/               # validate · sanitize · index · site
site/                  # UI estática (Pages)
data/index.json        # generado en CI / localmente
```

## Publicar un run

1. En MyDGX: exporta el run (`mydgx-benchmark-bundle`).
2. Sanitiza:

```bash
python3 scripts/sanitize_bundle.py /ruta/export.json \
  -o runs/TU-ID.json \
  --label "tu-lab" --github tuusuario
```

3. Abre un PR. El workflow `validate` comprueba schema + política de media.
4. Tras merge a `main`, `pages` regenera el índice y despliega el sitio.

## Desarrollo local

```bash
python3 scripts/validate.py
python3 scripts/build_index.py
python3 scripts/build_site.py
# sirve dist/ con cualquier static server
python3 -m http.server -d dist 8080
```

## GitHub Pages

Ya configurado en este repo: Source = **GitHub Actions**. Cada push a `main` regenera `dist/` y despliega el sitio.

## Relación con MyDGX

- El export nativo sigue siendo `mydgx-benchmark-bundle`.
- Este catálogo usa el derivado `mydgx-catalog-entry` (sin media / PII).
- Las recomendaciones en `recommendations/` son hints; MyDGX puede importarlas más adelante como perfiles sugeridos.
