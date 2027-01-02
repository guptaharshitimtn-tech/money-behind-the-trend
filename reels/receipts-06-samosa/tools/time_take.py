import json,re
C=lambda cap,a,b:dict(cap=cap,t0=a,t1=b)
L=[[C('*Ten samosas.*',.1,1.29),C('Ten friends.',1.68,2.43)],
[C('*Four vanish…* | before the plate even reaches you.',2.82,5.69)],
[C('You’d ask *who took them,* na?',6.14,7.29)],
[C('Now swap those samosas',8.34,9.78),C('for *seats at an India match.*',10.0,11.67)],
[C('*Cuttack.*',12.2,12.6),C('Christmas Eve.',12.91,13.64),C('*Four out of every ten* seats | were kept aside.',13.96,16.44),C('For “passes and *official arrangements.”*',16.72,19.33)],
[C('And *online?*',19.71,20.31),C('Out of ten samosas,',20.63,21.9),C('aapko *aadha bhi nahi* mila.',22.13,23.46)],
[C('Now, the *BCCI’s own rulebook* says | free tickets can’t cross *ten percent.*',23.86,28.69),C('That’s *one samosa.*',29.0,30.09),C('*Not four.*',30.4,30.93)],
[C('So *how many* of those four were free?',31.32,33.3),C('The association is *yet to reply.*',33.74,35.46),C('Someone has now *filed an RTI.*',35.79,37.48)],
[C('Meanwhile in Bengaluru, | an *MLA* was asked about IPL tickets.',38.0,41.81),C('He said,',42.1,42.58),C('“We are *VIPs.* | We can’t go *in the queue.”*',42.91,45.07)],
[C('*Aap* line mein.',45.45,46.23),C('Woh *box* mein.',46.54,47.34)],
[C('And *Rohit Sharma’s* 300th ODI?',47.82,49.94),C('Online tickets, *sold out.*',50.25,51.95),C('Who got the rest?',52.3,53.07),C('We *don’t know* that either.',53.37,54.33)],
[C('Toh batao…',54.69,55.22),C('*samosa kisne khaya?*',55.51,56.57)],
[C('Follow the money.',58.47,59.27),C('Not the headline.',59.66,60.35)]]
G=.7  # extra breath after the box shot
for l in L[10:]:
  for c in l: c['t0']=round(c['t0']+G,2);c['t1']=round(c['t1']+G,2)
W=[]
for i,l in enumerate(L):
  for c in l:
    ws=c['cap'].replace('*','').replace('|','').split();wt=[max(2,len(re.sub(r'\W','',w)))+(1.5 if w[-1] in '.,?…' else 0) for w in ws];t=c['t0'];k=(c['t1']-t)/sum(wt)
    for w,x in zip(ws,wt): W.append([round(t,2),round(t+x*k,2),w,i]);t+=x*k
json.dump({'words':W,'lines':[{'c':l} for l in L],'end':61.35},open('words.json','w'),ensure_ascii=False);json.dump([w[:3] for w in W],open('words_flat.json','w'),ensure_ascii=False)
