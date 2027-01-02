// The world: every prop the coin meets, laid out along one floor. Each set has an x origin and an update(t).
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import opentype from 'opentype.js';
import {Y,INK,MID,DIM,PAPER,cl,lerp,pr,E,rnd,tex,txt} from './lib.js';
export const X={tk:0,st:7,cu:14.2,ti:20.8,rb:27.2,li:33.8,vip:40.8,om:47.6,ga:53.9,end:61.1};
// T.s(line,chunk) start, T.e(line,chunk) end: every move is tied to the words, so a new voice take re-times the film
export const T={L:null,s:(l,c=0)=>T.L[l].c[c].t0,e:(l,c=0)=>T.L[l].c[c].t1,end:0};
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


const sayable=(a,b)=>Array.from({length:b-a},(_,i)=>a+i);
const pawnGeo=()=>{const p=[[0,0],[.15,0],[.15,.05],[.085,.12],[.07,.3],[.1,.34],[.0,.36]].map(a=>new THREE.Vector2(...a));return new THREE.LatheGeometry(p,24);};
function pawn(g,x,z,m,k=1){const o=new THREE.Group();o.position.set(x,0,z);o.scale.setScalar(k);mesh(pawnGeo(),m,null,o);mesh(new THREE.SphereGeometry(.105,24,18),m,[0,.43,0],o);g.add(o);return o;}

// ---------- 1. the ticket ----------
export const TK={x:1.5,y:1.62,z:.52};
function ticket(w){const[g,v]=set(w,X.tk,-1,T.e(1)+.5);const o=new THREE.Group();g.add(o);const W=4.5,H=2.5;
  const b=board(W,H,.12,tex(1800,1000,(c,A,h)=>{c.fillStyle=PAPER;c.fillRect(0,0,A,h);txt(c,'INDIA V ZIMBABWE · 3 JAN 2027',80,130,{mono:1,s:46,col:'#6B675E',ls:3});txt(c,'300th',70,500,{s:400,w:900,ls:-16});txt(c,'ODI, Rohit Sharma',80,700,{s:132,w:800,ls:-4});txt(c,'Eden Gardens, Kolkata',80,860,{s:92,w:500,col:'#55524B'});c.strokeStyle='#8A877F';c.lineWidth=7;c.setLineDash([22,20]);c.beginPath();c.moveTo(1270,40);c.lineTo(1270,960);c.stroke();}),null,{r:.12});b.position.y=.42;o.add(b);
  mesh(rbox(2.6,.42,.7,.06),M.darker,[0,.21,0],g);
  const st=new THREE.Group();st.position.set(-.35,1.55,.14);g.add(st);const sb=board(3.5,.98,.07,tex(1400,392,(c,A,h)=>{c.fillStyle='#1B1A18';c.fillRect(0,0,A,h);c.strokeStyle=INK;c.lineWidth=14;c.strokeRect(26,26,A-52,h-52);txt(c,'SOLD OUT',A/2,286,{s:248,w:900,al:'center',col:INK,ls:-4});}),null,{mat:M.darker});sb.position.y=-.49;st.add(sb);
  const s0=T.s(0,1);return t=>{if(!v(t))return;const u=E.in2(pr(t,s0-.16,s0+.08));st.visible=t>s0-.16;st.position.z=lerp(4.5,.16,u);st.rotation.z=-.1+shake(t,s0+.08,30,9,.05);o.rotation.z=shake(t,.02,16,4.5,.055)+shake(t,s0+.08,28,7,.03);o.rotation.y=-.16*(1-E.sm(pr(t,0,1.1)));};}

