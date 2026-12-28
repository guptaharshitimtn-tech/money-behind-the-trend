import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {Y,INK,E,pr,rnd,tex} from './lib.js';import * as SETS from './sets.js';
// Stage 2: three stills only. The full coin path is Stage 3.
const W=1080,H=1920,PI=Math.PI,LX=86;let R,scene,cam,key,rim,fill,cl1,sets,vig,o,out;const grains=[];
const font=(w,s)=>`${Math.round(w)} ${s}px IV`;
function line(c,s,x,y,sz,w,col,t,t0,sp){c.save();c.font=font(w,sz);c.letterSpacing='0px';let cx=x;for(let i=0;i<s.length;i++){const p=t0<0?1:pr(t,sp&&i>=sp[0]?sp[1]+(i-sp[0])*.018:t0+i*.018,(sp&&i>=sp[0]?sp[1]+(i-sp[0])*.018:t0+i*.018)+.3);const wd=c.measureText(s[i]).width-sz*.033;if(p>0){c.globalAlpha=E.out2(p);if(p<1)c.filter=`blur(${((1-E.out2(p))*10).toFixed(1)}px)`;else c.filter='none';c.fillStyle=col;c.fillText(s[i],cx+(1-E.out3(p))*10,y);}cx+=wd;}c.restore();return cx;}
const width=(c,s,sz,w)=>{c.save();c.font=font(w,sz);let v=0;for(const ch of s)v+=c.measureText(ch).width-sz*.033;c.restore();return v;};

const SH=[
 {set:0,cam:[0,1.92,19.6,.035,0],h:[['You can cancel',900,118],['Harry Potter. Saudi can\u2019t.',300,84]],cap:['You can','cancel','*Harry Potter*'],on:3,peg:'EPISODE 3 \u00b7 4 JAN'},
 {set:1,cam:[0,1.62,19.6,.17,0],h:[['42% of the shares.',900,112],['Zero votes.',300,104]],cap:['And','*zero*','votes.'],on:3,peg:'SEC FILING \u00b7 27 NOV',src:'SAUDI ARABIA, ABU DHABI, QATAR',src2:'1 SEAT = 1%'},
 {set:2,cam:[.06,1.98,19.2,.03,-.06],h:[['They\u2019re stuck till April.',900,96],['You\u2019re not.',300,104]],cap:['You\u2019re','*not.*'],on:2,peg:'LOCK ENDS \u00b7 4 APR 2027',src:'SKYDANCE 8-K, SEC, 27 NOV 2026'}];
