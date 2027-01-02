import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {Y,INK,MID,DIM,cl,lerp,pr,E,rnd,tex} from './lib.js';
import * as SETS from './sets.js';
import interUrl from '../node_modules/@fontsource/inter/files/inter-latin-900-normal.woff';
const {X,CR,CT,T,LB,WP,CUT}=SETS;const W=1080,H=1920,PI=Math.PI;let END=68,CO=60;
let R,scene,cam,coin,upd,key,fill,rim,cl1,halo,camT=[],K=[],out,o,W3={};
// ---------- the coin's path ----------
// p = position, r = [tilt x, turn y, spin z], s = scale. roll: spin follows distance. ease per leg, arc = extra height.
function path(){
 const F=(t,x,y,z,o={})=>({t,p:[x,y,z],r:o.r||[0,0],s:o.s||1,e:o.e||'io',ex:o.ex,arc:o.arc||0,roll:o.roll||0,turn:o.turn||0,z:o.z});
 const fl=(x,z=1.3)=>[x,CR,z];const p=(t,a,o)=>F(t,...a,o);const s=T.s,e=T.e;const S='sm',ct=.5+CR+.012;
 const lens=(t,d,rx)=>{const c=camAt(t);place(c);const f=new THREE.Vector3();cam.getWorldDirection(f);const r=new THREE.Vector3(1,0,0).applyQuaternion(cam.quaternion);return cam.position.clone().addScaledVector(f,d).addScaledVector(r,rx).toArray();};
 const tw=s(1)+.34;WP.t=tw;CUT.t=CO+.12;const L0=lens(tw-.34,2.3,-1.5),L1=lens(tw,1.75,0),L2=lens(tw+.34,2.3,1.5),hx=X.sp-1+Math.sin(.52)*.78,hz=-.3+Math.cos(.52)*.78,yw=[0,.52];
 K=[F(0,-1.75,ct,2.1),F(.4,-1.75,ct,2.1),F(2.3,-.75,ct,2.55,{e:S,roll:1}),F(tw-.34,...L0,{e:S}),F(tw,...L1,{e:'lin'}),F(tw+.34,...L2,{e:'lin'}),F(tw+.95,1.9,ct,2.3,{e:S}),F(s(2)-.2,1.9,ct,2.3),F(e(2)+.35,3.7,ct,1.95,{e:S,roll:1}),
  F(s(3)+.75,X.st-.7,.07+CR,.5,{e:S,arc:1.2}),F(s(3,1),X.st-.7,.07+CR,.5),F(e(3,1),X.st+.7,.07+CR,.5,{e:S,roll:1}),
  F(s(4)+.4,X.db+1.0,CR,2.1,{e:S,arc:.8}),F(s(4,3)+.3,X.db+1.0,CR,2.1),F(s(4,3)+1.5,X.db-.95,CR,2.05,{e:S,roll:1}),F(e(4,3)+.05,X.db-.95,CR,2.05),
  F(s(5)+.55,X.cn+.72,.16+CR,.62,{e:S,arc:.3}),F(e(5,2)+.1,X.cn+.72,.16+CR,.62),
  F(s(6)+.8,X.tg-1.2,CR,1.75,{e:S}),F(s(6)+2.6,X.tg-1.2,CR,1.75),F(s(6)+4.2,X.tg-.55,CR,1.6,{e:S,roll:1}),F(e(6,2)+.1,X.tg-.55,CR,1.6),
  F(s(7)+.5,X.sb-1.3,CR,.75,{e:S,roll:1}),F(s(7,1),X.sb-1.3,CR,.75),F(e(7,2),X.sb+.1,CR,.9,{e:S,roll:1}),
  F(s(8)+.8,X.sp+.5,CR,1.3,{e:S,roll:1}),F(s(8)+2.2,X.sp+.5,CR,1.3),F(s(8,1)+.15,hx,2.3,hz,{e:S,arc:.25,s:.62,r:yw}),F(e(8,2)+.1,hx,2.3,hz,{s:.62,r:yw}),
  F(s(9)+.1,X.lb+1.25,CR*.6,.5,{e:S,s:.6}),F(s(9,1)-.25,X.lb+1.25,CR*.6,.5,{s:.6}),F(s(9,1)+.75,X.lb+1.05,LB.y+.02+CR*.5,-.28,{e:S,s:.5,arc:.2,turn:1}),F(e(9,1)+.75,X.lb+1.05,LB.y+.02+CR*.5,-.28,{s:.5}),
  F(s(10)+.5,X.bt-.3,CR,1.0,{e:S}),F(e(10),X.bt-.3,CR,1.0),F(s(10,1)+.7,X.bt+.55,CR,1.1,{e:S,roll:1}),F(e(10,3),X.bt+.55,CR,1.1),
  F(s(11)-.05,X.op-.9,CR,2.6,{e:S}),F(s(11)+.1,X.op+.35,.16+CT*.5,.2,{e:'lin',r:[-PI/2+.12,0]}),F(CO+.1,X.op+.35,.16+CT*.5,.2,{r:[-PI/2+.12,0]}),F(CO+.16,X.end+.1,1.4,.6,{e:'lin',s:.68}),F(CO+.6,X.end+.3,2.1,.6,{e:S,s:.68}),F(END+1,X.end+.3,2.1,.6,{s:.68})];
 for(let i=1;i<K.length;i++)if(K[i].t<=K[i-1].t){console.log('warning order',i,K[i-1].t,K[i].t);K[i].t=K[i-1].t+.02;}
 let z=0;K[0].rz=0;for(let i=1;i<K.length;i++){const a=K[i-1],k=K[i];const dx=k.p[0]-a.p[0];if(k.roll){const d=dx/(CR*Math.min(a.s,k.s));z-=d;if(Math.abs(d)>5&&!K[i+1].roll)z=Math.round(z/(2*PI))*2*PI;}else{let tgt=Math.round(z/(2*PI))*2*PI;if(K[i+1]&&K[i+1].roll&&!(K[i+2]&&K[i+2].roll)){const b=K[i+1],d=(b.p[0]-k.p[0])/(CR*Math.min(b.s,k.s));if(Math.abs(d)<=5)tgt+=d;}const still=Math.hypot(k.p[0]-a.p[0],k.p[1]-a.p[1])<.01&&!k.turn;z=still&&Math.abs(z-tgt)>.01?z:tgt-(k.turn||0)*2*PI;}k.rz=z;}}
