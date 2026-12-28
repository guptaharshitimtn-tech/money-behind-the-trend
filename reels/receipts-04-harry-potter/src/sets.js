import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {Y,INK,PAPER,tex,txt} from './lib.js';
export const CR=.42,CT=.11;
const std=(col,o={})=>new THREE.MeshStandardMaterial({color:col,roughness:.62,metalness:0,...o});
const M={dark:std('#33322F',{roughness:.5,metalness:.25}),darker:std('#211F1D',{roughness:.6,metalness:.2}),metal:std('#B5B2AA',{roughness:.28,metalness:.92}),paper:std(PAPER,{roughness:.8})};
const mesh=(g,m,p,parent,o={})=>{const a=new THREE.Mesh(g,m);if(p)a.position.set(...p);a.castShadow=o.cast??true;a.receiveShadow=o.recv??true;parent&&parent.add(a);return a;};
const rbox=(w,h,d,r=.05)=>new RoundedBoxGeometry(w,h,d,4,r);
const face=(w,h,t,p,parent,em=0)=>mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.8,emissive:em?'#fff':'#000',emissiveMap:em?t:null,emissiveIntensity:em,polygonOffset:true,polygonOffsetFactor:-1}),p,parent,{cast:false});
export function coinGeo(){const r=CR,h=CT/2,p=[[0,-h*.72],[r*.8,-h*.72],[r*.83,-h],[r*.96,-h],[r,-h*.7],[r,h*.7],[r*.96,h],[r*.83,h],[r*.8,h*.72],[0,h*.72]].map(a=>new THREE.Vector2(...a));const g=new THREE.LatheGeometry(p,72).toNonIndexed();g.computeVertexNormals();g.rotateX(Math.PI/2);return g;}
const keepHue=(m,top=.98)=>{m.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <opaque_fragment>',`float mx=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));float kn=${(top*.8).toFixed(3)};if(mx>kn)outgoingLight*=(kn+${(top*.2).toFixed(3)}*(1.-exp(-(mx-kn)/${(top*.2).toFixed(3)})))/mx;\n#include <opaque_fragment>`);};m.customProgramCacheKey=()=>'h'+top;};
export function makeCoin(){const g=new THREE.Group();const m=std(Y,{roughness:.34,metalness:.28,emissive:'#FFC928',emissiveIntensity:.34});keepHue(m);mesh(coinGeo(),m,null,g);const t=tex(512,512,(c,w)=>txt(c,'₹',w/2,w*.695,{s:330,w:900,al:'center',col:'#5A4300',ls:0}));const fm=new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:1,envMapIntensity:.4,polygonOffset:true,polygonOffsetFactor:-2});keepHue(fm,.34);mesh(new THREE.CircleGeometry(CR*.78,64),fm,[0,0,CT/2*.72+.002],g,{cast:false});return g;}
function chain(a,b,g,sag=.0){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),L=A.distanceTo(B),n=Math.round(L/.17),dir=B.clone().sub(A).normalize();const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1,0,0),dir);const geo=new THREE.TorusGeometry(.085,.026,12,28);geo.scale(1.45,1,1);for(let i=0;i<=n;i++){const u=i/n,p=A.clone().lerp(B,u);p.y-=sag*4*u*(1-u);const m=mesh(geo,M.metal,[p.x,p.y,p.z],g);m.quaternion.copy(q);m.rotateX(i%2?1.25:-.32);}}
// padlock: the coin is the body
function lock(x,y,z,s,g){const c=makeCoin();c.position.set(x,y,z);c.scale.setScalar(s);g.add(c);const k=mesh(new THREE.TorusGeometry(.23*s,.055*s,16,40,Math.PI),M.metal,[x,y+.42*s,z-.03],g);for(const e of[-1,1])mesh(new THREE.CylinderGeometry(.055*s,.055*s,.2*s,16),M.metal,[x+e*.23*s,y+.33*s,z-.03],g);return[x,y,z];}
const DW=2.05,DH=2.95;
function frame(x,g){for(const e of[-1,1])mesh(rbox(.14,DH+.1,.34,.03),M.dark,[x+e*(DW/2+.02),DH/2,0],g);mesh(rbox(DW+.3,.16,.36,.03),M.dark,[x,DH+.08,0],g);}
export function doors(w,o={}){const g=new THREE.Group();w.add(g);const xl=-1.24,xr=1.24;frame(xl,g);frame(xr,g);
  // the way out: a lit opening, with the door swung back
  face(DW-.1,DH,tex(820,1180,(c,a,h)=>{const q=c.createLinearGradient(0,0,0,h);q.addColorStop(0,'#F3EFE6');q.addColorStop(1,'#D9D4C8');c.fillStyle=q;c.fillRect(0,0,a,h);txt(c,'You',a/2+45,430,{s:250,w:900,al:'center'});txt(c,'₹149',a/2+45,660,{s:170,w:900,al:'center'});txt(c,'a month',a/2+45,770,{s:92,w:500,al:'center',col:'#55524B'});}),[xl,DH/2,-.12],g,.62);
  const lf=new THREE.Group();lf.position.set(xl-DW/2+.06,0,.12);lf.rotation.y=-1.92+.75;g.add(lf);mesh(rbox(DW-.14,DH-.06,.1,.03),M.dark,[(DW-.14)/2,DH/2,0],lf);lf.rotation.y=-1.28;const kn=mesh(new THREE.SphereGeometry(.07,24,18),M.metal,[DW-.35,1.4,.1],lf);
  // the way out that isn't
  mesh(rbox(DW-.1,DH-.02,.12,.03),std('#2B2926',{roughness:.55,metalness:.25}),[xr,DH/2,.0],g);
  if(!o.cal)face(DW-.14,DH-.06,tex(800,1160,(c,a,h)=>{txt(c,'Saudi',a/2,205,{s:190,w:900,al:'center',col:INK});txt(c,'Arabia',a/2,375,{s:190,w:900,al:'center',col:INK});txt(c,'$10 billion',a/2,1050,{s:122,w:800,al:'center',col:INK});}),[xr,DH/2,.07],g);
  if(o.cal){const cw=1.62,ch=1.72;mesh(rbox(cw,ch,.08,.03),M.paper,[xr,DH-.98,.12],g);face(cw,ch,tex(972,1032,(c,a,h)=>{c.fillStyle='#1B1A18';c.fillRect(0,0,a,205);txt(c,'APRIL 2027',a/2,142,{mono:1,s:108,al:'center',col:'#ECE8DF',ls:8});txt(c,'4',a/2,930,{s:900,w:900,al:'center',ls:0});}),[xr,DH-.98,.165],g);}
  const y0=o.cal?.72:1.33;chain([xr-DW/2,y0+.42,.24],[xr+DW/2,y0-.12,.24],g);chain([xr-DW/2,y0-.12,.27],[xr+DW/2,y0+.42,.27],g);g.userData.coin=lock(xr,y0-.12,.46,o.cal?.95:1.0,g);
  // one sign over both
  mesh(rbox(4.75,.66,.4,.06),M.darker,[0,DH+.5,.02],g);face(4.6,.56,tex(2300,280,(c,a,h)=>txt(c,'HARRY POTTER, THE NEW SERIES',a/2,190,{s:134,w:800,al:'center',col:INK,ls:1})),[0,DH+.5,.226],g,.35);
  return g;}
