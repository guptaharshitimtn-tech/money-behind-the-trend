import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {Y,INK,MID,DIM,cl,lerp,pr,E,rnd,tex} from './lib.js';
import * as SETS from './sets.js';
import rbiD from './rbi_d.png';import rbiE from './rbi_e.png';
import interUrl from '../node_modules/@fontsource/inter/files/inter-latin-900-normal.woff';
const {X,CR,CT,PH,SH,MS,QT,DC,LY,SW,swY,TW,EN,AP,PA,MC}=SETS;const W=1080,H=1920,PI=Math.PI,END=68.0,D=5.95;
let R,scene,cam,coin,upd,key,fill,rim,cl1,halo,camT=[],K=[],out,o,W3={};
// ---------- the coin's path ----------
// p = position, r = [tilt x, turn y, spin z], s = scale. roll: spin follows distance. ease per leg, arc = extra height.
function path(){
 const F=(t,x,y,z,o={})=>({t,p:[x,y,z],r:o.r||[0,0],s:o.s||1,e:o.e||'io',ex:o.ex,arc:o.arc||0,roll:o.roll||0,turn:o.turn||0,z:o.z});
 const fl=(x,z=1.3)=>[x,CR,z];const p=(t,a,o)=>F(t,...a,o);const hl=(x,i)=>[x+0,DC.y+LY[i],.34];
 K=[F(0,X.ph,PH.y+.1,PH.z),F(.35,X.ph,PH.y+.1,PH.z),F(.8,X.ph,PH.y-.3,PH.z+.1,{e:'in2'}),p(1.42,fl(X.ph+1.8,1.0),{e:'sm',arc:.9,turn:1}),p(2.45,fl(X.ph+1.8,1.0)),p(2.95,fl(X.ph-1.62,1.1),{e:'sm',arc:1.5,turn:1}),p(3.75,fl(X.ph-1.62,1.1)),p(4.3,fl(X.ph+1.62,1.1),{e:'sm',arc:1.5,turn:1}),p(6.55,fl(X.ph+1.62,1.1)),p(7.6,fl(X.s1-SH.x),{e:'sm',roll:1}),p(11.5,fl(X.s1-SH.x)),p(12.4,fl(X.s1+SH.x),{e:'sm',roll:1}),p(14.35,fl(X.s1+SH.x)),
  p(14.85,fl(X.msg-2.0,1.2),{e:'sm',roll:1}),F(15.4,X.msg+MS.dx,MS.y,.26,{e:'sm',arc:.6,s:.72,turn:1}),F(16.55,X.msg+MS.dx,MS.y,.26,{s:.72}),F(16.74,X.msg+1.1,MS.y+.9,.75,{e:'sm',turn:1}),F(17.02,X.msg+1.5,MS.y+MS.h/2+CR+.02,.3,{e:'out2',arc:.2}),F(17.85,X.msg+1.5,MS.y+MS.h/2+CR+.02,.3),
  p(18.3,fl(X.s2-2.1),{e:'sm',arc:.4,turn:1}),p(19.4,fl(X.s2+SH.x),{e:'sm',roll:1}),p(20.95,fl(X.s2+SH.x)),p(22.0,fl(X.qt-2.25,1.0),{e:'sm',roll:1}),p(22.6,fl(X.qt-2.25,1.0)),
  ...QT.x.flatMap((x,i)=>[F(QT.t[i],X.qt+x,QT.h+CR,0,{e:'sm',arc:i?.55:.7,turn:1}),F((QT.t[i+1]||27.75)-.5,X.qt+x,QT.h+CR,0)]),
  p(27.75,fl(X.qt+2.85),{e:'sm',arc:.7,turn:1}),p(28.75,fl(X.rb+1.7,1.0),{e:'sm',roll:1}),p(29.95,fl(X.rb+1.7,1.0)),F(30.58,X.rb+DC.x0,DC.y+LY[3],.34,{e:'sm',arc:.4,s:.5,turn:1}),F(31.95,X.rb+DC.x0+3.4,DC.y+LY[3],.34,{e:'sm',s:.5,roll:1}),F(33.2,X.rb+DC.x0+3.4,DC.y+LY[3],.34,{s:.5}),F(33.82,X.rb+DC.x0,DC.y+LY[2],.34,{e:'sm',arc:.1,s:.5}),F(34.75,X.rb+DC.x0+4.32,DC.y+LY[2],.34,{e:'sm',s:.5,roll:1}),F(35.2,X.rb+DC.x0+4.32,DC.y+LY[2],.34,{s:.5}),
  p(35.65,fl(X.rb+2.95),{e:'sm',arc:.3,turn:1}),p(36.45,fl(X.sw-1.9,1.0),{e:'sm',roll:1}),p(37.3,fl(X.sw-1.9,1.0)),F(37.85,X.sw,SW.hi+.21+CR,SW.z,{e:'sm',arc:.6,turn:1}),F(39.0,X.sw,SW.hi+.21+CR,SW.z),
  F(39.65,X.tw-TW.x,TW.y,TW.z,{e:'sm',arc:1.0,s:.8,turn:1}),F(42.45,X.tw-TW.x,TW.y,TW.z,{s:.8}),F(42.98,X.tw+TW.x,TW.y,TW.z,{e:'sm',arc:.5,s:.8,turn:1}),F(43.95,X.tw+TW.x,TW.y,TW.z,{s:.8}),
  p(44.4,fl(X.re-2.95),{e:'sm',arc:.4,turn:1}),p(45.2,fl(X.re+1.75,1.0),{e:'sm',roll:1}),p(46.85,fl(X.re+1.75,1.0)),F(47.55,X.re+DC.x0,DC.y+LY[1],.34,{e:'sm',arc:.4,s:.5,turn:1}),F(48.45,X.re+DC.x0+3.95,DC.y+LY[1],.34,{e:'sm',s:.5,roll:1}),F(48.7,X.re+DC.x0+3.95,DC.y+LY[1],.34,{s:.5}),
  F(49.25,X.en,EN.y,EN.z,{e:'sm',arc:1.0,s:.85,turn:1}),F(50.2,X.en,EN.y,EN.z,{s:.85}),p(50.65,fl(X.en+2.4),{e:'sm',arc:.4,turn:1}),p(51.35,fl(X.ap-1.8,1.0),{e:'sm',roll:1}),p(52.05,fl(X.ap-1.8,1.0)),F(52.58,X.ap-.5,AP.y,AP.z,{e:'sm',arc:.7,s:AP.s,turn:1}),F(56.45,X.ap-.5,AP.y,AP.z,{s:AP.s}),
  F(57.02,X.pa-PA.x,PA.h+CR,0,{e:'sm',arc:1.0,turn:1}),F(57.2,X.pa-PA.x,PA.h+CR,0),F(57.6,X.pa+PA.x,PA.h+CR,0,{e:'sm',arc:.5,turn:1}),F(58.3,X.pa+PA.x,PA.h+CR,0),F(58.78,X.mc-1.5,3.2,1.5,{e:'sm',arc:.5,s:.95,turn:1}),F(59.2,X.mc+MC.x,MC.y,MC.z,{e:'sm',arc:.3,s:.85}),F(61.36,X.mc+MC.x,MC.y,MC.z,{s:.85}),p(61.72,fl(X.mc+MC.x+.1,1.35),{e:'in2'}),p(63.55,fl(X.mc+MC.x+.1,1.35)),
  F(57.92+D+.42,X.end+.3,2.1,.6,{e:'sm',arc:.5,s:.68}),F(END+1,X.end+.3,2.1,.6,{s:.68})];
 let z=0;K[0].rz=0;for(let i=1;i<K.length;i++){const a=K[i-1],k=K[i];const dx=k.p[0]-a.p[0];if(k.roll){const d=dx/(CR*Math.min(a.s,k.s));z-=d;if(Math.abs(d)>5&&!K[i+1].roll)z=Math.round(z/(2*PI))*2*PI;}else{let tgt=Math.round(z/(2*PI))*2*PI;if(K[i+1]&&K[i+1].roll&&!(K[i+2]&&K[i+2].roll)){const b=K[i+1],d=(b.p[0]-k.p[0])/(CR*Math.min(b.s,k.s));if(Math.abs(d)<=5)tgt+=d;}const still=Math.hypot(k.p[0]-a.p[0],k.p[1]-a.p[1])<.01&&!k.turn;z=still&&Math.abs(z-tgt)>.01?z:tgt-(k.turn||0)*2*PI;}k.rz=z;}}
