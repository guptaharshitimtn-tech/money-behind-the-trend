// The world: every prop the coin meets, laid out along one floor. Each set has an x origin and an update(t).
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import opentype from 'opentype.js';
import {Y,INK,MID,DIM,PAPER,cl,lerp,pr,E,rnd,tex,txt} from './lib.js';
export const X={ph:0,s1:7,msg:13.6,s2:20,qt:26.6,rb:33.4,sw:40,tw:46.2,re:52.6,en:58.4,ap:64,pa:69.8,mc:75.8,end:82.6};
export const CR=.42,CT=.11;            // coin radius, thickness
const std=(col,o={})=>new THREE.MeshStandardMaterial({color:col,roughness:.62,metalness:0,...o});
const M={paper:std(PAPER,{roughness:.8}),dark:std('#33322F',{roughness:.5,metalness:.25}),darker:std('#211F1D',{roughness:.6,metalness:.2}),metal:std('#A5A29A',{roughness:.3,metalness:.9}),
  brass:std('#8F8B82',{roughness:.35,metalness:.85}),wheel:std('#1A1918',{roughness:.7})};
const mesh=(g,m,p,parent,o={})=>{const a=new THREE.Mesh(g,m);if(p)a.position.set(...p);a.castShadow=o.cast??true;a.receiveShadow=o.recv??true;parent&&parent.add(a);return a;};
const rbox=(w,h,d,r=.06)=>new RoundedBoxGeometry(w,h,d,4,r);
const face=(w,h,t,p,parent,o={})=>{const m=new THREE.MeshStandardMaterial({map:t,transparent:!!o.tr,roughness:.8,emissive:o.em?'#ffffff':'#000000',emissiveMap:o.em?t:null,emissiveIntensity:o.em||0,polygonOffset:true,polygonOffsetFactor:-1});return mesh(new THREE.PlaneGeometry(w,h),m,p,parent,{cast:false,recv:true});};
const glassMat=o=>{const {rim=.55,...r}=o||{};const m=new THREE.MeshPhysicalMaterial({color:'#ffffff',roughness:.05,metalness:0,transparent:true,opacity:.13,side:THREE.DoubleSide,depthWrite:false,envMapIntensity:2.6,specularIntensity:1,...r});
  m.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <opaque_fragment>','float fr=pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),2.6);diffuseColor.a=clamp(diffuseColor.a+fr*'+rim.toFixed(2)+',0.,1.);outgoingLight+=vec3(1.,.95,.85)*fr*'+(rim*.5).toFixed(2)+';\n#include <opaque_fragment>');};m.customProgramCacheKey=()=>'g'+rim;return m;};

// ---------- the coin ----------
export function coinGeo(){const r=CR,h=CT/2,p=[[0,-h*.72],[r*.8,-h*.72],[r*.83,-h],[r*.96,-h],[r,-h*.7],[r,h*.7],[r*.96,h],[r*.83,h],[r*.8,h*.72],[0,h*.72]].map(a=>new THREE.Vector2(...a));const g=new THREE.LatheGeometry(p,96).toNonIndexed();g.computeVertexNormals();g.rotateX(Math.PI/2);return g;}
// bright light may not bleach the coin: roll highlights off without losing the yellow
const keepHue=(m,top=.98)=>{m.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <opaque_fragment>',`float mx=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));float kn=${(top*.8).toFixed(3)};if(mx>kn)outgoingLight*=(kn+${(top*.2).toFixed(3)}*(1.-exp(-(mx-kn)/${(top*.2).toFixed(3)})))/mx;\n#include <opaque_fragment>`);};m.customProgramCacheKey=()=>'h'+top;};
export function makeCoin(){const g=new THREE.Group();const m=std(Y,{roughness:.34,metalness:.28,emissive:'#FFC928',emissiveIntensity:.34,envMapIntensity:1});keepHue(m);
  mesh(coinGeo(),m,null,g);const t=tex(512,512,(c,w)=>{c.clearRect(0,0,w,w);txt(c,'₹',w/2,w*.695,{s:330,w:900,al:'center',col:'#5A4300',ls:0});});
  const fm=new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:1,envMapIntensity:.4,polygonOffset:true,polygonOffsetFactor:-2});keepHue(fm,.34);
  const f=new THREE.CircleGeometry(CR*.78,64);const a=mesh(f,fm,[0,0,CT/2*.72+.002],g,{cast:false}),b=mesh(f,fm,[0,0,-CT/2*.72-.002],g,{cast:false});b.rotation.y=Math.PI;g.userData={m};return g;}