// ---------- 2. the stand: one seat = 1,000 ----------
export const ST={cols:17,dx:.262,x0:-2.1,on:7};
function stand(w){const a=T.s(0,1),[g,v]=set(w,X.st,a-.1,T.s(4)+.6);const lit=std(PAPER,{emissive:'#ECE8DF',emissiveIntensity:.28}),off=std('#3A3936',{roughness:.6});
  for(let r=0;r<4;r++)mesh(rbox(4.75,.3+r*.5,.52,.03),M.darker,[0,(.3+r*.5)/2,-r*.52],g);
  const Q=[];for(let c=0;c<17;c++)for(let r=0;r<4;r++){const o=new THREE.Group();o.position.set(ST.x0+c*ST.dx,.3+r*.5,-r*.52);g.add(o);const p=mesh(rbox(.215,.09,.2,.02),off,[0,.09,.06],o),b=mesh(rbox(.215,.33,.06,.02),off,[0,.2,-.07],o);Q.push({c,r,o,p,b});}
  const A1=Fc(2.1,1.0,400,(c,a)=>{txt(c,'28,000',0,170,{s:190,w:900,col:INK});txt(c,'sold online',0,310,{s:112,w:600,col:'#C9C4B8'});},[-1.2,3.08,-1.5],g,.4);
  const A2=Fc(2.5,1.0,400,(c,a)=>{txt(c,'The rest?',0,170,{s:190,w:900,col:INK});txt(c,'about 40,000',0,310,{s:112,w:600,col:'#C9C4B8'});},[1.1,3.08,-1.5],g,.4);
  return t=>{if(!v(t))return;const x=cx(t)[0]-X.st;let n=0;Q.forEach(q=>{const on=q.c<ST.on&&(x>q.o.position.x-.05||t>T.e(1));const m=on?lit:off;if(q.p.material!==m)q.p.material=q.b.material=m;q.o.position.y=.3+q.r*.5+(on?0:Math.max(0,Math.sin((t-T.s(2))*5-q.c*.5))*.05*(t>T.s(2)&&t<T.e(2,1)?1:0));});
   A1.visible=t>T.s(1)+.35;A2.visible=t>T.s(1,1)+.5;};}

// ---------- 3. Cuttack: four columns to scale ----------
export const CU={x:[-1.68,-.56,.56,1.68],v:[2000,11000,11000,17655],b:.62,k:2.3/17655};export const cuH=i=>CU.b+CU.v[i]*CU.k;
export const cuT=()=>[T.s(4,1)+.25,T.s(5)+.25,T.e(5,1)+.05,T.s(6)+.55];
function cuttack(w){const[g,v]=set(w,X.cu,T.s(2,1)-.2,T.s(9)+.2);const N=['Online','Counter','Clubs','Passes*'],V=['2,000','11,000','11,000','17,655'],TT=cuT();
  mesh(rbox(4.7,CU.b,1.0,.05),M.darker,[0,CU.b/2,0],g);
  const C=CU.x.map((x,i)=>{const h=CU.v[i]*CU.k;Fc(1.1,.4,400,(c,a)=>fitT(c,N[i],a/2,112,{s:98,w:800,al:'center',col:INK},a-16),[x,CU.b-.24,.506],g,.35);const o=new THREE.Group();o.position.set(x,CU.b,0);g.add(o);const b=mesh(new THREE.BoxGeometry(1.0,1,.8),i===3?std(PAPER,{roughness:.8}):std('#8B877D',{roughness:.7}),[0,.5,0],o);const f=Fc(.98,i?.5:.24,500,(c,a,H)=>fitT(c,V[i],a/2,i?178:102,{s:i?152:106,w:900,al:'center',col:'#111'},a-20),[x,0,.407],g,.1);return{h,b,f};});
  const WB=new THREE.Group();WB.position.set(0,CU.b,0);g.add(WB);mesh(new THREE.BoxGeometry(4.36,2.2,.8),std(PAPER,{roughness:.8}),[0,1.1,0],WB);Fc(4.2,2.0,360,(c,a)=>{txt(c,'42,655',a/2,400,{s:400,w:900,al:'center',ls:-14});txt(c,'seats in Cuttack',a/2,590,{s:150,w:700,al:'center',col:'#55524B'});},[0,1.1,.407],WB,.1);
  const pm=[std('#C9C4B8'),std('#9E9A90'),std('#77746D')];const P=sayable(0,11).map(i=>pawn(g,-2.15+(i%6)*.34+(i>5?.17:0),i>5?1.0:1.32,pm[i%3],1.05));
  return t=>{if(!v(t))return;const wu=E.back(pr(t,T.s(3)+.45,T.s(3)+.95))*(1-E.in2(pr(t,TT[0]-.55,TT[0]-.2)));WB.visible=wu>.01;WB.scale.y=Math.max(.01,wu);C.forEach(({h,b,f},i)=>{b.visible=!WB.visible;const u=i===3?E.io(pr(t,TT[3],TT[3]+.95)):E.back(pr(t,TT[i]-.35,TT[i]));const H=Math.max(.02,h*u);b.scale.y=H;b.position.y=H/2;f.visible=u>.9;f.position.y=CU.b+H-(i?.3:.13);});
   const s=T.s(5),l=T.s(5,1)+.28;P.forEach((p,i)=>{const k=E.back(pr(t,s-.1+i*.045,s+.2+i*.045));p.visible=k>.02&&t<T.s(7)+.4;p.scale.setScalar(1.05*Math.max(.02,k)*(1-E.in2(pr(t,T.s(7),T.s(7)+.35))*.98));const d=E.out2(pr(t,l+rnd(i)*.15,l+.5+rnd(i)*.2));p.rotation.z=(rnd(i+9)>.5?1:-1)*d*(1.25+rnd(i)*.25);p.position.y=d*.13+Math.max(0,Math.sin((t-s)*7-i))*.04*(t<l?1:0);p.position.x=-2.15+(i%6)*.34+(i>5?.17:0)+(rnd(i+3)-.5)*.5*d;});};}