function coinAt(t){let i=1;while(i<K.length-1&&t>K[i].t)i++;const a=K[i-1],b=K[i],u=cl((t-a.t)/(b.t-a.t)),e=E[b.e](u);const p=[0,1,2].map(j=>lerp(a.p[j],b.p[j],j!==1&&b.ex?E[b.ex](u):e));p[1]+=b.arc*4*u*(1-u);return{p,rx:lerp(a.r[0],b.r[0],e),ry:lerp(a.r[1],b.r[1],e),rz:lerp(a.rz,b.rz,e),s:lerp(a.s,b.s,e)};}
// ---------- camera: targets, smoothed by a critically damped spring so every move eases ----------
// x: number, or 'c' to track the coin. [t, x, y, distance, pitch, yaw]
const C=[[0,0,1.95,18.6,.035,.05],[.05,0,1.95,17.6,.035,0],[1.6,.1,1.95,18.6,.03,-.05],[3.2,0,1.98,16.9,.03,.05],[5.0,.05,1.98,16.3,.03,-.03],[6.5,'c',1.9,18.8,.05,0],[7.3,X.s1,1.9,19.2,.04,.05],[9.5,X.s1,1.9,18.4,.03,-.03],[12.2,X.s1,1.9,18.9,.04,.03],[14.2,'c',1.95,19,.05,0],[14.7,X.msg,2.1,18.8,.03,.04],[16.9,X.msg,2.1,18.0,.02,-.03],[17.75,'c',2.0,19,.05,0],[18.25,X.s2,1.9,19.2,.04,.04],[20,X.s2,1.9,18.5,.03,-.02],[20.9,'c',1.9,19,.05,0],[21.7,X.qt-.22,1.8,19.2,.05,.03],[24,X.qt,1.8,18.4,.06,-.03],[26.2,X.qt,1.8,18.8,.05,.02],[27.4,'c',1.9,19.2,.04,0],[28.2,X.rb,2.2,19.8,.03,.04],[30.5,X.rb,2.2,19.0,.02,-.02],[33.5,X.rb,2.2,19.3,.02,.03],[35.3,'c',1.95,19,.05,0],[36.1,X.sw,1.95,18.8,.05,.05],[37.6,X.sw,1.95,18.0,.04,-.03],[38.95,'c',1.95,18.8,.04,0],[39.5,X.tw,1.9,19.0,.04,.04],[41.2,X.tw,1.9,18.4,.03,-.03],[43.9,'c',1.95,19.2,.04,0],[44.6,X.re,2.2,19.8,.03,.05],[46.8,X.re,2.2,19.0,.02,-.02],[48.75,X.en,1.9,18.6,.05,.04],[50.3,'c',1.9,18.9,.05,0],[51.0,X.ap,1.95,19,.04,.05],[53.4,X.ap,1.95,18.2,.03,-.03],[56.5,X.pa,1.95,18.8,.04,.04],[58.3,X.mc,1.95,19.2,.05,.05],[60.4,X.mc,1.95,18.2,.05,-.04],[62.4,X.mc,1.9,18.6,.04,.03],[57.75+D,X.end,3.0,15.0,0,0]];
function simCam(){const dt=1/240,n=Math.ceil((END+.6)/dt);let s=C[0].slice(1).map(v=>[v,0]),i=0;camT=new Float32Array((n+1)*5);for(let f=0;f<=n;f++){const t=f*dt;while(i<C.length-1&&t>=C[i+1][0])i++;const g=C[i].slice(1);if(g[0]==='c')g[0]=coinAt(t+.20).p[0];for(let j=0;j<5;j++){const w=j===0?9.5:j===1?5.2:4.2;const a=w*w*(g[j]-s[j][0])-2*w*s[j][1];s[j][1]+=a*dt;s[j][0]+=s[j][1]*dt;camT[f*5+j]=s[j][0];}}}
function camAt(t){const f=cl(t*240,0,camT.length/5-2),i=Math.floor(f),u=f-i;return[0,1,2,3,4].map(j=>lerp(camT[i*5+j],camT[i*5+5+j],u));}
const kick=t=>[[.05,.03],[1.42,.04],[5.56,.04],[8.24,.07],[13.25,.07],[16.95,.05],[18.4,.03],[19.15,.03],[23.12,.03],[23.95,.03],[25.06,.03],[25.95,.03],[38.56,.09],[43.0,.03],[49.25,.03],[52.62,.03],[56.22,.03],[57.02,.03],[57.6,.03],[59.24,.04],[61.74,.03],[62.7,.08]].reduce((a,[h,k])=>{const d=t-h;return d>0&&d<.7?a+Math.sin(d*42)*Math.exp(-d*8)*k:a;},0);
function pose(t){upd.world=upd(t);const q=coinAt(t);coin.position.set(...q.p);coin.rotation.set(q.rx,q.ry,q.rz);coin.scale.setScalar(q.s);
const [x,y,d,p,w]=camAt(t);const dr=Math.sin(t*.7)*.012,dp=Math.cos(t*.53)*.008;const k=kick(t);const yy=y+k;
  if(t>37.85&&t<=39.0){coin.position.y=q.p[1]=swY(t)+.21+CR;}
 cam.position.set(x+Math.sin(w+dr)*Math.cos(p+dp)*d,yy+Math.sin(p+dp)*d,Math.cos(w+dr)*Math.cos(p+dp)*d);cam.lookAt(x,yy,0);cam.updateMatrixWorld();
 const en=1-E.sm(pr(t,57.7+D,58.4+D))*.75;
 key.position.set(x+4.2,yy+8.5,8.5);key.target.position.set(x-.2,y-.8,-.2);key.intensity=265*en*(1-.2*E.sm(pr(t,28,28.4))*(1-pr(t,35.2,35.7)))*(1-.2*E.sm(pr(t,44.3,44.7))*(1-pr(t,48.6,49)))*(1-.15*E.sm(pr(t,14.4,14.8))*(1-pr(t,17.8,18.2)));rim.position.set(x-6,y+4.5,-5.5);rim.target.position.set(x,y-.5,0);rim.intensity=170*en;fill.intensity=.5*en;scene.environmentIntensity=.30;scene.fog.near=17+Math.max(0,d-21);scene.fog.far=scene.fog.near+29;
 const inJar=0;cl1.position.set(q.p[0],q.p[1]-.25*q.s,q.p[2]-.32*q.s);cl1.intensity=2.4*q.s*(1-.6*inJar);
 halo.position.set(q.p[0],q.p[1],q.p[2]-.12);halo.scale.set(2.5*q.s*Math.max(.12,Math.abs(Math.cos(q.ry))),2.5*q.s*Math.max(.12,Math.abs(Math.cos(q.rx))),1);halo.material.opacity=.42*Math.pow(Math.abs(Math.cos(q.rx)*Math.cos(q.ry)),2)*(1-E.sm(pr(t,58.3+D,59.3+D))*.6);
 // sign-off: the coin lands exactly on the full stop
 if(t>57.9+D){const u=E.io(pr(t,58.2+D,59.95+D));const g=stopWorld();const m=coin.position;m.set(lerp(m.x,g.x,u),lerp(m.y,g.y,u)-Math.sin(u*PI)*.12,lerp(m.z,g.z,u));coin.scale.setScalar(lerp(q.s,g.s,u));const sp=u*PI*4+E.sm(pr(t,60.7+D,61.8+D))*PI*2;coin.rotation.set(0,sp,0);halo.position.copy(m);halo.position.z-=.05;halo.scale.setScalar(2.5*coin.scale.x);halo.scale.x*=Math.max(.12,Math.abs(Math.cos(sp)));cl1.position.copy(m);cl1.position.z-=.3;}}
