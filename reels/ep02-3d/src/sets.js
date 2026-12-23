// The world: every prop the coin meets, laid out along one floor. Each set has an x origin and an update(t).
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import opentype from 'opentype.js';
import {Y,INK,MID,DIM,PAPER,cl,lerp,pr,E,rnd,tex,txt} from './lib.js';
export const X={bulb:0,cal:3.7,meter:12,safe:22,book:25.8,rate:35,bill:43,odi:52,up:60,cash:70,house:79,phone:87,end:91.5};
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

// ---------- 1. bulb + calendar ----------
function bulb(w){const g=new THREE.Group();g.position.set(X.bulb,3.05,0);w.add(g);
  const prof=[[.40,1.02],[.42,.86],[.5,.66],[.72,.42],[.98,.12],[1.08,-.22],[1.02,-.58],[.82,-.88],[.5,-1.08],[.2,-1.16],[.001,-1.18]].map(a=>new THREE.Vector2(...a));
  const curve=new THREE.SplineCurve(prof).getPoints(40);const gm=glassMat({opacity:.1,rim:.8});
  const glass=mesh(new THREE.LatheGeometry(curve,72),gm,null,g,{cast:false,recv:false});glass.renderOrder=3;
  const base=new THREE.Group();g.add(base);mesh(new THREE.CylinderGeometry(.42,.42,.5,48),M.brass,[0,1.24,0],base);for(let i=0;i<4;i++){const r=mesh(new THREE.TorusGeometry(.425,.035,10,48),M.brass,[0,1.06+i*.12,0],base);r.rotation.x=Math.PI/2+.05;}
  mesh(new THREE.CylinderGeometry(.24,.4,.22,48),M.darker,[0,1.6,0],base);mesh(new THREE.CylinderGeometry(.035,.035,9,12),M.darker,[0,6.2,0],base);
  const wires=new THREE.Group();g.add(wires);for(const s of[-1,1]){const cv=new THREE.CatmullRomCurve3([new THREE.Vector3(s*.1,1,0),new THREE.Vector3(s*.2,.6,0),new THREE.Vector3(s*.44,.1,0),new THREE.Vector3(s*.41,-.2,0)]);mesh(new THREE.TubeGeometry(cv,20,.016,8),M.metal,null,wires);}
  // shards: the lathe cut into patches that fly off when it breaks
  const shards=[];const nu=16,nv=8;for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const pts=curve.slice(Math.floor(j*40/nv),Math.floor((j+1)*40/nv)+1);const pg=new THREE.LatheGeometry(pts,2,i/nu*6.2832,6.2832/nu);pg.computeBoundingSphere();const cc=pg.boundingSphere.center.clone();pg.translate(-cc.x,-cc.y,-cc.z);
    const m=mesh(pg,glassMat({opacity:.34}),null,g,{cast:false,recv:false});m.visible=false;shards.push({m,cc,k:i+j*nu});}
  const light=new THREE.PointLight('#FFC93C',0,14,1.6);light.position.set(0,-.2,-1.0);g.add(light);
  const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(256,256,(c,s)=>{const r=c.createRadialGradient(128,128,0,128,128,128);r.addColorStop(0,'rgba(255,205,60,.85)');r.addColorStop(.35,'rgba(255,190,40,.28)');r.addColorStop(1,'rgba(255,180,30,0)');c.fillStyle=r;c.fillRect(0,0,s,s);}),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));halo.scale.set(5.4,5.4,1);halo.position.z=-.6;g.add(halo);
  const T0=4.78;
  return t=>{g.visible=t<9;const on=t<.34?1:t<.44?.12:t<.52?.8:t<.6?.2:t<3.92?1+.04*Math.sin(t*31):t<4.05?.25:t<4.2?.9:t<4.36?.15:t<4.5?.65:t<4.62?.1:t<4.7?.4:0;
    light.intensity=on*26;halo.material.opacity=on*.9;gm.emissive=new THREE.Color('#FFC22E');gm.emissiveIntensity=on*.35;gm.opacity=.07+on*.07;
    const sw=Math.sin(t*1.3)*.035;g.position.y=3.05;base.position.y=wires.position.y=E.in2(pr(t,5.0,5.75))*6;g.rotation.z=t<T0?sw:sw+Math.sin((t-T0)*7)*Math.exp(-(t-T0)*1.8)*.09;
    glass.visible=t<T0;const u=t-T0;for(const s of shards){s.m.visible=u>=0&&u<3;if(u<0)continue;const a=Math.atan2(s.cc.z,s.cc.x),v=.7+rnd(s.k)*1.7;let y=s.cc.y+(.9*rnd(s.k+40)-.25)*u-4.9*u*u;const fl=-3.02;const land=y<fl;if(land)y=fl+rnd(s.k)*.02;const tf=land?Math.sqrt(Math.max(.01,(s.cc.y-fl)/4.9))+.08:u;const d=Math.min(u,tf);
      s.m.position.set(s.cc.x+Math.cos(a)*v*d,y,s.cc.z+Math.sin(a)*v*d*(Math.sin(a)>0?.3:1));s.m.rotation.set(rnd(s.k+1)*9*d,rnd(s.k+2)*9*d,rnd(s.k+3)*9*d);if(land)s.m.rotation.x=Math.PI/2+rnd(s.k)*.2;s.m.material.opacity=.34*(1-pr(u,1.0,2.1));}
    return{on};};}
