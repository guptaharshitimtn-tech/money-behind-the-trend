// The world: every prop the coin meets, laid out along one floor. Each set has an x origin and an update(t).
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import opentype from 'opentype.js';
import {Y,INK,MID,DIM,PAPER,cl,lerp,pr,E,rnd,tex,txt} from './lib.js';
export const X={pl:0,st:7.4,db:14.6,cn:21.4,tg:27.8,sb:34.6,sp:41.4,lb:48.0,bt:54.6,op:61.2,end:68};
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



const seq=n=>Array.from({length:n},(_,i)=>i);
const steel=(r=.2)=>new THREE.MeshStandardMaterial({color:'#C4C6C8',roughness:r,metalness:.95,envMapIntensity:1.5,side:THREE.DoubleSide});
const lathe=(p,m,g,pos,n=64)=>mesh(new THREE.LatheGeometry(p.map(a=>new THREE.Vector2(...a)),n),m,pos,g);
// ---------- the samosa: a rounded, bumpy, crimped pyramid ----------
let SG;function samGeo(){if(SG)return SG;const g=new THREE.SphereGeometry(1,110,80),p=g.attributes.position,c=new Float32Array(p.count*3),v=new THREE.Vector3();const N=[new THREE.Vector3(0,-1,0)];for(let i=0;i<3;i++){const a=i*2*Math.PI/3+Math.PI/2;N.push(new THREE.Vector3(Math.cos(a)*.86,.5,Math.sin(a)*.86).normalize());}
  const nz=(x,y,z)=>Math.sin(x*9.1+y*5.3)*Math.sin(y*8.7+z*6.1)*Math.sin(z*9.7+x*4.9);
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).normalize();let q=0;const d=[.42,.56,.56,.56];N.forEach((n,k)=>{const h=Math.max(0,v.dot(n))/d[k];q+=Math.pow(h,7);});let r=Math.min(1.5,Math.pow(q+1e-4,-1/7));const n=nz(v.x,v.y,v.z);r*=1+.010*n;
    const base=v.y<-.12&&v.y>-.5;if(base)r*=1+.035*Math.sin(Math.atan2(v.z,v.x)*30);v.multiplyScalar(r*.62);p.setXYZ(i,v.x,v.y,v.z);
    const e=cl((r-.72)*1.35),m=cl(.5+n*.7);const A=[.36,.155,.038],B=[.15,.05,.012],D=[.50,.25,.075];for(let j=0;j<3;j++)c[i*3+j]=lerp(lerp(A[j],D[j],m*.55),B[j],e*.62);}
  g.setAttribute('color',new THREE.BufferAttribute(c,3));g.computeVertexNormals();g.computeBoundingBox();g.translate(0,-g.boundingBox.min.y,0);return SG=g;}
let BM;const bump=()=>BM||(BM=(()=>{const t=tex(1024,1024,(c,w)=>{c.fillStyle='#808080';c.fillRect(0,0,w,w);for(let i=0;i<5200;i++){const x=rnd(i)*w,y=rnd(i+.5)*w,r=2+rnd(i+7)*rnd(i+3)*26,v=rnd(i+11)>.5?255:0;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${v},${v},${v},.16)`);g.addColorStop(1,`rgba(${v},${v},${v},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);}});t.colorSpace=THREE.NoColorSpace;return t;})());
let CM;const crust=()=>CM||(CM=tex(1024,1024,(c,w)=>{c.fillStyle='#E9DDCB';c.fillRect(0,0,w,w);for(let i=0;i<2600;i++){const x=rnd(i+.2)*w,y=rnd(i+.7)*w,r=4+Math.pow(rnd(i+5),2.5)*70,d=rnd(i+12);const k=d>.62?'120,62,24':d>.3?'196,140,84':'255,246,226';const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${k},.3)`);g.addColorStop(1,`rgba(${k},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);}for(let i=0;i<1500;i++){c.fillStyle=`rgba(86,40,14,${.12+rnd(i)*.3})`;c.beginPath();c.arc(rnd(i+31)*w,rnd(i+77)*w,.8+rnd(i+3)*2.6,0,7);c.fill();}}));
const samM=()=>new THREE.MeshPhysicalMaterial({vertexColors:true,map:crust(),roughness:.58,metalness:0,clearcoat:.22,clearcoatRoughness:.5,envMapIntensity:.7,bumpMap:bump(),bumpScale:7});
const FL=[];const flake=i=>{const k=i%7;if(!FL[k]){const g=new THREE.IcosahedronGeometry(1,3),p=g.attributes.position;for(let j=0;j<p.count;j++){const x=p.getX(j),y=p.getY(j),z=p.getZ(j);const n=1+.34*Math.sin(x*3.1+k*2.1)*Math.sin(y*3.7+k)*1.2+.2*Math.sin(z*6.3+x*5.1+k*3)+.09*Math.sin(x*17+y*13+k)*Math.sin(z*19);p.setXYZ(j,x*n,y*n*(.34+.1*(k%3)),z*n*(.6+.12*(k%4)));}g.computeVertexNormals();FL[k]=g;}return FL[k];};
const flakeM=[['#A9683A'],['#C08A52'],['#7A431C'],['#D2A86C']].map(([c])=>new THREE.MeshStandardMaterial({color:c,roughness:.85}));
function sam(g,x,y,z,s=1,ry=0){const o=new THREE.Group();o.position.set(x,y,z);o.rotation.y=ry;o.scale.setScalar(s);mesh(samGeo(),samM(),null,o);g.add(o);return o;}
const crumbs=(g,n,x,y,z,w,d,k=1)=>seq(n).map(i=>{const m=mesh(flake(i),flakeM[Math.floor(rnd(i+40)*4)],[x+(rnd(i)-.5)*w,y+.03,z+(rnd(i+50)-.5)*d],g);const q=.022+.075*Math.pow(rnd(i+3),2.6)*k;m.scale.setScalar(q);m.position.y=y+q*.3;m.rotation.set((rnd(i)-.5)*.5,rnd(i+9)*6,(rnd(i+5)-.5)*.5);return m;});
const card=(g,w,h,p,draw,o={})=>{const b=board(w,h,.05,tex(Math.round(w*400),Math.round(h*400),(c,a,H)=>{c.fillStyle=o.bg||PAPER;c.fillRect(0,0,a,H);draw(c,a,H);}),null,{mat:o.bg?M.darker:M.paper});b.position.set(...p);g.add(b);return b;};
const thali=(g,p,r=1)=>lathe([[0,.02],[1.72*r,.02],[1.8*r,.05],[1.9*r,.26],[1.97*r,.28],[1.98*r,.24],[1.86*r,0],[0,0]],steel(.24),g,p,96);