// ---------- extruded type ----------
let FONT;export const loadFont=async u=>{FONT=opentype.parse(await (await fetch(u)).arrayBuffer());};
function word(s,h,d,m){const p=FONT.getPath(s,0,0,h/ .727,{kerning:true});const sp=new THREE.ShapePath();for(const c of p.commands){if(c.type==='M')sp.moveTo(c.x,-c.y);else if(c.type==='L')sp.lineTo(c.x,-c.y);else if(c.type==='Q')sp.quadraticCurveTo(c.x1,-c.y1,c.x,-c.y);else if(c.type==='C')sp.bezierCurveTo(c.x1,-c.y1,c.x2,-c.y2,c.x,-c.y);}
  const sh=sp.toShapes(false);const a=new THREE.ExtrudeGeometry(sh,{depth:d,bevelEnabled:true,bevelSize:.02,bevelThickness:.025,bevelSegments:3,curveSegments:14});a.computeBoundingBox();const b=a.boundingBox;const o=new THREE.Mesh(a,m);o.castShadow=o.receiveShadow=true;o.userData.b=b;return o;}

const at=(t,a,b,e='sm')=>E[e](pr(t,a,b));
const shake=(t,t0,f,d,k)=>t>t0?Math.sin((t-t0)*f)*Math.exp(-(t-t0)*d)*k:0;
const cx=t=>window.__coin?window.__coin(t):[0,0,0];
// a flat board cut from a shape, printed on both sides. The origin is at its bottom centre.
function board(w,h,d,front,back,o={}){const g=new THREE.Group();const n=o.notch||0,c=o.r??.05,s=new THREE.Shape();
  // corners: 'n' = quarter notch where the ticket perforation runs, 'r' = rounded
  const k=o.k||'rrrr',x0=-w/2,x1=w/2;const cr=i=>k[i]==='n'?n:c;
  s.moveTo(x0+cr(0),0);s.lineTo(x1-cr(1),0);k[1]==='n'?s.absarc(x1,0,n,Math.PI,Math.PI/2,true):s.quadraticCurveTo(x1,0,x1,c);s.lineTo(x1,h-cr(2));k[2]==='n'?s.absarc(x1,h,n,-Math.PI/2,Math.PI,true):s.quadraticCurveTo(x1,h,x1-c,h);s.lineTo(x0+cr(3),h);k[3]==='n'?s.absarc(x0,h,n,0,-Math.PI/2,true):s.quadraticCurveTo(x0,h,x0,h-c);s.lineTo(x0,cr(0));k[0]==='n'?s.absarc(x0,0,n,Math.PI/2,0,true):s.quadraticCurveTo(x0,0,x0+c,0);
  const b=mesh(new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:16}),o.mat||M.paper,[0,0,-d/2],g);
  const fg=(flip)=>{const q=new THREE.ShapeGeometry(s,16),p=q.attributes.position,u=q.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,(p.getX(i)+w/2)/w,p.getY(i)/h);return q;};
  const fm=t=>new THREE.MeshStandardMaterial({map:t,roughness:.82,polygonOffset:true,polygonOffsetFactor:-1});
  if(front)mesh(fg(),fm(front),[0,0,d/2+.003],g,{cast:false});if(back){const m=mesh(fg(),fm(back),[0,0,-d/2-.003],g,{cast:false});m.rotation.y=Math.PI;}g.userData.body=b;return g;}


