import json,re,sys,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
# (spoken text, language, pause after, caption chunks split by |, words)
L=json.load(open('lines.json'));k=Kokoro('kk/kokoro-v1.0.onnx','kk/voices-v1.0.bin');SR=24000
voice=sys.argv[1];sp=float(sys.argv[2]);out=[];t=.15;W=[];buf=[np.zeros(int(.15*SR))]
for i,l in enumerate(L):
  seg=[];
  for c in l['c']:
    a,_=k.create(c['say'],voice=voice,speed=sp*c.get('sp',1),lang=c.get('lang','en-us'))
    ix=np.where(abs(a)>.02*abs(a).max())[0];a=a[max(0,ix[0]-300):ix[-1]+1400]
    d=len(a)/SR;ws=c['cap'].replace('*','').replace('|','').split();wt=np.array([max(2,len(re.sub(r'[^\w]','',w)))+ (4 if re.search(r'\d',w) else 0)+(1.5 if w[-1] in '.,?:' else 0) for w in ws],float);cu=np.concatenate([[0],np.cumsum(wt)/wt.sum()])*d
    for j,w in enumerate(ws): W.append([round(t+cu[j],2),round(t+cu[j+1],2),w,i])
    c['t0']=round(t,2);c['t1']=round(t+d,2);buf.append(a);g=c.get('gap',.22);buf.append(np.zeros(int(g*SR)));t+=d+g
print('END',t);json.dump({'words':W,'lines':L,'end':round(t,2)},open('words.json','w'),ensure_ascii=False)
sf.write('take.wav',np.concatenate(buf),SR)
for l in L: print(l['c'][0]['t0'],' | '.join(c['cap'] for c in l['c']))
