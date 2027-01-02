#!/bin/bash
# finish.sh: render missing frames in film.mp4.frames, encode, add sound, run the watch test
cd "$(dirname "$0")"; N=9 node render.js film film.mp4 4 > film.log 2>&1 && ffmpeg -v error -y -i film.mp4 -i mix.wav -c:v copy -c:a aac -b:a 256k -shortest film_av.mp4 && rm -rf watch && python3 -I tools/watchtest.py film_av.mp4 --words words_flat.json --out watch > watch.log 2>&1; grep ERROR film.log; tail -6 watch.log; ls -la film_av.mp4
