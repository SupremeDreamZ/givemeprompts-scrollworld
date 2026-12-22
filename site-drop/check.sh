#!/usr/bin/env bash
# Run after deploying. Every line must say ok.
bad=0; t(){ r=$(curl -s -o /dev/null -r 0-99 -w '%{http_code} %{content_type}' "$1"); case "$r" in 20[06]*"$2"*) echo "ok   $1";; *) echo "FAIL $1 ($r)"; bad=1;; esac; }
B=https://building.givemeprompts.com/films; S=https://givemeprompts.com
for k in donna freebuff petual gojiberry maple; do t $B/$k/ text/html; t "$B/$k/look.css?v=5" text/css; t $B/$k/art/title-w.webp image/webp; t $B/$k/art/title-m.webp image/webp; t $B/$k/share5.jpg image/jpeg; t $B/$k/share.jpg image/jpeg; for f in $(curl -s "$B/$k/look.css?v=5" | grep -oE '[a-z0-9-]+\.woff2\?v=5' | sort -u); do t "$B/$k/$f" font; done; for v in a-16x9 a-9x16 b-16x9 b-9x16; do t $B/$k/$v.mp4 video/mp4; done; done; t "$B/films.js?v=5" javascript
for s in donna-look-up freebuff-drink-from-the-hose petual-dave-goes-home gojiberry-go-get-the-good-ones maple-who-else-is-reading; do t $S/work/case/$s/ text/html; t $S/assets/cases/$s/film.mp4 video/mp4; t $S/assets/cases/$s/second.mp4 video/mp4; t $S/assets/cases/$s/poster.webp image/webp; t "$S/assets/cases/$s/look.css?v=5" text/css; t "$S/assets/cases/$s/d5.woff2?v=5" font; t $S/assets/cases/$s/title-w.webp image/webp; t $S/assets/cases/$s/title-m.webp image/webp; t $S/assets/cases/$s/og5.jpg image/jpeg; done
n=$(curl -s $S/work/films/ | grep -o 'data-title="[^"]*spec launch film for' | wc -l); [ "$n" -ge 5 ] && echo "ok   $n new cards on /work/films/" || { echo "FAIL $n of 5 cards on /work/films/"; bad=1; }
exit $bad