const Fc=(w,h,px,draw,p,g,em=0)=>{const t=tex(Math.round(w*px),Math.round(h*px),draw);const m=face(w,h,t,p,g,{tr:1,em});m.userData.t=t;return m;};
const redraw=(m,f)=>{const {cv,c}=m.material.map.userData;c.clearRect(0,0,cv.width,cv.height);f(c,cv.width,cv.height);m.material.map.needsUpdate=true;};
const ymat=(e=.24)=>{const m=std(Y,{roughness:.36,metalness:.3,emissive:'#FFB400',emissiveIntensity:e});keepHue(m);return m;};
const flatY=()=>new THREE.MeshStandardMaterial({color:Y,emissive:'#FFB400',emissiveIntensity:.3,roughness:.8});
function chain(a,b,g){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),L=A.distanceTo(B),n=Math.round(L/.17),dir=B.clone().sub(A).normalize();const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1,0,0),dir);const geo=new THREE.TorusGeometry(.085,.026,10,24);geo.scale(1.45,1,1);const o=new THREE.Group();g.add(o);for(let i=0;i<=n;i++){const p=A.clone().lerp(B,i/n);const m=mesh(geo,M.metal,[p.x,p.y,p.z],o);m.quaternion.copy(q);m.rotateX(i%2?1.25:-.32);}return o;}

const show=(g,a,b)=>t=>{g.visible=t>a&&t<b;return g.visible;};
const set=(w,x,a,b)=>{const g=new THREE.Group();g.position.x=x;w.add(g);return[g,show(g,a,b)];};
const phone=(g,x,y,w,h,z=0)=>{const p=new THREE.Group();p.position.set(x,y,z);g.add(p);mesh(rbox(w,h,.2,.1),M.dark,[0,0,0],p);mesh(rbox(w*.3,.05,.03,.01),M.darker,[0,h/2-.1,.1],p);return p;};
const SCR='#22262E';
const bg=(c,a,h,col=SCR)=>{c.fillStyle=col;c.fillRect(0,0,a,h);};
const fitT=(c,s,x,y,o,max)=>{let z=o.s;c.save();for(;;z-=2){c.font=`${o.w||800} ${z}px IV`;c.letterSpacing=(-.03*z)+'px';if(c.measureText(s).width<=max||z<30)break;}c.restore();return txt(c,s,x,y,{...o,s:z});};

// ---------- 1. money leaves the phone ----------
export const PH={y:2.0,z:.27};
function hookPhone(w){const[g,v]=set(w,X.ph,-1,9.2);const p=phone(g,0,1.9,2.8,3.72);
  const S=Fc(2.56,3.36,360,()=>{},[0,-.04,.108],p,.55);const D=[-.34,0,.34].map(x=>{const q=mesh(new THREE.CylinderGeometry(.1,.1,.03,28),std('#C9C4B8',{emissive:'#C9C4B8',emissiveIntensity:.3}),[x,-.81,.14],p,{cast:false});q.rotation.x=Math.PI/2;return q;});let k=-1;const dr=n=>{if(n===k)return;k=n;redraw(S,(c,a,h)=>{bg(c,a,h);txt(c,'Your account',a/2,150,{s:104,w:800,al:'center',col:'#C9C4B8'});
    txt(c,n?'−₹499':'₹499',a/2,310,{s:170,w:900,al:'center',col:INK});if(n){c.strokeStyle='#8A877F';c.lineWidth=6;c.setLineDash([26,18]);c.beginPath();c.roundRect(70,720,a-140,300,50);c.stroke();c.setLineDash([]);if(n>1)txt(c,'No SMS?',a/2,912,{s:150,w:900,al:'center',col:INK});}});};
  return t=>{if(!v(t))return;dr(t>5.56?2:t>.8?1:0);D.forEach((q,i)=>{q.visible=t>1.5&&t<5.56;q.position.y=-.81+Math.max(0,Math.sin(t*6-i*.9))*.12;});p.rotation.z=shake(t,.82,24,7,.04)+(t>5.56?shake(t,5.56,36,7,.02):0);p.rotation.y=Math.sin(t*.9)*.05;p.position.y=1.9+Math.abs(shake(t,.05,20,7,.05));};}

