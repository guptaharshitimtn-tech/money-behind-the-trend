// The world: every prop the coin meets, laid out along one floor. Each set has an x origin and an update(t).
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import opentype from 'opentype.js';
import {Y,INK,MID,DIM,PAPER,cl,lerp,pr,E,rnd,tex,txt} from './lib.js';
export const X={d1:0,cal:7.6,cards:13.6,pw:20.2,rack:27.4,bal:33.6,tv:39.0,doc:45.6,lift:52.0,cage:57.4,form:62.6,q:67.8,three:74.2,gym:81.2,d2:88.6,end:95.5};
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

// ---------- 1 and 12. two doors: yours opens, the other is chained. The coin is the lock. ----------
const DW=2.05,DH=2.95,XR=1.24;export const LOCK={x:XR,y1:1.21,y2:.66,z:.5};
function doors(w,x0,two){const g=new THREE.Group();g.position.x=x0;w.add(g);const xl=-1.24;
  for(const x of[xl,XR]){for(const e of[-1,1])mesh(rbox(.14,DH+.1,.34,.03),M.dark,[x+e*(DW/2+.02),DH/2,0],g);mesh(rbox(DW+.3,.16,.36,.03),M.dark,[x,DH+.08,0],g);}
  Fc(DW-.1,DH,400,(c,a,h)=>{const q=c.createLinearGradient(0,0,0,h);q.addColorStop(0,'#F3EFE6');q.addColorStop(1,'#D9D4C8');c.fillStyle=q;c.fillRect(0,0,a,h);const X=a/2+55;txt(c,'You',X,430,{s:240,w:900,al:'center'});txt(c,'₹149',X,650,{s:160,w:900,al:'center'});txt(c,'a month',X,760,{s:88,w:500,al:'center',col:'#55524B'});},[xl,DH/2,-.12],g,.62);
  const lf=new THREE.Group();lf.position.set(xl-DW/2+.06,0,.12);g.add(lf);mesh(rbox(DW-.14,DH-.06,.1,.03),M.dark,[(DW-.14)/2,DH/2,0],lf);mesh(new THREE.SphereGeometry(.07,24,18),M.metal,[DW-.35,1.4,.1],lf);
  const rd=new THREE.Group();g.add(rd);mesh(rbox(DW-.1,DH-.02,.12,.03),std('#2B2926',{roughness:.55,metalness:.25}),[XR,DH/2,0],rd);
  let tag;if(!two){Fc(DW-.14,DH-.06,400,(c,a)=>{txt(c,'Saudi',a/2,205,{s:188,w:900,al:'center',col:INK});txt(c,'Arabia',a/2,375,{s:188,w:900,al:'center',col:INK});},[XR,DH/2,.07],rd);
    tag=board(1.62,.62,.05,tex(972,372,(c,a,h)=>{c.fillStyle=PAPER;c.fillRect(0,0,a,h);txt(c,'Till 4 April',a/2,240,{s:166,w:900,al:'center'});}),null);tag.position.set(XR,.1,.66);g.add(tag);}
  else{const cw=1.62,ch=1.72;mesh(rbox(cw,ch,.08,.03),M.paper,[XR,DH-.98,.12],rd);Fc(cw,ch,600,(c,a,h)=>{c.fillStyle='#1B1A18';c.fillRect(0,0,a,205);txt(c,'APRIL 2027',a/2,142,{mono:1,s:108,al:'center',col:'#ECE8DF',ls:8});txt(c,'4',a/2,930,{s:900,w:900,al:'center',ls:0});},[XR,DH-.98,.165],rd);}
  const y=two?LOCK.y2:LOCK.y1;const cg=new THREE.Group();g.add(cg);chain([XR-DW/2,y+.42,.24],[XR+DW/2,y-.12,.24],cg);chain([XR-DW/2,y-.12,.27],[XR+DW/2,y+.42,.27],cg);
  const lk=new THREE.Group();cg.add(lk);mesh(new THREE.TorusGeometry(.23,.055,16,40,Math.PI),M.metal,[XR,y+.42,.44],lk);for(const e of[-1,1])mesh(new THREE.CylinderGeometry(.055,.055,.26,16),M.metal,[XR+e*.23,y+.3,.44],lk);mesh(new THREE.CylinderGeometry(.33,.33,.08,40),M.metal,[XR,y,.38],lk).rotation.x=Math.PI/2;
  mesh(rbox(4.75,.66,.4,.06),M.darker,[0,DH+.5,.02],g);Fc(4.6,.56,500,(c,a)=>txt(c,'HARRY POTTER, THE NEW SERIES',a/2,190,{s:134,w:800,al:'center',col:INK,ls:1}),[0,DH+.5,.226],g,.35);
  return t=>{g.visible=two?(t>53.6&&t<59.4):t<7.2;if(!g.visible)return;
    lf.rotation.y=two?-lerp(.35,1.42,E.back(pr(t,57.2,57.75))):-(lerp(.92,1.40,E.back(pr(t,.02,.75)))+shake(t,.75,14,5,.05));
    const r=two?shake(t,55.35,30,6,.05)+shake(t,56.1,30,6,.03):shake(t,.12,30,5,.03)+shake(t,2.45,34,4,.05)+shake(t,3.1,34,4,.06);rd.position.z=r*1.1;cg.position.y=r*.8;cg.rotation.z=r*.06;
    if(tag){const u=pr(t,3.88,4.18);tag.visible=u>0;tag.position.y=lerp(6.2,.1,E.in2(u));tag.rotation.z=shake(t,4.18,18,5,.09);}};}

