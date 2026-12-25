// The world: every prop the coin meets, laid out along one floor. Each set has an x origin and an update(t).
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import opentype from 'opentype.js';
import {Y,INK,MID,DIM,PAPER,cl,lerp,pr,E,rnd,tex,txt} from './lib.js';
export const X={jar:-6,tk:0,flap:8.2,jar2:15.4,sc:22.6,bd:30.4,np:38.6,end:43.6};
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

// ---------- 1. the ticket: one print, three pieces cut to scale ----------
export const TK={w:3.9,h:2.9,q:[.1525,.5763],y:.0,coin:[-.99,.795]};
export const P1=X.tk-TK.w/2+TK.q[0]*TK.w,P2=X.tk-TK.w/2+TK.q[1]*TK.w;
function ticket(w){const {w:W,h:H,q}=TK,S=400,px=W*S,py=H*S;
  const art=tex(px,py,(c,a,h)=>{c.fillStyle=PAPER;c.fillRect(0,0,a,h);c.fillStyle='#1B1A18';c.fillRect(0,0,a,150);txt(c,'CINEMA TICKET',60,98,{mono:1,s:56,col:'#ECE8DF',ls:7});txt(c,'ADMIT ONE',a-60,98,{mono:1,s:56,col:'#ECE8DF',ls:7,al:'right'});
    txt(c,'KING',56,585,{s:432,w:900,ls:-5});
    // a plain crown, so the title reads at a glance
    c.save();c.translate(1345,430);c.fillStyle='#1B1A18';c.beginPath();c.moveTo(-105,75);c.lineTo(-125,-55);c.lineTo(-58,8);c.lineTo(0,-92);c.lineTo(58,8);c.lineTo(125,-55);c.lineTo(105,75);c.closePath();c.fill();c.fillRect(-105,96,210,34);c.restore();
    c.fillStyle='#CFC9BB';c.fillRect(60,665,a-120,5);txt(c,'100',590,1012,{s:462,w:900,ls:-8});
    c.fillStyle='#8A857A';for(const f of q)for(let y=175;y<h-20;y+=34)c.fillRect(f*a-3,y,6,18);});
  const slice=(x0,x1)=>{const t=tex((x1-x0)*px,py,(c)=>c.drawImage(art.userData.cv,-x0*px,0));return t;};
  const bk=(x0,x1,big,l1,l2,dark)=>tex((x1-x0)*px,py,(c,a,h)=>{c.fillStyle=dark?'#24221F':PAPER;c.fillRect(0,0,a,h);const col=dark?INK:'#111';if(a<300){txt(c,big,a/2,560,{s:122,w:900,al:'center',col});txt(c,l1,a/2,690,{s:88,w:800,al:'center',col});}
    else{txt(c,big,a/2,520,{s:300,w:900,al:'center',col});txt(c,l1,a/2,690,{s:l1.length>9?88:112,w:800,al:'center',col});if(l2)txt(c,l2,a/2,800,{mono:1,s:46,al:'center',col:dark?'#A8A59C':'#6B6A66',ls:4});}});
  const D=[[0,q[0],'rnnr','₹15','GST'],[q[0],q[1],'nnnn','₹42','The theatre'],[q[1],1,'nrrn','₹42','To whom?']];
  const P=D.map(([a,b,k,big,l1,l2],i)=>{const g=board((b-a)*W,H,.07,slice(a,b),bk(a,b,big,l1,l2),{k,notch:.1});g.userData.x=X.tk-W/2+(a+b)/2*W;w.add(g);return g;});
  // the slot in the floor the tax piece drops through
  const sl=new THREE.Group();w.add(sl);const sx=P[0].userData.x-.42;mesh(rbox(1.0,.07,.46,.03),M.metal,[sx,.02,0],sl);mesh(new THREE.BoxGeometry(.78,.02,.24),new THREE.MeshBasicMaterial({color:'#050505'}),[sx,.056,0],sl);
  // cinema seats: the theatre's piece becomes the screen
  const seats=[];const sm=std('#5A2A26',{roughness:.75});for(let i=0;i<4;i++){const s=new THREE.Group();mesh(rbox(.44,.36,.1,.06),sm,[0,.26,.16],s);mesh(rbox(.44,.12,.34,.05),sm,[0,.2,-.06],s);for(const k of[-1,1])mesh(rbox(.05,.3,.3,.02),M.darker,[k*.24,.24,-.02],s);w.add(s);seats.push(s);}
  return t=>{const v=t<16.6;P.forEach(p=>p.visible=v);sl.visible=t>7.4&&t<10.85;const hop=shake(t,.5,26,6,.09)+shake(t,2.22,26,9,.025)+shake(t,2.55,24,7,.03);
    // cut 1: tax
    {const p=P[0],c=at(t,7.72,8.3),f=at(t,8.42,8.92,'io'),drop=at(t,9.98,10.2,'in2');p.position.set(p.userData.x-.42*Math.max(c*.35,f),(Math.sin(f*Math.PI)*.35)+.05*f-drop*3.4,0);p.rotation.set(0,f*Math.PI,c*.03*(1-f));p.visible=v&&t<10.35;sl.position.y=lerp(-.12,0,at(t,8.3,8.6)-at(t,10.5,10.8));}
    {const p=P[1],c=at(t,10.72,11.12),f=at(t,11.16,11.62,'io');p.position.set(p.userData.x-.1*c,Math.sin(f*Math.PI)*.3+.42*at(t,11.4,11.75),-.05*f);p.rotation.set(0,f*Math.PI,0);}
    {const p=P[2],c=at(t,10.72,11.12),f=at(t,13.0,13.42,'io');const go=at(t,14.28,15.35,'io');p.position.set(p.userData.x+.42*c+go*(X.flap-p.userData.x-.42),Math.sin(f*Math.PI)*.3,-.5*go*0-(go>0?.75*at(t,14.3,14.8):0));p.rotation.set(0,f*Math.PI,-Math.sin(go*Math.PI)*.07);p.visible=v&&t<15.6;p.position.y-=at(t,15.32,15.6,'in2')*3.2;}
    P.forEach((p,i)=>{if(t<7.6)p.rotation.z=hop*.2;p.position.z-=Math.max(0,hop)*1.2;});
    seats.forEach((s,i)=>{const u=E.back(pr(t,11.55+i*.07,11.9+i*.07));s.visible=u>.01&&t<15.5;const x=P[1].userData.x-.1+(i-1.5)*.56;s.position.set(x,lerp(-.7,0,u),1.0);});};}

