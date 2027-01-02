import sys,json,subprocess,numpy as np,soundfile as sf
from faster_whisper import WhisperModel
src,out=sys.argv[1],sys.argv[2]
subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-ac','1','-ar','16000',src+'.16k.wav'],check=True)
a,_=sf.read(src+'.16k.wav',dtype='float32')
m=WhisperModel(sys.argv[3],device='cpu',compute_type='int8')
segs,_=m.transcribe(a,language='en',word_timestamps=True,beam_size=5)
W=[]
for s in segs:
    for w in s.words: W.append([round(w.start,2),round(w.end,2),w.word.strip()])
json.dump(W,open(out,'w'))
print(' '.join(f'{w[2]}@{w[0]:.2f}' for w in W))