// ---------- 2, 4. bank shutters ----------
export const SH={x:1.22,w:2.16,h:2.5};
function shutters(w,x0,a,b,U){const[g,v]=set(w,x0,a,b);const parts=U.map((u,i)=>{const x=(i?1:-1)*SH.x;for(const e of[-1,1])mesh(rbox(.12,SH.h+.1,.4,.03),M.dark,[x+e*(SH.w/2),SH.h/2,0],g);mesh(rbox(SH.w+.2,.78,.5,.05),M.darker,[x,SH.h+.42,0],g);
    Fc(SH.w+.1,.62,400,(c,A)=>fitT(c,u.n,A/2,168,{s:150,w:900,al:'center',col:INK},A-60),[x,SH.h+.42,.256],g,.3);
    Fc(SH.w-.1,SH.h,360,(c,A,H)=>{const q=c.createLinearGradient(0,0,0,H);q.addColorStop(0,'#F3EFE6');q.addColorStop(1,'#D9D4C8');c.fillStyle=q;c.fillRect(0,0,A,H);txt(c,'SMS',A/2,360,{s:250,w:900,al:'center'});txt(c,'up to ₹500',A/2,480,{s:108,w:700,al:'center',col:'#55524B'});},[x,SH.h/2,-.12],g,.62);
    const s=new THREE.Group();s.position.set(x,SH.h,.02);g.add(s);const m=mesh(new THREE.BoxGeometry(SH.w-.1,1,.07),std('#6F6B63',{roughness:.45,metalness:.55}),[0,-.5,0],s);const rib=[];for(let k=0;k<13;k++)rib.push(mesh(rbox(SH.w-.1,.05,.05,.02),std('#8A867D',{roughness:.4,metalness:.6}),[0,0,.045],s));const lip=mesh(rbox(SH.w-.06,.12,.14,.03),M.metal,[0,0,.03],s);
    const tg=new THREE.Group();tg.position.set(x,1.42,.16);g.add(tg);const bd=board(1.72,.98,.04,tex(860,490,(c,A,H)=>{c.fillStyle=PAPER;c.fillRect(0,0,A,H);fitT(c,u.d,A/2,235,{s:200,w:900,al:'center'},A-80);fitT(c,u.s,A/2,395,{s:104,w:600,al:'center',col:'#55524B'},A-80);}),null);bd.position.y=-.49;tg.add(bd);return{u,s,m,rib,lip,tg};});
  return t=>{if(!v(t))return;parts.forEach(({u,s,m,rib,lip,tg})=>{const e=E.bounce(pr(t,u.t,u.t+.55)),L=lerp(.16,SH.h*u.f,e);m.scale.y=L;m.position.y=-L/2;lip.position.y=-L+.06;rib.forEach((r,k)=>{const y=-L+.2+k*.19;r.visible=y<-.04;r.position.y=y;});const k=E.back(pr(t,u.g,u.g+.28));tg.visible=k>.02;tg.scale.setScalar(Math.max(.02,k));tg.rotation.z=shake(t,u.g+.2,12,4,.06)-.03;});};}

// ---------- 3. the bank told people by SMS ----------
export const MS={y:2.1,w:4.4,h:2.7,dx:.8};
function message(w){const[g,v]=set(w,X.msg,12.8,20);const b=new THREE.Group();g.add(b);mesh(rbox(MS.w,MS.h,.16,.08),M.paper,[0,MS.y,0],b);const tail=mesh(new THREE.ConeGeometry(.3,.6,3),M.paper,[-1.5,MS.y-MS.h/2-.16,0],b);tail.rotation.z=Math.PI;tail.scale.z=.25;
  mesh(rbox(1.2,.2,.7,.04),M.darker,[0,.1,0],g);mesh(new THREE.CylinderGeometry(.06,.06,.7,16),M.metal,[0,.42,0],g);
  const D=[-.8,0].map(x=>{const m=mesh(new THREE.CylinderGeometry(.3,.3,.06,40),std('#B9B4A8'),[x,MS.y,.1],b);m.rotation.x=Math.PI/2;return m;});
  const T=Fc(MS.w-.2,MS.h-.2,400,(c,a)=>{txt(c,'SMS FROM HDFC BANK',70,120,{mono:1,s:56,col:'#6B675E',ls:5});const L=['“From 1 Jan 2027, HDFC','Bank will stop UPI SMS','alerts up to Rs.500.','All UPI email alerts','continue.”'];L.forEach((s,i)=>txt(c,s,70,290+i*152,{s:132,w:i<3?800:500,ls:-4}));},[0,MS.y,.086],b);
  return t=>{if(!v(t))return;const on=t>=17.0;T.visible=on;D.forEach((m,i)=>{m.visible=!on;m.position.y=MS.y+Math.max(0,Math.sin(t*7-i*.9))*.14;});const u=E.back(pr(t,14.2,14.7));b.scale.setScalar(Math.max(.02,u));b.position.y=(1-u)*.8+Math.abs(shake(t,16.95,20,8,.08));};}