// ---------- 2. the jar: what Shah Rukh's company has. Shown twice on purpose: empty, then already paid. ----------
export const JR={pl:1.02,h:1.75,r:1.0};export const jarFall=i=>19.86+i*.058;
export const jarPos=i=>{const k=i%3,l=Math.floor(i/3),a=k*2.0944+l*.52;return[i===24?0:Math.cos(a)*.5,JR.pl+.1+l*.125+(i===24?.03:0),i===24?0:Math.sin(a)*.5];};
function jar(w,x,two){const g=new THREE.Group();g.position.set(x,0,0);w.add(g);
  mesh(rbox(2.9,JR.pl,1.9,.07),std('#2F2D2A',{roughness:.55,metalness:.2}),[0,JR.pl/2,0],g);
  const st=tex(1400,480,()=>{});const f=face(2.8,.96,st,[0,JR.pl/2,.956],g,{tr:1});let last='';
  const draw=s=>{if(s===last)return;last=s;const c=st.userData.c;c.clearRect(0,0,1400,480);txt(c,"Shah Rukh\u2019s company",700,150,{s:112,w:800,al:'center',col:'#C9C4B8'});txt(c,s,700,395,{s:226,w:900,al:'center',col:INK});st.needsUpdate=true;};
  const pf=[[.001,0],[.9,0],[.98,.05],[1,.14],[1,1.42],[.96,1.52],[.86,1.6],[.86,1.75],[.9,1.77]].map(a=>new THREE.Vector2(a[0]*JR.r,a[1]));const gl=mesh(new THREE.LatheGeometry(new THREE.SplineCurve(pf).getPoints(60),72),glassMat({opacity:.1,rim:.75}),[0,JR.pl+.01,0],g,{cast:false,recv:false});gl.renderOrder=4;
  const h=new THREE.Group();h.position.set(0,JR.pl+JR.h+.02,-.9);g.add(h);mesh(new THREE.CylinderGeometry(.95,.95,.16,64),std('#4A4640',{roughness:.6,metalness:.35}),[0,.08,.9],h);mesh(new THREE.CylinderGeometry(.16,.2,.12,32),M.darker,[0,.2,.9],h);
  let im,sb;if(two){const m=std(Y,{roughness:.36,metalness:.3,emissive:'#FFB400',emissiveIntensity:.16});const geo=coinGeo();geo.rotateX(Math.PI/2);im=new THREE.InstancedMesh(geo,m,24);im.castShadow=im.receiveShadow=true;im.frustumCulled=false;g.add(im);
    // a sandwich board: shows so far, none
    sb=new THREE.Group();sb.position.set(2.2,0,.75);g.add(sb);const b=board(1.3,1.36,.07,tex(780,816,(c,a,h1)=>{c.fillStyle=PAPER;c.fillRect(0,0,a,h1);txt(c,'Shows so far',a/2,170,{s:108,w:800,al:'center'});txt(c,'0',a/2,680,{s:560,w:900,al:'center'});}),null);b.rotation.x=-.12;sb.add(b);const l=mesh(rbox(1.2,1.25,.05,.02),M.darker,[0,.62,-.3],sb);l.rotation.x=.24;}
  const d=new THREE.Object3D();
  return t=>{g.visible=two?(t>16.4&&t<26.2):(t>1.5&&t<8.4);if(!g.visible)return;
    if(!two){const u=at(t,3.84,4.12,'in2');h.rotation.x=-2.55*(1-u)+(t>4.5?-Math.abs(shake(t,4.5,26,8,.07)):0);g.position.x=x+shake(t,4.5,34,8,.03);draw(t<4.44?' ':'₹0');return;}
    const n=t<19.86?0:t>21.28?250:10*Math.min(24,Math.floor((t-19.86)/.058));draw(n?`₹${n} crore`:'₹0');
    h.visible=false;
    for(let i=0;i<24;i++){const u=pr(t,jarFall(i)-.26,jarFall(i)),[a,b,c]=jarPos(i);const yy=lerp(6.5,b,E.in2(u)),nk=lerp(1,.8,pr(yy,JR.pl+1.05,JR.pl+1.4));d.position.set((a+(rnd(i)-.5)*.03)*nk,u<=0?-9:yy,c*nk);d.rotation.set((1-u)*1.1+(rnd(i+3)-.5)*.13,i,(rnd(i+8)-.5)*.13);d.scale.setScalar(1);d.updateMatrix();im.setMatrixAt(i,d.matrix);}im.instanceMatrix.needsUpdate=true;
    const u=E.back(pr(t,22.6,22.95));sb.visible=u>.01;sb.rotation.x=(1-u)*1.5;};}

