import json,sys
W=json.load(open(sys.argv[1]));segdef=json.load(open(sys.argv[2]));out=sys.argv[3]
segs=[]
for a,b,cap in segdef:
    ws=W[a:b+1];segs.append({'start':ws[0][0],'end':ws[-1][1],'text':cap.replace('*',''),'cap':cap,'w':[[w[0],w[1]] for w in ws]})
json.dump({'end':round(W[-1][1]+1.6,2),'cues':{},'segs':segs},open(out,'w'),ensure_ascii=False)
print([round(s['start'],2) for s in segs])
