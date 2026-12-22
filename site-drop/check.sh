#!/usr/bin/env bash
# Run after deploying. Every line must say ok.
bad=0; t(){ r=$(curl -s -o /dev/null -r 0-99 -w '%{http_code} %{content_type}' "$1"); case "$r" in 20[06]*"$2"*) echo "ok   $1";; *) echo "FAIL $1 ($r)"; bad=1;; esac; }
B=https://building.givemeprompts.com/films; S=https://givemeprompts.com
for k in donna freebuff petual gojiberry maple; do t $B/$k/ text/html; t $B/$k/style.css?v=2 text/css; t "$B/$k/t.woff2?v=2" font; t $B/$k/share.jpg image/jpeg; for v in a-16x9 a-9x16 b-16x9 b-9x16; do t $B/$k/$v.mp4 video/mp4; done; done; t $B/play.js javascript; t "$B/body.woff2?v=2" font
for s in donna-look-up freebuff-drink-from-the-hose petual-dave-goes-home gojiberry-go-get-the-good-ones maple-who-else-is-reading; do t $S/work/case/$s/ text/html; t $S/assets/cases/$s/film.mp4 video/mp4; t $S/assets/cases/$s/second.mp4 video/mp4; t $S/assets/cases/$s/poster.webp image/webp; t $S/assets/cases/$s/theme.css?v=2 text/css; t $S/assets/cases/$s/t.woff2?v=2 font; done
n=$(curl -s $S/work/films/ | grep -o 'data-title="[^"]*spec launch film for' | wc -l); [ "$n" -ge 5 ] && echo "ok   $n new cards on /work/films/" || { echo "FAIL $n of 5 cards on /work/films/"; bad=1; }
exit $bad