function coinAt(t){let i=1;while(i<K.length-1&&t>K[i].t)i++;const a=K[i-1],b=K[i],u=cl((t-a.t)/(b.t-a.t)),e=E[b.e](u);const p=[0,1,2].map(j=>lerp(a.p[j],b.p[j],j!==1&&b.ex?E[b.ex](u):e));p[1]+=b.arc*4*u*(1-u);return{p,rx:lerp(a.r[0],b.r[0],e),ry:lerp(a.r[1],b.r[1],e),rz:lerp(a.rz,b.rz,e),s:lerp(a.s,b.s,e)};}
// ---------- camera: targets, smoothed by a critically damped spring so every move eases ----------
// x: number, or 'c' to track the coin. [t, x, y, distance, pitch, yaw]
// a film camera: [t, look-at x, y, z, distance, pitch, yaw, lens, aperture]. Monotone cubic through the keys, so it never jerks and never overshoots.
let C=[],CS=[];function cams(){const s=T.s,e=T.e,H=.05;C=[
 [0,.05,1.95,.2,6.4,.16,-.62,28,.07],[1.15,.02,1.75,.1,8.6,.24,-.34,28,.06],[2.35,0,1.02,0,17.2,.52,.06,28,.03],[3.16,0,1.0,0,16.6,.5,.12,28,.03],[4.7,0,.8,0,14.4,.66,.3,28,.04],[5.7,.5,.7,.5,12.0,.5,.42,28,.05],[6.6,2.5,.62,1.7,6.6,.2,.5,28,.09],[7.45,3.4,.66,1.8,6.0,.17,.62,28,.09],
 [8.75,X.st,.2,0,21.5,1.22,.5,28,0],[9.95,X.st,.3,0,20,1.0,.3,28,0],[11.7,X.st+.1,.75,0,13.2,.34,-.28,28,.05],
 [12.55,X.db,.75,0,13.5,1.06,-.25,28,.03],[14.2,X.db,.7,0,11.6,1.12,-.05,28,.03],[16.3,X.db,.8,0,11.0,1.0,.12,28,.04],[17.5,X.db,1.0,.2,12.5,.42,.05,28,.04],[18.5,X.db-.1,.78,1.0,10.6,.12,-.08,28,.05],[19.35,X.db+.55,.85,.9,8.6,.1,.12,28,.07],
 [20.25,X.cn,2.1,0,12.2,.1,-1.75,28,.04],[20.9,X.cn,2.15,0,11.8,.1,-1.45,28,.04],[22.55,X.cn,2.2,0,11.0,.16,.45,28,.05],[23.5,X.cn,2.3,0,10.2,.2,.72,28,.06],
 [24.5,X.tg,3.0,-.9,13.6,.02,.42,28,.04],[26.4,X.tg,3.15,-.9,12.4,.02,.06,28,.04],[27.3,X.tg+.1,2.4,-.3,12.0,.08,0,28,.04],[28.35,X.tg+.34,.95,.3,9.2,.14,-.2,28,.07],[29.7,X.tg+.34,1.1,.3,8.2,.12,-.32,28,.08],[30.6,X.tg,1.15,.2,16.4,.3,-.05,28,.03],
 [31.75,X.sb-1.0,2.5,0,9.4,.03,-.78,28,.09],[33.4,X.sb+.5,2.5,0,9.2,.03,-.5,28,.09],[34.5,X.sb+.45,1.45,0,9.6,.04,-.22,28,.05],[35.6,X.sb+.45,1.3,0,9.8,.04,-.1,28,.05],[37.5,X.sb,1.75,0,17.2,.05,.1,28,.02],
 [38.9,X.sp-.6,1.9,0,15.5,.02,-.5,28,.03],[41.6,X.sp-.8,2.1,0,12.2,.0,.1,28,.05],[42.6,X.sp-.85,2.3,0,9.4,0,.38,28,.06],[43.6,X.sp-.72,2.3,.2,7.0,0,.5,28,.07],[44.95,X.sp-.66,2.3,.3,5.4,0,.52,28,.08],
 [45.5,X.lb-1.5,.3,.45,7.6,.2,-.7,28,.08],[46.35,X.lb-.15,.5,.2,10.2,.13,-.3,28,.05],[47.0,X.lb,2.1,-.6,14.6,.0,-.03,28,.03],[47.95,X.lb,2.2,-.8,13.6,-.01,.05,28,.03],
 [48.2,X.bt-1.1,.75,0,8.6,.06,-.45,28,.07],[49.7,X.bt-1.2,1.85,0,8.4,.03,-.15,28,.06],[50.5,X.bt+.7,1.25,0,9.6,.06,.15,28,.05],[52.0,X.bt+.85,1.2,0,9.0,.06,.22,28,.05],[54.2,X.bt,1.5,0,17.4,.06,.02,28,.02],
 [54.95,X.op,1.05,0,12.6,.05,-.38,28,.04],[55.6,X.op,1.15,0,11.6,.1,-.3,28,.04],[56.75,X.op,.9,0,10.6,.82,-.1,28,.04],[57.5,X.op+.03,.5,.05,9.0,1.16,.04,28,.05],[CO+.11,X.op+.08,.3,.1,6.6,1.24,.16,28,.06],
 [CO+.13,X.end,3.0,0,15,0,0,28,0],[END+2,X.end,3.0,0,15,0,0,28,0]];
 C.forEach(r=>{if(r[0]>48&&r[0]<57)r[0]+=.7;if(r[0]===57.5)r[0]+=.7;});const n=C.length;CS=C.map(r=>r.map(()=>0));for(let j=1;j<9;j++)for(let i=1;i<n-1;i++){const h0=C[i][0]-C[i-1][0],h1=C[i+1][0]-C[i][0],d0=(C[i][j]-C[i-1][j])/h0,d1=(C[i+1][j]-C[i][j])/h1;CS[i][j]=d0*d1<=0||h0<.05||h1<.05?0:(h0+h1)*3/((2*h1+h0)/d0+(h1+2*h0)/d1);}}