// ---------- 2. the calendar: 12 January to 8 February is 28 days ----------
export const CL={p:.6,q:.5,y:.62};export const cell=(r,c)=>[X.cal+(c-3)*CL.p,CL.y+(4-r)*CL.q+CL.q/2];
function calendar(w){const g=new THREE.Group();g.position.x=X.cal;w.add(g);const W=7*CL.p+.3,H=5*CL.q+.98;mesh(rbox(W,H,.12,.05),M.dark,[0,CL.y+H/2-.15,-.08],g);for(const k of[-1,1])mesh(rbox(.12,CL.y+.1,.5,.03),M.darker,[k*1.7,CL.y/2-.05,-.1],g);
  Fc(W-.2,.56,400,(c,a)=>{txt(c,'January to February',40,150,{s:124,w:800,col:INK});txt(c,'2027',a-40,150,{s:124,w:800,col:'#A8A59C',al:'right'});},[0,CL.y+5*CL.q+.44,-.015],g);
  const T=[];for(let r=0;r<5;r++)for(let c=0;c<7;c++){const n=r*7+c,d=11+n,day=d>31?d-31:d,o=new THREE.Group();o.position.set((c-3)*CL.p,CL.y+(4-r)*CL.q+CL.q/2,.01);g.add(o);
    const f=(bg,col,ep)=>tex(324,264,(q,a,h)=>{q.fillStyle=bg;q.fillRect(0,0,a,h);txt(q,String(day),a/2,ep?138:184,{s:ep?120:150,w:900,al:'center',col});if(ep)txt(q,'Finale',a/2,226,{s:76,w:800,al:'center',col,ls:-1});});
    const last=d===39;const b=mesh(rbox(CL.p-.05,CL.q-.05,.05,.02),new THREE.MeshStandardMaterial({color:'#6B6760',roughness:.8}),[0,0,0],o);const fm=Fc(CL.p-.06,CL.q-.06,10,()=>{},[0,0,.03],o);const A=f('#D8D3C7','#1B1A18',last),B=f(Y,'#111',last);fm.material.map=A;fm.material.transparent=false;T.push({o,fm,A,B,n,r,c});}
  return t=>{g.visible=t>3.6&&t<16.6;if(!g.visible)return;g.position.y=lerp(-4.6,0,E.out3(pr(t,4.9,5.6)));
    const q=cx(t);const yy=q[1];T.forEach(k=>{let on=0;if(k.n>=1&&k.n<=28){if(t>=11.28&&k.n===1)on=1;if(t>12.55){const row=(cell(0,0)[1]-yy)/CL.q;const idx=lerp(1,28.4,cl((t-12.58)/1.62));on=idx>=k.n?1:on;}if(k.n===28&&t>8.45)on=1;}
      const t0=k.n===28?8.45:k.n===1?11.28:12.58+(k.n-1)/27.4*1.62;const u=pr(t,t0,t0+.24);k.o.rotation.x=on?(1-E.out3(u))*-1.6:0;const m=on&&u>0?k.B:k.A;if(k.fm.material.map!==m){k.fm.material.map=m;k.fm.material.needsUpdate=true;}});};}