// ---------- 1. the plate: a real heap of ten, 6 + 3 + 1 ----------
const HP=[...seq(6).map(i=>{const a=i*Math.PI/3+.3;return[Math.cos(a)*1.02,.0,Math.sin(a)*1.02,-a+.5+rnd(i)*.5,(rnd(i+4)-.5)*.1,.9];}),...seq(3).map(i=>{const a=i*Math.PI*2/3+.9;return[Math.cos(a)*.5,.60,Math.sin(a)*.5,-a+1.1,(rnd(i+9)-.5)*.16,.88];}),[.02,1.17,.0,.35,.05,.88]];
export const WP={t:0};
function plate(w){const[g,v]=set(w,X.pl,-1,T.s(3)+.55);mesh(rbox(7.6,.5,5.6,.06),std('#2A2622',{roughness:.42,metalness:.15}),[.9,.25,.5],g);
  lathe([[0,.05],[1.95,.05],[2.02,.07],[2.14,.24],[2.25,.27],[2.26,.25],[2.24,.22],[2.17,.2],[2.05,.02],[1.98,0],[0,0]],steel(.26),g,[0,.512,0],128);
  const q=HP.map(([x,y,z,r,t,k])=>{const o=sam(g,x,.57+y,z,k,r);o.rotation.z=t;return o;});const cr=crumbs(g,110,2.75,.5,1.6,2.6,1.1,1);const c2=crumbs(g,40,0,.565,0,1.3,1.3,.9);
  return t=>{if(!v(t))return;const gone=t>WP.t;q.forEach((o,i)=>o.visible=!(gone&&i>5));cr.forEach(m=>m.visible=gone);c2.forEach(m=>m.visible=gone);};}

