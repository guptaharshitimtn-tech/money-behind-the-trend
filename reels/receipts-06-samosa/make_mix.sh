#!/bin/bash
# make_mix.sh take.wav: sound cues at the spoken moments, then voice + bed. SFX=folder with the licensed kit2/sfx files
cd "$(dirname "$0")"; C=$(python3 -I - <<'E'
import json
L=json.load(open('words.json'))['lines'];s=lambda l,c=0:L[l]['c'][c]['t0'];e=lambda l,c=0:L[l]['c'][c]['t1']
print(json.dumps([["slam",s(0,1)+.06,.75],["coin",s(4,1)+.25,.7],["counter",s(8)+.3,.5],["stamp",s(10,1)+.55,.7],["seal",s(13)+2.5,.6],["verdict",e(14,1)+.1,.5]]))
E
); E=$(python3 -I -c "import json;print(json.load(open('words.json'))['end']+1.9)"); ${PY:-python3} tools/stem.py $E "$C" stem.wav && bash tools/mixvo.sh "$1" stem.wav mix.wav