function camAt(t){let i=0;while(i<C.length-2&&t>=C[i+1][0])i++;const h=C[i+1][0]-C[i][0],u=cl((t-C[i][0])/h),a=u*u*(3-2*u),q=u*(1-u)*(1-u)*h,r=-u*u*(1-u)*h;return[1,2,3,4,5,6,7,8].map(j=>C[i][j]*(1-a)+C[i+1][j]*a+CS[i][j]*q+CS[i+1][j]*r);}
function place(c,ax=0,ay=0){const[x,y,z,d,p,w,f]=c;cam.fov=f;cam.updateProjectionMatrix();cam.position.set(x+Math.sin(w)*Math.cos(p)*d,y+Math.sin(p)*d,z+Math.cos(w)*Math.cos(p)*d);cam.lookAt(x,y,z);if(ax||ay){cam.updateMatrixWorld();const r=new THREE.Vector3(ax,ay,0).applyQuaternion(cam.quaternion);cam.position.add(r);cam.lookAt(x,y,z);}cam.updateMatrixWorld();}
function simCam(){}
let KK=[];const kick=t=>KK.reduce((a,[h,k])=>{const d=t-h;return d>0&&d<.7?a+Math.sin(d*42)*Math.exp(-d*8)*k:a;},0);
let AX=0,AY=0;
function pose(t){upd.world=upd(t);const q=coinAt(t);coin.position.set(...q.p);coin.rotation.set(q.rx,q.ry,q.rz);coin.scale.setScalar(q.s);
const c=camAt(t),[x,y,cz,d,p,w]=c;const yy=y;place(c,AX*c[7],AY*c[7]);
 const en=1-E.sm(pr(t,CO-.05,CO+.65))*.75;const s9=900,e9=901;
 key.position.set(x+4.2,yy+8.5,cz+6.5);key.target.position.set(x-.2,y-.8,cz-.2);key.intensity=265*en*(1-.25*E.sm(pr(t,s9-.2,s9+.2))*(1-pr(t,e9,e9+.4)));rim.position.set(x-6,y+4.5,cz-5.5);rim.target.position.set(x,y-.5,0);rim.intensity=170*en;fill.intensity=.5*en;scene.environmentIntensity=.30;scene.fog.near=17+Math.max(0,d-21);scene.fog.far=scene.fog.near+29;
 const inJar=0;cl1.position.set(q.p[0],q.p[1]-.25*q.s,q.p[2]-.32*q.s);cl1.intensity=2.4*q.s*(1-.6*inJar);
 halo.position.set(q.p[0],q.p[1],q.p[2]-.12);halo.scale.set(2.5*q.s*Math.max(.12,Math.abs(Math.cos(q.ry))),2.5*q.s*Math.max(.12,Math.abs(Math.cos(q.rx))),1);halo.material.opacity=.2*Math.pow(Math.abs(Math.cos(q.rx)*Math.cos(q.ry)),2)*(1-E.sm(pr(t,CO+0.55,CO+1.55))*.6);
 // sign-off: the coin lands exactly on the full stop
 if(t>CO+0.15){const u=E.io(pr(t,CO+0.45,CO+2.20));const g=stopWorld();const m=coin.position;m.set(lerp(m.x,g.x,u),lerp(m.y,g.y,u)-Math.sin(u*PI)*.12,lerp(m.z,g.z,u));coin.scale.setScalar(lerp(q.s,g.s,u));const sp=u*PI*4+E.sm(pr(t,CO+2.95,CO+4.05))*PI*2;coin.rotation.set(0,sp,0);halo.position.copy(m);halo.position.z-=.05;halo.scale.setScalar(2.5*coin.scale.x);halo.scale.x*=Math.max(.12,Math.abs(Math.cos(sp)));cl1.position.copy(m);cl1.position.z-=.3;}}