function page(top,big,foot,hot){return tex(1024,1100,(c,w,h)=>{c.fillStyle=PAPER;c.fillRect(0,0,w,h);c.fillStyle='#24221F';c.fillRect(0,0,w,210);txt(c,top,w/2,136,{mono:1,s:62,al:'center',col:'#ECE8DF',ls:10});txt(c,big,w/2,680,{s:350,w:900,al:'center'});if(foot){if(hot){c.fillStyle=Y;c.fillRect(120,800,w-240,150);}txt(c,foot,w/2,902,{s:86,w:900,al:'center'});}});}
function calendar(w){const g=new THREE.Group();g.position.set(X.cal,0,-.1);w.add(g);const PW=2.1,PH=2.25;
  const back=mesh(rbox(PW+.16,PH+.2,.1,.04),M.dark,[0,PH/2+.12,-.1],g);const leg=mesh(rbox(PW+.16,PH+.2,.08,.04),M.darker,[0,PH/2,-.75],g);leg.rotation.x=.5;
  const T=[page('APRIL TO JUNE','APR','Interest due'),page('APRIL TO JUNE','MAY','Interest due'),page('UTTAR PRADESH','JUNE','₹300 cr pending',1)];
  const pg=T.map((t,i)=>{const h=new THREE.Group();h.position.set(0,PH+.12,.02-i*.018);g.add(h);const m=mesh(new THREE.PlaneGeometry(PW,PH,1,14),new THREE.MeshStandardMaterial({map:t,roughness:.85,side:THREE.DoubleSide}),[0,-PH/2,0],h);m.userData.base=m.geometry.attributes.position.array.slice();return{h,m};});
  for(let i=0;i<9;i++){const r=mesh(new THREE.TorusGeometry(.085,.016,8,20),M.metal,[-.88+i*.22,PH+.14,-.03],g);r.rotation.y=Math.PI/2;}
  const F=[5.5,6.3];
  return t=>{g.visible=t>4.86&&t<11;pg.forEach((p,i)=>{const u=i<2?pr(t,F[i],F[i]+.6):0;const l=E.io(pr(u,0,.35)),f=pr(u,.25,1);p.h.position.set(f*2.6,PH+.12+Math.sin(l*Math.PI/2)*.12-f*f*2.4,.02-i*.018+l*.35+f*1.1);p.h.rotation.set(l*.5-f*.3,f*.9,-f*1.1);const b=p.m.userData.base,a=p.m.geometry.attributes.position;const k=l*.55*(1-f*.3);for(let j=0;j<a.count;j++){const q=(PH/2-b[j*3+1])/PH;a.array[j*3+2]=k*q*q;}a.needsUpdate=true;p.h.visible=u<1;});
    const hit=t-7.32;const s=hit>0?Math.sin(hit*26)*Math.exp(-hit*7)*.045:0;g.rotation.z=-s;g.position.x=X.cal+(hit>0?.07*(1-Math.exp(-hit*9)):0);};}

// ---------- 2. the meter ----------
function meter(w){const g=new THREE.Group();g.position.set(X.meter,0,0);w.add(g);
  mesh(rbox(3.2,4.3,.7,.22),M.dark,[0,2.3,-.62],g);mesh(rbox(1.5,.5,.8,.1),M.darker,[0,.2,-.5],g);
  mesh(rbox(2.72,3.72,.2,.16),std('#DDD9CF',{roughness:.7}),[0,2.32,-.33],g);
  const ft=tex(1360,1860,(c,w0,h)=>{c.clearRect(0,0,w0,h);txt(c,'INTEREST OWED TO YOU',w0/2,190,{mono:1,s:58,al:'center',ls:8});txt(c,'HOW OFTEN',w0/2,1500,{mono:1,s:58,al:'center',ls:8});txt(c,'Every year',w0/2,1690,{s:170,w:900,al:'center'});c.strokeStyle='#B9B4A8';c.lineWidth=4;c.strokeRect(70,60,w0-140,h-120);});
  face(2.72,3.72,ft,[0,2.32,-.225],g,{tr:1});
  const dt=tex(256,2560,(c,a,b)=>{c.fillStyle='#F4F1EA';c.fillRect(0,0,a,b);for(let i=0;i<10;i++){txt(c,String(i),a/2,i*256+216,{s:230,w:900,al:'center'});}});
  const drums=[];for(let i=0;i<4;i++){const m=new THREE.MeshStandardMaterial({map:dt,roughness:.6});const cy=new THREE.CylinderGeometry(.62,.62,.5,60,1,true);const uv=cy.attributes.uv;for(let k=0;k<uv.count;k++){const u=uv.getX(k),v=uv.getY(k);uv.setXY(k,1-v,u);}cy.rotateZ(Math.PI/2);const d=mesh(cy,m,[-.81+i*.54,3.16,-.72],g,{cast:false});drums.push(d);}
  // mask the drums to a window
  for(const y of[3.16+.39,3.16-.39])mesh(rbox(2.36,.32,.2,.04),M.darker,[0,y,-.15],g);for(const x of[-1.13,1.13])mesh(rbox(.1,.9,.2,.03),M.darker,[x,3.16,-.15],g);
  mesh(rbox(1.9,.5,.1,.05),M.darker,[0,1.98,-.25],g);                     // slot the disc spins in
  const gl=mesh(rbox(2.9,3.9,.5,.2),glassMat({opacity:.05,rim:.15}),[0,2.32,.14],g,{cast:false,recv:false});gl.renderOrder=4;
  const st=mesh(new THREE.PlaneGeometry(.5,4.4),new THREE.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.06,depthWrite:false}),[-.7,2.35,.42],g,{cast:false,recv:false});st.rotation.z=-.35;st.scale.y=.72;st.renderOrder=5;
  const D=[2,0,2];
  return t=>{g.visible=t>6&&t<17;const yr=3+E.io(pr(t,11.1,11.5))+E.io(pr(t,12.05,12.45))+E.io(pr(t,12.85,13.25));drums.forEach((d,i)=>{const n=i<3?D[i]:yr;d.rotation.x=dig(n);});gl.position.y=2.32;
    const v=t>10.2&&t<13.8?Math.sin(t*70)*.004:0;g.position.x=X.meter+v;};}
