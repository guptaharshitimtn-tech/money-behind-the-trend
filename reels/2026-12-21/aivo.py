"""AI draft voice only to time stills. usage: python3 aivo.py segs.json out_story.json kitdir"""
import json,sys,os,glob,numpy as np,soundfile as sf
segs=json.load(open(sys.argv[1])); out=sys.argv[2]; K=sys.argv[3]
from kokoro_onnx import Kokoro
m=f'{K}/kokoro-q8.onnx'
if not os.path.exists(m):
    with open(m,'wb') as o:
        for i in range(6): o.write(open(f'{K}/node_modules/kokoro-q8-shards/kokoro-q8.part{i}.bin','rb').read())
vf=f'{K}/voices.npz'
if not os.path.exists(vf):
    np.savez(vf,**{os.path.basename(f)[:-4]:np.fromfile(f,dtype=np.float32).reshape(-1,1,256) for f in glob.glob(f'{K}/node_modules/kokoro-js/voices/*.bin')})
kok=Kokoro(m,vf); SR=48000; t=0.3; res=[]; buf=[]
for s in segs:
    t+=s.get('gap',0.0)
    au,sr=kok.create(s['say'],voice='am_michael',speed=1.0,lang='en-us')
    idx=np.where(np.abs(au)>.02*np.abs(au).max())[0]; au=au[idx[0]:idx[-1]+1]; d=len(au)/sr
    words=s['text'].split(' '); L=[max(2,len(w.strip('.,?!*'))) for w in words]; tot=sum(L); a=t; w=[]
    for l in L: b=a+d*l/tot; w.append([round(a,2),round(b,2)]); a=b
    res.append({'start':round(t,2),'end':round(t+d,2),'text':s['text'].replace('*',''),'cap':s['text'],'w':w}); t+=d+0.35
json.dump({'end':round(t+3.0,2),'segs':res},open(out,'w'),ensure_ascii=False,indent=0)
print('total',round(t,2)); [print(r['start'],r['text']) for r in res]
