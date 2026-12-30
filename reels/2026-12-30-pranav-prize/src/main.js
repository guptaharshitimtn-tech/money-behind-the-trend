import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {Y,INK,MID,DIM,cl,lerp,pr,E,rnd,tex} from './lib.js';
import * as SETS from './sets.js';
import interUrl from '../node_modules/@fontsource/inter/files/inter-latin-900-normal.woff';
const {X,CR,CT,KG,DI,dieH,MD,RK,slot,BN,head,hopT,PG,ly,HLW,SX,sxx,SW,swCoin,PD,BK}=SETS;const W=1080,H=1920,PI=Math.PI,END=42.8;
let R,scene,cam,coin,upd,key,fill,rim,cl1,halo,camT=[],K=[],out,o,W3={};
// ---------- the coin's path ----------
// p = position, r = [tilt x, turn y, spin z], s = scale. roll: spin follows distance. ease per leg, arc = extra height.
function path(){
 const F=(t,x,y,z,o={})=>({t,p:[x,y,z],r:o.r||[0,0],s:o.s||1,e:o.e||'io',ex:o.ex,arc:o.arc||0,roll:o.roll||0,turn:o.turn||0,z:o.z});

 const fl=(x,z=1.3)=>[x,CR,z],p=(t,a,o)=>F(t,...a,o),pt=KG.top+KG.ph+CR,ds=DI.s+CR,rs=RK.s,s6=slot(0,6),c4=slot(1,4),hs=.55,hd=i=>[head(i)[0],head(i)[1]+CR*hs,.12];
 K=[F(0,KG.x,KG.top+KG.h+CR,.1),F(.26,KG.x,KG.top+KG.h+CR,.1),F(1.15,KG.px,pt,.1,{e:'sm',arc:.75,turn:1}),F(2.45,KG.px,pt,.1),p(2.95,fl(3.2,1.5),{e:'sm',arc:.35,turn:1}),p(3.55,fl(X.die-1.75,1.5),{e:'sm',roll:1}),F(4.12,X.die,ds,.1,{e:'sm',arc:.7,turn:1}),F(5.25,X.die,ds,.1),F(5.75,X.die,ds+.7,.1,{e:'out2'}),F(6.05,X.die,ds,.1,{e:'in2'}),F(6.15,X.die,DI.s*.17+CR,.1,{e:'lin'}),F(6.4,X.die,DI.s*.17+CR,.1),
  p(6.68,fl(X.die+2.6,1.0),{e:'sm',arc:.4}),F(7.12,X.md,MD.y,.3,{e:'sm',arc:1.1,s:MD.s,turn:1}),F(12.42,X.md,MD.y,.3,{s:MD.s}),p(12.9,fl(X.md+2.9,1.3),{e:'sm',arc:.7,turn:1}),F(13.8,s6[0],s6[1]+.05,.6,{e:'sm',arc:.1,s:rs,turn:1}),F(14.08,s6[0],s6[1],.6,{s:rs}),F(14.32,s6[0],s6[1],0,{e:'in2',s:rs}),F(14.6,s6[0],s6[1],0,{s:rs}),F(14.75,s6[0],s6[1]+.05,.42,{e:'sm',s:rs}),F(15.2,X.rk+RK.x,CR+.8,.52,{e:'sm',arc:1.0,turn:1,s:.8}),
  F(16.9,X.rk+RK.x,CR+.8,.52,{s:.8}),F(17.4,c4[0],c4[1],.6,{e:'sm',s:rs}),F(17.7,c4[0],c4[1],0,{e:'in2',s:rs}),F(18.95,c4[0],c4[1],0,{s:rs}),F(19.2,c4[0],c4[1]+.05,.5,{e:'sm',s:rs}),p(19.72,fl(X.rk+3.2,1.2),{e:'sm',arc:.5,turn:1}),F(hopT(0),...hd(0),{e:'sm',arc:.9,s:hs,turn:1}),...[1,2,3,4,5].map(i=>F(hopT(i),...hd(i),{e:'sm',arc:.5,s:hs})),F(22.15,...hd(5),{s:hs}),
  p(22.65,fl(X.bn+3.1,1.3),{e:'sm',arc:.9,turn:1}),p(23.25,fl(X.pg-1.6,1.2),{e:'sm',roll:1}),p(23.85,fl(X.pg-1.6,1.2)),F(24.26,X.pg+PG.x0-.1,ly(4)+.02,.34,{e:'sm',arc:.35,s:.5,turn:1}),F(24.8,X.pg+PG.x0+HLW.s,ly(4)+.02,.34,{e:'sm',s:.5,roll:1}),F(25.05,X.pg+PG.x0-.1,ly(2)+.02,.34,{e:'sm',arc:.1,s:.5}),F(25.6,X.pg+PG.x0+HLW.d,ly(2)+.02,.34,{e:'sm',s:.5,roll:1}),F(25.8,X.pg+PG.x0+HLW.d,ly(2)+.02,.34,{s:.5}),
  p(26.25,fl(X.pg+3.3,1.2),{e:'sm',arc:.6,turn:1}),F(26.9,sxx(0),CR*.6,.9,{e:'sm',roll:1,s:.6}),F(28.5,sxx(0),CR*.6,.9,{s:.6}),F(29.45,sxx(5),CR*.6,.9,{e:'sm',roll:1,s:.6}),F(29.85,sxx(5),CR*.6,.9,{s:.6}),
  p(30.45,fl(X.sw-1.78,1.4),{e:'sm',roll:1}),p(31.2,fl(X.sw-1.78,1.4)),F(31.65,X.sw+.12+3*SW.p,4.0,.3,{e:'sm',s:SW.s,turn:1}),F(31.95,...swCoin(31.95,3).slice(0,2),0,{e:'in2',s:SW.s}),F(32.72,...swCoin(32.72,3).slice(0,2),0,{s:SW.s}),
  p(33.0,fl(X.sw+3.0,1.0),{e:'sm',arc:.5,turn:1}),F(33.6,X.pd+PD.x,PD.h+CR,.1,{e:'sm',arc:1.0,turn:1}),F(35.95,X.pd+PD.x,PD.h+CR,.1),F(36.32,X.pd+1.9,2.9,1.6,{e:'sm',arc:.6,turn:1}),F(36.78,X.bk,BK.y,1.1,{e:'sm',arc:.4,turn:1}),F(37.02,X.bk,BK.y,.42,{e:'in2'}),F(38.06,X.bk,BK.y,.42),F(38.28,X.bk+.02,BK.y,1.15,{e:'sm'}),F(38.8,X.end+.3,2.1,.6,{e:'sm',arc:.5,s:.68}),F(END+1,X.end+.3,2.1,.6,{s:.68})];
 let z=0;K[0].rz=0;for(let i=1;i<K.length;i++){const a=K[i-1],k=K[i];const dx=k.p[0]-a.p[0];if(k.roll){const d=dx/(CR*Math.min(a.s,k.s));z-=d;if(Math.abs(d)>5&&!K[i+1].roll)z=Math.round(z/(2*PI))*2*PI;}else{let tgt=Math.round(z/(2*PI))*2*PI;if(K[i+1]&&K[i+1].roll&&!(K[i+2]&&K[i+2].roll)){const b=K[i+1],d=(b.p[0]-k.p[0])/(CR*Math.min(b.s,k.s));if(Math.abs(d)<=5)tgt+=d;}const still=Math.hypot(k.p[0]-a.p[0],k.p[1]-a.p[1])<.01&&!k.turn;z=still&&Math.abs(z-tgt)>.01?z:tgt-(k.turn||0)*2*PI;}k.rz=z;}}