const dig=n=>(9.5-n)*Math.PI/5;

// ---------- 3. the safe ----------
function safe(w){const g=new THREE.Group();g.position.set(X.safe,0,-.6);w.add(g);const W=3.3,H=3.3,D=1.9,t0=.24;
  const b=std('#3A3835',{roughness:.45,metalness:.35}),inn=std('#1B1A18',{roughness:.9});
  mesh(rbox(W,t0,D,.05),b,[0,.32,0],g);mesh(rbox(W,t0,D,.05),b,[0,H+.2,0],g);for(const s of[-1,1])mesh(rbox(t0,H,D,.05),b,[s*(W/2-t0/2),H/2+.26,0],g);mesh(rbox(W,H,t0,.05),inn,[0,H/2+.26,-D/2+.1],g);
  for(const s of[-1,1])mesh(new THREE.CylinderGeometry(.16,.12,.22,24),M.darker,[s*1.25,.1,.5],g);
  mesh(rbox(W-.5,.1,D-.3,.03),b,[0,1.26,0],g);                             // shelf the coin rests on
  const plate=mesh(rbox(2.3,.42,.08,.04),std('#DDD9CF'),[0,H+.62,.6],g);face(2.2,.36,tex(1100,180,(c,a,h)=>{c.clearRect(0,0,a,h);txt(c,'YOUR POWER COMPANY',a/2,118,{mono:1,s:72,al:'center',ls:9});}),[0,H+.62,.65],g,{tr:1});mesh(rbox(.1,.3,.06,.02),M.metal,[-.7,H+.36,.58],g);mesh(rbox(.1,.3,.06,.02),M.metal,[.7,H+.36,.58],g);
  // bills that go in behind the coin
  const bt=n=>tex(560,760,(c,a,h)=>{c.fillStyle=PAPER;c.fillRect(0,0,a,h);txt(c,'BILL',44,96,{mono:1,s:44});const al=n>1?'right':'left',tx=n>1?a-44:44;txt(c,'Month',tx,250,{s:110,w:800,al});txt(c,String(n),tx,520,{s:300,w:900,al});c.fillStyle='#C9C4B8';for(let i=0;i<4;i++)c.fillRect(44,590+i*36,a-88-(i%2)*120,12);});
  const bills=[1,2].map(n=>mesh(new THREE.BoxGeometry(.98,1.33,.02),[M.paper,M.paper,M.paper,M.paper,new THREE.MeshStandardMaterial({map:bt(n),roughness:.85}),M.paper],[0,0,0],g));
  // door
  const dh=new THREE.Group();dh.position.set(-W/2+.02,H/2+.26,D/2+.02);g.add(dh);const R=.78,sh=new THREE.Shape();const dw=W-.08,dhh=H+.02;sh.moveTo(0,-dhh/2);sh.lineTo(dw,-dhh/2);sh.lineTo(dw,dhh/2);sh.lineTo(0,dhh/2);sh.closePath();const ho=new THREE.Path();ho.absarc(dw/2,-.02,R,0,Math.PI*2,true);sh.holes.push(ho);
  const dg=new THREE.ExtrudeGeometry(sh,{depth:.2,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:3,curveSegments:64});mesh(dg,b,[0,0,0],dh);
  mesh(new THREE.TorusGeometry(R+.05,.08,20,72),M.metal,[dw/2,-.02,.24],dh);for(let i=0;i<8;i++){const a=i/8*6.283+.39;mesh(new THREE.SphereGeometry(.035,12,12),M.darker,[dw/2+Math.cos(a)*(R+.05),-.02+Math.sin(a)*(R+.05),.32],dh);}
  const pg=mesh(new THREE.CircleGeometry(R,64),glassMat({opacity:.1}),[dw/2,-.02,.14],dh,{cast:false,recv:false});pg.renderOrder=4;
  const wh=new THREE.Group();wh.position.set(dw-.38,-1.12,.3);dh.add(wh);mesh(new THREE.TorusGeometry(.24,.035,12,40),M.metal,[0,0,.08],wh);for(let i=0;i<3;i++){const s=mesh(new THREE.CylinderGeometry(.022,.022,.46,10),M.metal,[0,0,.08],wh);s.rotation.z=i*Math.PI/3;}mesh(new THREE.CylinderGeometry(.06,.06,.2,20),M.metal,[0,0,.02],wh).rotation.x=Math.PI/2;
  for(const y of[-1.1,1.1])mesh(new THREE.CylinderGeometry(.09,.09,.5,20),M.metal,[-.02,y,.1],dh);
  return t=>{g.visible=t>9&&t<23.08;const close=E.in2(pr(t,18.55,18.98)),open=E.out3(pr(t,21.2,21.7));dh.rotation.y=-2.95*(1-close)-2.6*open+ (t>18.98&&t<19.4?-Math.sin((t-18.98)*30)*Math.exp(-(t-18.98)*9)*.03:0);
    wh.rotation.z=-E.io(pr(t,19.02,19.6))*5+E.io(pr(t,20.95,21.25))*5;
    bills.forEach((m,i)=>{const u=E.out3(pr(t,16.95+i*.36,17.45+i*.36));m.visible=u>0;m.position.set(lerp(3.2,-.66+i*1.32,u),lerp(3.4,2.0,u)+Math.sin(u*Math.PI)*.5,lerp(3,-.42+i*.05,u));m.rotation.set(lerp(-.6,-.1,u),lerp(1.4,0,u),lerp(-.9,(i?-.07:.06),u));});
    const sk=t-20.32;g.position.y=sk>0?Math.abs(Math.sin(sk*20))*Math.exp(-sk*8)*.05:0;};}