// ---------- 2. floodlights, and a stadium ----------
function stadium(w){const[g,v]=set(w,X.st,T.s(3)-1.2,T.s(4,1)+.3);const L=new THREE.MeshStandardMaterial({color:'#F6F1E4',emissive:'#FFF6DF',emissiveIntensity:0,roughness:.4});
  for(const e of[-1,1]){for(const k of[-.12,.12])mesh(new THREE.CylinderGeometry(.035,.06,2.5,12),M.metal,[e*1.85+k,1.25,-1.3],g);for(let i=0;i<4;i++){const b=mesh(rbox(.3,.035,.035,.01),M.metal,[e*1.85,.4+i*.55,-1.3],g);b.rotation.z=i%2?.6:-.6;}const h=new THREE.Group();h.position.set(e*1.85,2.68,-1.25);h.rotation.set(.25,-e*.25,0);g.add(h);mesh(rbox(1.25,.84,.12,.04),M.dark,null,h);for(let r=0;r<3;r++)for(let c=0;c<4;c++){const m=mesh(new THREE.CylinderGeometry(.115,.115,.06,24),L,[-.43+c*.287,.26-r*.26,.08],h,{cast:false});m.rotation.x=Math.PI/2;}}
  const sm=[std('#45433F'),std('#575550'),std('#6B6861'),std('#7F7B72')];for(let r=0;r<4;r++){const R=1.75+r*.24,y=.16+r*.2;const m=mesh(new THREE.RingGeometry(R,R+.25,80,1,0,Math.PI*2),sm[r],[0,y,0],g);m.rotation.x=-Math.PI/2;m.scale.y=.78;const sdx=mesh(new THREE.CylinderGeometry(R,R,y,96,1,true),std('#2B2A27',{side:THREE.DoubleSide}),[0,y/2,0],g);sdx.scale.z=.78;}
  const gr=mesh(new THREE.CircleGeometry(1.76,80),std('#3E4A38',{roughness:.95}),[0,.03,0],g);gr.rotation.x=-Math.PI/2;gr.scale.y=.78;const pt=mesh(rbox(.34,.02,1.3,.01),std('#CDBE9A'),[0,.05,0],g);for(const z of[-.58,.58])for(const x of[-.06,0,.06])mesh(new THREE.CylinderGeometry(.012,.012,.22,8),M.paper,[x,.16,z],g);g.userData={};const sp=[-1,1].map(e=>{const l=new THREE.SpotLight('#FFF3D6',0,9,.75,.8,1.4);l.position.set(e*1.85,2.75,-1.1);l.target.position.set(-e*.3,0,.3);g.add(l,l.target);return l;});
  const s=T.s(3,1);return t=>{if(!v(t))return;const f=t<s-.05?0:t<s+.1?.9:t<s+.17?.15:1;L.emissiveIntensity=f*2.2;sp.forEach(l=>l.intensity=f*70);};}

// ---------- 3 and 10. the dabba with no name on it ----------
function dabba(w,x0,a,b,o){const[g,v]=set(w,x0,a,b);const st=steel(.18);const R=1.32,bH=1.35;lathe([[0,.02],[R*.96,.02],[R,.08],[R,bH],[R+.05,bH+.03],[R+.05,bH+.09],[R-.04,bH+.09],[R-.06,.16],[0,.16]],st,g,[0,0,0],96);for(const y of[.34,1.12])lathe([[R,y-.03],[R+.03,y],[R,y+.03]],st,g,[0,0,0],96);
  const S=o.sam?[[-.5,.0,.38,.78,.4],[.52,.0,.34,.78,2.3],[.02,.0,-.52,.8,4.1],[.03,.52,.06,.78,1.2]].map(([x,y,z,k,r])=>{const m=sam(g,x,.17+y,z,k,r);m.userData.y=.18+y;return m;}):[];const cr=o.sam?[]:seq(150).map(i=>{const a=rnd(i)*6.283,r=1.05*Math.pow(rnd(i+70),.8),k=.018+.06*Math.pow(rnd(i+3),3.2);const m=mesh(flake(i),flakeM[Math.floor(rnd(i+40)*4)],[Math.cos(a)*r*.9-.1,.17+k*.3,Math.sin(a)*r*.9+.04],g);m.scale.setScalar(k*1.25);m.rotation.set((rnd(i)-.5)*.5,rnd(i+9)*6,(rnd(i+5)-.5)*.5);return m;});
  {const fl=mesh(new THREE.CircleGeometry(R-.07,80),new THREE.MeshStandardMaterial({color:'#8C8E90',roughness:.5,metalness:.75,envMapIntensity:.7}),[0,.168,0],g);fl.rotation.x=-Math.PI/2;const rg=mesh(new THREE.TorusGeometry(R-.09,.03,10,96),st,[0,.18,0],g);rg.rotation.x=Math.PI/2;}
  const lid=new THREE.Group();g.add(lid);lathe([[0,.34],[.5,.33],[R*.93,.2],[R+.07,.06],[R+.07,-.12],[R+.02,-.12],[R+.02,.04],[0,.2]],st,lid,null,96);lathe([[0,.5],[.16,.48],[.2,.42],[.08,.34],[0,.34]],st,lid,null,48);
  const clip=[-1,1].map(e=>mesh(rbox(.14,.62,.1,.03),M.metal,[e*(R+.1),bH-.02,.1],g));
  const lab=Fc(2.1,.84,400,(c,A,H)=>{c.fillStyle=PAPER;c.beginPath();c.roundRect(6,6,A-12,H-12,18);c.fill();txt(c,o.l1,A/2,142,{s:104,w:900,al:'center',ls:-3});txt(c,o.l2,A/2,256,{s:104,w:900,al:'center',ls:-3});},[0,.72,R+.035],g);{const ge=new THREE.CylinderGeometry(R+.012,R+.012,.84,40,1,true,-1.02,1.6);lab.geometry=ge;lab.position.set(0,.72,0);}
  const tg=new THREE.Group();tg.position.set(R+.02,bH+.1,.75);g.add(tg);mesh(new THREE.TorusGeometry(.09,.014,8,24),M.metal,[0,-.02,0],tg);const tb=card(tg,1.0,.66,[.12,-.86,.1],(c,A,H)=>{txt(c,'Name:',40,110,{s:84,w:800,col:'#33312D'});c.fillStyle='#8A877F';c.fillRect(40,200,A-80,6);});
  return t=>{if(!v(t))return;o.up({t,lid,S,cr,tg,bH,clip,g});tg.rotation.z=Math.sin(t*1.3)*.025;};}