// ---------- 3. two months on the bill. One falls. ----------
export const CD={h:2.35,w:1.72,dx:1.0};
function cards(w){const g=new THREE.Group();g.position.x=X.cards;w.add(g);const mk=(x,l)=>{const p=new THREE.Group();p.position.set(x,0,0);g.add(p);p.add(board(CD.w,CD.h,.1,tex(860,1175,(c,a,h)=>{c.fillStyle=PAPER;c.fillRect(0,0,a,h);c.fillStyle='#1B1A18';c.fillRect(0,0,a,190);txt(c,l,a/2,132,{s:116,w:800,al:'center',col:INK});txt(c,'₹149',a/2,700,{s:318,w:900,al:'center',ls:-14});txt(c,'one month',a/2,870,{s:104,w:500,al:'center',col:'#55524B'});}),null));return p;};
  const a=mk(-CD.dx,'Month 1'),b=mk(CD.dx,'Month 2');
  return t=>{g.visible=t>12.4&&t<20.2;if(!g.visible)return;const u=pr(t,15.4,15.82);b.rotation.x=-Math.PI/2*.985*E.in2(u)-Math.abs(shake(t,15.82,20,8,.05))*-1;a.rotation.z=shake(t,15.82,24,8,.015);};}

// ---------- 4. the family password. The coin is the last dot. ----------
export const PW={y:1.55,p:.62,s:.55};export const dot=i=>[X.pw+(i-2.5)*PW.p,PW.y];
function pass(w){const g=new THREE.Group();g.position.x=X.pw;w.add(g);mesh(rbox(4.5,3.3,.2,.12),M.dark,[0,1.75,-.1],g);
  Fc(4.2,.62,360,(c,a)=>txt(c,'Family account',a/2,150,{s:150,w:800,al:'center',col:INK}),[0,2.92,.012],g);Fc(4.2,.36,360,(c,a)=>txt(c,'Password',54,92,{s:90,w:500,col:'#A8A59C'}),[0,2.22,.012],g);
  mesh(rbox(4.0,.82,.06,.1),std('#ECE8DF',{roughness:.8}),[0,PW.y,.0],g);
  Fc(4.2,.7,360,(c,a)=>{txt(c,'Last changed: college',a/2,130,{s:104,w:800,al:'center',col:INK});},[0,.66,.012],g);
  const D=[];for(let i=0;i<5;i++)D.push(mesh(new THREE.CylinderGeometry(.2,.2,.05,40),std('#1B1A18',{roughness:.5}),[(i-2.5)*PW.p,PW.y,.06],g));D.forEach(m=>m.rotation.x=Math.PI/2);
  return t=>{g.visible=t>15.6&&t<24;if(!g.visible)return;D.forEach((m,i)=>{const u=E.back(pr(t,17.65+i*.2,17.65+i*.2+.18));m.scale.setScalar(Math.max(.001,u));});g.position.x=X.pw+shake(t,18.92,40,7,.05);};}