// ---------- 3. the split-flap board ----------
export const FB={y:1.95,top:3.12};
function flap(w){const g=new THREE.Group();g.position.set(X.flap,0,0);w.add(g);const cw=.455,ch=.84;
  mesh(rbox(4.0,2.3,.42,.1),M.dark,[0,FB.y,-.1],g);for(const s of[-1,1])mesh(rbox(.16,1.0,.3,.03),M.darker,[s*1.5,.42,-.1],g);mesh(rbox(3.6,.1,.9,.04),M.darker,[0,.06,-.1],g);mesh(rbox(3.9,.95,.1,.03),M.darker,[0,.5,-.2],g);
  const AB=' ABCDEFGHIJKLMNOPQRSTUVWXYZ?';const T={};const tt=(ch0,half)=>{const k=ch0+half;return T[k]||(T[k]=tex(220,200,(c,a,h)=>{c.fillStyle=half?'#191816':'#201E1C';c.fillRect(0,0,a,h);c.translate(0,half?-200:0);txt(c,ch0,a/2,312,{s:310,w:900,al:'center',col:INK,ls:0});}));};
  const R=[['COMPANY?','PEN     '],['        ','MARUDHAR']];const tiles=[];
  R.forEach(([a,b],r)=>{for(let i=0;i<8;i++){const o=new THREE.Group();o.position.set((i-3.5)*(cw+.022),FB.y+(r?-.5:.42),.125);g.add(o);
    const mk=(y)=>{const m=mesh(new THREE.PlaneGeometry(cw,ch/2-.008),new THREE.MeshStandardMaterial({roughness:.6}),[0,y,0],o,{cast:false});return m;};const up=mk(ch/4),lo=mk(-ch/4);const pv=new THREE.Group();pv.position.z=.012;o.add(pv);const fa=mesh(new THREE.PlaneGeometry(cw,ch/2-.008),new THREE.MeshStandardMaterial({roughness:.6}),[0,ch/4,.002],pv,{cast:false}),fb=mesh(new THREE.PlaneGeometry(cw,ch/2-.008),new THREE.MeshStandardMaterial({roughness:.6}),[0,ch/4,-.002],pv,{cast:false});fb.rotation.x=Math.PI;
    const n=9+i%3,t0=16.05+i*.03,t1=(r?17.02:16.84)+i*.035;const seq=[a[i]];for(let j=1;j<n;j++)seq.push(AB[1+Math.floor(rnd(i*7+j*13+r*31)*26)]);seq.push(b[i]);tiles.push({up,lo,pv,fa,fb,seq,t0,t1,n});}});
  face(3.6,.24,tex(1800,120,(c,a,h)=>{c.clearRect(0,0,a,h);txt(c,"KING\u2019S INDIA DISTRIBUTOR",a/2,86,{mono:1,s:74,al:'center',col:'#C9C4B8',ls:7});}),[0,FB.y-1.03,.125],g,{tr:1});
  const set=(m,x)=>{if(m.material.map!==x){m.material.map=x;m.material.needsUpdate=true;}};
  return t=>{g.visible=t>13&&t<20.4;if(!g.visible)return;for(const q of tiles){const u=pr(t,q.t0,q.t1)*q.n,i=Math.min(q.n-1,Math.floor(u)),f=u>=q.n?1:u-i;const a=q.seq[i],b=q.seq[i+1];set(q.up,tt(b,0));set(q.lo,tt(a,1));set(q.fa,tt(a,0));set(q.fb,tt(b,1));q.pv.rotation.x=Math.PI*E.in2(f);if(f>=1)set(q.lo,tt(b,1));q.pv.visible=f<1;if(u<=0){set(q.up,tt(a,0));set(q.lo,tt(a,1));q.pv.visible=false;}}
    g.position.y=-Math.abs(shake(t,15.72,22,8,.03));};}