// ---------- 4. the Act ----------
export const BK={w:3.1,h:3.9,lh:.44,y0:2.62};
function book(w){const g=new THREE.Group();g.position.set(X.book,0,-.2);w.add(g);const {w:W,h:H}=BK;const cloth=std('#2A2825',{roughness:.85}),edge=std('#CFC9BB',{roughness:.95});
  mesh(rbox(W+.14,H+.14,.1,.03),cloth,[0,H/2+.07,-.36],g);mesh(new THREE.BoxGeometry(W,H,.52),edge,[0,H/2+.07,-.06],g);const sp=mesh(rbox(.12,H+.14,.74,.04),cloth,[-W/2-.03,H/2+.07,-.06],g);
  const L=['The distribution licensee','shall pay interest','equivalent to','the bank rate or more …','on the security'];const px=1240,py=1560,S=px/W;
  face(W,H,tex(px,py,(c,a,h)=>{c.fillStyle='#F1EDE4';c.fillRect(0,0,a,h);}),[0,H/2+.07,.202],g);
  const hl=[1,3].map(i=>{const m=mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshStandardMaterial({color:Y,emissive:'#FFB400',emissiveIntensity:.25,roughness:.8}),[0,0,.212],g,{cast:false});return{m,i};});
  const ws=[];const tt=tex(px,py,(c,a,h)=>{c.clearRect(0,0,a,h);txt(c,'SECTION 47(4)',90,150,{mono:1,s:50,col:'#6B6A66'});txt(c,'EXCERPT',a-90,150,{mono:1,s:34,col:'#A39E92',al:'right'});c.fillStyle='#CFC9BB';c.fillRect(90,200,a-180,4);
    L.forEach((s,i)=>{const y=(H+.07-(BK.y0+.13-i*BK.lh))*S+30;ws[i]=txt(c,s,90,y,{s:i===1||i===3?96:80,w:i===1||i===3?900:500,col:i===1||i===3?'#111':'#4A4843'})/S;});c.fillStyle='#DDD7CA';for(let i=0;i<6;i++)c.fillRect(90,1290+i*40,a-180-(i%3)*170,14);});
  const tf=face(W,H,tt,[0,H/2+.07,.222],g,{tr:1});tf.renderOrder=2;BK.ws=ws;BK.x0=-W/2+90/S;
  const cv=new THREE.Group();cv.position.set(-W/2-.05,H/2+.07,.26);g.add(cv);mesh(rbox(W+.14,H+.14,.09,.03),cloth,[W/2+.05,0,0],cv);
  face(W,H,tex(1240,1560,(c,a,h)=>{c.clearRect(0,0,a,h);c.strokeStyle='#8D887C';c.lineWidth=6;c.strokeRect(80,80,a-160,h-160);txt(c,'THE',a/2,470,{mono:1,s:60,al:'center',col:'#C9C4B8',ls:14});txt(c,'Electricity',a/2,660,{s:190,w:900,al:'center',col:INK});txt(c,'Act',a/2,850,{s:190,w:900,al:'center',col:INK});txt(c,'2003',a/2,1130,{mono:1,s:110,al:'center',col:'#C9C4B8',ls:16});}),[W/2+.05,0,.055],cv,{tr:1});
  return t=>{g.visible=t>19.7&&t<34;const u=pr(t,19.86,20.3);const y=lerp(9,0,E.in2(u));const s=t-20.3;g.position.y=y+(s>0?Math.abs(Math.sin(s*15))*Math.exp(-s*8)*.18:0);g.rotation.z=(1-u)*.1+(s>0?Math.sin(s*15)*Math.exp(-s*7)*.02:0);
    cv.rotation.y=-E.io(pr(t,22.5,23.05))*2.75;
    hl.forEach(({m,i},k)=>{const c0=window.__coinx?window.__coinx(t)-X.book:0;const on=k?[25.5,26.75]:[23.3,24.5];const full=ws[i]+.1;let q=0;if(t>=on[0])q=t>=on[1]?full:cl(c0-BK.x0+.05,0,full);m.visible=q>.01;m.scale.set(Math.max(q,.001),.40,1);m.position.x=BK.x0-.05+q/2;m.position.y=BK.y0-i*BK.lh+.19;});};}

