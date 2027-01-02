import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {Y,INK,MID,DIM,cl,lerp,pr,E,rnd,tex} from './lib.js';
import * as SETS from './sets.js';
import interUrl from '../node_modules/@fontsource/inter/files/inter-latin-900-normal.woff';
const {X,CR,CT,T,TK,ST,CU,cuH,cuT,cuTop,TI,RB,LI,VP,OM,GA}=SETS;const W=1080,H=1920,PI=Math.PI;let END=68,CO=60;
let R,scene,cam,coin,upd,key,fill,rim,cl1,halo,camT=[],K=[],out,o,W3={};
// ---------- the coin's path ----------
// p = position, r = [tilt x, turn y, spin z], s = scale. roll: spin follows distance. ease per leg, arc = extra height.
function path(){
 const F=(t,x,y,z,o={})=>({t,p:[x,y,z],r:o.r||[0,0],s:o.s||1,e:o.e||'io',ex:o.ex,arc:o.arc||0,roll:o.roll||0,turn:o.turn||0,z:o.z});
 const fl=(x,z=1.3)=>[x,CR,z];const p=(t,a,o)=>F(t,...a,o);const s=T.s,e=T.e,tt=cuT(),top=i=>cuH(i)+CR,cx=i=>X.cu+CU.x[i],rl=i=>RB.y+RB.ly[i]-.19+.21,rx=X.rb+RB.x0;
 K=[F(0,X.tk+TK.x,TK.y,TK.z),F(.06,X.tk+TK.x,TK.y,TK.z),F(.75,X.tk+TK.x,TK.y,TK.z,{turn:1,arc:.28}),F(1.35,X.tk+TK.x,TK.y,TK.z),F(1.95,X.tk+TK.x,TK.y,TK.z,{turn:1,arc:.28}),F(s(0,1)-.12,X.tk+TK.x,TK.y,TK.z),p(s(0,1)+.42,fl(X.tk+1.7,1.3),{e:'sm',arc:.9,turn:1}),p(e(0,1)-.05,fl(X.tk+1.7,1.3)),p(s(1)+.32,fl(X.st+ST.x0-.25,1.0),{e:'sm',roll:1}),
  p(s(1)+.4,fl(X.st+ST.x0-.25,1.0)),p(e(1)-.05,fl(X.st+ST.x0+6.4*ST.dx,1.0),{e:'sm',roll:1}),p(s(1,1)+.15,fl(X.st+ST.x0+6.4*ST.dx,1.0)),p(s(1,1)+1.1,fl(X.st+1.55,1.0),{e:'sm',roll:1}),p(s(2)+.1,fl(X.st+1.55,1.0)),p(s(2)+.6,fl(X.st+1.55,1.0),{arc:1.1,turn:1,e:'sm'}),p(e(2,1)-.1,fl(X.st+1.55,1.0)),
  p(s(3)+.55,fl(X.cu-2.6,1.35),{e:'sm',roll:1}),F(s(3)+1.1,X.cu,2.82+CR,0,{e:'sm',arc:.55,turn:1}),F(tt[0]-.56,X.cu,2.82+CR,0),F(tt[0],cx(0),top(0),0,{e:'sm',arc:.35,turn:1}),F(tt[1]-.5,cx(0),top(0),0),F(tt[1],cx(1),top(1),0,{e:'sm',arc:.5,turn:1}),F(tt[2]-.45,cx(1),top(1),0),F(tt[2],cx(2),top(2),0,{e:'sm',arc:.45,turn:1}),F(tt[3]-.45,cx(2),top(2),0),F(tt[3],cx(3),CU.b+CR,0,{e:'sm',arc:.9,turn:1}),F(tt[3]+.95,cx(3),top(3),0),F(e(7)-.1,cx(3),top(3),0),
  p(e(7)+.55,fl(X.ti-2.6,1.2),{e:'sm',arc:1.3,turn:1}),F(s(8)+.85,X.ti,TI.y+.03,TI.z,{e:'sm',arc:1.15,turn:1}),F(e(8)-.5,X.ti,TI.y+.03,TI.z),F(e(8)+.1,X.ti,TI.y+.03,TI.z,{arc:.35,turn:1,e:'sm'}),F(e(8,1)+.2,X.ti,TI.y+.03,TI.z),
  p(s(9)+.5,fl(X.rb+1.5,1.1),{e:'sm',arc:.5,turn:1}),p(s(9,1)-.65,fl(X.rb+1.5,1.1)),F(s(9,1)-.1,rx,rl(3),.3,{e:'sm',arc:.6,s:.45,turn:1}),F(e(9,1)-.05,rx+1.95,rl(3),.3,{e:'sm',s:.45,roll:1}),F(s(9,2)-.02,rx+1.95,rl(3),.3,{s:.45}),F(s(9,2)+.28,rx,rl(2),.3,{e:'sm',arc:.12,s:.45}),F(s(9,2)+.8,rx+1.45,rl(2),.3,{e:'sm',s:.45,roll:1}),p(s(9,2)+1.3,fl(X.rb+1.5,1.1),{e:'sm',arc:.35,turn:1}),p(e(9,2)+.1,fl(X.rb+1.5,1.1)),
  p(s(10)+.75,fl(X.li+LI.x,1.3),{e:'sm',roll:1}),F(s(10)+1.1,X.li+LI.x,LI.y,LI.z,{e:'sm'}),F(e(10,2)+.02,X.li+LI.x,LI.y,LI.z),
  F(e(10,2)+.3,X.li+LI.x+.25,CR,1.3,{e:'sm'}),p(s(11)+.7,fl(X.vip-2.7,1.6),{e:'sm',roll:1}),p(s(11)+1.6,fl(X.vip+.1,1.6),{e:'sm',roll:1}),p(s(11,1),fl(X.vip+.1,1.6)),p(s(11,1)+.5,fl(X.vip+.1,1.6),{arc:.6,turn:1,e:'sm'}),p(s(12)-.3,fl(X.vip+.1,1.6)),F(s(12)+.2,X.vip+VP.lx,CR,.5,{e:'sm',arc:1.25,turn:1}),F(s(12,1)-.1,X.vip+VP.lx,CR,.5),F(s(12,1)+.42,X.vip+VP.bx,1.22+CR,.2,{e:'sm',arc:1.4,turn:1}),F(e(12,1)+.28,X.vip+VP.bx,1.22+CR,.2),
  p(s(13)+.1,fl(X.om-2.5,1.5),{e:'sm',arc:1.5,turn:1}),F(s(13)+.65,X.om,2.52+CR,0,{e:'sm',arc:1.15,turn:1}),F(e(13)+.1,X.om,2.52+CR,0),
  F(s(14)+.28,X.ga,GA.y+CR,0,{e:'sm',arc:.5,turn:1}),F(s(14,1)+.3,X.ga,GA.y+CR,0),F(s(14,1)+.75,X.ga,GA.y+CR,0,{turn:1,arc:.2,e:'sm'}),F(CO-.3,X.ga,GA.y+CR,0),
  F(CO+.4,X.end+.3,2.1,.6,{e:'sm',arc:1.0,s:.68}),F(END+1,X.end+.3,2.1,.6,{s:.68})];
 for(let i=1;i<K.length;i++)if(K[i].t<=K[i-1].t){console.log('warning order',i,K[i-1].t,K[i].t);K[i].t=K[i-1].t+.02;}
 let z=0;K[0].rz=0;for(let i=1;i<K.length;i++){const a=K[i-1],k=K[i];const dx=k.p[0]-a.p[0];if(k.roll){const d=dx/(CR*Math.min(a.s,k.s));z-=d;if(Math.abs(d)>5&&!K[i+1].roll)z=Math.round(z/(2*PI))*2*PI;}else{let tgt=Math.round(z/(2*PI))*2*PI;if(K[i+1]&&K[i+1].roll&&!(K[i+2]&&K[i+2].roll)){const b=K[i+1],d=(b.p[0]-k.p[0])/(CR*Math.min(b.s,k.s));if(Math.abs(d)<=5)tgt+=d;}const still=Math.hypot(k.p[0]-a.p[0],k.p[1]-a.p[1])<.01&&!k.turn;z=still&&Math.abs(z-tgt)>.01?z:tgt-(k.turn||0)*2*PI;}k.rz=z;}}
