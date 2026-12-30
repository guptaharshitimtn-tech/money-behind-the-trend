// The world: every prop the coin meets, laid out along one floor. Each set has an x origin and an update(t).
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import opentype from 'opentype.js';
import {Y,INK,MID,DIM,PAPER,cl,lerp,pr,E,rnd,tex,txt} from './lib.js';
export const X={kg:0,die:6.4,md:12.9,rk:19.6,bn:26.2,pg:32.8,sx:39.4,sw:46.0,pd:52.6,bk:59.0,end:65.5};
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


const smooth=pts=>{const c=new THREE.CatmullRomCurve3(pts.map(([r,y])=>new THREE.Vector3(r,y,0)),false,'centripetal');return c.getPoints(pts.length*9).map(v=>new THREE.Vector2(Math.max(0,v.x),v.y));};
const lathe=(pts,m,p,g)=>mesh(new THREE.LatheGeometry(smooth(pts),72),m,p,g);
const pawnGeo=h=>{const L=[[0,0],[.34,0],[.36,.04],[.35,.1],[.28,.15],[.24,.2],[.16,.38],[.12,.56],[.12,.6],[.21,.635],[.21,.665],[.11,.695]];for(let i=1;i<=9;i++){const t=lerp(2.55,0,i/9);L.push([Math.sin(t)*.165,.835+Math.cos(t)*.165]);}return L.map(([r,y])=>[r*h,y*h]);};
const cream=()=>std('#E4DFD3',{roughness:.45}),black=()=>std('#3B3733',{roughness:.35,metalness:.25});

// ---------- 1. the king falls, the coin lands on the pawn ----------
export const KG={top:.42,x:.42,h:2.4,px:1.55,ph:1.5};
function king(w){const g=new THREE.Group();g.position.x=X.kg;w.add(g);mesh(rbox(4.9,KG.top-.02,2.7,.04),M.darker,[0,(KG.top-.02)/2,0],g);
  const A=std('#D8D3C7',{roughness:.6}),B=std('#3E3A35',{roughness:.55});for(let i=0;i<8;i++)for(let j=0;j<4;j++)mesh(new THREE.BoxGeometry(.59,.03,.62),(i+j)%2?A:B,[(i-3.5)*.6,KG.top-.015,(j-1.5)*.64],g,{cast:false});
  Fc(4.7,.36,400,(c,a)=>{txt(c,'Carlsen',60,108,{s:112,w:900,col:INK});txt(c,'Pranav',a-60,108,{s:112,w:900,col:INK,al:'right'});},[0,.2,1.356],g,.3);
  const o=new THREE.Group();o.position.set(KG.x-.5,KG.top,.1);o.rotation.y=.5;g.add(o);const r=new THREE.Group();o.add(r);
  const bk=black();lathe([[0,0],[.5,0],[.53,.07],[.5,.18],[.38,.27],[.31,.4],[.21,.8],[.17,1.2],[.17,1.33],[.33,1.39],[.33,1.45],[.2,1.5],[.23,1.62],[.34,1.94],[.32,2.0],[.12,2.08],[0,2.1]],bk,[.5,0,0],r);
  mesh(rbox(.1,.36,.1,.02),bk,[.5,2.22,0],r);mesh(rbox(.27,.1,.1,.02),bk,[.5,2.25,0],r);
  lathe(pawnGeo(KG.ph),cream(),[KG.px,KG.top,.1],g);
  return t=>{g.visible=t<5;if(!g.visible)return;const u=pr(t,.12,.92);r.rotation.z=1.69*E.in2(u)-Math.abs(shake(t,.92,15,5.5,.16));};}