const v3=new THREE.Vector3();
let STOP=[0,0];function stopWorld(){const d=9;v3.set(STOP[0]/W*2-1,1-STOP[1]/H*2,.5).unproject(cam);const dir=v3.sub(cam.position).normalize();const p=cam.position.clone().add(dir.multiplyScalar(d));const px=H/(2*d*Math.tan(cam.fov*PI/360));return{x:p.x,y:p.y,z:p.z,s:15/px/CR};}
// ---------- type ----------
const LX=86;let WORDS;
const HL=[
 [-1,3.2,['₹499 gone.',-1,900,124],['Will your bank SMS you?',-1,300,80]],
 [3.25,6.95,['₹499 gone.',-1,900,124],['Your bank may not SMS.',5.12,300,80]],
 [7.1,11.9,['HDFC: 1 January',7.2,900,104],['UPI, up to ₹500',9.52,300,84]],
 [12.0,14.45,['ICICI: 7 January',12.1,900,104],['up to ₹500',13.1,300,84]],
 [14.5,17.95,['How did they tell',14.86,300,84],['customers? By SMS.',15.64,900,94]],
 [18.1,21.1,['SBI and Axis?',18.18,900,108],['Reportedly next.',19.88,300,88]],
 [21.2,22.25,['But why now?',21.24,900,122]],
 [22.3,27.15,['They charged you',22.52,300,84],['about ₹18 a quarter.',24.88,900,92]],
 [27.25,30.45,['The RBI, which makes',27.74,300,78],['rules for banks, said:',29.16,900,88]],
 [30.55,32.3,['SMS ka paisa',30.6,900,112],['mat lo.',31.52,900,112]],
 [32.4,35.4,['Up to ₹500,',32.6,300,84],['SMS is optional.',33.88,900,108]],
 [35.5,37.1,['So the banks said:',35.64,300,84],['“Theek hai.”',36.75,900,118]],
 [37.2,38.95,['SMS hi',37.8,900,118],['mat bhejo.',38.3,900,118]],
 [39.05,42.35,['GPay tells me, na?',39.36,900,96],['Haan, when you pay.',40.8,300,84]],
 [42.45,43.95,['What if a',42.52,300,84],['fraudster does?',42.92,900,112]],
 [44.0,46.95,['Here’s the fix.',44.06,900,118],['It’s in the same rule.',45.06,300,84]],
 [47.05,48.75,['Your bank must',47.1,300,84],['email you.',48.0,900,124]],
 [48.8,50.25,['Even for',48.88,300,84],['₹10.',49.3,900,130]],
 [50.3,53.5,['Open your bank app.',50.44,900,94],['No email there? Add it.',51.6,300,80]],
 [53.55,56.45,['Still cooldude2009?',53.7,300,84],['Change it.',56.12,900,122]],
 [56.5,58.55,['Then check your',56.6,300,84],['parents’ phone.',57.4,900,108]],
 [58.6,61.2,['Paid ₹18?',59.0,900,118],['They sent the SMS.',60.28,300,84]],
 [61.25,63.7,['Became free?',61.4,900,112],['Small ones stopped.',62.52,300,84]],
 [57.88+D,99,['Follow the money.',57.92+D,900,100],['Not the headline',64.96,300,100]]];
