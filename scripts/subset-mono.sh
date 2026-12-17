#!/usr/bin/env bash
# Rebuild the slim JetBrains Mono used for the site's small uppercase labels.
#
# The stock variable font ships every weight (100–800) and the full Latin-1
# set (~40 KB). We only use weights 400–700 and plain ASCII plus a handful of
# symbols, so we pin the weight axis to that range and drop everything else.
# Glyphs outside the subset fall back to the next font in --font-mono.
#
# Needs fonttools + brotli:  python3 -m pip install fonttools brotli
set -euo pipefail
cd "$(dirname "$0")/.."

SRC=node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2
OUT=src/assets/fonts/jetbrains-mono-subset.woff2
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT

# ASCII, middle dot, em dash, right single quote, north-east arrow, black circle
UNICODES="U+0020-007E,U+00B7,U+2014,U+2019,U+2197,U+25CF"

fonttools varLib.instancer "$SRC" wght=400:700 -o "$TMP/ranged.ttf" -q
pyftsubset "$TMP/ranged.ttf" \
  --unicodes="$UNICODES" \
  --layout-features='kern' \
  --no-hinting \
  --desubroutinize \
  --flavor=woff2 \
  --output-file="$OUT"

ls -l "$OUT"