// ---------- 5. the rack: ten holes, one coin = $1 billion ----------
export const RK={p:.9,y:1.42};export const hole=i=>[X.rack+(i%5-2)*RK.p,RK.y+(i<5?0:RK.p)];const rkT=i=>24.0+i*.115;
function rack(w){const g=new THREE.Group();g.position.x=X.rack;w.add(g);const W=5*RK.p+.16,H=2*RK.p+.16,y0=RK.y-RK.p/2-.08;const s=new THREE.Shape();s.moveTo(-W/2,0);s.lineTo(W/2,0);s.lineTo(W/2,H);s.lineTo(-W/2,H);s.closePath();for(let i=0;i<10;i++){const h=new THREE.Path();h.absarc((i%5-2)*RK.p,(i<5?0:RK.p)+RK.y-y0,.4,0,Math.PI*2,true);s.holes.push(h);}
  mesh(new THREE.ExtrudeGeometry(s,{depth:.08,bevelEnabled:true,bevelSize:.01,bevelThickness:.015,bevelSegments:2,curveSegments:48}),std('#45413B',{roughness:.5,metalness:.25}),[0,y0,.09],g);mesh(new THREE.BoxGeometry(W,H,.05),std('#0F0E0D',{roughness:.95}),[0,y0+H/2,-.16],g);
  mesh(rbox(W+.1,.84,.7,.05),M.darker,[0,.44,0],g);Fc(W-.1,.62,360,(c,a)=>txt(c,'Company behind the show',a/2+90,150,{s:100,w:800,al:'center',col:INK}),[0,.45,.356],g);
  const mt=ymat(),cs=[];for(let i=0;i<9;i++)cs.push(mesh(coinGeo(),mt,[0,0,0],g));
  return t=>{g.visible=t>20&&t<30.4;if(!g.visible)return;cs.forEach((m,i)=>{const u=pr(t,rkT(i)-.3,rkT(i));m.visible=u>0;const[x,y]=hole(i);m.position.set(x-X.rack,lerp(6.4,y,E.in2(u)),-.01);m.scale.setScalar(.93);});g.position.y=-Math.abs(shake(t,25.36,26,8,.03));};}

// ---------- 6. the ballot box: the coin doesn't fit ----------
export const BB={w:2.3,h:2.05};
function ballot(w){const g=new THREE.Group();g.position.x=X.bal;w.add(g);mesh(rbox(BB.w,BB.h,1.3,.06),std('#3A3733',{roughness:.5,metalness:.2}),[0,BB.h/2,-.1],g);mesh(new THREE.BoxGeometry(.5,.012,.1),new THREE.MeshBasicMaterial({color:'#050505'}),[0,BB.h+.004,.1],g);for(const e of[-1,1])mesh(rbox(.62,.03,.05,.01),M.metal,[0,BB.h+.012,.1+e*.08],g);
  const p=mesh(rbox(1.96,1.66,.05,.04),M.paper,[0,BB.h/2,.56],g);const f=Fc(1.9,1.6,400,()=>{},[0,BB.h/2,.59],g);let k=-1;const dr=n=>{if(n===k)return;k=n;redraw(f,(c,a)=>{txt(c,'Votes',a/2,180,{s:150,w:800,al:'center'});txt(c,n?'0':'?',a/2,570,{s:470,w:900,al:'center',ls:0});});};
  return t=>{g.visible=t>25.4&&t<33;if(!g.visible)return;dr(t>27.86?1:0);g.position.y=-Math.abs(shake(t,27.62,24,8,.04));f.scale.setScalar(1+shake(t,27.86,22,8,.05));};}