function coinAt(t){let i=1;while(i<K.length-1&&t>K[i].t)i++;const a=K[i-1],b=K[i],u=cl((t-a.t)/(b.t-a.t)),e=E[b.e](u);const p=[0,1,2].map(j=>lerp(a.p[j],b.p[j],j!==1&&b.ex?E[b.ex](u):e));p[1]+=b.arc*4*u*(1-u);return{p,rx:lerp(a.r[0],b.r[0],e),ry:lerp(a.r[1],b.r[1],e),rz:lerp(a.rz,b.rz,e),s:lerp(a.s,b.s,e)};}
// ---------- camera: targets, smoothed by a critically damped spring so every move eases ----------
// x: number, or 'c' to track the coin. [t, x, y, distance, pitch, yaw]
const C=[[0,0,1.95,18.6,.10,.06],[.05,0,1.95,18.0,.10,0],[1.3,0,1.9,17.5,.10,-.03],[2.4,'c',1.85,18.4,.08,0],[3.1,X.die,1.85,18.4,.1,.05],[4.2,X.die,1.9,17.4,.09,-.02],[6.3,'c',1.9,18.4,.05,0],[6.62,X.md,1.95,18.6,.03,.05],[8.4,X.md,1.92,17.9,.03,-.03],[10.4,X.md,1.92,17.5,.03,.03],[12.35,'c',1.95,19.2,.04,0],[13.0,X.rk,2.0,20.0,.04,.05],[14.9,X.rk,2.0,19.6,.03,-.03],[17.2,X.rk,2.0,19.3,.03,.03],[19.3,'c',1.95,19,.05,0],[19.95,X.bn,1.8,18.8,.06,.05],[21.4,X.bn,1.8,18.0,.05,-.03],[22.3,'c',1.95,19.2,.04,0],[22.95,X.pg,2.02,19.4,.03,.05],[24.3,X.pg,2.02,18.9,.02,-.02],[25.75,'c',1.9,19,.05,0],[26.35,X.sx,1.9,18.8,.06,.04],[28.2,X.sx,1.9,18.2,.05,-.03],[29.75,'c',1.85,18.8,.05,0],[30.15,X.sw,1.8,18.9,.05,.04],[31.8,X.sw,1.8,18.4,.04,-.03],[32.75,'c',1.85,18.8,.05,0],[33.3,X.pd,1.7,18.4,.07,.05],[34.8,X.pd-.1,1.65,17.6,.07,-.02],[35.95,'c',1.95,18.8,.05,0],[36.5,X.bk,2.0,19.0,.04,.04],[37.3,X.bk,2.0,18.4,.03,-.02],[38.36,X.end,3.0,15.0,0,0]];
function simCam(){const dt=1/240,n=Math.ceil((END+.6)/dt);let s=C[0].slice(1).map(v=>[v,0]),i=0;camT=new Float32Array((n+1)*5);for(let f=0;f<=n;f++){const t=f*dt;while(i<C.length-1&&t>=C[i+1][0])i++;const g=C[i].slice(1);if(g[0]==='c')g[0]=coinAt(t+.20).p[0];for(let j=0;j<5;j++){const w=j===0?9.5:j===1?5.2:4.2;const a=w*w*(g[j]-s[j][0])-2*w*s[j][1];s[j][1]+=a*dt;s[j][0]+=s[j][1]*dt;camT[f*5+j]=s[j][0];}}}
function camAt(t){const f=cl(t*240,0,camT.length/5-2),i=Math.floor(f),u=f-i;return[0,1,2,3,4].map(j=>lerp(camT[i*5+j],camT[i*5+5+j],u));}
const kick=t=>[[.92,.08],[1.15,.03],[3.0,.03],[6.15,.09],[7.12,.04],[14.32,.04],[17.7,.04],[25.05,.02],[30.5,.06],[31.95,.06],[33.6,.03],[35.3,.05],[37.02,.05]].reduce((a,[h,k])=>{const d=t-h;return d>0&&d<.7?a+Math.sin(d*42)*Math.exp(-d*8)*k:a;},0);
function pose(t){upd.world=upd(t);const q=coinAt(t);coin.position.set(...q.p);coin.rotation.set(q.rx,q.ry,q.rz);coin.scale.setScalar(q.s);
const [x,y,d,p,w]=camAt(t);const dr=Math.sin(t*.7)*.012,dp=Math.cos(t*.53)*.008;const k=kick(t);const yy=y+k;
  if(t>=31.95&&t<=32.72){const q3=swCoin(t,3);q.p=[q3[0],q3[1],0];coin.position.set(...q.p);coin.rotation.z=q3[2];}
 cam.position.set(x+Math.sin(w+dr)*Math.cos(p+dp)*d,yy+Math.sin(p+dp)*d,Math.cos(w+dr)*Math.cos(p+dp)*d);cam.lookAt(x,yy,0);cam.updateMatrixWorld();
 const en=1-E.sm(pr(t,38.27,38.97))*.75;
 key.position.set(x+4.2,yy+8.5,8.5);key.target.position.set(x-.2,y-.8,-.2);key.intensity=265*en*(1-.2*E.sm(pr(t,22.7,23.1))*(1-pr(t,25.9,26.3)));rim.position.set(x-6,y+4.5,-5.5);rim.target.position.set(x,y-.5,0);rim.intensity=170*en;fill.intensity=.5*en;scene.environmentIntensity=.30;scene.fog.near=17+Math.max(0,d-21);scene.fog.far=scene.fog.near+29;
 const inJar=0;cl1.position.set(q.p[0],q.p[1]-.25*q.s,q.p[2]-.32*q.s);cl1.intensity=2.4*q.s*(1-.6*inJar);
 halo.position.set(q.p[0],q.p[1],q.p[2]-.12);halo.scale.set(2.5*q.s*Math.max(.12,Math.abs(Math.cos(q.ry))),2.5*q.s*Math.max(.12,Math.abs(Math.cos(q.rx))),1);halo.material.opacity=.42*Math.pow(Math.abs(Math.cos(q.rx)*Math.cos(q.ry)),2)*(1-E.sm(pr(t,38.9,39.9))*.6);
 // sign-off: the coin lands exactly on the full stop
 if(t>38.47){const u=E.io(pr(t,38.77,40.42));const g=stopWorld();const m=coin.position;m.set(lerp(m.x,g.x,u),lerp(m.y,g.y,u)-Math.sin(u*PI)*.12,lerp(m.z,g.z,u));coin.scale.setScalar(lerp(q.s,g.s,u));const sp=u*PI*4+E.sm(pr(t,41.2,42.3))*PI*2;coin.rotation.set(0,sp,0);halo.position.copy(m);halo.position.z-=.05;halo.scale.setScalar(2.5*coin.scale.x);halo.scale.x*=Math.max(.12,Math.abs(Math.cos(sp)));cl1.position.copy(m);cl1.position.z-=.3;}}