// ---------- 5. eighteen rupees, four times a year ----------
export const QT={x:[-1.68,-.56,.56,1.68],h:1.8,t:[23.12,23.95,25.06,25.95]};
function quarters(w){const[g,v]=set(w,X.qt,19.6,29.4);const N=['Jan–Mar','Apr–Jun','Jul–Sep','Oct–Dec'];const P=QT.x.map((x,i)=>{const o=new THREE.Group();o.position.x=x;g.add(o);mesh(rbox(1.04,QT.h,.8,.05),M.dark,[0,QT.h/2,0],o);const f=Fc(.98,QT.h-.1,420,()=>{},[0,QT.h/2,.406],o);let k=-1;return{o,d:n=>{if(n===k)return;k=n;redraw(f,(c,a,h)=>{if(n){c.fillStyle=PAPER;c.beginPath();c.roundRect(8,8,a-16,h-16,22);c.fill();}const q=n?'#111':'#8A877F';txt(c,'SMS',a/2,150,{s:120,w:900,al:'center',col:q});txt(c,'~₹18',a/2,410,{s:168,w:900,al:'center',col:q,ls:-8});fitT(c,N[i],a/2,620,{s:86,w:700,al:'center',col:n?'#55524B':'#8A877F'},a-30);});}};});
  return t=>{if(!v(t))return;P.forEach((p,i)=>{p.d(t>=QT.t[i]?1:0);p.o.position.y=-Math.abs(shake(t,QT.t[i],22,8,.06));});};}

// ---------- 6, 9. the RBI page itself, and the line that matters ----------
export const DC={w:4.6,h:3.86,y:.08,x0:-2.05};
export const LY=[2.7,2.52,1.86,1.2,.54];
function rule(w,x0,a,b,img,ih,tag,L,H){const[g,v]=set(w,x0,a,b);const b0=board(DC.w,DC.h,.07,tex(920,772,(c,A,h)=>{c.fillStyle='#F1EDE4';c.fillRect(0,0,A,h);}),null);b0.position.y=DC.y;g.add(b0);const px=400;
  const hs=H.map(()=>mesh(new THREE.PlaneGeometry(1,1),flatY(),[0,0,.05],g,{cast:false}));
  Fc(DC.w,DC.h,px,(c,A)=>{c.fillStyle='#fff';c.fillRect(50,46,A-100,ih);const im=IMG[img];c.drawImage(im,56,52,A-112,(A-112)*im.height/im.width);c.strokeStyle='#B9B4A8';c.lineWidth=4;c.strokeRect(50,46,A-100,ih);txt(c,tag,A/2,46+ih+62,{mono:1,s:44,al:'center',col:'#6B675E',ls:3});L.forEach(([s,i,W])=>txt(c,s,80,(DC.h-LY[i])*px+46,{s:127,w:W,ls:-4}));},[0,DC.y+DC.h/2,.062],g);
  return t=>{if(!v(t))return;const x=cx(t)[0]-x0;H.forEach(([i,W,t0,t1],k)=>{const m=hs[k],z=t<t0?0:t>t1?W:cl(x-DC.x0+.12,0,W);m.visible=z>.01;m.scale.set(Math.max(z,.001),.44,1);m.position.set(DC.x0-.11+z/2,DC.y+LY[i],.05);});};}
const IMG={};export const loadImgs=async o=>{for(const k in o){const i=new Image();i.src=o[k];await i.decode();IMG[k]=i;}};

