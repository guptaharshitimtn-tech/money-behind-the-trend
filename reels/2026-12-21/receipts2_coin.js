// ---------- THE COIN: the money, one object from first frame to last ----------
// It travels scene to scene, acts on the props, and only sometimes becomes what the story names.
const CDK='#6B5200';
function coinG(x,y,r,t,o2={}){c.save();c.translate(x,y);c.rotate(o2.rot||0);c.scale(o2.sx??1,o2.sy??1);
  c.shadowColor='rgba(255,212,59,.55)';c.shadowBlur=r*.9;c.fillStyle=Y;c.beginPath();c.arc(0,0,r,0,7);c.fill();c.shadowBlur=0;
  if(r>13){c.strokeStyle=CDK;c.globalAlpha*=.55;c.lineWidth=Math.max(2,r*.08);c.beginPath();c.arc(0,0,r*.78,0,7);c.stroke();c.globalAlpha/=.55;
    T(o2.face||'₹',0,r*.36,{s:r*1.05,w:900,al:'center',col:CDK,ls:0});}
  c.restore();}
// object forms drawn with GL at a size where the object is about 2r across
function drawForm(f,x,y,r,t,o2={}){
  if(f==='coin')return coinG(x,y,r,t,o2);
  if(f==='coin1')return coinG(x,y,r,t,{...o2,face:'1'});
  const s=r/0.9;
  if(f==='hook'){c.save();const d=o2.door;if(d){c.beginPath();c.rect(d[0],d[1],d[2],d[3]);c.clip();}c.translate(x,y-400*s/100);c.rotate(Math.sin(t*2.4)*.06);GL('hook',0,400*s/100,s,t,{});c.restore();return;}
  if(f==='jar')return GL('jar',x,y,s,t,{dust:pr(t,q(17),q(17)+.6)});
  if(f==='plane'){c.save();c.translate(x,y);c.rotate(o2.rot||0);GL('plane',0,0,s,t,{});c.restore();return;}
  GL(f,x,y,s,t,o2);}