// ---------- 7. nani has the remote ----------
export const RM={z:1.35,y:.62};
function telly(w){const g=new THREE.Group();g.position.x=X.tv;w.add(g);mesh(rbox(4.1,2.5,.18,.07),M.darker,[0,2.35,-.5],g);mesh(rbox(.5,.9,.2,.03),M.darker,[0,.75,-.6],g);mesh(rbox(2.2,.12,.9,.04),M.darker,[0,.3,-.55],g);
  const A=(c,a,h)=>{c.fillStyle='#22262E';c.fillRect(0,0,a,h);txt(c,'Harry Potter',a/2,h/2+10,{s:225,w:900,al:'center',col:INK});txt(c,'Episode 3',a/2,h/2+170,{s:110,w:500,al:'center',col:'#C9C4B8'});},B=(c,a,h)=>{c.fillStyle='#B4473C';c.fillRect(0,0,a,h);txt(c,'Nani’s serial',a/2,h/2+10,{s:225,w:900,al:'center',col:'#FFF6E6'});txt(c,'Episode 4,216',a/2,h/2+170,{s:110,w:500,al:'center',col:'#FFE4D6'});};
  const s=Fc(3.86,2.26,400,A,[0,2.35,-.4],g,.75);let k=0;
  const r=new THREE.Group();r.position.set(0,.36,RM.z);r.rotation.x=-.92;g.add(r);mesh(rbox(1.0,1.9,.2,.09),std('#4A4640',{roughness:.5,metalness:.2}),[0,.1,0],r);mesh(new THREE.CylinderGeometry(.44,.44,.05,40),std('#A5A29A',{roughness:.5}),[0,.5,.11],r).rotation.x=Math.PI/2;for(let i=0;i<9;i++)mesh(new THREE.CylinderGeometry(.09,.09,.05,20),std('#D8D3C7',{roughness:.6}),[(i%3-1)*.28,-.12-Math.floor(i/3)*.25,.11],r).rotation.x=Math.PI/2;
  return t=>{g.visible=t>27.6&&t<36;if(!g.visible)return;const n=t>30.66?1:0;if(n!==k){k=n;redraw(s,n?B:A);}const gl=pr(t,30.66,30.8);s.scale.y=n?Math.max(.03,E.out3(gl)):1;r.position.y=.36-Math.max(0,shake(t,30.6,20,9,.06));};}

// ---------- 8. the filing, in its own words. The coin draws the highlight. ----------
export const DC={w:4.6,h:3.9,y:.1,x0:-2.0,l:[2.02,.54]};
function filing(w){const g=new THREE.Group();g.position.x=X.doc;w.add(g);const b=board(DC.w,DC.h,.07,tex(1840,1560,(c,a,h)=>{c.fillStyle='#F1EDE4';c.fillRect(0,0,a,h);}),null);b.position.y=DC.y;g.add(b);
  const mk=(y)=>mesh(new THREE.PlaneGeometry(1,1),flatY(),[0,y,.05],g,{cast:false});const h1=mk(DC.y+2.10),h2=mk(DC.y+.58);
  const px=400,yy=v=>(DC.h-v)*px;Fc(DC.w,DC.h,px,(c,a)=>{txt(c,'EXCERPT · COMPANY FILING, 27 NOV 2026',a/2,130,{mono:1,s:46,al:'center',col:'#6B675E',ls:3});c.fillStyle='#111';c.fillRect(90,175,a-180,6);const L=['These investors agreed','not to sell or transfer','such shares for 180 days,','until April 4, 2027.'];[2.76,2.0,1.24,.48].forEach((v,i)=>txt(c,L[i],100,yy(v),{s:148,w:i%2?900:500,ls:-5}));},[0,DC.y+DC.h/2,.062],g);
  return t=>{g.visible=t>29.8&&t<39;if(!g.visible)return;const x=cx(t)[0]-X.doc;const q=(m,a,z,L)=>{const v=t<a?0:t>z?L:cl(x-DC.x0+.02,0,L);m.visible=v>.01;m.scale.set(Math.max(v,.001),.46,1);m.position.x=DC.x0-.05+v/2;};q(h1,32.28,32.98,3.78);q(h2,33.3,34.05,3.42);};}