// ---------- extruded type ----------
let FONT;export const loadFont=async u=>{FONT=opentype.parse(await (await fetch(u)).arrayBuffer());};
function word(s,h,d,m){const p=FONT.getPath(s,0,0,h/ .727,{kerning:true});const sp=new THREE.ShapePath();for(const c of p.commands){if(c.type==='M')sp.moveTo(c.x,-c.y);else if(c.type==='L')sp.lineTo(c.x,-c.y);else if(c.type==='Q')sp.quadraticCurveTo(c.x1,-c.y1,c.x,-c.y);else if(c.type==='C')sp.bezierCurveTo(c.x1,-c.y1,c.x2,-c.y2,c.x,-c.y);}
  const sh=sp.toShapes(false);const a=new THREE.ExtrudeGeometry(sh,{depth:d,bevelEnabled:true,bevelSize:.02,bevelThickness:.025,bevelSegments:3,curveSegments:14});a.computeBoundingBox();const b=a.boundingBox;const o=new THREE.Mesh(a,m);o.castShadow=o.receiveShadow=true;o.userData.b=b;return o;}
export const RT={};
function rate(w){const g=new THREE.Group();g.position.set(X.rate,0,0);w.add(g);const m=std(PAPER,{roughness:.55}),H=1.06;const a=word('5',H,.42,m),b=word('76%',H,.42,m);const wa=a.userData.b.max.x-a.userData.b.min.x,wb=b.userData.b.max.x-b.userData.b.min.x,gap=.68,tot=wa+gap+wb;a.position.x=-tot/2-a.userData.b.min.x;b.position.x=-tot/2+wa+gap-b.userData.b.min.x;RT.dot=X.rate-tot/2+wa+gap/2;RT.w=tot;g.add(a,b);
  return t=>{g.visible=t>25&&t<37;const f=(o,t0)=>{const u=E.back(pr(t,t0,t0+.42));o.position.y=lerp(-2.6,.02,u);o.position.z=-.2;o.visible=t>t0;};f(a,28.35);f(b,28.95);};}

// ---------- 5. the bill ----------
export const BL={w:3.6,h:6.2,line:1.42};
function bill(w){const g=new THREE.Group();g.position.set(X.bill,0,-.3);w.add(g);const {w:W,h:H}=BL,px=1620,py=2790,S=px/W;const ly=py-(BL.line-.1)*S;
  const t0=tex(px,py,(c,a,h)=>{c.fillStyle='#F1EDE4';c.fillRect(0,0,a,h);txt(c,'Electricity bill',110,250,{s:150,w:900});txt(c,'THIS YEAR',a-110,240,{mono:1,s:44,al:'right',col:'#8A857A'});c.fillStyle='#111';c.fillRect(110,320,a-220,8);
    const R=['Energy charges','Fixed charges','Electricity duty','Fuel surcharge','Meter rent','Arrears'];R.forEach((r,i)=>{const y=470+i*205;txt(c,r,110,y,{s:78,w:500,col:'#55514A'});c.fillStyle='#CBC5B7';c.fillRect(a-110-240-(i%3)*60,y-48,240+(i%3)*60,40);c.fillStyle='#DED8CB';c.fillRect(110,y+64,a-220,3);});
    txt(c,'Total payable',110,1790,{s:104,w:900});c.fillStyle='#8A857A';c.fillRect(a-110-420,1722,420,64);});
  const sheet=mesh(new THREE.PlaneGeometry(W,H,1,40),new THREE.MeshStandardMaterial({map:t0,roughness:.9,side:THREE.DoubleSide}),[0,H/2+.1,0],g);
  const bend=y=>.55*Math.pow(cl((y-3.9)/2.4),2)*-1;const a=sheet.geometry.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,bend(a.getY(i)+H/2));sheet.geometry.computeVertexNormals();
  const hl=mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshStandardMaterial({color:Y,emissive:'#FFB400',emissiveIntensity:.25}),[0,BL.line,.012],g,{cast:false});
  const lt=tex(px,260,(c,a1,h)=>{c.clearRect(0,0,a1,h);txt(c,'Interest on security deposit',110,150,{s:62,w:800});txt(c,'CREDIT',a1-330,148,{mono:1,s:46,al:'right'});});face(W,260/S,lt,[0,BL.line,.022],g,{tr:1}).renderOrder=2;BL.x0=-W/2+110/S-.06;BL.x1=W/2-.62;
  return t=>{g.visible=t>28&&t<40;g.position.y=lerp(-6.6,0,E.out3(pr(t,29.75,30.35)));const c0=window.__coinx?window.__coinx(t)-X.bill:0;const q=t<33.95?0:t>34.95?BL.x1-BL.x0:cl(c0-BL.x0,0,BL.x1-BL.x0);hl.visible=q>.01;hl.scale.set(Math.max(q,.001),.24,1);hl.position.x=BL.x0+q/2;};}

