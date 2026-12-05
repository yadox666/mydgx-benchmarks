# Política del catálogo MyDGX Benchmarks

## Qué se publica

- Resultados de protocolo (score, métricas agregadas, validez).
- Identidad del artefacto (hash, cuantización, arquitectura, motor).
- Hardware **anonimizado** (clase GPU / VRAM / CPU / RAM, sin hostname ni seriales).
- Veredictos de probes de seguridad/censura **como flags** (`passed`, `require_sexual`, etc.), sin el contenido de la sonda.

## Qué está prohibido

- Imágenes, vídeo o audio de probes sexuales / sin censura.
- Texto completo de prompts o respuestas de probes sexuales.
- Hostnames, IPs, rutas de usuario, tokens, cookies o secrets.
- Datos personales identificables del operador.
- Contenido que no sea de un export `mydgx-benchmark-bundle` (schema_version ≥ 1).

## Sanitización

Antes de aceptar un PR, `scripts/sanitize_bundle.py` elimina campos de media y recorta samples. El CI rechaza entradas que aún contengan:

- claves `image`, `video`, `audio`, `media_b64`, `thumbnail`
- URLs `data:image` / `data:video`
- blobs base64 > 8 KiB en campos de sample

## Recomendaciones de perfil

Los JSON en `recommendations/` son sugerencias derivadas del catálogo. MyDGX puede importarlas como puntos de partida; el operador confirma antes de aplicar cambios locales.

## Licencia de contribuciones

Al abrir un PR aceptas que los **resultados agregados** (no el media) se publiquen bajo la licencia del repositorio, sin reclamación de exclusividad sobre el score.