// ---------- 4. the balance: what Pen paid against your ticket ----------
export const SC={y:3.3,l:1.34,drop:1.8};
export const tilt=t=>.24-.055*at(t,25.6,25.8)+shake(t,25.62,13,3.2,.05);
export const panR=t=>{const a=tilt(t);return[X.sc+Math.cos(a)*SC.l,SC.y+Math.sin(a)*SC.l-SC.drop];};
function scale(w){const g=new THREE.Group();g.position.set(X.sc,0,-.1);w.add(g);mesh(new THREE.CylinderGeometry(.75,.85,.18,64),M.darker,[0,.09,0],g);mesh(new THREE.CylinderGeometry(.07,.1,SC.y,32),M.metal,[0,SC.y/2,0],g);mesh(new THREE.SphereGeometry(.14,32,24),M.metal,[0,SC.y+.04,0],g);
  const beam=new THREE.Group();beam.position.y=SC.y;g.add(beam);mesh(rbox(SC.l*2+.1,.11,.13,.04),M.metal,[0,0,0],beam);
  const pan=()=>{const p=new THREE.Group();g.add(p);mesh(new THREE.CylinderGeometry(.74,.66,.09,64),M.brass,[0,-SC.drop-.045,0],p);for(let i=0;i<3;i++){const a=[0,Math.PI,-Math.PI/2][i],A=new THREE.Vector3(0,0,0),B=new THREE.Vector3(Math.cos(a)*.62,-SC.drop,Math.sin(a)*.62);const L=A.distanceTo(B);const m=mesh(new THREE.CylinderGeometry(.012,.012,L,8),M.metal,[(A.x+B.x)/2,(A.y+B.y)/2,(A.z+B.z)/2],p,{cast:false});m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),B.clone().sub(A).normalize());}return p;};
  const L=pan(),R=pan();
  mesh(rbox(1.36,1.1,.62,.07),std('#38352F',{roughness:.5,metalness:.35}),[0,-SC.drop+.55,.06],L);face(1.29,1.03,tex(860,690,(c,a,h)=>{c.clearRect(0,0,a,h);txt(c,'Pen paid',a/2,180,{s:128,w:800,al:'center',col:'#C9C4B8'});txt(c,'₹250',a/2,410,{s:250,w:900,al:'center',col:INK});txt(c,'crore',a/2,600,{s:180,w:900,al:'center',col:INK});}),[0,-SC.drop+.55,.375],L,{tr:1});
  const tk=board(1.15,1.0,.05,tex(736,640,(c,a,h)=>{c.fillStyle=PAPER;c.fillRect(0,0,a,h);txt(c,'Your ticket',a/2,170,{s:112,w:800,al:'center'});txt(c,'₹42',a/2,480,{s:310,w:900,al:'center'});}),null,{k:'nnnn',notch:.07});tk.position.set(0,-SC.drop,.1);R.add(tk);
  return t=>{g.visible=t>22.4&&t<28.6;if(!g.visible)return;const a=tilt(t);beam.rotation.z=a;L.position.set(-Math.cos(a)*SC.l,SC.y-Math.sin(a)*SC.l,0);R.position.set(Math.cos(a)*SC.l,SC.y+Math.sin(a)*SC.l,0);const s=shake(t,25.62,9,2.4,.05);L.rotation.z=s;R.rotation.z=-s;};}