// ---------- 6. coins at scale: one coin = Rs 20 crore ----------
export const N1=11,N2=231;export const odiFall=i=>37.55+i*.17;
export const upPos=i=>{const s=Math.floor(i/21),k=i%21;const col=s<4?[s-1.5,-.95]:s<8?[s-4-1.5,0]:[s-8-1,.95];return[X.up+col[0]*.98,CT/2+k*CT,col[1]*.98-.5];};
function coins(w){const m=std(Y,{roughness:.36,metalness:.3,emissive:'#FFB400',emissiveIntensity:.16});const geo=coinGeo();geo.rotateX(Math.PI/2);const im=new THREE.InstancedMesh(geo,m,N1-1+N2);im.castShadow=im.receiveShadow=true;im.frustumCulled=false;w.add(im);const d=new THREE.Object3D();
  const plate=(x,a,b,z=.95)=>{const g=new THREE.Group();g.position.set(x,0,z);w.add(g);const p=mesh(rbox(3.3,.62,.1,.05),std('#2B2926',{roughness:.6}),[0,.36,0],g);p.rotation.x=-.18;const f=face(3.2,.56,tex(1600,280,(c,w0,h)=>{c.clearRect(0,0,w0,h);txt(c,a,60,130,{s:98,w:900,col:INK});txt(c,b,60,226,{mono:1,s:52,col:'#C9C4B8',ls:4});}),[0,.36,.058],g,{tr:1});f.rotation.x=-.18;f.position.y=.367;return g;};
  const p1=plate(X.odi,'Odisha · Tata Power discoms','INTEREST CREDITED, 2024-25'),p2=plate(X.up,'Uttar Pradesh','DEPOSITS HELD, JUNE 2026',1.5);
  return t=>{im.visible=t>35&&t<50;p1.visible=t>34.5&&t<48;p2.visible=t>39&&t<50;for(let i=0;i<N1-1;i++){const u=pr(t,odiFall(i),odiFall(i)+.3);d.position.set(X.odi+(rnd(i)-.5)*.05,u<=0?-9:lerp(6,CT*1.25*(i+.5),E.in2(u)),-.3+(rnd(i+9)-.5)*.05);d.rotation.set((1-u)*1.4,i,0);d.scale.setScalar(1.25);d.updateMatrix();im.setMatrixAt(i,d.matrix);}
    for(let i=0;i<N2;i++){const[x,y,z]=upPos(i);const k=i%21,s=Math.floor(i/21);const t0=42.45+k*.115+s*.045;const u=pr(t,t0,t0+.28);d.position.set(x+(rnd(i)-.5)*.045,u<=0?-9:lerp(y+4.5,y,E.in2(u)),z+(rnd(i+5)-.5)*.045);d.rotation.set((1-u)*.8,rnd(i)*6,0);d.scale.setScalar(1);d.updateMatrix();im.setMatrixAt(N1-1+i,d.matrix);}im.instanceMatrix.needsUpdate=true;};}