// ---------- 9. the lift: the price, to scale from zero ----------
export const LF={u:.255,b:.34,x:.55};const drop=t=>{const u=pr(t,37.32,37.86);return u<=0?12:lerp(12,8.77,E.in2(u))+(u>=1?Math.abs(shake(t,37.86,16,7,.5)):0);};export const liftY=t=>LF.b+drop(t)*LF.u;
function lift(w){const g=new THREE.Group();g.position.x=X.lift;w.add(g);for(const e of[-1,1])mesh(rbox(.1,3.75,.12,.02),M.metal,[LF.x+e*1.5,1.87,-.1],g);mesh(rbox(3.3,.14,.5,.03),M.darker,[LF.x,.07,-.05],g);mesh(rbox(3.3,.12,.3,.03),M.darker,[LF.x,3.8,-.1],g);
  for(const v of[0,4,8,12]){mesh(rbox(.34,.03,.05,.01),M.metal,[LF.x-1.72,LF.b+v*LF.u,0],g);Fc(.9,.36,360,(c,a)=>txt(c,'$'+v,a-10,100,{s:100,w:800,al:'right',col:'#C9C4B8'}),[LF.x-2.42,LF.b+v*LF.u,.02],g);}
  const p=new THREE.Group();p.position.x=LF.x;g.add(p);mesh(rbox(2.8,.14,.7,.03),std('#8F8B82',{roughness:.35,metalness:.6}),[0,-.07,.05],p);mesh(rbox(2.2,.82,.06,.04),M.paper,[0,-.62,.34],p);const f=Fc(2.1,.76,400,()=>{},[0,-.62,.376],p);let k='';
  const gh=mesh(rbox(2.9,.02,.03,.005),std('#A8A59C',{roughness:.6}),[LF.x,LF.b+12*LF.u,.1],g,{cast:false});
  return t=>{g.visible=t>33.4&&t<41.4;if(!g.visible)return;p.position.y=liftY(t);const s='$'+(t<37.32?12:t>37.86?8.77:drop(t)).toFixed(2);if(s!==k){k=s;redraw(f,(c,a)=>txt(c,s,a/2,236,{s:250,w:900,al:'center',ls:-10}));}gh.visible=t>37.4;};}

// ---------- 10. stuck ----------
function cage(w){const g=new THREE.Group();w.add(g);const r=1.0,h=2.1;for(let i=0;i<16;i++){const a=i/16*Math.PI*2+.196;mesh(new THREE.CylinderGeometry(.032,.032,h,12),M.metal,[Math.cos(a)*r,h/2,Math.sin(a)*r],g);}for(const y of[.04,h*.5,h])mesh(new THREE.TorusGeometry(r,.045,12,64),M.metal,[0,y,0],g).rotation.x=Math.PI/2;for(let i=0;i<8;i++){const a=i/8*Math.PI,m=mesh(new THREE.TorusGeometry(r,.03,10,40,Math.PI),M.metal,[0,h,0],g);m.rotation.y=a;}mesh(new THREE.TorusGeometry(.16,.04,12,30),M.metal,[0,h+r+.14,0],g);
  return t=>{g.visible=t>40.92&&t<44.4;if(!g.visible)return;const u=pr(t,41.0,41.36),o=pr(t,42.26,42.6);g.position.set(X.cage,lerp(lerp(6.2,0,E.in2(u)),6.5,E.in2(o))+Math.abs(shake(t,41.36,22,8,.09)),.6);g.rotation.z=shake(t,41.36,20,7,.03)+(t<41?Math.sin(t*3)*.02:0)+(t>41.6&&t<42.2?Math.sin(t*50)*.008:0);};}

// the money he brought: a heap on the floor, ringed by the cage when it lands
function heap(w){const g=new THREE.Group();g.position.set(X.cage,0,.6);w.add(g);const geo=coinGeo();geo.rotateX(Math.PI/2);const n=54,im=new THREE.InstancedMesh(geo,ymat(.16),n),d=new THREE.Object3D();im.castShadow=im.receiveShadow=true;im.frustumCulled=false;g.add(im);
  for(let i=0;i<n;i++){const back=i<34,l=back?Math.floor(i/6):(i-34)%2,k=back?i%6:0;if(back){const a=Math.PI*(1.02+.96*(k+.5*(l%2))/6);d.position.set(Math.cos(a)*(.56-.02*l),.06+l*.112,Math.sin(a)*(.52-.02*l));}else{const e=i%2?1:-1;d.position.set(e*(.52+rnd(i)*.06),.06+Math.floor((i-34)/2)*.105,-.06+(rnd(i+5)-.5)*.1);}d.rotation.set((rnd(i)-.5)*.1,i,(rnd(i+2)-.5)*.1);d.scale.setScalar(.78);d.updateMatrix();im.setMatrixAt(i,d.matrix);}
  return t=>{g.visible=t>36.8&&t<45;if(!g.visible)return;g.position.y=-Math.abs(shake(t,41.36,24,9,.03));};}