const v3=new THREE.Vector3();
let STOP=[0,0];function stopWorld(){const d=9;v3.set(STOP[0]/W*2-1,1-STOP[1]/H*2,.5).unproject(cam);const dir=v3.sub(cam.position).normalize();const p=cam.position.clone().add(dir.multiplyScalar(d));const px=H/(2*d*Math.tan(cam.fov*PI/360));return{x:p.x,y:p.y,z:p.z,s:15/px/CR};}
// ---------- type ----------
const LX=86;let WORDS;
let HL=[],CAP=[],SRC=[];
function tables(){const s=T.s,e=T.e;const q='#x';
 HL=[[-1,e(0,1)+.2,['Ten samosas.',-1,900,128],['Ten friends.',s(0,1),300,104]],
 [s(1)-.1,e(1)+.2,['Four vanish.',s(1),900,128]],[s(2)-.1,e(2)+.5,['Who took them?',s(2)+.2,900,118]],
 [s(3)-.1,e(3)+.1,['Now swap',s(3),900,118],['the samosas…',s(3)+.5,300,96]],[s(3,1)-.05,e(3,1)+.2,['…for seats at',s(3,1),300,96],['an India match.',s(3,1)+.5,900,116]],
 [s(4)-.1,e(4,1)+.15,['Cuttack.',s(4),900,128],['24 December.',s(4,1),300,100]],[s(4,2)-.05,e(4,2)+.15,['4 seats in 10:',s(4,2),900,116],['kept aside.',s(4,2)+1.5,300,104]],[s(4,3)-.05,e(4,3)+.2,['“Passes and official',s(4,3)+.3,300,92],['arrangements.”',s(4,3)+1.5,900,112]],
 [s(5)-.1,e(5)+.2,['And online?',s(5),900,124]],[s(5,1)-.05,e(5,2)+.25,['Aapko aadha',s(5,2),900,116],['bhi nahi mila.',s(5,2)+.6,900,116]],
 [s(6)-.1,s(6)+2.2,['BCCI’s own',s(6)+.3,300,100],['rulebook:',s(6)+1.2,900,122]],[s(6)+2.3,e(6)+.2,['Free tickets?',s(6)+2.4,300,100],['10%, at most.',s(6)+3.9,900,116]],[s(6,1)-.05,e(6,2)+.25,['One samosa.',s(6,1),900,120],['Not four.',s(6,2),900,120]],
 [s(7)-.1,e(7)+.2,['How many',s(7),300,104],['were free?',s(7)+1.1,900,124]],[s(7,1)-.05,e(7,1)+.15,['Association:',s(7,1),300,100],['yet to reply.',s(7,1)+.9,900,116]],[s(7,2)-.05,e(7,2)+.25,['An RTI',s(7,2)+.2,900,124],['now asks.',s(7,2)+1.0,300,104]],
 [s(8)-.1,s(8)+1.2,['Meanwhile,',s(8),300,100],['in Bengaluru…',s(8)+.45,900,108]],[s(8)+1.25,e(8,1)+.15,['An MLA on',s(8)+1.3,300,100],['IPL tickets:',s(8)+2.6,900,122]],[s(8,2)-.05,e(8,2)+.25,['“We are VIPs. We can’t',s(8,2),900,86],['go in the queue.”',s(8,2)+1.3,900,104]],
 [s(9)-.1,e(9,1)+.72,['Aap line mein.',s(9),900,112],['Woh box mein.',s(9,1),900,112]],
 [s(10)-.1,e(10)+.15,['Rohit’s 300th?',s(10)+.3,900,116]],[s(10,1)-.05,e(10,1)+.15,['Online, reportedly:',s(10,1),300,96],['sold out.',s(10,1)+.9,900,124]],[s(10,2)-.05,e(10,3)+.2,['Who got the rest?',s(10,2),900,104],['We don’t know.',s(10,3),300,96]],
 [s(11)-.1,CO-.05,['Samosa kisne',s(11,1),900,118],['khaya?',s(11,1)+.6,900,128]],
 [CO+.2,99,['Follow the money.',CO+.22,900,100],['Not the headline',s(12,1),300,100]]];
 CAP=[];T.L.slice(0,12).forEach((l,i)=>l.c.forEach((c,j)=>{let k=0;const ws=WORDS.filter(w=>w[0]>=c.t0-.02&&w[0]<c.t1);c.cap.split(' | ').forEach(q=>{CAP.push([k?ws[k][0]:c.t0,0,q]);k+=q.split(' ').length;});}));CAP.forEach((c,i)=>c[1]=i<CAP.length-1?CAP[i+1][0]:CO);
 SRC=[[s(4)+.2,e(4,3),'NEW INDIAN EXPRESS, 23 DEC 2026 · 17,655 OF 42,655'],[s(5),e(5,2),'NEW INDIAN EXPRESS · 2,000 OF 42,655'],[s(6)+.6,e(6,2),'BCCI CONSTITUTION, COA TEXT · RULE 37(8)'],[s(7)+.2,e(7,2),'DINALIPI, 30 DEC 2026'],[s(8)+.4,e(8,2),'V. KASHAPPANAVAR · MONEYCONTROL, 26 MAR 2026'],[s(10,1),e(10,3),'REPORTED BY REVSPORTZ, 31 DEC 2026']];
 KK=[];const KX=[[.05,.04],[s(3,1),.06],[s(4,3)+.45,.08],[s(8,2),.05],[s(9,1)+.35,.05],[s(10,1)+.8,.09],[s(11)+.9,.04]];}