export function theatre(w){const g=new THREE.Group();w.add(g);const n=10,px=.465,py=.29,pz=.44;const on=std('#77746D',{roughness:.7}),off=std('#2C2A28',{roughness:.8});const sg=rbox(.38,.36,.09,.05),st=rbox(.38,.1,.28,.04);
  const m=std(Y,{roughness:.36,metalness:.3,emissive:'#FFB400',emissiveIntensity:.24});keepHue(m);const cg=coinGeo();
  for(let r=0;r<n;r++){const y=.42+r*py,z=.6-r*pz;mesh(rbox(n*px+.25,y,.46,.02),std(r%2?'#1C1B19':'#201F1C'),[0,y/2-.02,z-.02],g);for(let c=0;c<n;c++){const i=r*n+c,x=(c-4.5)*px,k=i<42?on:off;mesh(sg,k,[x,y+.24,z-.12],g);mesh(st,k,[x,y+.08,z+.03],g);if(i<42){const q=mesh(cg,m,[x,y+.31,z+.03],g);q.scale.setScalar(.42);q.rotation.x=-.16;}}}
  mesh(rbox(3.0,.6,.09,.04),M.paper,[0,.31,1.75],g);face(2.9,.58,tex(1700,390,(c,a,h)=>{txt(c,'Votes: 0',a/2,285,{s:270,w:900,al:'center'});}),[0,.31,1.80],g);g.userData.coin=[-99,0,0];return g;}
