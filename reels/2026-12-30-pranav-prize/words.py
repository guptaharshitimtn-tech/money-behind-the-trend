import json
seg=[(0,2.50,"Carlsen lost his world title to an Indian."),(3.02,3.71,"He called it"),(3.95,4.69,"“a bit random.”"),(5.21,6.14,"The money wasn't."),(6.66,7.65,"Pranav Venkatesh."),(7.95,9.53,"20 years old, from Chennai."),(9.85,11.41,"World Rapid chess champion"),(11.61,12.49,"by half a point."),(12.77,14.27,"He gets ₹70 lakh."),(14.60,15.68,"Carlsen came second."),(15.95,18.27,"Reports say second prize is ₹50 lakh."),(18.61,19.98,"Par usko itna nahi milega."),(20.30,22.30,"Six players tied on Carlsen's score."),(22.58,23.99,"And FIDE's rule is simple."),(24.26,24.80,"Same score?"),(25.05,25.69,"Split the money."),(25.93,28.03,"So Carlsen gets about ₹29 lakh."),(28.35,29.88,"Same as the man who came seventh."),(30.17,31.27,"One half point."),(31.54,32.76,"₹41 lakh."),(33.05,36.07,"Second place is only second prize if you're alone there."),(36.43,36.90,"Random?"),(37.24,38.32,"Ask Pranav's bank."),(38.57,39.39,"Follow the money."),(39.68,40.39,"Not the headline.")]
W=[];P=[]
say={'₹70':8,'₹50':5,'₹29':10,'₹41':8,'20':6}
for a,b,s in seg:
    ws=s.split(); L=[say.get(w,len(w.strip('.,?“”')))+1.2 for w in ws]; T=sum(L); x=a; q=[]
    for w,l in zip(ws,L):
        e=x+(b-a)*l/T; q.append([round(x,2),round(e,2),w]); x=e
    W+=q; P.append(dict(a=a,b=b,w=q))
json.dump(W,open('words.json','w'),ensure_ascii=False); open('phrases.js','w').write('window.P='+json.dumps(P,ensure_ascii=False))