// ---------- 5. the slot board: 59 holes, one coin = Rs 10 crore. Ten columns, so one column is one tenth. ----------
export const BD={p:.44,s:.47,y0:.98,z:0,cols:10,rows:6};export const bx=c=>X.bd+(c-4.5)*BD.p,by=r=>BD.y0+r*BD.p;BD.top=BD.y0+5.5*BD.p+.07;
export const bdFall=i=>32.42+i*.115;
function slots(w){const g=new THREE.Group();g.position.set(X.bd,0,0);w.add(g);const W=10*BD.p+.22,H=6*BD.p+.14,y0=BD.y0-BD.p/2-.07;
  const s=new THREE.Shape();s.moveTo(-W/2,0);s.lineTo(W/2,0);s.lineTo(W/2,H);s.lineTo(-W/2,H);s.closePath();const holes=[];for(let c=0;c<10;c++)for(let r=0;r<6;r++){if(c===9&&r===5)continue;const h=new THREE.Path();h.absarc((c-4.5)*BD.p,by(r)-y0,BD.p*.405,0,Math.PI*2,true);s.holes.push(h);holes.push([c,r]);}
  const pm=std('#3B3834',{roughness:.5,metalness:.25});const pl=z=>mesh(new THREE.ExtrudeGeometry(s,{depth:.06,bevelEnabled:true,bevelSize:.008,bevelThickness:.012,bevelSegments:2,curveSegments:36}),pm,[0,y0,z],g);pl(.07);
  mesh(new THREE.BoxGeometry(W,H,.04),std('#0F0E0D',{roughness:.95}),[0,y0+H/2,-.13],g);for(const k of[-1,1])mesh(rbox(.1,H+.02,.3,.03),M.darker,[k*(W/2+.03),y0+H/2,-.01],g);
  mesh(rbox(W+.3,.6,.62,.05),M.darker,[0,.36,0],g);face(W,.5,tex(1800,200,(c,a,h)=>{c.clearRect(0,0,a,h);txt(c,'For Pen to get ₹250 crore back',a-50,130,{s:88,w:800,al:'right',col:INK});}),[0,.36,.316],g,{tr:1});for(const k of[-1,1])mesh(rbox(.5,.1,1.1,.04),M.darker,[k*1.9,.05,0],g);
  const rm=new THREE.MeshStandardMaterial({color:'#8D887C',emissive:'#ECE8DF',emissiveIntensity:0,roughness:.5}),rings=holes.map(([c,r])=>{const m=mesh(new THREE.TorusGeometry(BD.p*.41,.014,10,44),rm.clone(),[(c-4.5)*BD.p,by(r),.145],g,{cast:false});return{m,c,r};});
  const m=std(Y,{roughness:.36,metalness:.3,emissive:'#FFB400',emissiveIntensity:.2});const im=new THREE.InstancedMesh(coinGeo(),m,6);im.castShadow=true;im.frustumCulled=false;g.add(im);
  const fr=new THREE.Group();g.add(fr);const ym=new THREE.MeshStandardMaterial({color:Y,emissive:'#FFB400',emissiveIntensity:.4});const fw=BD.p+.02,fh=6*BD.p+.04;for(const k of[-1,1]){mesh(new THREE.BoxGeometry(.03,fh,.03),ym,[bx(0)-X.bd+k*fw/2,y0+H/2,.17],fr,{cast:false});mesh(new THREE.BoxGeometry(fw+.03,.03,.03),ym,[bx(0)-X.bd,y0+H/2+k*fh/2,.17],fr,{cast:false});}
  const tag=board(.98,.4,.05,tex(784,320,(c,a,h)=>{c.fillStyle=Y;c.fillRect(0,0,a,h);txt(c,'Day one',a/2,214,{s:180,w:900,al:'center'});}),null);tag.position.set(bx(0)-X.bd+.22,.16,.42);g.add(tag);
  const d=new THREE.Object3D();
  return t=>{g.visible=t>24.6&&t<37.4;if(!g.visible)return;g.position.y=lerp(-4.6,0,E.out3(pr(t,26.55,27.35)));
    // each column lights as the coin rolls over it
    const c0=t<28.6?-9:t>30.75?99:cx(t)[0];rings.forEach(({m,c})=>{const u=cl((c0-bx(c))/.22+.5);const dim=t>33.7&&c>0?1-.65*at(t,33.7,34.1):1;m.material.emissiveIntensity=u*.75*dim;});
    for(let i=0;i<6;i++){const u=i===5?(t>34.5?1:0):pr(t,bdFall(i),bdFall(i)+.27);d.position.set(bx(0)-X.bd,u<=0?-9:lerp(BD.top+.85,by(i),E.in2(u)),.0);d.rotation.set(0,0,rnd(i)*6);{const q=.41*(i===5?1:cl(u/.12,.01,1));d.scale.set(q,q,.6);}d.updateMatrix();im.setMatrixAt(i,d.matrix);}im.instanceMatrix.needsUpdate=true;
    const f=E.back(pr(t,33.72,34.0));fr.visible=f>.01;fr.scale.set(1,1,1);tag.visible=f>.01;tag.position.y=lerp(-.7,.16,f);tag.rotation.z=-.03;};}