// ---------- 2. "random": a die. The money flattens it. ----------
export const DI={s:1.7};export const dieH=t=>{const u=pr(t,6.05,6.15);return DI.s*(lerp(1,.17,u)+(u>=1?Math.abs(shake(t,6.15,26,8,.10)):0));};
function die(w){const g=new THREE.Group();g.position.set(X.die,0,.1);w.add(g);const s=DI.s,d=new THREE.Group();g.add(d);const b=new THREE.Group();d.add(b);mesh(rbox(s,s,s,.2),std('#E4DFD3',{roughness:.5}),null,b);
  const P={5:[[-1,-1],[1,1],[-1,1],[1,-1],[0,0]],3:[[-1,1],[0,0],[1,-1]],1:[[0,0]],6:[[-1,-1],[-1,0],[-1,1],[1,-1],[1,0],[1,1]],2:[[-1,1],[1,-1]],4:[[-1,-1],[1,1],[-1,1],[1,-1]]},dk=std('#1B1A18',{roughness:.5});
  const pip=(n,rx,ry)=>{const f=new THREE.Group();f.rotation.set(rx,ry,0);b.add(f);P[n].forEach(([x,y])=>{const m=mesh(new THREE.CylinderGeometry(.155,.155,.02,32),dk,[x*.45,y*.45,s/2],f,{cast:false});m.rotation.x=Math.PI/2;});};
  const H=Math.PI/2;pip(5,0,0);pip(2,0,2*H);pip(3,0,H);pip(4,0,-H);pip(1,-H,0);pip(6,H,0);
  return t=>{g.visible=t>1.6&&t<9;if(!g.visible)return;const u=pr(t,2.75,3.45);const k=1-E.out2(u);b.rotation.set(k*4.4,.0,-k*6.2);const hh=dieH(t);
    d.position.set(-k*1.0,lerp(5.4,s/2,E.bounce(u))+Math.sin(Math.min(1,u)*Math.PI)*.25,0);if(t>4){d.position.y=hh/2;}d.scale.set(1+(1-hh/s)*.28,hh/s,1+(1-hh/s)*.12);d.rotation.y=.22+shake(t,3.45,14,5,.06);};}

// ---------- 3. the medal. The coin is the medal. ----------
export const MD={y:1.93,s:1.42};
function medal(w){const g=new THREE.Group();g.position.x=X.md;w.add(g);mesh(rbox(4.5,3.72,.2,.1),M.dark,[0,1.88,-.25],g);
  const rb=[std('#ECE8DF',{roughness:.8}),std('#77736A',{roughness:.8})];for(const e of[-1,1]){const q=new THREE.Group();q.position.set(e*.0,MD.y+.62,.02+e*.03);q.rotation.z=-e*.42;g.add(q);mesh(rbox(.5,1.45,.05,.02),rb[0],[0,.6,0],q);mesh(rbox(.16,1.45,.056,.02),rb[1],[0,.6,.004],q);}
  mesh(new THREE.TorusGeometry(.13,.035,12,32),M.metal,[0,MD.y+.66,.12],g);
  const fl=new THREE.Group();fl.position.set(0,.62,.0);g.add(fl);const L=['Age 20, Chennai','World Rapid champion','10 points v 9½'],mk=s=>tex(1640,340,(c,a,h)=>{c.fillStyle=PAPER;c.fillRect(0,0,a,h);let z=190;txt(c,s,a/2,232,{s:s.length>16?142:180,w:900,al:'center'});});
  const T=L.map(mk);mesh(rbox(4.14,.9,.08,.04),M.paper,[0,0,0],fl);const f=face(4.1,.85,T[0],[0,0,.046],fl);const at0=[7.95,9.85,11.55];
  return t=>{g.visible=t>4.6&&t<16;if(!g.visible)return;let k=0;at0.forEach((a,i)=>{if(t>=a)k=i;});let r=0;for(let i=0;i<3;i++){const a=at0[i]-.16,u=pr(t,a,a+.44);if(u>0&&u<1){r=u<.5?E.in2(u*2)*1.57:-(1-E.out3(u*2-1))*1.57;k=u<.5?Math.max(0,i-1):i;}}
    fl.visible=t>7.95-.16+.22;fl.rotation.x=r;if(f.material.map!==T[k]){f.material.map=T[k];f.material.needsUpdate=true;}g.rotation.z=shake(t,6.98,16,6,.012);};}