const v3=new THREE.Vector3();
let STOP=[0,0];function stopWorld(){const d=9;v3.set(STOP[0]/W*2-1,1-STOP[1]/H*2,.5).unproject(cam);const dir=v3.sub(cam.position).normalize();const p=cam.position.clone().add(dir.multiplyScalar(d));const px=H/(2*d*Math.tan(cam.fov*PI/360));return{x:p.x,y:p.y,z:p.z,s:15/px/CR};}
// ---------- type ----------
const LX=86;let WORDS;
const HL=[
 [-1,2.85,['Carlsen lost',-1,900,118],['his title to an Indian.',-1,300,84]],
 [3.0,5.15,['He called it',3.04,300,84],['“a bit random.”',3.97,900,112]],
 [5.2,6.5,['The money',5.23,300,84],['wasn’t.',5.6,900,124]],
 [6.6,9.7,['Pranav Venkatesh.',6.68,900,104],['20 years old.',7.97,300,84]],
 [9.8,12.45,['World champion',9.87,900,112],['by half a point.',11.63,300,84]],
 [12.7,14.5,['He gets',12.79,300,84],['₹70 lakh.',13.34,900,124]],
 [14.6,18.5,['Second prize,',14.66,300,84],['they say: ₹50 lakh.',16.0,900,96]],
 [18.58,20.1,['Par usko itna',18.63,300,84],['nahi milega.',19.37,900,118]],
 [20.25,22.4,['Six players.',20.32,900,118],['One score.',21.27,300,84]],
 [22.55,25.85,['Same score?',24.27,300,84],['Split the money.',25.06,900,112]],
 [25.95,28.25,['Carlsen gets',26.12,300,84],['about ₹29 lakh.',26.84,900,112]],
 [28.32,30.0,['Same as the man',28.37,300,84],['who came 7th.',29.12,900,112]],
 [30.12,32.85,['Half a point.',30.2,300,84],['₹41 lakh.',31.56,900,124]],
 [33.0,36.2,['Second prize needs',33.07,300,84],['you to be alone.',35.07,900,104]],
 [36.35,38.3,['Random?',36.45,300,84],['Ask his bank.',37.26,900,118]],
 [38.37,99,['Follow the money.',38.57,900,100],['Not the headline',39.68,300,100]]];