// ---------- 11. sign here ----------
export const FM={y:.98};
function form(w){const g=new THREE.Group();g.position.x=X.form;w.add(g);const b=board(3.2,3.7,.09,tex(1280,1480,(c,a,h)=>{c.fillStyle='#F1EDE4';c.fillRect(0,0,a,h);txt(c,'Sign up',a/2,320,{s:230,w:900,al:'center'});c.fillStyle='#CBC5B7';for(let i=0;i<7;i++)c.fillRect(130,430+i*70,a-260-(i%3)*170,22);c.fillStyle='#111';c.fillRect(130,1240,a-260,8);txt(c,'Sign here',130,1350,{s:92,w:800,col:'#55524B'});}),null);b.position.y=.05;g.add(b);mesh(rbox(1.0,.3,.24,.06),M.metal,[0,3.72,0],g);
  return t=>{g.visible=t>40.6&&t<47;if(!g.visible)return;g.rotation.z=shake(t,43.1,18,7,.02);};}

// ---------- 12. the question. The coin is its dot. ----------
function qmark(w){const g=new THREE.Group();g.position.x=X.q;w.add(g);const m=std('#ECE8DF',{roughness:.6});class C extends THREE.Curve{getPoint(u){if(u<.72){const a=lerp(Math.PI*1.02,-Math.PI*.42,u/.72);return new THREE.Vector3(Math.cos(a)*.82,2.72+Math.sin(a)*.82,0);}const k=(u-.72)/.28,a=-Math.PI*.42,p=[Math.cos(a)*.82,2.72+Math.sin(a)*.82];const c=[0,1.78];const e=[0,1.14];const x=(1-k)*(1-k)*p[0]+2*k*(1-k)*c[0]+k*k*e[0],y=(1-k)*(1-k)*p[1]+2*k*(1-k)*c[1]+k*k*e[1];return new THREE.Vector3(x,y,0);}}
  const cv=new C();mesh(new THREE.TubeGeometry(cv,140,.2,20,false),m,null,g);for(const u of[0,1]){const p=cv.getPoint(u);mesh(new THREE.SphereGeometry(.2,24,18),m,[p.x,p.y,p.z],g);}
  return t=>{g.visible=t>43.4&&t<49.4;if(!g.visible)return;const u=pr(t,44.5,44.98);g.position.y=lerp(5.5,.02,E.in2(u))+Math.abs(shake(t,44.98,18,8,.1));g.rotation.z=shake(t,46.95,10,3,.06);};}