// ---------- 7. the switch ----------
export const SW={hi:2.2,lo:1.12,z:.42};export const swY=t=>lerp(SW.hi,SW.lo,E.in2(pr(t,38.3,38.56)))+Math.abs(shake(t,38.56,22,9,.06));
function sw(w){const[g,v]=set(w,X.sw,33.8,42);mesh(rbox(3.7,3.5,.2,.1),M.dark,[0,1.85,-.12],g);mesh(rbox(.5,2.1,.06,.03),std('#0F0E0D',{roughness:.95}),[0,1.75,0],g);const h=mesh(rbox(1.3,.42,.62,.08),std('#D8D3C7',{roughness:.5}),[0,0,.24],g);
  const F=Fc(3.6,3.4,360,()=>{},[0,1.85,-.012],g);let k=-1;const dr=n=>{if(n===k)return;k=n;redraw(F,(c,a,H)=>{const y=v=>(1.85+1.7-v)*360;txt(c,'ON',90,y(2.06),{s:170,w:900,col:n?'#6B6760':INK});txt(c,'OFF',a-60,y(.98),{s:170,w:900,al:'right',col:n?INK:'#6B6760'});txt(c,'SMS up to ₹500',a/2,y(.36),{s:138,w:900,al:'center',col:INK});});};
  return t=>{if(!v(t))return;h.position.y=swY(t);dr(t>38.5?1:0);g.position.y=-Math.abs(shake(t,38.56,26,8,.05));};}

// ---------- 8. you pay. someone else pays. ----------
export const TW={x:1.22,y:1.5,z:.26};
function two(w){const[g,v]=set(w,X.tw,38.6,45.9);const P=[-1,1].map((e,i)=>{const p=phone(g,e*TW.x,1.72,2.2,3.36);const f=Fc(1.98,3.06,360,()=>{},[0,-.03,.108],p,.5);let k=-1;return{p,d:n=>{if(n===k)return;k=n;redraw(f,(c,a,h)=>{bg(c,a,h,i?'#2B2523':SCR);if(i&&!n)txt(c,'?',a/2,h/2+130,{s:400,w:900,al:'center',col:'#5A514C'});if(!i||n){txt(c,i?'Fraudster':'You',a/2,170,{s:i?138:170,w:900,al:'center',col:INK});txt(c,i?'pays':'pay',a/2,310,{s:i?138:170,w:900,al:'center',col:INK});}if(n>1){txt(c,i?'Who':'GPay',a/2,870,{s:140,w:900,al:'center',col:i?INK:'#C9C4B8'});txt(c,i?'tells you?':'tells you',a/2,1000,{s:124,w:900,al:'center',col:i?INK:'#C9C4B8'});}});}};});
  return t=>{if(!v(t))return;P[0].d(t>40.1?2:t>39.6?1:0);P[1].d(t>43.4?2:t>42.6?1:0);P[1].p.rotation.z=shake(t,43.46,34,6,.03);P[0].p.position.y=1.72+Math.abs(shake(t,40.1,20,8,.07));};}

// ---------- 10. an email, even for ten rupees ----------
export const EN={y:1.2,z:.34};
function env(w){const[g,v]=set(w,X.en,46.6,52.2);const W=3.5,H=2.1;mesh(rbox(W,H,.08,.04),std('#CFC9BB'),[0,H/2+.05,-.14],g);const L=new THREE.Group();g.add(L);mesh(rbox(W-.4,2.0,.05,.03),M.paper,[0,1.0,0],L);Fc(W-.5,1.1,400,(c,a)=>{txt(c,'EMAIL FROM YOUR BANK',a/2,92,{mono:1,s:50,al:'center',col:'#6B675E',ls:3});txt(c,'₹10 paid',a/2,330,{s:250,w:900,al:'center'});},[0,1.4,.03],L);
  const s=new THREE.Shape();s.moveTo(-W/2,.05);s.lineTo(W/2,.05);s.lineTo(W/2,H+.05);s.lineTo(0,.95);s.lineTo(-W/2,H+.05);s.closePath();mesh(new THREE.ExtrudeGeometry(s,{depth:.07,bevelEnabled:true,bevelSize:.01,bevelThickness:.01,bevelSegments:2}),M.paper,[0,0,.08],g);
  return t=>{if(!v(t))return;L.visible=t>49.27;L.position.y=lerp(.12,1.45,E.back(pr(t,49.28,49.62)));g.position.y=-Math.abs(shake(t,49.25,24,8,.05));};}

