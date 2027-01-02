#!/bin/bash
# preview.sh: fast full-length preview without motion blur (about 1 to 2 minutes), with sound and watch test
cd "$(dirname "$0")"; npm run build 2>&1 | grep -i error; rm -rf pv.mp4.frames; N=1 node render.js film pv.mp4 4 > pv.log 2>&1; ffmpeg -v error -y -i pv.mp4 -i mix.wav -c:v copy -c:a aac -b:a 192k -shortest pv_av.mp4 && rm -rf watch && python3 -I tools/watchtest.py pv_av.mp4 --words words_flat.json --out watch > watch.log 2>&1; grep ERROR pv.log; tail -25 watch.log