export const CUT={t:99};

// ---------- 4. half of a samosa, in a newspaper cone ----------
function cone(w){const[g,v]=set(w,X.cn,T.s(4,3)+.6,T.s(6)+.6);const np=tex(1400,800,(c,A,H)=>{c.fillStyle='#DCD6C8';c.fillRect(0,0,A,H);for(let k=0;k<5;k++){const x=30+k*275;c.fillStyle='#4A4742';c.fillRect(x,40+(k%2)*60,240,26);c.fillRect(x,80+(k%2)*60,180,26);c.fillStyle='#8F8A7E';for(let i=0;i<26;i++)c.fillRect(x,150+(k%2)*40+i*24,i%6==5?150:240,7);}});np.wrapS=THREE.RepeatWrapping;
  const c=new THREE.Group();c.position.set(-.1,1.78,0);g.add(c);const cm=new THREE.MeshStandardMaterial({map:np,roughness:.9,side:THREE.DoubleSide});const k=mesh(new THREE.CylinderGeometry(1.12,.05,2.7,64,1,true),cm,null,c);k.rotation.x=.0;const fl=mesh(new THREE.ConeGeometry(.55,.8,3),std('#CFC8B8',{side:THREE.DoubleSide,roughness:.9}),[.55,1.45,.35],c);fl.rotation.set(.3,.4,-.5);fl.scale.z=.12;fl.visible=false;
  mesh(new THREE.TorusGeometry(.62,.045,12,48),M.metal,[0,-.25,0],c).rotation.x=Math.PI/2;mesh(rbox(.1,1.6,.1,.03),M.metal,[-.1,.8,-.55],g);mesh(rbox(2.2,.16,1.5,.05),M.darker,[-.1,.08,0],g);
  const nn=new THREE.Vector3(-.62,.16,-.77).normalize(),pl=new THREE.Plane(nn,0);pl.setFromNormalAndCoplanarPoint(nn,new THREE.Vector3(X.cn-.17,2.9,-.04));
  const s=new THREE.Group();s.position.set(0,1.06,.1);s.rotation.y=2.35;s.scale.setScalar(1.3);c.add(s);const m1=samM();m1.clippingPlanes=[pl];mesh(samGeo(),m1,null,s);const m2=new THREE.MeshStandardMaterial({color:'#C99A3E',emissive:'#8A6420',emissiveIntensity:.55,roughness:1,side:THREE.BackSide,clippingPlanes:[pl]});mesh(samGeo(),m2,null,s,{cast:false,recv:false});
  const u1=new THREE.Vector3(0,1,0).addScaledVector(nn,-nn.y).normalize(),u2=new THREE.Vector3().crossVectors(u1,nn);const pea=seq(9).map(i=>{const o=new THREE.Vector3(-.07,1.1,-.04).addScaledVector(u1,(rnd(i)-.35)*.55).addScaledVector(u2,(rnd(i+20)-.5)*.62);return mesh(new THREE.SphereGeometry(.05,14,12),std(i%4?'#5E7A3A':'#8E3B1E',{roughness:.7}),o.toArray(),c);});
  return t=>{if(!v(t))return;c.position.y=1.62;};}