let CK=[];
function buildCoin(){const dw=(CW-40)/2,bw=CW-200;
  const zb=fit('BCCI got it all back.',CW,92);
  const wz=fit('Would you?',CW,150);const qd=[L+tw('Would you',wz,900)+tw('?',wz,900)*.5+2,1240-wz*.05];
  const hl0=L+36,hlw=tw('85 per cent of the net loss',44,800),hly=711;
  const tile=i=>L+i*((CW-60)/7+10)+(CW-60)/14;
  const kq=[L+kinW('kiska hai',84,300)+kinW('?',84,300)*.5+1,558-6];
  const dockB=L+40+tw('+ ₹3,92,00,000',58,900)+52;
  const zs=fit('Follow the money.',CW,96);
  CK=[
  {t:0,x:L+20+5*112+46,y:700,f:'coin',r:36},
  {t:q(1)+.5,d:.55,x:L+CW-80,y:975,r:38,arc:170,spin:[q(1)+.5,q(1)+1.9]},
  {t:q(2)+.35,d:.45,x:1190,y:620,r:34,arc:90},
  {t:q(2)+1.3,d:.5,x:dockB,y:880,r:30,arc:-60},
  {t:q(3)+.35,d:.45,x:qd[0],y:qd[1],r:Math.max(12,wz*.075),arc:130},
  {t:q(4)+.6,d:.55,x:L+dw/2,y:900,r:40,arc:150},
  {t:11.2,d:.6,x:L+dw/2,y:900,f:'ring',r:120},
  {t:q(5)+.7,d:.75,x:L+dw+40+dw/2+20,y:760,f:'hook',r:62,arc:120},
  {t:cu('deal')+.55,d:.55,x:L+CW/2+200,y:1090,f:'coin',r:30,arc:140},
  {t:q(7)+.6,d:.5,x:hl0+18,y:hly,r:22,arc:160},
  {t:q(7)+1.6,d:1.0,x:hl0+hlw+30,y:hly,r:22,roll:1,ease:eio},
  {t:cu('r25')+.15,d:.55,x:L+tw('₹25,000',170,900)+72,y:1112,r:40,arc:130,spin:[cu('r25')+.15,cu('r25')+1.2]},
  {t:q(10)+.35,d:.55,x:L+52,y:618,f:'coin1',r:38,arc:160},
  {t:q(11)+.4,d:.4,x:L+230,y:940,f:'coin',r:28,arc:70},
  {t:q(11)+1.2,d:.8,x:L+200+bw-30,y:940,r:28,roll:1,ease:eo},
  {t:q(12)+.5,d:.45,x:L+230,y:1060,r:28,arc:90},
  {t:cu('nothing')-.05,d:1.0,x:L+200+bw+6,y:1060,r:28,roll:1,ease:x=>x*x},
  {t:cu('nothing')+.75,d:.8,x:L+200+bw+60,y:2300,r:28,ease:x=>x*x,rotv:6},
  {t:q(13)+.5,jump:1,x:tile(0),y:-120,r:30},
  {t:q(13)+1.1,d:.6,x:tile(0),y:605,r:30,ease:x=>x*x},
  ...[1,2,3,4].map(i=>({t:q(13)+1.3+i*((40.55-q(13)-1.3)/4),d:.32,x:tile(i),y:605,r:30,arc:70})),
  {t:q(14)+.45,d:.45,x:tile(3),y:605,r:30,arc:110},
  {t:q(15)+.95,d:.5,x:kq[0],y:kq[1],r:11,arc:150},
  {t:q(16)+1.0,d:.7,x:L+CW-120,y:770,f:'jar',r:82,arc:80},
  {t:49.95,d:.8,x:L+CW-140,y:1072,f:'car',r:74,arc:40},
  {t:51.35,d:.5,x:L+40+tw('₹2,941',64,900)+48,y:1070-22,f:'coin',r:24,arc:130},
  {t:q(19)+.75,d:.65,x:L+CW-80,y:985,f:'phone',r:92,arc:140},
  {t:cu('send')+.3,d:.5,x:L+CW-80,y:985,f:'plane',r:100},
  {t:cu('send')+2.0,d:1.3,x:1300,y:640,f:'plane',r:100,arc:120,ease:x=>x*x},
  {t:q(20)-.2,jump:1,x:-90,y:820,f:'coin',r:30},
  {t:q(20)+.55,d:.7,x:L+40+tw('+ ₹3,92,00,000',58,900)+52,y:810,r:30,arc:90},
  {t:q(21)+.65,d:.55,x:L+40+tw('Up to ₹25,000',72,900)+52,y:1115,r:30,arc:120},
  {t:B.sg+.55,d:.55,x:L+tw('Not the headline',zs,300)+15,y:872,r:10,arc:120}];
  CK.forEach((k,i)=>{k.f=k.f||(i?CK[i-1].f==='coin1'?'coin':CK[i-1].f:'coin');k.d=k.d||0;});}
function coinState(t){let i=0;for(let j=0;j<CK.length;j++)if(t>=CK[j].t-CK[j].d)i=j;const k=CK[i];
  if(t>=k.t||i===0||k.jump)return {i,mv:0,k,x:k.x,y:k.y,r:k.r,f:k.f};
  const a=CK[i-1],u=cl((t-(k.t-k.d))/k.d),e=(k.ease||eio)(u);
  return {i,mv:1,u,e,a,k,x:lerp(a.x,k.x,e),y:lerp(a.y,k.y,e)-Math.sin(Math.PI*e)*(k.arc||0),r:lerp(a.r,k.r,e),f:k.f};}