const font=(w,s)=>`${Math.round(w)} ${s}px IV`;
function line(c,s,x,y,sz,w,col,t,t0,sp){c.save();c.font=font(w,sz);c.letterSpacing='0px';let cx=x;for(let i=0;i<s.length;i++){const p=t0<0?1:pr(t,sp&&i>=sp[0]?sp[1]+(i-sp[0])*.018:t0+i*.018,(sp&&i>=sp[0]?sp[1]+(i-sp[0])*.018:t0+i*.018)+.3);const wd=c.measureText(s[i]).width-sz*.033;if(p>0){c.globalAlpha=E.out2(p);if(p<1)c.filter=`blur(${((1-E.out2(p))*10).toFixed(1)}px)`;else c.filter='none';c.fillStyle=col;c.fillText(s[i],cx+(1-E.out3(p))*10,y);}cx+=wd;}c.restore();return cx;}
const width=(c,s,sz,w)=>{c.save();c.font=font(w,sz);let v=0;for(const ch of s)v+=c.measureText(ch).width-sz*.033;c.restore();return v;};
function type(c,t){c.save();c.font='400 25px JM';c.letterSpacing='5px';c.fillStyle='#77746D';c.fillText('THE MONEY BEHIND',LX,142);const lw=c.measureText('THE MONEY BEHIND ').width;c.font='700 25px JM';c.fillStyle=INK;c.fillText('THE TREND',LX+lw,142);
 const ch=t>CO+0.05?1-pr(t,CO+0.05,CO+0.30):1;if(ch>0){c.globalAlpha=ch;c.font='700 21px JM';c.letterSpacing='3px';const s='RECEIPTS · #6',w=c.measureText(s).width;c.strokeStyle='#77746D';c.lineWidth=2;c.strokeRect(LX,172,w+42,50);c.fillText(s,LX+22,205);}c.restore();
 for(const[a,b,...ls]of HL){if(t<a||t>b+.22)continue;const o=1-E.io(pr(t,b,b+.22));c.save();const g=document.__tc;let y=a>CO+0.12?770:372;
  ls.forEach(([s,t0,w,sz,n,n0,n1,sp],i)=>{if(i)y+=sz*1.08+(i===1?10:4);if(t<t0)return;let str=s;c.globalAlpha=1;let z=sz;while(width(c,s,z,w)>908)z-=2;c.save();c.globalAlpha=o;if(n){c.font=font(w,z);c.letterSpacing=(-z*.033)+'px';c.fillStyle=INK;c.fillText(str,LX-3,y);}else if(o<1){c.font=font(w,z);c.letterSpacing=(-z*.033)+'px';c.filter=`blur(${((1-o)*9).toFixed(1)}px)`;c.fillStyle=w<500?'#B5B1A8':INK;c.fillText(s,LX-3,y);}else line(c,s,LX-3,y,z,w,w<500?'#B5B1A8':INK,t,t0,sp);c.restore();});c.restore();}
 if(t>CO+2.15){c.save();c.globalAlpha=E.sm(pr(t,CO+2.25,CO+2.65));c.font='700 25px JM';c.letterSpacing='5px';c.fillStyle='#A8A59C';c.fillText('HARSHIT GUPTA',LX,980);c.restore();}
 for(const[a,b,s]of SRC){const p=Math.min(pr(t,a,a+.3),1-pr(t,b,b+.25));if(p<=0)continue;c.save();c.globalAlpha=p;let fz=34;const[s1,s2]=s.split(' · ');for(;;fz--){c.font=`700 ${fz}px JM`;c.letterSpacing='0px';if(c.measureText(s).width<=850)break;}c.fillStyle='rgba(10,10,9,.8)';c.beginPath();c.roundRect(LX-16,1452-fz-4,c.measureText(s).width+32,fz+22,8);c.fill();c.font=`400 ${fz}px JM`;c.fillStyle='#DDD8CC';c.fillText(s1,LX,1452);if(s2){const w=c.measureText(s1+'  ').width;c.font=`700 ${fz}px JM`;c.fillStyle=INK;c.fillText(s2,LX+(s1.trim()?w:0),1452);}c.restore();}
 // captions: one short line, words light up as they are said
 if(t<CO+0.12){let k=-1;for(let i=0;i<CAP.length;i++)if(t>=CAP[i][0])k=i;if(k>=0){const[a,b,s]=CAP[k];const wt=WORDS.filter(w=>w[0]>=a-.05&&w[0]<b).map(w=>w[0]);const ws=s.split(' ');c.save();let sz=50;c.font=font(800,sz);c.letterSpacing='-1px';const plain=s.replace(/\*/g,'');while(c.measureText(plain).width>800&&sz>34){sz--;c.font=font(800,sz);}
  let x=LX,hot=false;const sp=c.measureText(' ').width,cells=[];ws.forEach((w0,i)=>{const st=w0[0]==='*';if(st)hot=true;const h=hot,en=/\*$/.test(w0);if(en)hot=false;const w=w0.replace(/\*/g,'');if(st&&i)x+=10;const ww=c.measureText(w).width;cells.push({w,x,ww,h,st,en,on:t>=(wt[Math.min(wt.length-1,Math.floor(i*wt.length/ws.length))]??a)-.03});x+=ww+sp+(en?8:0);});
  const H=cells.filter(q=>q.h);if(H.length&&H[0].on){const e=H.filter(q=>q.on).pop();c.fillStyle=Y;c.fillRect(H[0].x-7,1524-sz*.9,e.x+e.ww-H[0].x+14,sz*1.2);}cells.forEach(q=>{c.fillStyle=q.on?(q.h?'#111':INK):'#77746D';c.fillText(q.w,q.x,1524);});c.restore();}}}