export const cuTop=t=>{const TT=cuT();const u=E.io(pr(t,TT[3],TT[3]+.95));return CU.b+Math.max(.02,CU.v[3]*CU.k*u)+CR;};

// ---------- 4. what those seats are worth ----------
export const TI={y:2.58,z:0};
function till(w){const[g,v]=set(w,X.ti,T.s(7)-.4,T.s(9,1)+.3);mesh(rbox(4.3,1.0,1.3,.08),M.darker,[0,.5,0],g);const dr=mesh(rbox(3.7,.5,1.1,.05),M.dark,[0,.48,.12],g);mesh(rbox(.9,.07,.1,.03),M.metal,[0,0,.58],dr);mesh(rbox(4.1,1.12,.34,.08),M.dark,[0,1.58,-.1],g);mesh(rbox(2.0,.06,.9,.02),M.metal,[0,2.16,0],g);
  const D=Fc(3.9,1.0,400,()=>{},[0,1.58,.078],g,.6);let k='';const t0=T.s(8)+.25,t1=T.e(8)-.55;
  return t=>{if(!v(t))return;const u=E.out2(pr(t,t0,t1));const n=Math.round(u*12358500/50000)*50000;const s=t<t0?'17,655 × ₹700':u>=1?'₹1.24 crore':'₹'+n.toLocaleString('en-IN');if(s!==k){k=s;redraw(D,(c,a,h)=>{c.fillStyle='#0F0E0D';c.beginPath();c.roundRect(0,0,a,h,30);c.fill();fitT(c,s,a/2,275,{s:220,w:900,al:'center',col:INK},a-90);});}dr.position.z=.12+E.back(pr(t,t1,t1+.3))*.42;};}

// ---------- 5. the rulebook ----------
export const RB={w:4.7,h:3.86,y:.08,x0:-2.1,ly:[2.66,2.2,1.74,1.28,.82,.36]};
function rulebook(w){const[g,v]=set(w,X.rb,T.s(8)+.2,T.s(11)-.1);const b0=board(RB.w,RB.h,.07,tex(940,772,(c,A,h)=>{c.fillStyle='#F4F0E7';c.fillRect(0,0,A,h);}),null);b0.position.y=RB.y;g.add(b0);const px=400;
  const hs=[0,1].map(()=>mesh(new THREE.PlaneGeometry(1,1),flatY(),[0,0,.05],g,{cast:false}));
  Fc(RB.w,RB.h,px,(c,A)=>{txt(c,'BCCI CONSTITUTION',90,130,{mono:1,s:60,col:'#111',ls:4});txt(c,'RULE 37(8) · TRANSPARENCY',90,214,{mono:1,w:400,s:50,col:'#6B675E',ls:2});c.fillStyle='#B9B4A8';c.fillRect(90,256,A-180,4);[['“All sponsor and other free',500],['allotments shall also be',500],['disclosed, in no event being',900],['more than 10% of the entire',900],['seating capacity in any',500],['particular category.”',500]].forEach(([s,W],i)=>txt(c,s,90,(RB.h-RB.ly[i])*px+40,{s:118,w:W,ls:-4}));},[0,RB.y+RB.h/2,.062],g);
  return t=>{if(!v(t))return;const x=cx(t)[0]-X.rb;[[3,1.93,T.s(9,1)-.05,T.e(9,1)],[2,1.43,T.s(9,2)+.3,T.e(9,2)]].forEach(([i,W,t0,t1],k)=>{const m=hs[k],z=t<t0?0:t>t1?W:cl(x-RB.x0+.12,0,W);m.visible=z>.01;m.scale.set(Math.max(z,.001),.38,1);m.position.set(RB.x0+.075+z/2,RB.y+RB.ly[i]+.015,.05);});};}