// ---------- 4. two prize racks. One coin = 10 lakh. ----------
export const RK={x:1.12,p:.45,y:1.08,s:.46};export const slot=(c,i)=>[X.rk+(c?RK.x:-RK.x),RK.y+i*RK.p];
const T1=i=>13.3+i*.12,T2=i=>16.5+i*.24;
function racks(w){const g=new THREE.Group();g.position.x=X.rk;w.add(g);const mt=ymat(),all=[];
  [0,1].forEach(k=>{const x=k?RK.x:-RK.x,W=1.0,H=7*RK.p+.14,y0=RK.y-RK.p/2-.07;const s=new THREE.Shape();s.moveTo(-W/2,0);s.lineTo(W/2,0);s.lineTo(W/2,H);s.lineTo(-W/2,H);s.closePath();for(let i=0;i<7;i++){const h=new THREE.Path();h.absarc(0,RK.y-y0+i*RK.p,.2,0,Math.PI*2,true);s.holes.push(h);}
    mesh(new THREE.ExtrudeGeometry(s,{depth:.06,bevelEnabled:true,bevelSize:.01,bevelThickness:.012,bevelSegments:2,curveSegments:40}),std('#4A4640',{roughness:.5,metalness:.25}),[x,y0,.06],g);mesh(new THREE.BoxGeometry(W,H,.04),std('#0F0E0D',{roughness:.95}),[x,y0+H/2,-.12],g);
    mesh(rbox(2.08,.8,.7,.04),M.darker,[x,.4,.1],g);Fc(2.0,.74,420,(c,a)=>{txt(c,k?'Carlsen':'Pranav',a/2,146,{s:134,w:900,al:'center',col:INK});txt(c,k?'2nd prize, reported':'1st prize',a/2,248,{s:76,w:500,al:'center',col:'#C9C4B8'});},[x,.41,.456],g);
    for(let i=0;i<(k?4:6);i++)all.push([k,i,mesh(coinGeo(),mt,[0,0,0],g)]);});
  // Pranav's seventh coin takes the slot once the travelling coin moves on
  const last=mesh(coinGeo(),mt,[-RK.x,RK.y+6*RK.p,0],g);last.scale.setScalar(RK.s);
  return t=>{g.visible=t>11&&t<22.4;if(!g.visible)return;last.visible=t>14.62;all.forEach(([k,i,m])=>{const a=k?T2(i):T1(i),u=pr(t,a-.3,a);const y=RK.y+i*RK.p;let v=lerp(6.2,y,E.in2(u));m.visible=u>0;if(k){const d=pr(t,18.86+i*.09,19.3+i*.09);v-=E.in2(d)*(y+.4);if(d>=1)m.visible=false;}m.position.set(k?RK.x:-RK.x,v,0);m.scale.setScalar(RK.s);});};}

// ---------- 5. six players, one score ----------
export const BN={h:1.2,p:.76,ph:1.35};export const head=i=>[X.bn+(i-2.5)*BN.p,BN.h+BN.ph];
function bench(w){const g=new THREE.Group();g.position.x=X.bn;w.add(g);mesh(rbox(4.75,BN.h,1.2,.05),M.dark,[0,BN.h/2,0],g);
  Fc(4.6,1.1,400,(c,a)=>{txt(c,'Carlsen',56,112,{s:84,w:900,col:INK});txt(c,'and five others',390,112,{s:84,w:500,col:'#A8A59C'});txt(c,'9½ points each',56,330,{s:200,w:900,col:INK});},[0,BN.h/2,.606],g,.25);
  const ps=[];for(let i=0;i<6;i++){const m=lathe(pawnGeo(BN.ph),i?std('#9A958A',{roughness:.5}):cream(),[(i-2.5)*BN.p,BN.h,.12],g);m.scale.set(.8,1,.8);ps.push(m);}
  return t=>{g.visible=t>18.4&&t<25;if(!g.visible)return;ps.forEach((m,i)=>{const h=hopT(i);m.scale.y=1-Math.max(0,shake(t,h,20,9,.07));});};}
export const hopT=i=>20.55+i*.27;

// ---------- 6. FIDE's rule, its own words. The coin draws the highlight. ----------
export const PG={w:4.6,h:3.95,y:.08,x0:-2.02};export const ly=i=>PG.y+[2.86,2.22,1.58,.94,.30][i]+.1;
function page(w){const g=new THREE.Group();g.position.x=X.pg;w.add(g);const b=board(PG.w,PG.h,.07,tex(1840,1580,(c,a,h)=>{c.fillStyle='#F1EDE4';c.fillRect(0,0,a,h);}),null);b.position.y=PG.y;g.add(b);
  const mk=y=>mesh(new THREE.PlaneGeometry(1,1),flatY(),[0,y,.05],g,{cast:false});const hs=mk(ly(4)),hd=mk(ly(2));
  Fc(PG.w,PG.h,400,(c,a)=>{txt(c,'FIDE REGULATIONS 2026, RULE 4.4.2',a/2,120,{mono:1,s:50,al:'center',col:'#6B675E',ls:4});c.fillStyle='#111';c.fillRect(90,165,a-180,6);['In the Rapid tournament,','all prize money is','divided equally among','all players with','the same score.'].forEach((s,i)=>txt(c,s,(PG.w/2+PG.x0)*400,(PG.h+PG.y-ly(i))*400+50,{s:146,w:i===2||i===4?900:500,ls:-4}));},[0,PG.y+PG.h/2,.062],g);
  return t=>{g.visible=t>20.8&&t<28.4;if(!g.visible)return;const x=cx(t)[0]-X.pg;const q=(m,a,z,L)=>{const v=t<a?0:t>z?L:cl(x-PG.x0+.02,0,L);m.visible=v>.01;m.scale.set(Math.max(v,.001),.5,1);m.position.x=PG.x0-.06+v/2;};q(hs,24.26,24.82,HLW.s);q(hd,25.05,25.62,HLW.d);};}