// ---------- setup and frame ----------
let grains=[],vig;
window.ready=async()=>{for(const f of['900 40px IV','800 40px IV','300 40px IV','500 40px IV','700 20px JM','400 20px JM'])await document.fonts.load(f,'₹A1');await document.fonts.ready;await SETS.loadFont(interUrl);
 R=new THREE.WebGLRenderer({antialias:!/fast/.test(location.search),preserveDrawingBuffer:true,alpha:false});R.setSize(W,H);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;R.toneMapping=THREE.NeutralToneMapping;R.toneMappingExposure=1;
 scene=new THREE.Scene();scene.background=new THREE.Color('#0E0E0D');scene.fog=new THREE.Fog('#0E0E0D',17,46);const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),.04).texture;
 cam=new THREE.PerspectiveCamera(28,W/H,.4,90);
 const ft=tex(1024,1024,(c,w)=>{c.fillStyle='#808080';c.fillRect(0,0,w,w);const d=c.getImageData(0,0,w,w);for(let i=0;i<d.data.length;i+=4){const v=118+Math.floor(rnd(i*.37)*22);d.data[i]=d.data[i+1]=d.data[i+2]=v;}c.putImageData(d,0,0);});ft.wrapS=ft.wrapT=THREE.RepeatWrapping;ft.repeat.set(60,16);
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(260,50),new THREE.MeshStandardMaterial({color:'#4A4845',roughness:.72,metalness:.05,map:ft}));fl.rotation.x=-PI/2;fl.position.set(55,0,-8);fl.receiveShadow=true;scene.add(fl);
 key=new THREE.SpotLight('#FFF6E6',600,60,.52,.85,1.7);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.radius=7;key.shadow.bias=-.0004;key.shadow.normalBias=.03;key.shadow.camera.near=3;key.shadow.camera.far=40;scene.add(key,key.target);
 rim=new THREE.SpotLight('#DCE6FF',160,50,.7,.9,1.7);scene.add(rim,rim.target);fill=new THREE.HemisphereLight('#F4F0E8','#1A1917',.5);scene.add(fill);