// ---------- 6. the list nobody has shown ----------
export const LI={x:1.38,y:CR+.02,z:.1};
function list(w){const[g,v]=set(w,X.li,T.s(9,2)-.3,T.s(11)+1.2);const b=board(2.75,3.5,.1,tex(1100,1400,(c,A,h)=>{c.fillStyle=PAPER;c.fillRect(0,0,A,h);txt(c,'Free seats:',80,290,{s:170,w:900});txt(c,'who got in?',80,450,{s:170,w:900});for(let i=0;i<5;i++){txt(c,(i+1)+'.',80,640+i*150,{s:92,w:700,col:'#6B675E'});c.fillStyle='#C9C4B8';c.fillRect(190,640+i*150,A-280,7);}}),null);b.position.set(-1.12,.06,0);b.scale.x=.93;g.add(b);mesh(rbox(1.0,.26,.26,.05),M.metal,[-1.12,3.52,.06],g);
  const q=word('?',2.45,.34,std(INK,{roughness:.5}));const bb=q.userData.b;q.geometry.translate(-(bb.min.x+bb.max.x)/2,-bb.min.y,0);const cut=new THREE.Plane(new THREE.Vector3(0,1,0),-.96);q.material.clippingPlanes=[cut];q.material.clipShadows=true;q.position.set(LI.x,.0,-.1);g.add(q);
  const r=new THREE.Group();r.position.set(-1.12,1.15,.12);g.add(r);const rb=board(2.3,.86,.05,tex(920,344,(c,A,h)=>{c.fillStyle='#1B1A18';c.fillRect(0,0,A,h);txt(c,'No names yet',A/2,160,{s:118,w:900,al:'center',col:INK,ls:-4});txt(c,'RTI filed: who got them?',A/2,278,{s:74,w:500,al:'center',col:'#C9C4B8',ls:-1});}),null,{mat:M.darker});rb.position.y=-.43;r.add(rb);const s=T.s(10,1)+.5;
  return t=>{if(!v(t))return;const u=E.back(pr(t,s,s+.28));r.visible=u>.02;r.scale.setScalar(Math.max(.02,u));r.rotation.z=.05+shake(t,s+.2,14,5,.06);q.rotation.y=Math.sin((t-T.s(10))*1.6)*.22;};}

// ---------- 7. you in the line, them in the box ----------
export const VP={lx:-1.27,bx:1.28,by:1.72,z:.25};
function vip(w){const[g,v]=set(w,X.vip,T.s(10)+.2,T.s(13)+1.2);
  const po=mesh(rbox(2.3,.86,1.5,.05),M.dark,[VP.bx,.43,0],g);const sofa=std('#B9B3A5',{roughness:.9,emissive:'#FFF1D0',emissiveIntensity:0});mesh(rbox(1.7,.34,.86,.12),sofa,[VP.bx,1.05,.05],g);mesh(rbox(1.9,.95,.28,.12),sofa,[VP.bx,1.5,-.42],g);for(const e of[-1,1])mesh(rbox(.26,.62,.9,.1),sofa,[VP.bx+e*.94,1.2,.05],g);
  Fc(2.1,.62,400,(c,a)=>txt(c,'Box',a/2,180,{s:180,w:900,al:'center',col:INK}),[VP.bx,.43,.756],g,.35);
  const sg=new THREE.Group();sg.position.set(-1.25,0,-.5);g.add(sg);mesh(new THREE.CylinderGeometry(.05,.05,2.5,16),M.metal,[0,1.25,0],sg);const bd=mesh(rbox(1.95,.82,.1,.05),M.dark,[0,2.62,.02],sg);Fc(1.9,.76,400,(c,a)=>txt(c,'Line',a/2,210,{s:180,w:900,al:'center',col:INK}),[0,2.62,.076],sg,.35);
  for(const x of[-2.35,-.2])for(const z of[1.05]){mesh(new THREE.CylinderGeometry(.045,.045,.86,16),M.metal,[x,.43,z],g);mesh(new THREE.SphereGeometry(.08,16,12),M.metal,[x,.9,z],g);mesh(new THREE.CylinderGeometry(.2,.22,.05,24),M.metal,[x,.025,z],g);}
  const cv=new THREE.QuadraticBezierCurve3(new THREE.Vector3(-2.35,.82,1.05),new THREE.Vector3(-1.27,-.35,1.05),new THREE.Vector3(-.2,.82,1.05));mesh(new THREE.TubeGeometry(cv,30,.035,10),std('#5A5750',{roughness:.9}),null,g);
  const pm=[std('#C9C4B8'),std('#9E9A90'),std('#77746D')];const P=sayable(0,12).map(i=>pawn(g,-2.35+(i%6)*.38,i>5?-.05:.5,pm[i%3],1.45));
  return t=>{if(!v(t))return;const a=T.s(12);P.forEach((p,i)=>{p.position.y=Math.max(0,Math.sin(t*4.5-i*.9))*.05;p.position.x=-2.35+(i%6)*.38;const near=Math.abs(p.position.x-VP.lx)<.5&&i<6;p.visible=!(near&&t>a-.25&&t<a+.9+9);});po.position.y=.43;sofa.emissiveIntensity=.55*E.sm(pr(t,T.s(11,1)+.1,T.s(11,1)+.5));};}

