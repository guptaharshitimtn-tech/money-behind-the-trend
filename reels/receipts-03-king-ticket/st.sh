#!/bin/bash
# st.sh out.jpg cols t1 t2 ... : stills with 4 workers, contact sheet
cd "$(dirname "$0")"; o=$1; c=$2; shift 2; npm run build 2>&1 | grep -i error; rm -rf stills; a=("$@"); n=${#a[@]}
for k in 0 1 2 3; do l=""; for((i=k;i<n;i+=4));do l="$l,${a[i]}";done; [ -n "$l" ] && node render.js stills ${l:1} stills & done; wait
ffmpeg -v error -y -pattern_type glob -i 'stills/*.jpg' -vf scale=${SC:-300}:-1,tile=${c}x$(( (n+c-1)/c )) -frames:v 1 $o
