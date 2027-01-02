#!/bin/bash
cd "$(dirname "$0")"; rm -rf src; cp -r ../src src; ln -sfn ../node_modules node_modules; cp ../index.html .
cat >> src/main.js <<'X'
window.dbg=(ts)=>{const out=[];const N=24;const rc=new THREE.Raycaster();const own=new Set();coin.traverse(o=>own.add(o));own.add(halo);
 const v=new THREE.Vector3(),a=new THREE.Vector3(),b=new THREE.Vector3(),d=new THREE.Vector3();
 for(const t of ts){pose(t);scene.updateMatrixWorld(true);const L=[];scene.traverseVisible(o=>{if(o.isMesh&&!own.has(o)&&o.geometry.type!=='PlaneGeometry'||o.isMesh&&!own.has(o)&&o.material.map===undefined)L.push(o);});
  L.forEach(o=>{if(!o.material.__d){o.material.__d=1;o.material.side=THREE.DoubleSide;}if(o.isInstancedMesh){o.boundingSphere=null;}if(!o.name){let g=o.geometry;g.computeBoundingBox();const s=g.boundingBox.getSize(new THREE.Vector3());o.name=g.type+' '+s.toArray().map(x=>x.toFixed(2)).join('x');}});
  const hit={};const R=CR*.97;for(const z of[0,-CT*.4,CT*.4])for(let i=0;i<N/2;i++){const an=i/N*2*PI;a.set(Math.cos(an)*R,Math.sin(an)*R,z);b.set(-a.x,-a.y,z);coin.localToWorld(a);coin.localToWorld(b);d.copy(b).sub(a);const len=d.length();rc.set(a,d.normalize());rc.far=len;rc.near=0;for(const h of rc.intersectObjects(L,false)){hit[h.object.name]=Math.max(hit[h.object.name]||0,Math.min(h.distance,len-h.distance));}}
  let vis=0,tot=0;let mn=[1e9,1e9],mx=[-1e9,-1e9];for(let i=0;i<=16;i++){const an=i/16*2*PI,r=i==16?0:CR*.9;a.set(Math.cos(an)*r,Math.sin(an)*r,0);coin.localToWorld(a);v.copy(a).project(cam);const sx=(v.x+1)*540,sy=(1-v.y)*960;mn=[Math.min(mn[0],sx),Math.min(mn[1],sy)];mx=[Math.max(mx[0],sx),Math.max(mx[1],sy)];d.copy(a).sub(cam.position);const len=d.length();rc.set(cam.position,d.normalize());rc.near=0;rc.far=len-.3*coin.scale.x;tot++;if(!rc.intersectObjects(L.filter(o=>o.material.opacity===1),false).length)vis++;}
  let low=1e9;for(let i=0;i<32;i++){a.set(Math.cos(i/16*PI)*CR,Math.sin(i/16*PI)*CR,0);coin.localToWorld(a);low=Math.min(low,a.y);}
  out.push([t,hit,vis/tot,[...mn,...mx].map(Math.round),+low.toFixed(3),coin.position.toArray().map(x=>+x.toFixed(2))]);}return out;};
X
node_modules/.bin/esbuild src/main.js --bundle --loader:.woff=dataurl --loader:.png=dataurl --outfile=bundle.js --log-level=error