window.ready=async()=>{for(const f of['900 40px IV','800 40px IV','300 40px IV','500 40px IV','700 20px JM','400 20px JM'])await document.fonts.load(f,'\u20b9A1');await document.fonts.ready;
 R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;R.toneMapping=THREE.NeutralToneMapping;
 scene=new THREE.Scene();scene.background=new THREE.Color('#0E0E0D');scene.fog=new THREE.Fog('#0E0E0D',17,46);scene.environment=new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=.32;cam=new THREE.PerspectiveCamera(28,W/H,.1,120);
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(90,50),new THREE.MeshStandardMaterial({color:'#4A4845',roughness:.72,metalness:.05}));fl.rotation.x=-PI/2;fl.position.z=-8;fl.receiveShadow=true;scene.add(fl);
 key=new THREE.SpotLight('#FFF6E6',285,60,.52,.85,1.7);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.radius=7;key.shadow.bias=-.0004;key.shadow.normalBias=.03;key.shadow.camera.near=3;key.shadow.camera.far=40;scene.add(key,key.target);
 rim=new THREE.SpotLight('#DCE6FF',170,50,.7,.9,1.7);scene.add(rim,rim.target);fill=new THREE.HemisphereLight('#F4F0E8','#1A1917',.55);scene.add(fill);cl1=new THREE.PointLight('#FFC93C',2.4,4.5,1.7);scene.add(cl1);
 const mk=f=>{const g=new THREE.Group();scene.add(g);g.userData.c=f(g).userData.coin;return g;};sets=[mk(g=>SETS.doors(g)),mk(g=>SETS.theatre(g)),mk(g=>SETS.doors(g,{cal:1}))];
 out=document.getElementById('o');o=out.getContext('2d');for(let g=0;g<1;g++)grains.push(tex(540,960,(c,w,h)=>{const d=c.createImageData(w,h);for(let i=0;i<d.data.length;i+=4){const v=Math.floor(rnd(i*.731)*255);d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=9;}c.putImageData(d,0,0);}).userData.cv);
 vig=tex(W,H,(c)=>{const g=c.createRadialGradient(540,980,620,540,980,1290);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.6)');c.fillStyle=g;c.fillRect(0,0,W,H);const k=c.createLinearGradient(0,1380,0,1920);k.addColorStop(0,'rgba(8,8,7,0)');k.addColorStop(.35,'rgba(8,8,7,.62)');k.addColorStop(1,'rgba(8,8,7,.85)');c.fillStyle=k;c.fillRect(0,1380,W,540);const q=c.createLinearGradient(0,0,0,640);q.addColorStop(0,'rgba(8,8,7,.75)');q.addColorStop(.7,'rgba(8,8,7,.35)');q.addColorStop(1,'rgba(8,8,7,0)');c.fillStyle=q;c.fillRect(0,0,W,640);}).userData.cv;};
window.setup=()=>{};
window.frame=t=>{const S=SH[Math.round(t)];sets.forEach((g,i)=>g.visible=i===S.set);const[x,y,d,p,w]=S.cam;cam.position.set(x+Math.sin(w)*Math.cos(p)*d,y+Math.sin(p)*d,Math.cos(w)*Math.cos(p)*d);cam.lookAt(x,y,0);
 key.position.set(x+4.2,y+8.5,9.5);key.target.position.set(x,y-.6,-.2);rim.position.set(x-6,y+4.5,-5.5);rim.target.position.set(x,y-.5,0);const c0=sets[S.set].userData.c;cl1.position.set(c0[0],c0[1]-.2,c0[2]+.5);
 R.render(scene,cam);const c=o;c.globalAlpha=1;c.drawImage(R.domElement,0,0);c.drawImage(vig,0,0);c.drawImage(grains[0],0,0,W,H);
 c.save();c.font='400 25px JM';c.letterSpacing='5px';c.fillStyle='#77746D';c.fillText('THE MONEY BEHIND',LX,142);const lw=c.measureText('THE MONEY BEHIND ').width;c.font='700 25px JM';c.fillStyle=INK;c.fillText('THE TREND',LX+lw,142);
 let cx=LX;c.font='700 21px JM';c.letterSpacing='3px';c.lineWidth=2;[['RECEIPTS \u00b7 #4',INK],[S.peg,'#B9B5AB']].forEach(([s,k])=>{const w=c.measureText(s).width;c.strokeStyle='#77746D';c.strokeRect(cx,172,w+42,50);c.fillStyle=k;c.fillText(s,cx+22,205);cx+=w+42+16;});c.restore();
 let yy=372;S.h.forEach(([s,w,sz],i)=>{let z=sz;while(width(c,s,z,w)>908)z-=2;if(i)yy+=z*1.08+10;line(c,s,LX-3,yy,z,w,w<500?'#C2BEB4':INK,0,-1);});
 if(S.src){c.save();c.font='400 25px JM';c.letterSpacing='1.2px';c.fillStyle='#B9B5AB';c.fillText(S.src,LX,1452);if(S.src2){const w=c.measureText(S.src+'  ').width;c.font='700 25px JM';c.fillStyle=INK;c.fillText(S.src2,LX+w,1452);}c.restore();}
 c.save();c.font=font(800,50);c.letterSpacing='-1px';let X=LX;const sp=c.measureText(' ').width;S.cap.forEach((w0,i)=>{const h=w0[0]==='*',w=w0.replace(/\*/g,'');if(h&&i)X+=9;const ww=c.measureText(w).width;if(h){c.fillStyle=Y;c.fillRect(X-7,1524-45,ww+13,60);c.fillStyle='#111';}else c.fillStyle=INK;c.fillText(w,X,1524);X+=ww+sp+(h?3:0);});c.restore();
 return out.toDataURL('image/jpeg',.95);};