// ---------- 7. cash, cheque, draft; the house on wheels ----------
export const CX=[X.cash-1.45,X.cash,X.cash+1.45],CH=1.95,FT=[49.72,50.5,51.05];
function cards(w){const D=[(c,a,h)=>{c.fillStyle='#E4E0D5';c.fillRect(0,0,a,h);for(let i=0;i<4;i++){c.fillStyle=i%2?'#D3CEC0':'#F4F1EA';c.fillRect(50,150+i*52,a-100,250);c.strokeStyle='#8A857A';c.lineWidth=5;c.strokeRect(50,150+i*52,a-100,250);}c.beginPath();c.arc(a/2,430,82,0,7);c.stroke();txt(c,'₹',a/2,472,{s:120,w:900,al:'center',ls:0});txt(c,'Cash',a/2,h-90,{s:130,w:900,al:'center'});},
   (c,a,h)=>{c.fillStyle='#F1EDE4';c.fillRect(0,0,a,h);c.strokeStyle='#8A857A';c.lineWidth=5;c.strokeRect(50,170,a-100,380);txt(c,'PAY',80,260,{mono:1,s:42});c.fillStyle='#8A857A';c.fillRect(190,256,a-280,5);c.fillRect(80,340,a-420,5);c.strokeRect(a-250,300,170,80);c.strokeStyle='#111';c.lineWidth=7;c.beginPath();c.moveTo(a-300,490);c.bezierCurveTo(a-260,410,a-240,540,a-200,460);c.bezierCurveTo(a-180,420,a-160,520,a-100,455);c.stroke();txt(c,'Cheque',a/2,h-90,{s:130,w:900,al:'center'});},
   (c,a,h)=>{c.fillStyle='#E4E0D5';c.fillRect(0,0,a,h);c.strokeStyle='#8A857A';c.lineWidth=5;c.strokeRect(50,170,a-100,380);c.strokeRect(64,184,a-128,352);txt(c,'DEMAND',a/2,300,{mono:1,s:56,al:'center'});txt(c,'DRAFT',a/2,370,{mono:1,s:56,al:'center'});c.beginPath();c.arc(a-150,470,48,0,7);c.stroke();c.fillStyle='#8A857A';c.fillRect(90,470,280,5);txt(c,'Draft',a/2,h-90,{s:130,w:900,al:'center'});}];
  const g=D.map((dr,i)=>{const h=new THREE.Group();h.position.set(CX[i],0,-.25);w.add(h);const fm=new THREE.MeshStandardMaterial({map:tex(640,960,dr),roughness:.8});const b=mesh(new THREE.BoxGeometry(1.3,CH,.12),[M.paper,M.paper,M.paper,M.paper,fm,M.paper],[0,CH/2,0],h);return h;});
  return t=>g.forEach((h,i)=>{h.visible=t>46&&t<56;const u=E.back(pr(t,FT[i],FT[i]+.34));h.rotation.x=-Math.PI/2*(1-u)+.0;const s=t-(FT[i]+.34);h.rotation.x+=s>0?Math.sin(s*20)*Math.exp(-s*7)*.05:0;});}
export const hx=t=>X.house+E.io(pr(t,53.15,54.35))*2.35-E.io(pr(t,55.45,56.2))*1.35+E.in2(pr(t,57.95,59.1))*9;
function house(w){const g=new THREE.Group();w.add(g);const wall=std('#E2DED4',{roughness:.8}),roof=std('#4A4641',{roughness:.7});mesh(rbox(2.3,1.7,1.7,.05),wall,[0,1.25,0],g);
  const s=new THREE.Shape();s.moveTo(-1.42,0);s.lineTo(1.42,0);s.lineTo(0,1.15);s.closePath();const r=mesh(new THREE.ExtrudeGeometry(s,{depth:2,bevelEnabled:true,bevelSize:.03,bevelThickness:.03}),roof,[0,2.08,-1],g);mesh(rbox(.3,.7,.3,.03),roof,[.72,2.85,-.2],g);
  mesh(rbox(.56,1.02,.08,.03),M.dark,[-.55,.94,.86],g);mesh(new THREE.SphereGeometry(.04,12,12),M.metal,[-.36,.94,.93],g);
  const wm=new THREE.MeshStandardMaterial({color:'#FFE9A8',emissive:'#FFCB45',emissiveIntensity:.7});mesh(rbox(.66,.6,.06,.03),wm,[.5,1.32,.85],g,{cast:false});for(const a of[[.05,.62],[.68,.05]])mesh(new THREE.BoxGeometry(a[0],a[1],.05),wall,[.5,1.32,.9],g);
  mesh(rbox(2.6,.16,1.9,.05),M.darker,[0,.36,0],g);const wh=[];for(const x of[-.85,.85])for(const z of[-.8,.8]){const q=mesh(new THREE.CylinderGeometry(.27,.27,.16,32),M.wheel,[x,.27,z],g);q.rotation.x=Math.PI/2;const h=mesh(new THREE.BoxGeometry(.3,.03,.06),M.metal,[0,z>0?.085:-.085,0],q);wh.push(q);}
  return t=>{g.visible=t>50.5&&t<59.3;const x=hx(t),v=(hx(t+.02)-hx(t-.02))/.04;const dr=E.bounce(pr(t,51.85,52.6));g.position.set(x,lerp(9,0,dr)+Math.abs(Math.sin(t*22))*Math.min(.03,Math.abs(v)*.02),-.75);g.rotation.z=cl(-v*.022,-.09,.09);wh.forEach(q=>q.rotation.y=-(x-X.house)/.27);wm.emissiveIntensity=.7*(1-pr(t,57.9,58.1));};}

