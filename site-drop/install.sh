#!/usr/bin/env bash
# Usage: ./install.sh /path/to/building-site-root /path/to/main-site-root
# Adds new folders only. It does not edit any existing page.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; SRC="$HERE/../films"; BUILD="${1:?building site root}"; SITE="${2:?main site root}"
[ -f "$BUILD/index.html" ] || { echo "No index.html in $BUILD"; exit 1; }
[ -d "$SITE/assets/cases" ] || { echo "No assets/cases in $SITE"; exit 1; }
mkdir -p "$BUILD/films"; cp -R "$SRC/." "$BUILD/films/"
cp -R "$HERE/site/assets/cases/." "$SITE/assets/cases/"; mkdir -p "$SITE/work/case"; cp -R "$HERE/site/work/case/." "$SITE/work/case/"
while read -r k s; do cp "$SRC/$k/b-16x9.mp4" "$SITE/assets/cases/$s/film.mp4"; cp "$SRC/$k/a-16x9.mp4" "$SITE/assets/cases/$s/second.mp4"; done <<'M'
donna donna-look-up
freebuff freebuff-drink-from-the-hose
petual petual-dave-goes-home
gojiberry gojiberry-go-get-the-good-ones
maple maple-who-else-is-reading
M
echo "Files are in place. Deploy both sites, then run ./check.sh"