// ---------- 6. the headline, and what is on its back ----------
export const NP={w:3.3,h:3.7,y:.1,l:[2.42,.98]};export const box=i=>{const c=i%3,r=Math.floor(i/3);return[(c-1)*1.0,1.92-r*1.03];};
function paper(w){const g=new THREE.Group();g.position.set(X.np,NP.y,0);w.add(g);const {w:W,h:H}=NP,S=440,px=W*S,py=H*S;const Yp=y=>py-y*S;
  const fr=tex(px,py,(c,a,h)=>{c.fillStyle='#F1EDE4';c.fillRect(0,0,a,h);txt(c,'The Headline',a/2,150,{s:120,w:900,al:'center'});c.fillStyle='#111';c.fillRect(70,196,a-140,7);c.fillRect(70,212,a-140,3);txt(c,'₹99 crore',66,Yp(2.5),{s:250,w:900,ls:-9});txt(c,'opening',66,Yp(1.93),{s:250,w:900,ls:-9});c.fillStyle='#CBC5B7';for(let i=0;i<3;i++)c.fillRect(70,Yp(1.68)+i*42,a-140-(i%2)*210,17);txt(c,'Profit!',66,Yp(.62),{s:300,w:900,ls:-9});c.fillStyle='#CBC5B7';for(let i=0;i<2;i++)c.fillRect(70,Yp(.36)+i*42,a-140-(i%2)*260,17);});
  const bk=tex(px,py,(c,a,h)=>{c.fillStyle='#F1EDE4';c.fillRect(0,0,a,h);txt(c,'Pen gets paid back',a/2,190,{s:142,w:900,al:'center'});txt(c,'INSTALMENTS',a/2,300,{mono:1,s:66,al:'center',col:'#6B675E',ls:12});c.fillStyle='#111';c.fillRect(70,370,a-140,7);
    for(let i=0;i<6;i++){const[x,y]=box(i),X0=a/2+x*S,Y0=Yp(y+.0);c.strokeStyle=i?'#A39E92':'#111';c.lineWidth=i?6:9;c.setLineDash(i?[24,16]:[]);c.beginPath();c.roundRect(X0-198,Y0-202,396,404,40);c.stroke();c.setLineDash([]);txt(c,i===5?'…':String(i+1),X0,Y0+(i===5?20:62),{s:180,w:900,al:'center',col:i?'#B9B3A5':'#111'});}});
  const b=board(W,H,.09,fr,bk,{r:.04});g.add(b);
  const ym=()=>new THREE.MeshStandardMaterial({color:Y,emissive:'#FFB400',emissiveIntensity:.3,roughness:.8,transparent:true,opacity:1});const ul=mesh(new THREE.PlaneGeometry(1,1),ym(),[0,2.4,.056],b,{cast:false}),sk=mesh(new THREE.PlaneGeometry(1,1),ym(),[0,.87,.056],b,{cast:false});
  const x0=-W/2+.16;NP.x0=x0;
  return t=>{g.visible=t>33.2&&t<41;if(!g.visible)return;const u=pr(t,34.55,35.05);g.position.y=NP.y+lerp(7.5,0,E.in2(u))+Math.abs(shake(t,35.05,17,8,.16));const f=at(t,37.55,37.98,'io');b.rotation.y=f*Math.PI;b.rotation.z=(1-u)*.12+shake(t,35.05,15,7,.02);b.position.y=Math.sin(f*Math.PI)*.25;
    const c=cx(t)[0]-X.np;const q=(m,a,z,L,h)=>{const v=t<a?0:t>z?L:cl(c-x0+.02,0,L);m.visible=v>.01;m.scale.set(Math.max(v,.001),h,1);m.position.x=x0-.02+v/2;};q(ul,35.42,36.25,2.74,.1);q(sk,36.76,37.2,2.1,.13);
    g.position.y-=at(t,39.45,39.9,'in2')*6;};}

export function buildSets(w){const u=[ticket(w),jar(w,X.jar,0),flap(w),jar(w,X.jar2,1),scale(w),slots(w),paper(w)];return t=>{u.forEach(f=>f(t));return{bulb:0};};}
