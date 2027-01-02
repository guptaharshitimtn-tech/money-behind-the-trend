#!/bin/bash
# make_mix.sh take.wav: sound cues at the spoken moments, then voice + bed. SFX=folder with the licensed kit2/sfx files
cd "$(dirname "$0")"; C=$(python3 -I - <<'E'
import json
L=json.load(open('words.json'))['lines'];s=lambda l,c=0:L[l]['c'][c]['t0'];e=lambda l,c=0:L[l]['c'][c]['t1']
print(json.dumps([["focus",s(1)+.3,.6],["slam",s(3,1),.75],["seal",s(4,3)+.43,.7],["coin",s(9,1)+.35,.7],["stamp",s(10,1)+.8,.75],["verdict",e(11,1)+.1,.4]]))
E
); E=$(python3 -I -c "import json;print(json.load(open('words.json'))['end']+1.9)"); ${PY:-python3} tools/stem.py $E "$C" stem.wav && bash tools/mixvo.sh "$1" stem.wav mix.wav