const CAP=[[0,3.0,'Carlsen lost his *world title* to an Indian.'],[3.02,5.18,'He called it *“a bit random.”*'],[5.21,6.6,'The money *wasn’t.*'],[6.66,7.9,'*Pranav Venkatesh.*'],[7.95,9.8,'20 years old, from *Chennai.*'],[9.85,11.58,'World Rapid chess *champion*'],[11.61,12.7,'by *half a point.*'],[12.77,14.55,'He gets *₹70 lakh.*'],[14.6,15.9,'Carlsen came *second.*'],[15.95,18.55,'Reports say second prize is *₹50 lakh.*'],[18.61,20.25,'Par usko itna *nahi milega.*'],[20.3,22.5,'*Six players* tied on Carlsen’s score.'],[22.58,24.2,'And FIDE’s rule is *simple.*'],[24.26,25.0,'Same score?'],[25.05,25.88,'*Split* the money.'],[25.93,28.3,'So Carlsen gets about *₹29 lakh.*'],[28.35,30.1,'Same as the man who came *seventh.*'],[30.17,31.5,'One *half point.*'],[31.54,33.0,'*₹41 lakh.*'],[33.05,34.86,'Second place is only second prize'],[34.88,36.38,'if you’re *alone* there.'],[36.43,37.2,'*Random?*'],[37.24,38.4,'Ask *Pranav’s bank.*']];
const SRC=[[3.95,5.9,'MAGNUS CARLSEN TO NRK, VIA NDTV'],[11.6,12.5,'FINAL STANDINGS, CHESSBASE'],[13.2,15.6,'FIDE PRIZE LIST: €70,000 · 1 COIN = ₹10 LAKH'],[16.0,18.9,'REPORTED: €50,000 · 1 COIN = ₹10 LAKH'],[20.5,22.3,'FINAL STANDINGS, CHESSBASE'],[26.7,29.9,'OUR MATHS, FIDE’S RULE: €28,667 · 1 COIN = ₹10 LAKH'],[31.6,32.8,'OUR MATHS: €70,000 LESS €28,667']];
const font=(w,s)=>`${Math.round(w)} ${s}px IV`;
function line(c,s,x,y,sz,w,col,t,t0,sp){c.save();c.font=font(w,sz);c.letterSpacing='0px';let cx=x;for(let i=0;i<s.length;i++){const p=t0<0?1:pr(t,sp&&i>=sp[0]?sp[1]+(i-sp[0])*.018:t0+i*.018,(sp&&i>=sp[0]?sp[1]+(i-sp[0])*.018:t0+i*.018)+.3);const wd=c.measureText(s[i]).width-sz*.033;if(p>0){c.globalAlpha=E.out2(p);if(p<1)c.filter=`blur(${((1-E.out2(p))*10).toFixed(1)}px)`;else c.filter='none';c.fillStyle=col;c.fillText(s[i],cx+(1-E.out3(p))*10,y);}cx+=wd;}c.restore();return cx;}
const width=(c,s,sz,w)=>{c.save();c.font=font(w,sz);let v=0;for(const ch of s)v+=c.measureText(ch).width-sz*.033;c.restore();return v;};
function type(c,t){c.save();c.font='400 25px JM';c.letterSpacing='5px';c.fillStyle='#77746D';c.fillText('THE MONEY BEHIND',LX,142);const lw=c.measureText('THE MONEY BEHIND ').width;c.font='700 25px JM';c.fillStyle=INK;c.fillText('THE TREND',LX+lw,142);
 const ch=t>38.37?1-pr(t,38.37,38.6):1;if(ch>0){c.globalAlpha=ch;c.font='700 21px JM';c.letterSpacing='3px';const s='WORLD RAPID · 28 DEC 2026',w=c.measureText(s).width;c.strokeStyle='#77746D';c.lineWidth=2;c.strokeRect(LX,172,w+42,50);c.fillText(s,LX+22,205);}c.restore();
 for(const[a,b,...ls]of HL){if(t<a||t>b+.22)continue;const o=1-E.io(pr(t,b,b+.22));c.save();const g=document.__tc;let y=a>38.3?770:372;
  ls.forEach(([s,t0,w,sz,n,n0,n1,sp],i)=>{if(i)y+=sz*1.08+(i===1?10:4);if(t<t0)return;let str=s;if(n)str='$'+Math.max(1,t>=25.36?10:Math.min(9,Math.floor((t-24.0)/.115)+1))+' billion';c.globalAlpha=1;let z=sz;while(width(c,s,z,w)>908)z-=2;c.save();c.globalAlpha=o;if(n){c.font=font(w,z);c.letterSpacing=(-z*.033)+'px';c.fillStyle=INK;c.fillText(str,LX-3,y);}else if(o<1){c.font=font(w,z);c.letterSpacing=(-z*.033)+'px';c.filter=`blur(${((1-o)*9).toFixed(1)}px)`;c.fillStyle=w<500?'#B5B1A8':INK;c.fillText(s,LX-3,y);}else line(c,s,LX-3,y,z,w,w<500?'#B5B1A8':INK,t,t0,sp);c.restore();});c.restore();}
 if(t>40.45){c.save();c.globalAlpha=E.sm(pr(t,40.55,40.95));c.font='700 25px JM';c.letterSpacing='5px';c.fillStyle='#A8A59C';c.fillText('HARSHIT GUPTA',LX,980);c.restore();}
 for(const[a,b,s]of SRC){const p=Math.min(pr(t,a,a+.3),1-pr(t,b,b+.25));if(p<=0)continue;c.save();c.globalAlpha=p;c.font='400 28px JM';c.letterSpacing='.4px';c.fillStyle='#B9B5AB';const[s1,s2]=s.split(' · ');c.fillText(s1,LX,1452);if(s2){const w=c.measureText(s1+'  ').width;c.font='700 28px JM';c.fillStyle=INK;c.fillText(s2,LX+w,1452);}c.restore();}
 // captions: one short line, words light up as they are said
 if(t<38.42){let k=-1;for(let i=0;i<CAP.length;i++)if(t>=CAP[i][0])k=i;if(k>=0){const[a,b,s]=CAP[k];const wt=WORDS.filter(w=>w[0]>=a-.05&&w[0]<b).map(w=>w[0]);const ws=s.split(' ');c.save();let sz=50;c.font=font(800,sz);c.letterSpacing='-1px';const plain=s.replace(/\*/g,'');while(c.measureText(plain).width>800&&sz>34){sz--;c.font=font(800,sz);}
  let x=LX,hot=false;const sp=c.measureText(' ').width,cells=[];ws.forEach((w0,i)=>{const st=w0[0]==='*';if(st)hot=true;const h=hot,en=/\*$/.test(w0);if(en)hot=false;const w=w0.replace(/\*/g,'');if(st&&i)x+=10;const ww=c.measureText(w).width;cells.push({w,x,ww,h,st,en,on:t>=(wt[Math.min(wt.length-1,Math.floor(i*wt.length/ws.length))]??a)-.03});x+=ww+sp+(en?8:0);});
  const H=cells.filter(q=>q.h);if(H.length&&H[0].on){const e=H.filter(q=>q.on).pop();c.fillStyle=Y;c.fillRect(H[0].x-7,1524-sz*.9,e.x+e.ww-H[0].x+14,sz*1.2);}cells.forEach(q=>{c.fillStyle=q.on?(q.h?'#111':INK):'#77746D';c.fillText(q.w,q.x,1524);});c.restore();}}}