// ---------- 5. tongs that may lift one ----------
function tongs(w){const[g,v]=set(w,X.tg,T.s(5,2)-.2,T.s(7)+.4);
  const ch=board(3.3,1.9,.1,tex(1650,950,(c,A,H)=>{c.fillStyle='#39423D';c.fillRect(0,0,A,H);for(let i=0;i<1400;i++){c.fillStyle=`rgba(255,255,255,${rnd(i)*.028})`;c.fillRect(rnd(i+1)*A,rnd(i+2)*H,120*rnd(i+3),3);}txt(c,'BCCI CONSTITUTION',A/2,170,{mono:1,s:76,al:'center',col:'#CFCABF',ls:3});txt(c,'RULE 37(8)',A/2,270,{mono:1,w:400,s:66,al:'center',col:'#A8A59C',ls:3});txt(c,'Free tickets:',A/2,510,{s:190,w:700,al:'center',col:INK,ls:-5});txt(c,'10% at most',A/2,760,{s:244,w:900,al:'center',col:INK,ls:-8});}),null,{mat:std('#5A4530',{roughness:.7})});ch.position.set(0,2.35,-1.0);g.add(ch);for(const e of[-1,1])mesh(rbox(.1,2.5,.1,.02),std('#5A4530'),[e*1.4,1.2,-1.12],g);
  mesh(rbox(4.3,.2,1.5,.06),steel(.26),[0,.1,.25],g);const q=seq(4).map(i=>sam(g,-1.5+i*.92,.2,.3,.84,i*.7));const T2=new THREE.Group();g.add(T2);const arms=[-1,1].map(e=>{const a=new THREE.Group();T2.add(a);const m=mesh(rbox(.06,1.1,.16,.03),steel(.2),[0,.55,0],a);const tip=mesh(rbox(.05,.34,.34,.02),steel(.2),[-e*.05,-.05,0],a);tip.rotation.z=e*.25;a.userData.e=e;return a;});const ring=mesh(new THREE.TorusGeometry(.14,.05,12,32,Math.PI),steel(.2),[0,1.08,0],T2);
  const s=T.s(6,1);return t=>{if(!v(t))return;const d=E.io(pr(t,s-1.1,s-.35)),u=E.io(pr(t,s-.05,s+.6));const y=lerp(.95,.62,d)+u*.24;T2.position.set(lerp(4.6,-1.5+.92*2,d),y,lerp(1.1,.3,d));const o=lerp(.34,.17,E.sm(pr(t,s-.35,s-.1)));arms.forEach(a=>{const e=a.userData.e;a.position.x=0;a.rotation.z=0;a.position.set(e*lerp(.14,o*1.9,1),0,0);a.rotation.z=e*Math.asin((o*1.9-.14)/1.1);ring.position.y=1.08*Math.cos(a.rotation.z);});T2.visible=d>.01;q[2].position.y=.2+u*.24;q.forEach((m,i)=>{if(i!==2)m.rotation.z=0;});};}

// ---------- 6. the old scoreboard ----------
function score(w){const[g,v]=set(w,X.sb,T.s(6,1)+.3,T.s(8)+.9);const wd=std('#2E3A33',{roughness:.85});mesh(rbox(4.5,3.0,.2,.05),wd,[0,2.0,-.1],g);for(const e of[-1,1])mesh(rbox(.22,3.7,.3,.03),std('#4B3A29'),[e*2.15,1.85,-.1],g);mesh(rbox(4.9,.16,.6,.03),std('#4B3A29'),[0,3.62,0],g);
  Fc(4.1,2.9,360,(c,a,h)=>{txt(c,'FREE SEATS',a/2,150,{s:132,w:900,al:'center',col:INK,ls:0});txt(c,'ASSOCIATION',50,690,{s:88,w:800,col:'#CFCABF',ls:0});txt(c,'RTI',50,925,{s:88,w:800,col:'#CFCABF',ls:0});},[0,2.0,.008],g,.25);
  const hook=seq(5).map(i=>{const o=new THREE.Group();o.position.set(-1.5+i*.75,3.0-.14,.06);g.add(o);for(const e of[-1,1])mesh(new THREE.CylinderGeometry(.014,.014,.14,8),M.metal,[e*.18,0,.02],o);card(o,.64,.86,[0,-.93,.04],()=>{});return o;});
  const pl=(y,a,b)=>{const o=new THREE.Group();o.position.set(.95,y,.1);g.add(o);const b0=board(1.95,.54,.05,tex(780,216,(c,A,H)=>{c.fillStyle='#1B1A18';c.fillRect(0,0,A,H);}),tex(780,216,(c,A,H)=>{c.fillStyle=PAPER;c.fillRect(0,0,A,H);txt(c,a,A/2,146,{s:112,w:900,al:'center',ls:-3});}));b0.position.y=-.27;o.add(b0);return o;};const P=[pl(1.42,'no reply yet'),pl(.77,'filed')];
  return t=>{if(!v(t))return;hook.forEach((o,i)=>o.rotation.x=Math.sin(t*1.4+i*.8)*.05);[T.s(7,1)+.6,T.s(7,2)+.7].forEach((s,i)=>P[i].rotation.x=Math.PI*0+0);[T.s(7,1)+.6,T.s(7,2)+.7].forEach((s,i)=>{P[i].rotation.y=E.io(pr(t,s,s+.4))*Math.PI;});};}