export const HLW={s:2.86,d:2.78};

// ---------- 7. the split: six equal shares of 2.9 coins ----------
export const SX={p:.76,s:.72,y:1.2};export const sxx=i=>X.sx+(i-2.5)*SX.p;
function cutCoin(f){const s=new THREE.Shape(),a=Math.asin(f);s.absarc(0,0,CR,Math.PI-a,a,false);s.closePath();const q=new THREE.ExtrudeGeometry(s,{depth:CT,bevelEnabled:false,curveSegments:60});q.translate(0,0,-CT/2);return q;}
function six(w){const g=new THREE.Group();g.position.x=X.sx;w.add(g);const mt=ymat(),q=CR*SX.s*2+.02;mesh(rbox(4.75,1.2,.9,.05),M.darker,[0,.6,-.1],g);mesh(rbox(4.75,2.1,.08,.04),M.dark,[0,2.2,-.22],g);
  Fc(4.7,.8,400,(c)=>{['2nd','3rd','4th','5th','6th','7th'].forEach((s,i)=>{txt(c,s,(2.35+(i-2.5)*SX.p)*400,130,{s:132,w:900,al:'center',col:i===0||i===5?INK:'#8A867D'});if(!i)txt(c,'Carlsen',(2.35-2.5*SX.p)*400,215,{s:72,w:800,al:'center',col:INK,ls:-1});});},[0,.78,.356],g,.25);
  const cs=[];const cg=cutCoin(.62);for(let i=0;i<6;i++)for(let k=0;k<3;k++){const m=mesh(k===2?cg:coinGeo(),mt,[(i-2.5)*SX.p,0,0],g);m.scale.setScalar(SX.s);cs.push([m,i,k,.1+1.1+CR*SX.s+k*q]);}
  return t=>{g.visible=t>24&&t<32.6;if(!g.visible)return;cs.forEach(([m,i,k,y])=>{const a=26.3+k*.42+i*.05,u=pr(t,a-.32,a);m.visible=u>0;m.position.y=lerp(6,y,E.in2(u))+Math.abs(shake(t,a,22,9,.03));});};}

// ---------- 8. half a point against 41 lakh ----------
export const SW={y:1.05,L:2.35,s:.58,p:.5};const tilt=t=>lerp(lerp(0,.17,E.back(pr(t,30.5,30.8))),-.17,E.back(pr(t,31.95,32.25)));
export const swCoin=(t,i)=>{const a=tilt(t),x=.12+i*SW.p,y=.09+CR*SW.s;return[X.sw+x*Math.cos(a)-y*Math.sin(a),SW.y+x*Math.sin(a)+y*Math.cos(a),a];};
function seesaw(w){const g=new THREE.Group();g.position.x=X.sw;w.add(g);const s=new THREE.Shape();s.moveTo(-.8,0);s.lineTo(.8,0);s.lineTo(.08,SW.y-.06);s.lineTo(-.08,SW.y-.06);s.closePath();mesh(new THREE.ExtrudeGeometry(s,{depth:.8,bevelEnabled:false}),M.darker,[0,0,-.4],g);
  const p=new THREE.Group();p.position.y=SW.y;g.add(p);mesh(rbox(SW.L*2,.16,.9,.04),M.brass,[0,0,0],p);
  const b=new THREE.Group();g.add(b);mesh(rbox(1.5,1.5,.8,.08),std('#ECE8DF',{roughness:.6}),[0,.75,0],b);Fc(1.4,1.4,400,(c,a)=>{txt(c,'½',a/2,330,{s:340,w:900,al:'center'});txt(c,'point',a/2,480,{s:120,w:800,al:'center'});},[0,.75,.406],b);
  const mt=ymat(),cs=[];for(let i=0;i<3;i++){const m=mesh(coinGeo(),mt,[0,0,0],p);m.scale.setScalar(SW.s);cs.push(m);}
  const cap=new THREE.Shape(),ca=Math.asin(.62);cap.absarc(0,0,CR,ca,Math.PI-ca,false);cap.closePath();const cq=new THREE.ExtrudeGeometry(cap,{depth:CT,bevelEnabled:false,curveSegments:30});cq.translate(0,-.62*CR,-CT/2);const sl=mesh(cq,mt,[0,0,0],p);sl.scale.setScalar(SW.s);
  return t=>{g.visible=t>28.4&&t<35;if(!g.visible)return;const a=tilt(t);p.rotation.z=a;const u=pr(t,30.17,30.5),bx=-1.5;let x=bx*Math.cos(a)-.08*Math.sin(a),y=SW.y+bx*Math.sin(a)+.08*Math.cos(a),r=a;y+=lerp(5,0,E.in2(u));const f=pr(t,32.0,32.62);y+=Math.sin(f*Math.PI)*.75;b.visible=u>0;b.position.set(x,y,0);b.rotation.z=r+Math.sin(f*Math.PI)*.12;
    {const v=pr(t,32.1,32.4);sl.visible=v>0;sl.position.set(2.1,.085+lerp(3.5,0,E.in2(v)),0);}
    cs.forEach((m,i)=>{const T=31.42+i*.16,v=pr(t,T-.3,T);m.visible=v>0;m.position.set(.12+i*SW.p,.09+CR*SW.s+lerp(4.5,0,E.in2(v)),0);});};}