coin=SETS.makeCoin();scene.add(coin);
 cl1=new THREE.PointLight('#FFC93C',3,4.5,1.7);scene.add(cl1);
 halo=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(256,256,(c,s)=>{const r=c.createRadialGradient(128,128,0,128,128,128);r.addColorStop(0,'rgba(0,0,0,0)');r.addColorStop(.315,'rgba(0,0,0,0)');r.addColorStop(.335,'rgba(255,200,50,.95)');r.addColorStop(.55,'rgba(255,190,40,.26)');r.addColorStop(1,'rgba(255,180,30,0)');c.fillStyle=r;c.fillRect(0,0,s,s);}),blending:THREE.AdditiveBlending,depthWrite:false,depthTest:false,transparent:true,fog:false}));halo.renderOrder=9;scene.add(halo);
 out=document.getElementById('o');o=out.getContext('2d');for(let g=0;g<8;g++){grains.push(tex(540,960,(c,w,h)=>{const d=c.createImageData(w,h);for(let i=0;i<d.data.length;i+=4){const v=Math.floor(rnd(i*.731+g*999)*255);d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=9;}c.putImageData(d,0,0);}).userData.cv);}
 vig=tex(W,H,(c)=>{const g=c.createRadialGradient(540,980,620,540,980,1290);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.6)');c.fillStyle=g;c.fillRect(0,0,W,H);const k=c.createLinearGradient(0,1380,0,1920);k.addColorStop(0,'rgba(8,8,7,0)');k.addColorStop(.35,'rgba(8,8,7,.62)');k.addColorStop(1,'rgba(8,8,7,.85)');c.fillStyle=k;c.fillRect(0,1380,W,540);const q=c.createLinearGradient(0,0,0,760);q.addColorStop(0,'rgba(9,9,8,1)');q.addColorStop(.36,'rgba(9,9,8,1)');q.addColorStop(.68,'rgba(8,8,7,.95)');q.addColorStop(1,'rgba(8,8,7,0)');c.fillStyle=q;c.fillRect(0,0,W,760);}).userData.cv;};
window.setup=w=>{WORDS=w.words.map(a=>[...a]);T.L=w.lines;CO=T.s(12)-.12;END=w.end+1.9;T.end=END;window.__coin=t=>coinAt(t).p;
STOP=[LX-3+width(o,'Not the headline',100,300)+19,770+118-14];tables();cams();upd=SETS.buildSets(scene);path();simCam();R.localClippingEnabled=true;return END;};
const v=new THREE.Vector3();function proj(t){pose(t);v.copy(coin.position).project(cam);const c1=v.clone();{const c=camAt(t);v.set(c[0]+.8,c[1]+.5,c[2]).project(cam);};return[c1.x*W/2,c1.y*H/2,v.x*W/2,v.y*H/2,coin.rotation.z*20];}
const fast=()=>0;
window.frame=(t,maxN,q)=>{let n=1;if(maxN>1){const a=proj(t),b=proj(t+.5/30);let m=0;for(let i=0;i<4;i++)m=Math.max(m,Math.abs(a[i]-b[i]));n=Math.max(1,Math.min(maxN,Math.ceil(m/3)));n=Math.max(n,Math.min(maxN,Math.ceil(Math.abs(a[4]-b[4])*1.1)));n=Math.max(n,fast(t));n=Math.min(maxN,n);}
 const SS=/fast/.test(location.search);if(maxN>1&&(SS||camAt(t)[7]>.01))n=Math.max(n,Math.min(maxN,9));for(let k=0;k<n;k++){const ra=Math.sqrt((k+.5)/n),an=k*2.39996;if(maxN>1){AX=ra*Math.cos(an);AY=ra*Math.sin(an);}pose(t+k/n*.5/30);if(SS){const h=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=Math.floor(i/b);}return r;};cam.setViewOffset(W,H,h(k+1,2)-.5,h(k+1,3)-.5,W,H);cam.updateProjectionMatrix();}R.shadowMap.autoUpdate=k===0;R.render(scene,cam);o.globalAlpha=1/(k+1);o.drawImage(R.domElement,0,0);}o.globalAlpha=1;AX=AY=0;if(SS)cam.clearViewOffset();pose(t);
 o.drawImage(vig,0,0);o.drawImage(grains[Math.floor(t*30)%8],0,0,W,H);type(o,t);return out.toDataURL('image/jpeg',q||.95);};
// ---------- cover: 1080x1920, everything that matters inside the 3:4 grid crop (y 240 to 1680) ----------
window.cover=()=>{pose(CO-.1);place([X.op+.12,.78,0,15.2,.92,-.12,28,0]);R.render(scene,cam);o.globalAlpha=1;o.drawImage(R.domElement,0,0);o.drawImage(vig,0,0);o.drawImage(grains[0],0,0,W,H);const c=o;
 c.save();c.font='700 25px JM';c.letterSpacing='4px';c.strokeStyle='#8A877F';c.lineWidth=2;const s='RECEIPTS · #6',w=c.measureText(s).width;c.strokeRect(LX,290,w+46,58);c.fillStyle=INK;c.fillText(s,LX+24,328);c.restore();
 line(c,'Samosa',LX-3,462,128,900,INK,0,-1);line(c,'kisne khaya?',LX-3,586,128,900,'#A5A199',0,-1);line(c,'4 in 10 match seats, kept aside.',LX-3,1560,60,800,INK,0,-1);
 return out.toDataURL('image/png');};