// ---------- 7. the stadium loudspeaker ----------
function speaker(w){const[g,v]=set(w,X.sp,T.s(7,2)+.6,T.s(9,1));mesh(new THREE.CylinderGeometry(.07,.09,2.5,20),M.metal,[-1.0,1.25,-.5],g);mesh(new THREE.CylinderGeometry(.5,.6,.14,40),M.darker,[-1.0,.07,-.5],g);const h=new THREE.Group();h.position.set(-1.0,2.3,-.3);h.rotation.set(0,.52,.06);g.add(h);const hm=std('#BDB8AB',{roughness:.45,metalness:.35,side:THREE.DoubleSide});const p=seq(24).map(i=>{const u=i/23;return[.16+1.02*Math.pow(u,2.3),u*1.5];});const hn=lathe(p,hm,h,null,80);hn.rotation.x=Math.PI/2;const rm=mesh(new THREE.TorusGeometry(1.18,.045,12,80),hm,[0,0,1.5],h);const dr=mesh(new THREE.CylinderGeometry(.36,.4,.62,40),M.dark,[0,0,-.25],h);dr.rotation.x=Math.PI/2;const nz=mesh(new THREE.SphereGeometry(.2,24,18),M.dark,[0,0,.5],h);
  const R=seq(3).map(i=>mesh(new THREE.TorusGeometry(1,.022,8,80),new THREE.MeshBasicMaterial({color:INK,transparent:true,fog:false}),[0,0,1.6],h,{cast:false,recv:false}));const mi=new THREE.Group();mi.position.set(1.35,0,.5);g.add(mi);mesh(new THREE.CylinderGeometry(.28,.34,.09,32),M.darker,[0,.045,0],mi);mesh(new THREE.CylinderGeometry(.03,.03,1.25,12),M.metal,[0,.65,0],mi);const mh=mesh(new THREE.SphereGeometry(.2,28,20),std('#8D897F',{roughness:.5,metalness:.7,wireframe:false}),[0,1.48,0],mi);mesh(new THREE.CylinderGeometry(.12,.08,.34,24),M.dark,[0,1.24,0],mi);
  const s=T.s(8,2);return t=>{if(!v(t))return;const on=t>s-.05&&t<T.e(8,2)+.2;R.forEach((r,i)=>{const u=((t-s)*1.3+i/3)%1;r.visible=on;r.scale.setScalar(.8+u*.85);r.position.z=1.55+u*1.3;r.material.opacity=(1-u)*.8;});h.position.x=-1.0;};}