const CAP=[[0,2.9,'From January, if *₹499*'],[2.92,4.6,'leaves your account,'],[4.64,7.1,'your bank *may not SMS* you.'],[7.14,9.05,'HDFC Bank stops on the *1st,*'],[9.08,12.05,'for UPI payments up to *₹500.*'],[12.1,14.5,'ICICI Bank, on the *7th.*'],[14.56,16.7,'And how did they tell customers?'],[16.76,18.1,'By *SMS.*'],[18.18,21.2,'*SBI and Axis Bank* are reportedly next.'],[21.24,22.3,'But *why now?*'],[22.34,24.8,'Because banks were *charging you*'],[24.88,25.85,'for these messages. Around *₹18,*'],[25.88,27.15,'every *three months.*'],[27.2,28.6,'Then the *RBI,*'],[28.62,30.0,'which makes the rules for banks, said:'],[30.06,32.3,'SMS ka *paisa mat lo.*'],[32.36,35.45,'And up to ₹500, SMS is *optional.*'],[35.52,36.7,'So the banks basically said:'],[36.72,37.75,'“Theek hai.'],[37.8,39.05,'SMS hi *mat bhejo.”*'],[39.12,40.75,'But *GPay* tells me, na?'],[40.8,42.4,'Haan, when *you* pay.'],[42.52,44.0,'What if a *fraudster* does?'],[44.06,45.0,'Here’s *the fix.*'],[45.06,47.55,'RBI says if your bank has your email,'],[47.6,48.8,'it *must email you.*'],[48.88,50.25,'Even for *₹10.*'],[50.32,51.55,'So open your *bank app.*'],[51.6,53.5,'No email there? *Add it.*'],[53.6,56.1,'Still *cool dude 2009* at Yahoo?'],[56.12,56.5,'*Change it.*'],[56.52,58.6,'Then check your *parents’* phone.'],[58.68,61.2,'When we *paid* for the SMS, they sent it.'],[61.26,63.75,'When it became *free,* the small ones stopped.']];
const SRC=[[9.1,14.3,'BANK NOTICES, VIA INDIA TODAY'],[16.95,17.95,'QUOTED BY INDIA TODAY, 7 DEC 2026'],[18.6,21,'BUSINESS STANDARD, 9 DEC 2026'],[23.2,27.1,'₹15 TO ₹18 · BUSINESS STANDARD, 9 DEC 2026'],[28.5,30.3,'RBI DIRECTIONS, JUNE 2026'],[30.62,32.25,'THE RULE, IN PLAIN HINDI'],[32.6,35.2,'RBI DIRECTIONS, JUNE 2026'],[36.4,38.9,'OUR JOKE, NOT A QUOTE'],[45.0,48.7,'RBI DIRECTIONS, JUNE 2026'],[62.86,63.7,'ABOVE ₹500, SMS CONTINUES']];
const font=(w,s)=>`${Math.round(w)} ${s}px IV`;
function line(c,s,x,y,sz,w,col,t,t0,sp){c.save();c.font=font(w,sz);c.letterSpacing='0px';let cx=x;for(let i=0;i<s.length;i++){const p=t0<0?1:pr(t,sp&&i>=sp[0]?sp[1]+(i-sp[0])*.018:t0+i*.018,(sp&&i>=sp[0]?sp[1]+(i-sp[0])*.018:t0+i*.018)+.3);const wd=c.measureText(s[i]).width-sz*.033;if(p>0){c.globalAlpha=E.out2(p);if(p<1)c.filter=`blur(${((1-E.out2(p))*10).toFixed(1)}px)`;else c.filter='none';c.fillStyle=col;c.fillText(s[i],cx+(1-E.out3(p))*10,y);}cx+=wd;}c.restore();return cx;}
const width=(c,s,sz,w)=>{c.save();c.font=font(w,sz);let v=0;for(const ch of s)v+=c.measureText(ch).width-sz*.033;c.restore();return v;};
function type(c,t){c.save();c.font='400 25px JM';c.letterSpacing='5px';c.fillStyle='#77746D';c.fillText('THE MONEY BEHIND',LX,142);const lw=c.measureText('THE MONEY BEHIND ').width;c.font='700 25px JM';c.fillStyle=INK;c.fillText('THE TREND',LX+lw,142);
 const ch=t>57.8+D?1-pr(t,57.8+D,58.05+D):1;if(ch>0){c.globalAlpha=ch;c.font='700 21px JM';c.letterSpacing='3px';const s='FROM 1 JAN 2027',w=c.measureText(s).width;c.strokeStyle='#77746D';c.lineWidth=2;c.strokeRect(LX,172,w+42,50);c.fillText(s,LX+22,205);}c.restore();
 for(const[a,b,...ls]of HL){if(t<a||t>b+.22)continue;const o=1-E.io(pr(t,b,b+.22));c.save();const g=document.__tc;let y=a>57.87+D?770:372;
  ls.forEach(([s,t0,w,sz,n,n0,n1,sp],i)=>{if(i)y+=sz*1.08+(i===1?10:4);if(t<t0)return;let str=s;c.globalAlpha=1;let z=sz;while(width(c,s,z,w)>908)z-=2;c.save();c.globalAlpha=o;if(n){c.font=font(w,z);c.letterSpacing=(-z*.033)+'px';c.fillStyle=INK;c.fillText(str,LX-3,y);}else if(o<1){c.font=font(w,z);c.letterSpacing=(-z*.033)+'px';c.filter=`blur(${((1-o)*9).toFixed(1)}px)`;c.fillStyle=w<500?'#B5B1A8':INK;c.fillText(s,LX-3,y);}else line(c,s,LX-3,y,z,w,w<500?'#B5B1A8':INK,t,t0,sp);c.restore();});c.restore();}
 if(t>59.9+D){c.save();c.globalAlpha=E.sm(pr(t,60.0+D,60.4+D));c.font='700 25px JM';c.letterSpacing='5px';c.fillStyle='#A8A59C';c.fillText('HARSHIT GUPTA',LX,980);c.restore();}
 for(const[a,b,s]of SRC){const p=Math.min(pr(t,a,a+.3),1-pr(t,b,b+.25));if(p<=0)continue;c.save();c.globalAlpha=p;c.font='400 28px JM';c.letterSpacing='.4px';c.fillStyle='#B9B5AB';const[s1,s2]=s.split(' · ');c.fillText(s1,LX,1452);if(s2){const w=c.measureText(s1+'  ').width;c.font='700 28px JM';c.fillStyle=INK;c.fillText(s2,LX+w,1452);}c.restore();}
 // captions: one short line, words light up as they are said
 if(t<57.87+D){let k=-1;for(let i=0;i<CAP.length;i++)if(t>=CAP[i][0])k=i;if(k>=0){const[a,b,s]=CAP[k];const wt=WORDS.filter(w=>w[0]>=a-.05&&w[0]<b).map(w=>w[0]);const ws=s.split(' ');c.save();let sz=50;c.font=font(800,sz);c.letterSpacing='-1px';const plain=s.replace(/\*/g,'');while(c.measureText(plain).width>800&&sz>34){sz--;c.font=font(800,sz);}
  let x=LX,hot=false;const sp=c.measureText(' ').width,cells=[];ws.forEach((w0,i)=>{const st=w0[0]==='*';if(st)hot=true;const h=hot,en=/\*$/.test(w0);if(en)hot=false;const w=w0.replace(/\*/g,'');if(st&&i)x+=10;const ww=c.measureText(w).width;cells.push({w,x,ww,h,st,en,on:t>=(wt[Math.min(wt.length-1,Math.floor(i*wt.length/ws.length))]??a)-.03});x+=ww+sp+(en?8:0);});
  const H=cells.filter(q=>q.h);if(H.length&&H[0].on){const e=H.filter(q=>q.on).pop();c.fillStyle=Y;c.fillRect(H[0].x-7,1524-sz*.9,e.x+e.ww-H[0].x+14,sz*1.2);}cells.forEach(q=>{c.fillStyle=q.on?(q.h?'#111':INK):'#77746D';c.fillText(q.w,q.x,1524);});c.restore();}}}