// ---------- 11. the email in your bank app ----------
export const AP={y:.98,z:.27,s:.72};
function app(w){const[g,v]=set(w,X.ap,48.4,58.4);const p=phone(g,0,1.9,4.0,3.72);const f=Fc(3.76,3.4,360,()=>{},[0,-.03,.108],p,.5);let k=-1;
  let ty=1;const dr=(n,T=1)=>{const kk=n+'/'+T;if(kk===k)return;k=kk;ty=T;redraw(f,(c,a,h)=>{bg(c,a,h);txt(c,'Your bank app',a/2,180,{s:132,w:900,al:'center',col:INK});txt(c,'Email for alerts',90,370,{s:92,w:700,col:'#C9C4B8'});c.fillStyle=PAPER;c.beginPath();c.roundRect(70,420,a-140,220,34);c.fill();
    if(n===0)txt(c,'(empty)',120,565,{s:120,w:600,col:'#8A857A'});if(n===1)txt(c,'Your email',120,565,{s:128,w:900});if(n===2||n===3){c.save();c.beginPath();c.rect(0,420,120+(a-240)*ty+10,240);c.clip();const m=fitT(c,'cooldude2009@yahoo…',120,562,{s:116,w:900,col:n===3?'#8A857A':'#111'},a-240);c.restore();if(n===3){c.fillStyle='#111';c.fillRect(110,520,m+20,12);}}if(n===4)txt(c,'The one you read',120,565,{s:122,w:900});
    txt(c,['Add it','Added','Still this?','Change it','Changed'][n],a/2+130,1005-0,{s:0.1,al:'center'});});};
  const lab=Fc(1.7,.5,400,()=>{},[1.0,-.92,.118],p);lab.renderOrder=3;lab.material.depthWrite=false;let q='';const dl=s=>{if(s===q)return;q=s;redraw(lab,(c,a)=>txt(c,s,20,140,{s:122,w:900,col:INK}));};
  return t=>{if(!v(t))return;const n=t<52.62?0:t<53.6?1:t<56.12?2:t<56.32?3:4;dr(n,n===2?Math.round(cl((t-53.7)/1.7)*19)/19:1);dl(t<52.62?'Add it':t<53.6?'Added':t<56.2?'Change it':'Changed');p.position.z=-Math.max(0,shake(t,52.62,16,8,.12))-Math.max(0,shake(t,56.22,16,8,.12));};}

// ---------- 12. then your parents ----------
export const PA={x:1.15,h:2.72};
function parents(w){const[g,v]=set(w,X.pa,54.8,60.8);const T=[57.02,57.6];const P=['Mummy','Papa'].map((n,i)=>{const p=phone(g,(i?1:-1)*PA.x,PA.h/2,1.96,PA.h);const f=Fc(1.74,PA.h-.3,360,()=>{},[0,-.02,.108],p,.5);let k=-1;return{p,d:s=>{if(s===k)return;k=s;redraw(f,(c,a,h)=>{bg(c,a,h);txt(c,n,a/2,230,{s:156,w:900,al:'center',col:INK});txt(c,'Email',a/2,450,{s:118,w:700,al:'center',col:'#C9C4B8'});c.lineCap=c.lineJoin='round';c.lineWidth=36;c.strokeStyle=s?INK:'#4A4E57';c.beginPath();c.moveTo(a/2-100,650);c.lineTo(a/2-25,725);c.lineTo(a/2+115,570);c.stroke();});}};});
  return t=>{if(!v(t))return;P.forEach((o,i)=>{o.d(t>=T[i]?1:0);o.p.position.y=PA.h/2-Math.abs(shake(t,T[i],24,8,.05));});};}