// ---------- 8. one wall: the overnight queue below, the VIP box above ----------
export const LB={y:2.02};
const soleG=(()=>{let g;return()=>{if(g)return g;const s=new THREE.Shape();s.moveTo(-.27,0);s.bezierCurveTo(-.3,.1,-.18,.115,-.06,.085);s.bezierCurveTo(.06,.075,.12,.13,.22,.115);s.bezierCurveTo(.34,.09,.34,-.08,.22,-.1);s.bezierCurveTo(.1,-.115,.04,-.075,-.06,-.08);s.bezierCurveTo(-.18,-.1,-.28,-.09,-.27,0);g=new THREE.ExtrudeGeometry(s,{depth:.035,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:3,curveSegments:18});g.rotateX(-Math.PI/2);return g;};})();
function chappal(g,x,z,ry,sole,strap,m){const o=new THREE.Group();o.position.set(x,.014,z);o.rotation.y=ry;if(m)o.scale.z=-1;g.add(o);mesh(soleG(),sole,null,o);for(const e of[-1,1]){const c=new THREE.CatmullRomCurve3([new THREE.Vector3(.2,.05,.008),new THREE.Vector3(.13,.125,e*.04),new THREE.Vector3(.03,.13,e*.082),new THREE.Vector3(-.06,.05,e*.088)]);mesh(new THREE.TubeGeometry(c,20,.014,8),strap,null,o);}return o;}
function linebox(w){const[g,v]=set(w,X.lb,T.s(8,2)+.9,T.s(10)+.25);const wall=std('#4B4842',{roughness:.95}),dk=std('#2A2825',{roughness:.8});
  mesh(rbox(12,1.72,.5,.03),wall,[0,.86,-1.0],g);mesh(rbox(12,1.4,.5,.03),wall,[0,4.55,-1.0],g);for(const e of[-1,1])mesh(rbox(4,2.2,.5,.03),wall,[e*4.05,2.9,-1.0],g);
  // the counter
  mesh(rbox(1.15,.98,.16,.03),dk,[.95,1.08,-.72],g);Fc(.98,.22,500,(c,a)=>txt(c,'TICKETS',a/2,82,{s:84,w:900,al:'center',col:INK,ls:2}),[.95,1.44,-.635],g,.5);for(let i=0;i<8;i++)mesh(rbox(.98,.06,.03,.01),std('#77736A',{roughness:.5,metalness:.5}),[.95,.72+i*.075,-.63],g);mesh(rbox(1.25,.06,.4,.02),M.metal,[.95,.6,-.6],g);
  // the line: footwear keeping everyone's place, between two rails
  const C=[['#CFC8B8','#3A4A63'],['#6B4327','#3A2415'],['#B8B2A5','#6E2A32'],['#2E2D2B','#8C867A'],['#D8D2C4','#2F5148'],['#7A5334','#C9C0AE'],['#9B968B','#2B2A28'],['#C9BFA8','#5E3A22']];seq(8).forEach(i=>{const so=std(C[i][0],{roughness:.9}),st=std(C[i][1],{roughness:.7}),x=-3.15+i*.6,j=(rnd(i)-.5)*.16;chappal(g,x,.34+j*.4,j,so,st);chappal(g,x+(rnd(i+5)-.5)*.1,.62+j*.4,-j*.7,so,st,1);});
  const br=mesh(rbox(.34,.16,.18,.015),std('#8A4A32',{roughness:.95}),[1.72,.08,.46],g);br.rotation.y=.2;
  for(const z of[.02,1.0]){for(const y of[.34,.62])if(z<.5||y<.5){const r=mesh(new THREE.CylinderGeometry(.022,.022,5.4,12),M.metal,[-.35,y,z],g);r.rotation.z=Math.PI/2;}for(let i=0;i<5;i++)mesh(new THREE.CylinderGeometry(.026,.026,z<.5?.66:.38,12),M.metal,[-3.0+i*1.33,z<.5?.33:.19,z],g);}
  // the box
  const B=new THREE.Group();B.position.set(0,LB.y,-1.0);g.add(B);const warm=std('#8A6B4C',{roughness:.8});mesh(new THREE.BoxGeometry(4.1,.1,1.7),dk,[0,-.16,-.48],B);mesh(new THREE.BoxGeometry(4.1,1.8,.08),warm,[0,.8,-1.25],B);for(const e of[-1,1])mesh(new THREE.BoxGeometry(.08,1.8,1.6),warm,[e*2.05,.8,-.5],B);mesh(new THREE.BoxGeometry(4.1,.08,1.7),dk,[0,1.72,-.5],B);
  const pl=std('#7A2431',{roughness:.75}),se=x=>{const o=new THREE.Group();o.position.set(x,-.08,-.35);B.add(o);mesh(rbox(.78,.3,.62,.08),pl,[0,.2,0],o);mesh(rbox(.8,.82,.2,.09),pl,[0,.52,-.32],o);for(const e of[-1,1])mesh(rbox(.14,.42,.62,.06),pl,[e*.42,.32,0],o);};[-1.42,1.42].forEach(se);[-.48,.48].forEach(x=>{});se(-.47);se(.47);
  const tb=new THREE.Group();tb.position.set(0,-.1,.32);B.add(tb);mesh(rbox(1.5,.06,.5,.02),std('#3A2A1E',{roughness:.4}),[0,.24,0],tb);for(const e of[-1,1])mesh(rbox(.05,.24,.05,.01),M.metal,[e*.66,.12,0],tb);lathe([[0,.01],[.36,.01],[.42,.05],[.43,.045],[.37,0],[0,0]],steel(.25),tb,[0,.275,0],64);[[-.19,.05,.2],[.19,.04,1.5],[0,-.1,2.9],[.0,.0,.9]].forEach(([x,z,r],i)=>sam(tb,x,i===3?.47:.29,z,.27,r));
  const gl=mesh(new THREE.PlaneGeometry(4.0,1.72),glassMat({rim:.35,opacity:.05}),[0,.78,.62],B,{cast:false,recv:false});for(const x of[-2.02,2.02])mesh(rbox(.07,1.82,.1,.02),M.brass,[x,.78,.62],B);mesh(rbox(4.1,.07,.1,.02),M.brass,[0,1.68,.62],B);mesh(rbox(4.1,.34,.14,.03),dk,[0,-.16,.64],B);Fc(1.9,.34,500,(c,a)=>txt(c,'VIP BOX',a/2,124,{s:124,w:900,al:'center',col:'#F6E7C8',ls:6}),[0,-.16,.718],B,.9);
  const L=[-1.1,0,1.1].map(x=>{const l=new THREE.PointLight('#FFD9A0',0,4.2,1.5);l.position.set(x,1.5,.1);B.add(l);const d=mesh(new THREE.CylinderGeometry(.11,.11,.03,24),new THREE.MeshStandardMaterial({color:'#FFF2D8',emissive:'#FFE3B0',emissiveIntensity:2}),[x,1.67,-.1],B,{cast:false});return l;});
  return t=>{if(!v(t))return;L.forEach(l=>l.intensity=5.5);};}