// ---------- 8. the phone ----------
export const PH={w:3.0,h:4.6,y:2.45,pw:1000,ph:1560};
function phone(w){const g=new THREE.Group();g.position.set(X.phone,PH.y,-.2);w.add(g);mesh(rbox(PH.w,PH.h,.26,.22),std('#3B3936',{roughness:.3,metalness:.7}),null,g);
  const pw=PH.pw,phh=PH.ph,G='#F1EDE4',T1='#111',T2='#6B675E',LN='#D3CDBF';const st=tex(pw,phh,()=>{});const sc=face(PH.w-.18,PH.h-.18,st,[0,0,.138],g,{tr:1});sc.material.roughness=.35;let last=-1;const rr=(c,x,y,a,b,r,col)=>{c.fillStyle=col;c.beginPath();c.roundRect(x,y,a,b,r);c.fill();};
  const draw=t=>{const c=st.userData.c;c.clearRect(0,0,pw,phh);c.save();c.beginPath();c.roundRect(0,0,pw,phh,84);c.clip();c.fillStyle=G;c.fillRect(0,0,pw,phh);rr(c,380,28,240,54,27,'#111');
    const chat=E.io(pr(t,62.75,63.15));
    c.save();c.translate(-chat*pw,0);txt(c,'Electricity bill',70,230,{s:100,w:900});['Energy charges','Fixed charges','Electricity duty','Fuel surcharge'].forEach((r,i)=>{const y=380+i*140;txt(c,r,70,y,{s:62,w:500,col:T2});rr(c,690+i%3*40,y-44,240-i%3*40,36,8,LN);c.fillStyle=LN;c.fillRect(70,y+48,860,3);});
      const nt=E.sm(pr(t,61.95,62.25));rr(c,40,960,920,250,30,nt>.5?'#E2DCCF':Y);c.strokeStyle=nt>.5?'#8A857A':Y;c.lineWidth=7;c.setLineDash(nt>.5?[24,18]:[]);c.beginPath();c.roundRect(40,960,920,250,30);c.stroke();c.setLineDash([]);txt(c,'Interest on',84,1064,{s:76,w:900,col:nt>.5?'#A39E92':T1});txt(c,'security deposit',84,1156,{s:76,w:900,col:nt>.5?'#A39E92':T1});if(nt>.5){c.save();c.globalAlpha=nt;txt(c,'Not there?',728,1400,{s:84,w:900,al:'right'});c.restore();}c.restore();
    c.save();c.translate((1-chat)*pw,0);txt(c,'Power company',70,220,{s:92,w:900});txt(c,'CUSTOMER CARE',72,290,{mono:1,s:42,col:T2});c.fillStyle=LN;c.fillRect(0,340,pw,4);
      const lines=['Where is the','interest on my','security deposit?'];const tot=lines.join(' ').length;let k=Math.floor(pr(t,63.05,64.1)*tot);const snt=E.back(pr(t,64.3,64.65));
      if(t<64.3){rr(c,50,1090,700,380,60,'#fff');lines.forEach((l,i)=>{const s=l.slice(0,Math.max(0,k));k-=l.length+1;if(s)txt(c,s,100,1200+i*98,{s:74,w:700});});if(Math.floor(t*3)%2===0&&t>63.05){}}
      else{const y=lerp(1090,410,snt);rr(c,220,y,730,370,60,'#24221F');lines.forEach((l,i)=>txt(c,l,275,y+112+i*98,{s:74,w:700,col:INK}));
        const f=E.out3(pr(t,64.95,65.3));if(f>0){c.save();c.translate(0,(1-f)*760);rr(c,0,810,pw,900,64,'#CFC8B9');rr(c,430,832,140,10,5,'#A39E92');txt(c,'SEND THIS REEL TO',72,900,{mono:1,s:46,col:T2});['Papa','Flatmate','Home group'].forEach((p,i)=>{const y=940+i*166,u=pr(t,65.25+i*.36,65.4+i*.36);rr(c,50,y,900,142,40,'#fff');txt(c,p,100,y+96,{s:76,w:800});if(u>0){c.fillStyle=Y;c.beginPath();c.arc(870,y+71,48*Math.max(0,E.back(u)),0,7);c.fill();c.strokeStyle='#111';c.lineWidth=11;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(847,y+73);c.lineTo(864,y+91);c.lineTo(895,y+52);c.stroke();}});c.restore();}}
      c.restore();c.restore();st.needsUpdate=true;};
  return t=>{g.visible=t>58.6&&t<70;if(!g.visible)return;g.position.y=lerp(-3.4,PH.y,E.out3(pr(t,59.3,60.05)));g.rotation.y=-.10+.07*Math.sin((t-60)*.7);g.rotation.x=-.03;const q=t-64.28;g.position.z=-.2-(q>0?Math.sin(Math.min(q,.3)/.3*Math.PI)*.12:0);if(t!==last){draw(t);last=t;}const out=E.in2(pr(t,66.75,67.3));g.position.y-=out*7;};}

export function buildSets(w){const u=[bulb,calendar,meter,safe,book,rate,bill,coins,cards,house,phone].map(f=>f(w));return t=>{let on=0;u.forEach((f,i)=>{const r=f(t);if(!i&&r)on=r.on;});return{bulb:on};};}