// ---------- 9. the complaint box ----------
export const OM={y:2.72};
function ombud(w){const[g,v]=set(w,X.om,T.s(12,1)+.3,T.s(14,1)+.2);mesh(rbox(3.7,2.3,1.1,.1),M.dark,[0,1.15,0],g);const lid=mesh(rbox(3.9,.24,1.3,.06),M.darker,[0,2.4,0],g);mesh(rbox(2.6,.16,.05,.03),std('#050505'),[0,1.98,.55],g);
  Fc(3.5,1.5,400,(c,a)=>{txt(c,'BCCI Ombudsman',a/2,190,{s:158,w:900,al:'center',col:INK});txt(c,'Its complaints judge',a/2,350,{s:112,w:500,al:'center',col:'#C9C4B8'});txt(c,'RULE 41(1)(d)',a/2,500,{mono:1,s:62,al:'center',col:'#A8A59C',ls:3});},[0,1.0,.556],g,.35);
  const L=new THREE.Group();g.add(L);const b=board(2.0,.74,.03,tex(880,326,(c,A,h)=>{c.fillStyle=PAPER;c.fillRect(0,0,A,h);txt(c,'Who got my seat?',A/2,200,{s:100,w:900,al:'center',ls:-3});}),null);b.position.y=0;L.add(b);const s=T.s(13)+1.9;
  return t=>{if(!v(t))return;const u=E.io(pr(t,s,s+.7)),a=E.back(pr(t,s-.55,s-.2));L.visible=a>.02&&u<.99;L.scale.setScalar(Math.max(.02,a));L.position.set(0,lerp(1.72,1.96,u),lerp(1.05,.45,u));L.rotation.x=-.0-u*1.45;L.scale.y*=1-u*.0;lid.position.y=2.4+Math.abs(shake(t,s+.6,24,8,.06));};}

// ---------- 10. house full ----------
export const GA={y:3.3};
function gate(w){const[g,v]=set(w,X.ga,T.s(13)+.3,T.end+9);for(const e of[-1,1]){mesh(rbox(.24,3.3,.4,.04),M.dark,[e*2.1,1.65,0],g);}mesh(rbox(4.6,.2,.5,.04),M.darker,[0,3.3-.1,0],g);
  const o=new THREE.Group();o.position.set(0,1.72,0);g.add(o);const f=(a,b,bgc,col)=>tex(1480,800,(c,A,h)=>{c.fillStyle=bgc;c.fillRect(0,0,A,h);c.strokeStyle=col;c.lineWidth=12;c.strokeRect(36,36,A-72,h-72);txt(c,a,A/2,370,{s:276,w:900,al:'center',col,ls:-8});txt(c,b,A/2,640,{s:276,w:900,al:'center',col,ls:-8});});
  const bd=board(3.7,2.0,.1,f('HOUSE','FULL',PAPER,'#111'),f('Bas aapke','liye.','#1B1A18',INK));bd.position.y=-1.0;o.add(bd);const s=T.s(14,1)-.08;for(const e of[-1,1])mesh(new THREE.CylinderGeometry(.03,.03,.5,10),M.metal,[e*1.4,2.9,0],g);
  return t=>{if(!v(t))return;o.rotation.y=E.io(pr(t,s,s+.5))*Math.PI+shake(t,s+.5,12,4,.12);o.rotation.x=shake(t,T.s(14)+.0,11,3.5,.1);};}

export function buildSets(w){const u=[ticket,stand,cuttack,till,rulebook,list,vip,ombud,gate].map(f=>f(w));return t=>{u.forEach(f=>f(t));return{};};}