// ---------- 13. three things you signed ----------
export const TH={x:[-1.72,0,1.72],step:.42,z:.92};
function three(w){const g=new THREE.Group();g.position.x=X.three;w.add(g);const L=[['Tax-saving','fund'],['Broadband','plan'],['Gym','']],T0=[48.1,49.35,50.45];const tags=[];
  TH.x.forEach((x,i)=>{mesh(rbox(1.6,1.75,.9,.05),M.dark,[x,.875,0],g);mesh(rbox(1.3,TH.step,.8,.04),M.darker,[x,TH.step/2,.86],g);
    Fc(1.56,.8,420,(c,a)=>{if(L[i][1]){txt(c,L[i][0],a/2,150,{s:104,w:900,al:'center',col:INK});txt(c,L[i][1],a/2,275,{s:104,w:900,al:'center',col:INK});}else txt(c,L[i][0],a/2,235,{s:190,w:900,al:'center',col:INK});},[x,1.36,.456],g);
    const o=new THREE.Group();o.position.set(x,1.75,0);g.add(o);
    if(i===0){for(let k=0;k<3;k++)mesh(rbox(.95,.1,.62,.03),std(['#D8D3C7','#8A857A','#ECE8DF'][k]),[(k-1)*.05,.06+k*.11,0],o).rotation.y=(k-1)*.14;}
    if(i===1){mesh(rbox(1.0,.2,.55,.05),std('#ECE8DF'),[0,.12,0],o);for(const e of[-1,1])mesh(new THREE.CylinderGeometry(.03,.035,.72,12),M.darker,[e*.38,.5,-.15],o).rotation.z=-e*.14;for(let k=0;k<4;k++)mesh(new THREE.SphereGeometry(.024,10,8),std('#8BD18B',{emissive:'#6BC46B',emissiveIntensity:.6}),[-.24+k*.16,.12,.28],o);}
    if(i===2){const b=mesh(new THREE.CylinderGeometry(.05,.05,1.3,16),M.metal,[0,.32,0],o);b.rotation.z=Math.PI/2;for(const e of[-1,1])for(const[k,r]of[[.38,.32],[.5,.25]]){const d=mesh(new THREE.CylinderGeometry(r,r,.11,36),std('#55514A',{roughness:.45,metalness:.5}),[e*k,.32,0],o);d.rotation.z=Math.PI/2;}}
    const tg=new THREE.Group();tg.position.set(x,2.98,.5);g.add(tg);const bd=board(1.45,.5,.04,tex(870,300,(c,a,h)=>{c.fillStyle=PAPER;c.fillRect(0,0,a,h);txt(c,'Exit date?',a/2,200,{s:150,w:900,al:'center'});}),null);bd.position.y=-.25;tg.add(bd);tags.push([tg,T0[i]]);});
  return t=>{g.visible=t>45.2&&t<54;if(!g.visible)return;tags.forEach(([o,a])=>{const u=E.back(pr(t,a,a+.3));o.visible=u>.02;o.scale.set(1,Math.max(.02,u),1);o.rotation.z=shake(t,a+.2,9,3,.08);});};}

// ---------- 14. the gym year ----------
export const GY={p:.375,x0:-2.06,top:2.42};export const gx=i=>X.gym+GY.x0+i*GY.p;
function gym(w){const g=new THREE.Group();g.position.x=X.gym;w.add(g);mesh(rbox(4.76,2.3,.16,.05),M.dark,[0,GY.top-1.15,-.1],g);for(const k of[-1,1])mesh(rbox(.14,.3,.7,.03),M.darker,[k*1.9,.13,-.1],g);
  Fc(4.6,.36,400,(c,a)=>{'JFMAMJJASOND'.split('').forEach((s,i)=>txt(c,s,(2.3+GY.x0+i*GY.p)*400,104,{s:92,w:800,al:'center',col:'#C9C4B8',ls:0}));},[0,GY.top-.3,-.015],g);
  const lab=(s,y)=>Fc(4.6,.34,400,(c)=>txt(c,s,(2.3+GY.x0-.15)*400,96,{s:88,w:800,col:INK}),[0,y,-.015],g);lab('You go',1.72);lab('They keep your money',.86);
  const mk=(y,m)=>[...Array(12)].map((_,i)=>{const o=mesh(rbox(GY.p-.05,.3,.05,.02),std('#24221F',{roughness:.8}),[GY.x0+i*GY.p,y,.0],g);const f=mesh(rbox(GY.p-.05,.3,.06,.02),m,[GY.x0+i*GY.p,y,.012],g);return f;});const A=mk(1.38,std('#ECE8DF',{roughness:.7})),B=mk(.5,ymat(.3));
  return t=>{g.visible=t>48.8&&t<57;if(!g.visible)return;const x=cx(t)[0];A.forEach((m,i)=>{const on=i<2&&t>51.7&&(t>52.4||x>=gx(i)-.03);m.visible=on;});B.forEach((m,i)=>{m.visible=t>53.0&&(t>54.25||x>=gx(i)-.05);});};}

export function buildSets(w){const u=[doors(w,X.d1,0),calendar(w),cards(w),pass(w),rack(w),ballot(w),telly(w),filing(w),lift(w),cage(w),heap(w),form(w),qmark(w),three(w),gym(w),doors(w,X.d2,1)];return t=>{u.forEach(f=>f(t));return{bulb:0};};}