function coinAt(t){let i=1;while(i<K.length-1&&t>K[i].t)i++;const a=K[i-1],b=K[i],u=cl((t-a.t)/(b.t-a.t)),e=E[b.e](u);const p=[0,1,2].map(j=>lerp(a.p[j],b.p[j],j!==1&&b.ex?E[b.ex](u):e));p[1]+=b.arc*4*u*(1-u);return{p,rx:lerp(a.r[0],b.r[0],e),ry:lerp(a.r[1],b.r[1],e),rz:lerp(a.rz,b.rz,e),s:lerp(a.s,b.s,e)};}
// ---------- camera: targets, smoothed by a critically damped spring so every move eases ----------
// x: number, or 'c' to track the coin. [t, x, y, distance, pitch, yaw]
let C=[];function cams(){const s=T.s,e=T.e,tt=cuT();C=[[0,X.tk,1.95,18.0,.03,.06],[.05,X.tk,1.95,16.6,.03,0],[s(0,1)-.2,X.tk+.1,1.95,18.2,.03,-.04],[e(0,1)-.02,'c',1.95,19,.05,0],[e(0,1)+.35,X.st-.1,1.9,19.3,.09,.05],[s(1,1),X.st,1.9,18.5,.07,-.03],[s(2),X.st,1.9,18.4,.08,-.06],[e(2,1)-.1,'c',1.9,19,.06,0],[s(3)+.35,X.cu,1.95,19.4,.05,.05],[s(5),X.cu-.1,1.85,18.2,.06,-.04],[s(6),X.cu+.1,2.0,18.8,.04,.03],[s(7)-.05,X.cu+.15,2.05,18.1,.02,-.04],[e(7),'c',1.95,19,.05,0],[e(7)+.5,X.ti,1.9,18.8,.07,.06],[s(8)+1.2,X.ti,1.85,17.4,.05,-.03],[s(8,1),X.ti,1.85,16.9,.05,.02],[e(8,1)+.25,X.rb,2.05,19.6,.03,.04],[s(9,1),X.rb,2.05,18.6,.02,-.02],[s(9,2),X.rb,2.05,18.3,.02,.02],[e(9,2)+.05,'c',1.95,19,.05,0],[s(10)+.3,X.li,1.95,19,.04,.05],[s(10,1),X.li,1.95,18.2,.03,-.04],[e(10,2)+.1,'c',1.9,19.4,.06,0],[s(11)+.7,X.vip-.1,1.9,19.6,.08,.05],[s(11,1),X.vip,1.9,18.8,.07,-.03],[s(12)-.1,X.vip-.08,1.85,18.3,.07,.04],[s(12,1),X.vip+.05,1.9,18.3,.06,-.05],[e(12,1)+.3,'c',1.9,19,.05,0],[s(13)+.3,X.om,1.95,18.8,.05,.04],[s(13)+1.5,X.om,1.95,18.0,.04,-.03],[e(13)+.12,X.ga,2.3,19.4,.03,.05],[s(14,1),X.ga,2.3,18.9,.02,-.02],[CO-.05,X.end,3.0,15.0,0,0]];}
function simCam(){const dt=1/240,n=Math.ceil((END+.6)/dt);let s=C[0].slice(1).map(v=>[v,0]),i=0;camT=new Float32Array((n+1)*5);for(let f=0;f<=n;f++){const t=f*dt;while(i<C.length-1&&t>=C[i+1][0])i++;const g=C[i].slice(1);if(g[0]==='c')g[0]=coinAt(t+.20).p[0];for(let j=0;j<5;j++){const w=j===0?9.5:j===1?5.2:4.2;const a=w*w*(g[j]-s[j][0])-2*w*s[j][1];s[j][1]+=a*dt;s[j][0]+=s[j][1]*dt;camT[f*5+j]=s[j][0];}}}
function camAt(t){const f=cl(t*240,0,camT.length/5-2),i=Math.floor(f),u=f-i;return[0,1,2,3,4].map(j=>lerp(camT[i*5+j],camT[i*5+5+j],u));}
let KK=[];const kick=t=>KK.reduce((a,[h,k])=>{const d=t-h;return d>0&&d<.7?a+Math.sin(d*42)*Math.exp(-d*8)*k:a;},0);
function pose(t){upd.world=upd(t);const q=coinAt(t);coin.position.set(...q.p);coin.rotation.set(q.rx,q.ry,q.rz);coin.scale.setScalar(q.s);
const [x,y,d,p,w]=camAt(t);const dr=Math.sin(t*.7)*.012,dp=Math.cos(t*.53)*.008;const k=kick(t);const yy=y+k;
  {const tt=cuT();if(t>tt[3]&&t<=tt[3]+.96){coin.position.y=q.p[1]=cuTop(t);}}
 cam.position.set(x+Math.sin(w+dr)*Math.cos(p+dp)*d,yy+Math.sin(p+dp)*d,Math.cos(w+dr)*Math.cos(p+dp)*d);cam.lookAt(x,yy,0);cam.updateMatrixWorld();
 const en=1-E.sm(pr(t,CO-.05,CO+.65))*.75;const s9=T.s(9),e9=T.e(9,2);
 key.position.set(x+4.2,yy+8.5,8.5);key.target.position.set(x-.2,y-.8,-.2);key.intensity=265*en*(1-.25*E.sm(pr(t,s9-.2,s9+.2))*(1-pr(t,e9,e9+.4)));rim.position.set(x-6,y+4.5,-5.5);rim.target.position.set(x,y-.5,0);rim.intensity=170*en;fill.intensity=.5*en;scene.environmentIntensity=.30;scene.fog.near=17+Math.max(0,d-21);scene.fog.far=scene.fog.near+29;
 const inJar=0;cl1.position.set(q.p[0],q.p[1]-.25*q.s,q.p[2]-.32*q.s);cl1.intensity=2.4*q.s*(1-.6*inJar);
 halo.position.set(q.p[0],q.p[1],q.p[2]-.12);halo.scale.set(2.5*q.s*Math.max(.12,Math.abs(Math.cos(q.ry))),2.5*q.s*Math.max(.12,Math.abs(Math.cos(q.rx))),1);halo.material.opacity=.42*Math.pow(Math.abs(Math.cos(q.rx)*Math.cos(q.ry)),2)*(1-E.sm(pr(t,CO+0.55,CO+1.55))*.6);
 // sign-off: the coin lands exactly on the full stop
 if(t>CO+0.15){const u=E.io(pr(t,CO+0.45,CO+2.20));const g=stopWorld();const m=coin.position;m.set(lerp(m.x,g.x,u),lerp(m.y,g.y,u)-Math.sin(u*PI)*.12,lerp(m.z,g.z,u));coin.scale.setScalar(lerp(q.s,g.s,u));const sp=u*PI*4+E.sm(pr(t,CO+2.95,CO+4.05))*PI*2;coin.rotation.set(0,sp,0);halo.position.copy(m);halo.position.z-=.05;halo.scale.setScalar(2.5*coin.scale.x);halo.scale.x*=Math.max(.12,Math.abs(Math.cos(sp)));cl1.position.copy(m);cl1.position.z-=.3;}}