// ---------- 9. the podium: the second step seats one ----------
export const PD={x:-1.5,h:1.45};
function podium(w){const g=new THREE.Group();g.position.x=X.pd;w.add(g);[[0,2.05,'1'],[PD.x,PD.h,'2'],[1.5,1.0,'3']].forEach(([x,h,s],i)=>{mesh(rbox(1.48,h,1.2,.05),i===1?std('#ECE8DF',{roughness:.65}):M.dark,[x,h/2,0],g);Fc(1.3,.96,400,(c,a)=>txt(c,s,a/2,340,{s:380,w:900,al:'center',col:i===1?'#111':'#8A867D',ls:0}),[x,h-.52,.606],g);});
  const tg=new THREE.Group();g.add(tg);tg.add(board(1.36,.5,.05,tex(816,300,(c,a,h)=>{c.fillStyle='#1B1A18';c.fillRect(0,0,a,h);txt(c,'Seats: 1',a/2,200,{s:166,w:900,al:'center',col:INK});}),null));
  return t=>{g.visible=t>31.4&&t<38.4;if(!g.visible)return;const u=pr(t,34.98,35.3);tg.visible=u>0;tg.position.set(PD.x,.02,.76);tg.rotation.x=1.5*(1-E.back(u));};}

// ---------- 10. the bank. The coin is the clock over its door. ----------
export const BK={y:3.02};
function bank(w){const g=new THREE.Group();g.position.x=X.bk;w.add(g);const st=std('#CFC9BC',{roughness:.75}),dk=std('#24221F',{roughness:.7});mesh(rbox(4.7,.2,1.6,.03),st,[0,.1,0],g);mesh(rbox(4.4,.16,1.3,.03),st,[0,.28,0],g);mesh(rbox(3.9,1.7,.6,.02),dk,[0,1.2,-.3],g);
  for(const x of[-1.75,-1.0,1.0,1.75]){mesh(new THREE.CylinderGeometry(.16,.19,1.5,28),st,[x,1.13,.3],g);mesh(rbox(.46,.1,.46,.02),st,[x,.41,.3],g);mesh(rbox(.46,.1,.46,.02),st,[x,1.9,.3],g);}
  const dr=mesh(rbox(1.1,1.42,.08,.03),new THREE.MeshStandardMaterial({color:'#5A554C',emissive:'#FFE6B0',emissiveIntensity:0,roughness:.7}),[0,1.07,.05],g);
  mesh(rbox(4.4,.5,1.1,.03),st,[0,2.19,0],g);Fc(4.2,.46,400,(c,a)=>txt(c,'Pranav’s bank',a/2,140,{s:140,w:900,al:'center'}),[0,2.19,.556],g);
  const s=new THREE.Shape();s.moveTo(-2.3,0);s.lineTo(2.3,0);s.lineTo(0,1.5);s.closePath();const h=new THREE.Path();h.absarc(0,BK.y-2.44,.44,0,Math.PI*2,true);s.holes.push(h);mesh(new THREE.ExtrudeGeometry(s,{depth:.9,bevelEnabled:false,curveSegments:48}),st,[0,2.44,-.45],g);mesh(new THREE.BoxGeometry(1,1,.05),dk,[0,BK.y,-.2],g,{cast:false}).scale.set(.95,.95,1);
  return t=>{g.visible=t>34.4&&t<39.6;if(!g.visible)return;dr.material.emissiveIntensity=.75*E.sm(pr(t,37.45,37.8));g.position.y=-Math.abs(shake(t,37.02,24,8,.03));};}

export function buildSets(w){const u=[king(w),die(w),medal(w),racks(w),bench(w),page(w),six(w),seesaw(w),podium(w),bank(w)];return t=>{u.forEach(f=>f(t));return{bulb:0};};}