// ---------- 9. Rohit's bat, and an empty plate ----------
function bat(w){const[g,v]=set(w,X.bt,T.s(9,1)+.1,T.s(11,1));const wood=tex(512,1400,(c,A,H)=>{const q=c.createLinearGradient(0,0,A,0);q.addColorStop(0,'#C9AE82');q.addColorStop(.5,'#E3CFA8');q.addColorStop(1,'#C4A679');c.fillStyle=q;c.fillRect(0,0,A,H);for(let i=0;i<26;i++){c.strokeStyle=`rgba(120,86,48,${.12+rnd(i)*.2})`;c.lineWidth=2+rnd(i+4)*3;c.beginPath();const x=i*20;c.moveTo(x,0);c.bezierCurveTo(x+12,H*.3,x-12,H*.6,x+6,H);c.stroke();}txt(c,'300',A/2,560,{s:250,w:900,al:'center',col:'#1B1A18',ls:-8});txt(c,'ODIs',A/2,720,{s:130,w:800,al:'center',col:'#1B1A18',ls:-3});txt(c,'ROHIT',A/2,1010,{s:132,w:900,al:'center',col:'#1B1A18',ls:0});});
  const b=new THREE.Group();b.position.set(-1.15,.02,-.1);b.rotation.z=.1;b.rotation.x=-.06;g.add(b);const s=new THREE.Shape();const W=.52;s.moveTo(-W,.22);s.quadraticCurveTo(-W,0,-.3,0);s.lineTo(.3,0);s.quadraticCurveTo(W,0,W,.22);s.lineTo(W,2.35);s.quadraticCurveTo(W,2.62,.14,2.74);s.lineTo(-.14,2.74);s.quadraticCurveTo(-W,2.62,-W,2.35);s.closePath();const ge=new THREE.ExtrudeGeometry(s,{depth:.16,bevelEnabled:true,bevelSize:.03,bevelThickness:.05,bevelSegments:4,curveSegments:20});mesh(ge,std('#D2B88C',{roughness:.6}),[0,0,-.1],b);const sg=new THREE.ShapeGeometry(s,20),p=sg.attributes.position,uu=sg.attributes.uv;for(let i=0;i<p.count;i++)uu.setXY(i,(p.getX(i)+W)/(2*W),p.getY(i)/2.74);mesh(sg,new THREE.MeshStandardMaterial({map:wood,roughness:.55,polygonOffset:true,polygonOffsetFactor:-1}),[0,0,.113],b,{cast:false});mesh(new THREE.CylinderGeometry(.11,.12,1.0,24),std('#26241F',{roughness:.95}),[0,3.2,-.02],b);for(let i=0;i<11;i++)mesh(new THREE.TorusGeometry(.118,.014,8,24),std('#3A3731'),[0,2.8+i*.085,-.02],b).rotation.x=Math.PI/2;
  const d=new THREE.Group();d.position.set(1.05,1.18,-.25);d.rotation.x=1.25;g.add(d);lathe([[0,.02],[1.03,.02],[1.08,.05],[1.14,.17],[1.19,.18],[1.19,.14],[1.1,0],[0,0]],new THREE.MeshStandardMaterial({color:'#8E9092',roughness:.34,metalness:.9,envMapIntensity:.8}),d,[0,0,0],96);crumbs(d,7,0,.03,0,1.0,1.0);mesh(rbox(1.6,.12,.9,.04),M.darker,[1.05,.06,-.1],g);const so=new THREE.Group();so.position.set(1.05,1.2,.25);g.add(so);card(so,1.9,.56,[0,-.28,0],(c,A)=>txt(c,'SOLD OUT',A/2,156,{s:136,w:900,al:'center',col:INK,ls:-2}),{bg:'#1B1A18'});
  const ts=T.s(10,1)+.75;return t=>{if(!v(t))return;const u=E.in2(pr(t,ts-.15,ts+.06));so.visible=t>ts-.15;so.position.z=lerp(4,.25,u);so.rotation.z=-.07;b.rotation.z=.1;};}

export function buildSets(w){const u=[plate,stadium,w=>dabba(w,X.db,T.s(3,1)+.4,T.s(5,1)+.6,{sam:1,l1:'Passes, official',l2:'arrangements',up:({t,lid,S,bH})=>{const s=T.s(4,3)-.1,k=E.io(pr(t,s,s+.75));S.forEach((m,i)=>{const d=T.s(4,2)-.35+i*.42,u=E.out3(pr(t,d,d+.75));m.visible=t>d;m.position.y=m.userData.y+(1-u)*3.4;});lid.visible=t>s-.1;lid.position.set(lerp(3.6,0,k),bH+lerp(.5,0,E.sm(pr(t,s+.55,s+.95))),0);lid.rotation.z=0;}}),cone,tongs,score,speaker,linebox,bat,
 w=>dabba(w,X.op,T.s(10,3)+.3,T.end+9,{l1:'Passes, official',l2:'arrangements',up:({t,lid,bH,g})=>{const s=T.s(11)+.4,k=E.io(pr(t,s+.1,s+1.15));lid.position.set(lerp(0,-3.9,k),bH+lerp(0,.45,E.sm(pr(t,s,s+.35))),lerp(0,-.5,k));if(t>CUT.t)g.visible=false;}})].map(f=>f(w));return t=>{u.forEach(f=>f(t));return{};};}