const v3=new THREE.Vector3();
let STOP=[0,0];function stopWorld(){const d=9;v3.set(STOP[0]/W*2-1,1-STOP[1]/H*2,.5).unproject(cam);const dir=v3.sub(cam.position).normalize();const p=cam.position.clone().add(dir.multiplyScalar(d));const px=H/(2*d*Math.tan(cam.fov*PI/360));return{x:p.x,y:p.y,z:p.z,s:15/px/CR};}
// ---------- type ----------
const LX=86;let WORDS;
let HL=[],CAP=[],SRC=[];
function tables(){const s=T.s,e=T.e;const q='#x';
 HL=[[-1,e(0,1)+.25,['Rohit’s 300th ODI.',-1,900,100],['Sold out. To whom?',-1,300,92]],
 [s(1)-.1,e(1,1)+.2,['Reportedly, this much',s(1)-.05,300,84],['was sold online.',s(1)+.35,900,104]],
 [s(2)-.1,e(2,1)+.2,['Who gets the rest?',s(2),900,104],['For this match, no list.',s(2,1),300,80]],
 [s(3)-.1,e(3)+.15,['Cuttack, 24 December.',s(3),900,90],['Here we do know.',s(3)+.9,300,84]],
 [s(4)-.1,e(4,1)+.2,['Who got what?',s(4),900,112],['Online: just 2,000.',s(4,1),300,88]],
 [s(5)-.1,e(5,1)+.15,['Fans queued all night.',s(5),900,94],['Police swung lathis.',s(5,1),300,88]],
 [s(6)-.1,e(6,1)+.15,['And 17,655?',s(6),900,122],['Passes, official use.',s(6,1),300,86]],
 [s(7)-.1,e(7)+.2,['4 seats',s(7),900,138],['in every 10.',s(7)+.5,900,104]],
 [s(8)-.1,e(8)+.2,['At least',s(8),300,84],['₹1.24 crore.',s(8)+.5,900,122]],
 [s(8,1)-.05,e(8,1)+.2,['Police? Sponsors?',s(8,1),300,84],['Fair enough.',s(8,1)+1.1,900,112]],
 [s(9)-.1,s(9,2)-.1,['BCCI’s own rulebook:',s(9),300,84],['Free? 10%, max.',s(9,1),900,112]],
 [s(9,2)-.05,e(9,2)+.2,['And they must',s(9,2),300,84],['be disclosed.',s(9,2)+.5,900,116]],
 [s(10)-.1,s(10,2)-.1,['How many were free?',s(10),900,98],['Reply awaited.',s(10,1),300,88]],
 [s(10,2)-.05,e(10,2)+.2,['Watch for this:',s(10,2),300,84],['the RTI reply.',s(10,2)+.5,900,116]],
 [s(11)-.1,s(11,1)-.1,['Congress, BJP MLAs',s(11),300,84],['on IPL tickets:',s(11)+.7,900,112]],
 [s(11,1)-.05,e(11,2)+.25,['“We are VIPs. We can’t',s(11,1),900,86],['go in the queue.”',s(11,2)+.25,900,96]],
 [s(12)-.1,e(12,1)+.25,['Aap line mein.',s(12),900,112],['Woh box mein.',s(12,1),900,112]],
 [s(13)-.1,e(13)+.2,['Any fan',s(13)+.8,900,122],['can complain.',s(13)+1.3,900,112]],
 [s(14)-.1,CO-.05,['House full tha.',s(14),900,112],['Bas aapke liye.',s(14,1),900,112]],
 [CO+.2,99,['Follow the money.',CO+.1,900,100],['Not the headline',s(15,1),300,100]]];
 CAP=[];T.L.slice(0,15).forEach((l,i)=>l.c.forEach((c,j)=>{let k=0;const ws=WORDS.filter(w=>w[0]>=c.t0-.02&&w[0]<c.t1);c.cap.split(' | ').forEach(q=>{CAP.push([k?ws[k][0]:c.t0,0,q]);k+=q.split(' ').length;});}));CAP.forEach((c,i)=>c[1]=i<CAP.length-1?CAP[i+1][0]:CO);
 SRC=[[s(1),e(1,1),'REPORTED BY REVSPORTZ · CAPACITY: ABOUT'],[s(2,1)-.1,e(2,1),'NO SPLIT FOUND AS OF 2 JAN 2027'],[s(3)+.5,e(5,1),'NEW INDIAN EXPRESS, 23 DEC 2026 · TO SCALE'],[s(6)+.2,e(7),' · *HOW MANY WERE FREE ISN’T KNOWN'],[s(8),e(8,1),'17,655 × ₹700, CHEAPEST SEAT · OUR MATHS'],[s(9)+.3,e(9,2),'BCCI CONSTITUTION, COA TEXT · 37(8)'],[s(10,1)-.1,e(10,2),'DINALIPI, 30 DEC 2026'],[s(11)+.3,e(11,2),'QUOTE: V. KASHAPPANAVAR · MONEYCONTROL, 26 MAR'],[s(13)+.3,e(13),'BCCI CONSTITUTION, COA TEXT · 41(1)(d)']];
 KK=[[.05,.04],[s(0,1)+.06,.11],[cuT()[0],.03],[cuT()[1],.03],[s(5,1)+.3,.08],[cuT()[3],.04],[cuT()[3]+.95,.07],[e(8)-.5,.06],[s(10,1)+.55,.04],[s(12)+.2,.05],[s(12,1)+.42,.05],[s(13)+1.55,.04],[s(14,1)+.42,.07]];}