const DOOR2=()=>{const dw=(CW-40)/2;return [L+dw+40+4,620+4,dw-8,560-8];};
function coin(t){const st=coinState(t);let {x,y,r,f}=st;
  if(!st.mv){ // at rest: breathe, spin, settle
    const k=st.k,lt=t-k.t;let sx=1,sy=1;
    if(k.spin&&t>=k.spin[0]&&t<=k.spin[1]){sx=Math.cos((t-k.spin[0])*9);}
    const land=lt<.5?Math.sin(lt*22)*Math.exp(-lt*7)*.18:0;sx*=1+land;sy*=1-land;
    if(f==='coin'||f==='coin1')y+=Math.sin(t*2.6)*2;
    if(f==='plane'){c.save();drawForm(f,x,y+Math.sin(t*3)*6,r,t,{rot:-.15});c.restore();return;}
    if(f==='hook'){drawForm(f,x,y,r,t,{door:DOOR2()});return;}
    if(f==='coin'||f==='coin1'){coinG(x,y,r,t,{sx,sy,face:f==='coin1'?'1':'₹'});return;}
    c.save();c.translate(x,y);c.scale(1+land*.6,1-land*.6);c.translate(-x,-y);drawForm(f,x,y,r,t);c.restore();return;}
  const a=st.a,k=st.k;
  if(a.f===k.f){ // plain travel: motion streak, roll or spin
    const rot=k.roll?(x-a.x)/r:(k.rotv?(t-(k.t-k.d))*k.rotv:0);
    if(f==='coin'){c.save();c.globalAlpha*=.22;for(let j=1;j<=4;j++){const p2=coinState(t-j*.022);coinG(p2.x,p2.y,p2.r*(1-j*.08),t,{});}c.restore();coinG(x,y,r,t,{rot});}
    else if(f==='plane'){drawForm(f,x,y,r,t,{rot:-.15-Math.sin(Math.PI*st.e)*.35});}
    else drawForm(f,x,y,r,t,{door:f==='hook'?DOOR2():null});
    return;}
  gooMorph(st,t);}
// liquid morph between two forms (only at the few story-object moments)
const GO=document.createElement('canvas');GO.width=W;GO.height=H;const gox=GO.getContext('2d');
(function(){const d=document.createElement('div');d.innerHTML='<svg width="0" height="0" style="position:absolute"><filter id="goo" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceGraphic" stdDeviation="11"/><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 30 -13"/></filter></svg>';document.body.appendChild(d.firstChild);})();
function sil(fn){const keep=c,dk=DK;c=gox;c.setTransform(keep.getTransform());DK=Y;try{fn();}finally{gox.setTransform(1,0,0,1,0,0);c=keep;DK=dk;}}
function blob(x,y,r){if(r<=0)return;c.fillStyle=Y;c.beginPath();c.arc(x,y,r,0,7);c.fill();}
const hs=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v);};
function elastic(x){x=cl(x);if(x===0||x===1)return x;return Math.pow(2,-9*x)*Math.sin((x*10-.75)*(2*Math.PI)/3.2)+1;}
function gooMorph(st,t){const a=st.a,k=st.k,p=st.u;const melt=eio(pr(p,0,.5)),form=pr(p,.4,1);
  const x0=a.x,y0=a.y,x1=k.x,y1=k.y;const same=Math.hypot(x1-x0,y1-y0)<30;
  gox.setTransform(1,0,0,1,0,0);gox.clearRect(0,0,W,H);
  sil(()=>{c.shadowBlur=0;
    if(melt<1)drawForm(a.f,x0,y0,a.r*lerp(1,.25,melt),t,{});
    if(form>0)drawForm(k.f,x1,y1,k.r*lerp(.08,1,elastic(form)),t,{});
    const n=7;for(let j=0;j<n;j++){const dl=hs(j+k.t)*.22,lp=cl((p-dl)/.72);if(lp<=0||lp>=1)continue;const e=eio(lp);
      const ang=j/n*6.283+hs(j*7)*.7,R=(same?k.r*1.1:k.r*.5)*Math.sin(Math.PI*lp);
      blob(lerp(x0,x1,e)+Math.cos(ang)*R,lerp(y0,y1,e)+Math.sin(ang)*R-Math.sin(Math.PI*e)*(k.arc||0),(8+hs(j+3)*12)*Math.sin(Math.PI*lp)*(k.r/60+.4));}
    blob(st.x,st.y,(k.r*.35)*Math.sin(Math.PI*p));});
  c.save();c.setTransform(1,0,0,1,0,0);c.filter='url(#goo)';c.drawImage(GO,0,0);c.restore();
  const ao=1-pr(p,0,.2);if(ao>0){c.save();c.globalAlpha*=ao;drawForm(a.f,x0,y0,a.r*lerp(1,.25,melt),t,{door:a.f==='hook'?DOOR2():null});c.restore();}
  const ai=pr(p,.82,1);if(ai>0){c.save();c.globalAlpha*=ai;drawForm(k.f,x1,y1,k.r*lerp(.08,1,elastic(form)),t,{door:k.f==='hook'?DOOR2():null});c.restore();}}