// ---------- setup and frame ----------
let grains=[],vig;
window.ready=async()=>{for(const f of['900 40px IV','800 40px IV','300 40px IV','500 40px IV','700 20px JM','400 20px JM'])await document.fonts.load(f,'₹A1');await document.fonts.ready;await SETS.loadFont(interUrl);
 R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,alpha:false});R.setSize(W,H);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;R.toneMapping=THREE.NeutralToneMapping;R.toneMappingExposure=1;
 scene=new THREE.Scene();scene.background=new THREE.Color('#0E0E0D');scene.fog=new THREE.Fog('#0E0E0D',17,46);const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),.04).texture;
 cam=new THREE.PerspectiveCamera(28,W/H,.1,120);
 const ft=tex(1024,1024,(c,w)=>{c.fillStyle='#808080';c.fillRect(0,0,w,w);const d=c.getImageData(0,0,w,w);for(let i=0;i<d.data.length;i+=4){const v=118+Math.floor(rnd(i*.37)*22);d.data[i]=d.data[i+1]=d.data[i+2]=v;}c.putImageData(d,0,0);});ft.wrapS=ft.wrapT=THREE.RepeatWrapping;ft.repeat.set(60,16);
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(260,50),new THREE.MeshStandardMaterial({color:'#4A4845',roughness:.72,metalness:.05,map:ft}));fl.rotation.x=-PI/2;fl.position.set(55,0,-8);fl.receiveShadow=true;scene.add(fl);
 key=new THREE.SpotLight('#FFF6E6',600,60,.52,.85,1.7);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.radius=7;key.shadow.bias=-.0004;key.shadow.normalBias=.03;key.shadow.camera.near=3;key.shadow.camera.far=40;scene.add(key,key.target);
 rim=new THREE.SpotLight('#DCE6FF',160,50,.7,.9,1.7);scene.add(rim,rim.target);fill=new THREE.HemisphereLight('#F4F0E8','#1A1917',.5);scene.add(fill);
 upd=SETS.buildSets(scene);coin=SETS.makeCoin();scene.add(coin);
 cl1=new THREE.PointLight('#FFC93C',3,4.5,1.7);scene.add(cl1);
 halo=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(256,256,(c,s)=>{const r=c.createRadialGradient(128,128,0,128,128,128);r.addColorStop(0,'rgba(0,0,0,0)');r.addColorStop(.315,'rgba(0,0,0,0)');r.addColorStop(.335,'rgba(255,200,50,.95)');r.addColorStop(.55,'rgba(255,190,40,.26)');r.addColorStop(1,'rgba(255,180,30,0)');c.fillStyle=r;c.fillRect(0,0,s,s);}),blending:THREE.AdditiveBlending,depthWrite:false,depthTest:false,transparent:true,fog:false}));halo.renderOrder=9;scene.add(halo);
 path();window.__coin=t=>coinAt(t).p;simCam();
 out=document.getElementById('o');o=out.getContext('2d');for(let g=0;g<8;g++){grains.push(tex(540,960,(c,w,h)=>{const d=c.createImageData(w,h);for(let i=0;i<d.data.length;i+=4){const v=Math.floor(rnd(i*.731+g*999)*255);d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=9;}c.putImageData(d,0,0);}).userData.cv);}
 vig=tex(W,H,(c)=>{const g=c.createRadialGradient(540,980,620,540,980,1290);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.6)');c.fillStyle=g;c.fillRect(0,0,W,H);const k=c.createLinearGradient(0,1380,0,1920);k.addColorStop(0,'rgba(8,8,7,0)');k.addColorStop(.35,'rgba(8,8,7,.62)');k.addColorStop(1,'rgba(8,8,7,.85)');c.fillStyle=k;c.fillRect(0,1380,W,540);const q=c.createLinearGradient(0,0,0,640);q.addColorStop(0,'rgba(8,8,7,.75)');q.addColorStop(.7,'rgba(8,8,7,.35)');q.addColorStop(1,'rgba(8,8,7,0)');c.fillStyle=q;c.fillRect(0,0,W,640);}).userData.cv;};
window.setup=w=>{WORDS=w.map(a=>[...a]);
STOP=[LX-3+width(o,'Not the headline',100,300)+19,770+118-14];};
const v=new THREE.Vector3();function proj(t){pose(t);v.copy(coin.position).project(cam);const c1=v.clone();v.set(camAt(t)[0]+1,1,0).project(cam);return[c1.x*W/2,c1.y*H/2,v.x*W/2,v.y*H/2,coin.rotation.z*20];}
const FAST=[[0,1.2,7],[2.4,4.2,7],[5.2,7.2,7],[12.4,14,7],[14.6,15.3,7],[16.9,17.8,7],[18.9,22.0,7],[22.1,23.4,7],[24.2,27,7],[28.5,29.5,7],[29.8,30.8,7],[31.1,32.4,7],[32.7,33.7,7],[34.9,35.4,7],[35.9,37.1,7],[38.2,39,7]];
window.frame=(t,maxN,q)=>{let n=1;if(maxN>1){const a=proj(t),b=proj(t+.5/30);let m=0;for(let i=0;i<4;i++)m=Math.max(m,Math.abs(a[i]-b[i]));n=Math.max(1,Math.min(maxN,Math.ceil(m/3)));n=Math.max(n,Math.min(maxN,Math.ceil(Math.abs(a[4]-b[4])*1.1)));for(const[a,b,k]of FAST)if(t>a&&t<b)n=Math.max(n,k);n=Math.min(maxN,n);}
 for(let k=0;k<n;k++){pose(t+k/n*.5/30);R.render(scene,cam);o.globalAlpha=1/(k+1);o.drawImage(R.domElement,0,0);}o.globalAlpha=1;pose(t);
 o.drawImage(vig,0,0);{const w=(a,b)=>E.sm(pr(t,a-.08,a))*(1-E.sm(pr(t,b,b+.1)));const k=Math.max(w(2.75,3.2),w(13.0,13.75),w(16.2,17.6),w(26.0,27.4),w(30.17,30.4),w(31.1,31.9),w(34.98,35.2));if(k>0){const g=o.createLinearGradient(0,0,0,600);g.addColorStop(0,`rgba(8,8,7,${.985*k})`);g.addColorStop(.75,`rgba(8,8,7,${.95*k})`);g.addColorStop(1,'rgba(8,8,7,0)');o.fillStyle=g;o.fillRect(0,0,W,600);}}o.drawImage(grains[Math.floor(t*30)%8],0,0,W,H);type(o,t);return out.toDataURL('image/jpeg',q||.95);};
// ---------- cover: 1080x1920, everything that matters inside the 3:4 grid crop (y 240 to 1680) ----------
window.cover=()=>{pose(1.9);cam.position.z+=1.4;cam.updateMatrixWorld();R.render(scene,cam);o.globalAlpha=1;o.drawImage(R.domElement,0,0);o.drawImage(vig,0,0);o.drawImage(grains[0],0,0,W,H);const c=o;
 c.save();c.font='700 25px JM';c.letterSpacing='4px';c.strokeStyle='#8A877F';c.lineWidth=2;const s='WORLD RAPID · 28 DEC 2026',w=c.measureText(s).width;c.strokeRect(LX,290,w+46,58);c.fillStyle=INK;c.fillText(s,LX+24,328);c.restore();
 line(c,'“A bit random.”',LX-3,460,116,900,INK,0,-1);line(c,'₹41 lakh says no.',LX-3,570,104,900,'#A5A199',0,-1);
 return out.toDataURL('image/png');};