const font=(w,s)=>`${Math.round(w)} ${s}px IV`;
function line(c,s,x,y,sz,w,col,t,t0,sp){c.save();c.font=font(w,sz);c.letterSpacing='0px';let cx=x;for(let i=0;i<s.length;i++){const p=t0<0?1:pr(t,sp&&i>=sp[0]?sp[1]+(i-sp[0])*.018:t0+i*.018,(sp&&i>=sp[0]?sp[1]+(i-sp[0])*.018:t0+i*.018)+.3);const wd=c.measureText(s[i]).width-sz*.033;if(p>0){c.globalAlpha=E.out2(p);if(p<1)c.filter=`blur(${((1-E.out2(p))*10).toFixed(1)}px)`;else c.filter='none';c.fillStyle=col;c.fillText(s[i],cx+(1-E.out3(p))*10,y);}cx+=wd;}c.restore();return cx;}
const width=(c,s,sz,w)=>{c.save();c.font=font(w,sz);let v=0;for(const ch of s)v+=c.measureText(ch).width-sz*.033;c.restore();return v;};
function type(c,t){c.save();c.font='400 25px JM';c.letterSpacing='5px';c.fillStyle='#77746D';c.fillText('THE MONEY BEHIND',LX,142);const lw=c.measureText('THE MONEY BEHIND ').width;c.font='700 25px JM';c.fillStyle=INK;c.fillText('THE TREND',LX+lw,142);
 const ch=t>CO+0.05?1-pr(t,CO+0.05,CO+0.30):1;if(ch>0){c.globalAlpha=ch;c.font='700 21px JM';c.letterSpacing='3px';const s='RECEIPTS · #6',w=c.measureText(s).width;c.strokeStyle='#77746D';c.lineWidth=2;c.strokeRect(LX,172,w+42,50);c.fillText(s,LX+22,205);}c.restore();
 for(const[a,b,...ls]of HL){if(t<a||t>b+.22)continue;const o=1-E.io(pr(t,b,b+.22));c.save();const g=document.__tc;let y=a>CO+0.12?770:372;
  ls.forEach(([s,t0,w,sz,n,n0,n1,sp],i)=>{if(i)y+=sz*1.08+(i===1?10:4);if(t<t0)return;let str=s;c.globalAlpha=1;let z=sz;while(width(c,s,z,w)>908)z-=2;c.save();c.globalAlpha=o;if(n){c.font=font(w,z);c.letterSpacing=(-z*.033)+'px';c.fillStyle=INK;c.fillText(str,LX-3,y);}else if(o<1){c.font=font(w,z);c.letterSpacing=(-z*.033)+'px';c.filter=`blur(${((1-o)*9).toFixed(1)}px)`;c.fillStyle=w<500?'#B5B1A8':INK;c.fillText(s,LX-3,y);}else line(c,s,LX-3,y,z,w,w<500?'#B5B1A8':INK,t,t0,sp);c.restore();});c.restore();}
 if(t>CO+2.15){c.save();c.globalAlpha=E.sm(pr(t,CO+2.25,CO+2.65));c.font='700 25px JM';c.letterSpacing='5px';c.fillStyle='#A8A59C';c.fillText('HARSHIT GUPTA',LX,980);c.restore();}
 for(const[a,b,s]of SRC){const p=Math.min(pr(t,a,a+.3),1-pr(t,b,b+.25));if(p<=0)continue;c.save();c.globalAlpha=p;let fz=32;const[s1,s2]=s.split(' · ');for(;;fz--){c.font=`700 ${fz}px JM`;c.letterSpacing='0px';if(c.measureText(s).width<=850)break;}c.font=`400 ${fz}px JM`;c.fillStyle='#CFCABF';c.fillText(s1,LX,1452);if(s2){const w=c.measureText(s1+'  ').width;c.font=`700 ${fz}px JM`;c.fillStyle=INK;c.fillText(s2,LX+(s1.trim()?w:0),1452);}c.restore();}
 // captions: one short line, words light up as they are said
 if(t<CO+0.12){let k=-1;for(let i=0;i<CAP.length;i++)if(t>=CAP[i][0])k=i;if(k>=0){const[a,b,s]=CAP[k];const wt=WORDS.filter(w=>w[0]>=a-.05&&w[0]<b).map(w=>w[0]);const ws=s.split(' ');c.save();let sz=50;c.font=font(800,sz);c.letterSpacing='-1px';const plain=s.replace(/\*/g,'');while(c.measureText(plain).width>800&&sz>34){sz--;c.font=font(800,sz);}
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
coin=SETS.makeCoin();scene.add(coin);
 cl1=new THREE.PointLight('#FFC93C',3,4.5,1.7);scene.add(cl1);
 halo=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(256,256,(c,s)=>{const r=c.createRadialGradient(128,128,0,128,128,128);r.addColorStop(0,'rgba(0,0,0,0)');r.addColorStop(.315,'rgba(0,0,0,0)');r.addColorStop(.335,'rgba(255,200,50,.95)');r.addColorStop(.55,'rgba(255,190,40,.26)');r.addColorStop(1,'rgba(255,180,30,0)');c.fillStyle=r;c.fillRect(0,0,s,s);}),blending:THREE.AdditiveBlending,depthWrite:false,depthTest:false,transparent:true,fog:false}));halo.renderOrder=9;scene.add(halo);
 out=document.getElementById('o');o=out.getContext('2d');for(let g=0;g<8;g++){grains.push(tex(540,960,(c,w,h)=>{const d=c.createImageData(w,h);for(let i=0;i<d.data.length;i+=4){const v=Math.floor(rnd(i*.731+g*999)*255);d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=9;}c.putImageData(d,0,0);}).userData.cv);}
 vig=tex(W,H,(c)=>{const g=c.createRadialGradient(540,980,620,540,980,1290);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.6)');c.fillStyle=g;c.fillRect(0,0,W,H);const k=c.createLinearGradient(0,1380,0,1920);k.addColorStop(0,'rgba(8,8,7,0)');k.addColorStop(.35,'rgba(8,8,7,.62)');k.addColorStop(1,'rgba(8,8,7,.85)');c.fillStyle=k;c.fillRect(0,1380,W,540);const q=c.createLinearGradient(0,0,0,640);q.addColorStop(0,'rgba(8,8,7,.75)');q.addColorStop(.7,'rgba(8,8,7,.35)');q.addColorStop(1,'rgba(8,8,7,0)');c.fillStyle=q;c.fillRect(0,0,W,640);}).userData.cv;};
window.setup=w=>{WORDS=w.words.map(a=>[...a]);T.L=w.lines;CO=T.s(15)-.12;END=w.end+1.9;T.end=END;window.__coin=t=>coinAt(t).p;
STOP=[LX-3+width(o,'Not the headline',100,300)+19,770+118-14];tables();cams();path();upd=SETS.buildSets(scene);simCam();R.localClippingEnabled=true;return END;};
const v=new THREE.Vector3();function proj(t){pose(t);v.copy(coin.position).project(cam);const c1=v.clone();v.set(camAt(t)[0]+1,1,0).project(cam);return[c1.x*W/2,c1.y*H/2,v.x*W/2,v.y*H/2,coin.rotation.z*20];}
const fast=t=>{for(let i=1;i<K.length;i++)if(t>K[i-1].t-.05&&t<K[i].t+.05&&Math.hypot(K[i].p[0]-K[i-1].p[0],K[i].p[1]-K[i-1].p[1])>.3)return 7;return 0;};
window.frame=(t,maxN,q)=>{let n=1;if(maxN>1){const a=proj(t),b=proj(t+.5/30);let m=0;for(let i=0;i<4;i++)m=Math.max(m,Math.abs(a[i]-b[i]));n=Math.max(1,Math.min(maxN,Math.ceil(m/3)));n=Math.max(n,Math.min(maxN,Math.ceil(Math.abs(a[4]-b[4])*1.1)));n=Math.max(n,fast(t));n=Math.min(maxN,n);}
 for(let k=0;k<n;k++){pose(t+k/n*.5/30);R.render(scene,cam);o.globalAlpha=1/(k+1);o.drawImage(R.domElement,0,0);}o.globalAlpha=1;pose(t);
 o.drawImage(vig,0,0);o.drawImage(grains[Math.floor(t*30)%8],0,0,W,H);type(o,t);return out.toDataURL('image/jpeg',q||.95);};
// ---------- cover: 1080x1920, everything that matters inside the 3:4 grid crop (y 240 to 1680) ----------
window.cover=()=>{pose(T.s(7)+.5);cam.position.set(X.cu+.1,2.1,19.2);cam.lookAt(X.cu+.1,2.1,0);cam.updateMatrixWorld();R.render(scene,cam);o.globalAlpha=1;o.drawImage(R.domElement,0,0);o.drawImage(vig,0,0);o.drawImage(grains[0],0,0,W,H);const c=o;
 c.save();c.font='700 25px JM';c.letterSpacing='4px';c.strokeStyle='#8A877F';c.lineWidth=2;const s='RECEIPTS · #6',w=c.measureText(s).width;c.strokeRect(LX,290,w+46,58);c.fillStyle=INK;c.fillText(s,LX+24,328);c.restore();
 line(c,'House full.',LX-3,462,128,900,INK,0,-1);line(c,'For whom?',LX-3,586,128,900,'#A5A199',0,-1);c.save();c.font='400 27px JM';c.letterSpacing='.4px';c.fillStyle='#B9B5AB';c.fillText('CUTTACK, 24 DEC 2026 · *AND OFFICIAL USE',LX,1452);c.restore();line(c,'Aap line mein. Woh box mein.',LX-3,1560,62,800,INK,0,-1);
 return out.toDataURL('image/png');};