// ---------- 13. the SMS machine: pay and it speaks, make it free and it shuts ----------
export const MC={x:1.15,y:2.02,z:.72};
function machine(w){const[g,v]=set(w,X.mc,56.8,66.2);mesh(rbox(4.0,3.7,1.0,.1),M.dark,[0,1.85,0],g);Fc(3.7,.7,400,(c,a)=>txt(c,'SMS alerts',a/2,190,{s:180,w:900,al:'center',col:INK}),[0,3.22,.506],g,.3);
  mesh(rbox(2.0,1.5,.05,.05),std('#0F0E0D',{roughness:.95}),[-.72,1.85,.5],g);mesh(new THREE.TorusGeometry(.4,.06,14,40),M.metal,[MC.x,MC.y,.52],g);
  const pt=Fc(1.3,.62,400,()=>{},[MC.x,1.12,.51],g,.3);let k='';const dp=s=>{if(s===k)return;k=s;redraw(pt,(c,a)=>txt(c,s,a/2,180,{s:190,w:900,al:'center',col:INK}));};
  const b=new THREE.Group();g.add(b);mesh(rbox(1.75,1.12,.14,.07),M.paper,[0,0,0],b);Fc(1.65,1.0,400,(c,a)=>txt(c,'SMS',a/2,275,{s:230,w:900,al:'center'}),[0,0,.076],b);
  const s=new THREE.Group();s.position.set(-.72,2.62,.62);g.add(s);const m=mesh(new THREE.BoxGeometry(2.06,1,.08),std('#6F6B63',{roughness:.45,metalness:.55}),[0,-.5,0],s);const lb=Fc(1.96,1.3,400,(c,a)=>{txt(c,'₹500 or less:',a/2,190,{s:112,w:800,al:'center',col:INK});txt(c,'stopped',a/2,360,{s:172,w:900,al:'center',col:INK});},[0,-.78,.046],s);mesh(rbox(2.2,.14,.24,.03),M.metal,[-.72,2.68,.6],g);mesh(rbox(4.2,.16,1.2,.04),M.darker,[0,.08,0],g);
  return t=>{if(!v(t))return;dp(t<61.74?'~₹18':'Free');const u=E.back(pr(t,60.26,60.6)),o=E.io(pr(t,61.9,62.4));b.visible=u>.02&&o<.98;b.position.set(-.72,1.85-o*.1,lerp(.45,.95,u)-o*.7);b.scale.setScalar(Math.max(.02,u*(1-o*.35)));const L=lerp(.03,1.54,E.bounce(pr(t,62.5,63.0)));m.scale.y=L;m.position.y=-L/2;lb.visible=t>62.86;g.position.y=-Math.abs(shake(t,59.24,24,8,.03))-Math.abs(shake(t,62.72,24,8,.04));pt.scale.y=t>61.74?Math.max(.05,E.back(pr(t,61.74,62.0))):1;};}

export function buildSets(w){const u=[hookPhone(w),
 shutters(w,X.s1,5.4,16.2,[{n:'HDFC Bank',t:8.04,f:1,g:8.76,d:'1 Jan',s:'UPI payments'},{n:'ICICI Bank',t:13.05,f:1,g:13.6,d:'7 Jan',s:'digital payments'}]),message(w),
 shutters(w,X.s2,16.6,22.6,[{n:'SBI',t:18.18,f:.6,g:19.88,d:'Next?',s:'reported'},{n:'Axis Bank',t:18.94,f:.6,g:20.2,d:'Next?',s:'reported'}]),quarters(w),
 rule(w,X.rb,26,37.2,'d',100,'FROM RBI’S WEBSITE · PARAGRAPH 76D',[['Up to ₹500, a bank may',1,500],['decide to send instant SMS',2,900],['…without any charge',3,900],['to the customer.',4,500]],[[3,3.25,30.6,31.95],[2,4.18,33.85,34.75]]),sw(w),two(w),
 rule(w,X.re,42.8,50.4,'e',84,'FROM RBI’S WEBSITE · PARAGRAPH 76E',[['A bank shall send email',1,900],['alerts for all [digital',2,500],['payments], wherever email',3,500],['address is provided…',4,500]],[[1,3.8,47.6,48.45]]),env(w),app(w),parents(w),machine(w)];return t=>{u.forEach(f=>f(t));return{bulb:0};};}