// ---------- setup and frame ----------
let grains=[],vig;
window.ready=async()=>{for(const f of['900 40px IV','800 40px IV','300 40px IV','500 40px IV','700 20px JM','400 20px JM'])await document.fonts.load(f,'₹A1');await document.fonts.ready;await SETS.loadFont(interUrl);await SETS.loadImgs({d:rbiD,e:rbiE});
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
const fast=t=>{for(let i=1;i<K.length;i++)if(t>K[i-1].t-.05&&t<K[i].t+.05&&Math.hypot(K[i].p[0]-K[i-1].p[0],K[i].p[1]-K[i-1].p[1])>.3)return 7;return 0;};
window.frame=(t,maxN,q)=>{let n=1;if(maxN>1){const a=proj(t),b=proj(t+.5/30);let m=0;for(let i=0;i<4;i++)m=Math.max(m,Math.abs(a[i]-b[i]));n=Math.max(1,Math.min(maxN,Math.ceil(m/3)));n=Math.max(n,Math.min(maxN,Math.ceil(Math.abs(a[4]-b[4])*1.1)));n=Math.max(n,fast(t));n=Math.min(maxN,n);}
 for(let k=0;k<n;k++){pose(t+k/n*.5/30);R.render(scene,cam);o.globalAlpha=1/(k+1);o.drawImage(R.domElement,0,0);}o.globalAlpha=1;pose(t);
 o.drawImage(vig,0,0);{const w=(a,b)=>E.sm(pr(t,a-.08,a))*(1-E.sm(pr(t,b,b+.1)));const k=Math.max(w(15.0,15.4),w(17.0,18.2),w(56.6,57.5));if(k>0){const g=o.createLinearGradient(0,0,0,620);g.addColorStop(0,`rgba(8,8,7,${.985*k})`);g.addColorStop(.7,`rgba(8,8,7,${.97*k})`);g.addColorStop(1,'rgba(8,8,7,0)');o.fillStyle=g;o.fillRect(0,0,W,620);}}o.drawImage(grains[Math.floor(t*30)%8],0,0,W,H);type(o,t);return out.toDataURL('image/jpeg',q||.95);};
// ---------- cover: 1080x1920, everything that matters inside the 3:4 grid crop (y 240 to 1680) ----------
window.cover=()=>{pose(38.9);cam.position.z+=1.0;cam.position.y+=.12;cam.updateMatrixWorld();R.render(scene,cam);o.globalAlpha=1;o.drawImage(R.domElement,0,0);o.drawImage(vig,0,0);o.drawImage(grains[0],0,0,W,H);const c=o;
 c.save();c.font='700 25px JM';c.letterSpacing='4px';c.strokeStyle='#8A877F';c.lineWidth=2;const s='FROM 1 JANUARY 2027',w=c.measureText(s).width;c.strokeRect(LX,290,w+46,58);c.fillStyle=INK;c.fillText(s,LX+24,328);c.restore();
 line(c,'₹499 gone.',LX-3,462,128,900,INK,0,-1);line(c,'No SMS?',LX-3,586,128,900,'#A5A199',0,-1);line(c,'SMS hi mat bhejo.',LX-3,1580,72,800,INK,0,-1);
 return out.toDataURL('image/png');};
