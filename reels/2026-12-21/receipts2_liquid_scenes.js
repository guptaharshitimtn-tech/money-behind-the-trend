// ---------- beats ----------
let B={},Q=[];
function beats(){Q=STORY.segs.map(s=>s.start);B={end:STORY.end,sg:Q[22],keep:Q[21]+1.2};}
const q=i=>Q[Math.min(i,Q.length-1)];const cu=k=>(STORY.cues||{})[k];
let DK='#111';
// ---------- glyphs: the one yellow object, drawn in its many forms ----------
function GL(kind,x,y,s,t,u){c.save();c.translate(x,y);c.fillStyle=Y;c.strokeStyle=Y;c.lineCap='round';c.lineJoin='round';
 const k=s/100;c.scale(k,k);
 if(kind==='lock'){const o=u.open||0;rr(-70,-10,140,110,18,Y);c.lineWidth=22;c.beginPath();c.arc(o*-40,-10-o*60,48,Math.PI,o>0?Math.PI*2-o*.9:Math.PI*2);c.stroke();
   c.fillStyle=DK;c.beginPath();c.arc(0,35,14,0,7);c.fill();c.fillRect(-6,40,12,30);}
 else if(kind==='coin'){c.beginPath();c.arc(0,0,80,0,7);c.fill();c.lineWidth=6;c.strokeStyle=DK;c.beginPath();c.arc(0,0,64,0,7);c.stroke();T('₹',0,32,{s:96,w:900,al:'center',col:DK});}
 else if(kind==='ball'){c.beginPath();c.arc(0,0,80,0,7);c.fill();c.strokeStyle=DK;c.lineWidth=5;c.setLineDash([10,9]);c.beginPath();c.arc(-118,0,95,-.62,.62);c.stroke();c.beginPath();c.arc(118,0,95,Math.PI-.62,Math.PI+.62);c.stroke();c.setLineDash([]);}
 else if(kind==='dot'){c.beginPath();c.arc(0,0,80,0,7);c.fill();}
 else if(kind==='ring'){c.lineWidth=40;c.beginPath();c.ellipse(0,0,58,78,0,0,7);c.stroke();}
 else if(kind==='hook'){c.lineWidth=20;c.beginPath();c.moveTo(0,-400);c.lineTo(0,-40);c.stroke();c.lineWidth=26;c.beginPath();c.moveTo(0,-60);c.lineTo(0,30);c.arc(-45,30,45,0,Math.PI*.95);c.stroke();
   c.beginPath();c.moveTo(-92,20);c.lineTo(-108,-18);c.lineTo(-74,8);c.fill();}
 else if(kind==='seal'){c.beginPath();for(let i=0;i<32;i++){const a=i/32*Math.PI*2,r=i%2?70:86;c.lineTo(Math.cos(a)*r,Math.sin(a)*r);}c.closePath();c.fill();T('NEW',0,-2,{f:'700 30px JM',al:'center',col:DK,ls:4});T('DEAL',0,32,{f:'700 30px JM',al:'center',col:DK,ls:4});}
 else if(kind==='pie'){const f=u.fill??.85;c.fillStyle='#3A3935';c.beginPath();c.arc(0,0,82,0,7);c.fill();c.fillStyle=Y;c.beginPath();c.moveTo(0,0);c.arc(0,0,82,-Math.PI/2,-Math.PI/2+Math.PI*2*f);c.closePath();c.fill();
   T(Math.round(f*100)+'%',0,22,{s:58,w:900,al:'center',col:DK});}
 else if(kind==='bubble'){rr(-95,-62,190,110,30,Y);c.beginPath();c.moveTo(-40,46);c.lineTo(-62,88);c.lineTo(-4,46);c.fill();c.fillStyle=DK;const n=u.n??4;for(let i=0;i<4;i++){if(i<n){if(u.dig)T(u.dig[i],-51+i*34,10,{s:46,w:900,al:'center',col:DK});else{c.beginPath();c.arc(-51+i*34,-8,11,0,7);c.fill();}}else{c.fillRect(-60+i*34,10,18,5);}}}
 else if(kind==='three'){for(let i=0;i<3;i++){const b=Math.sin(t*6+i*1.3)*8;c.beginPath();c.arc(-110+i*110,b,34,0,7);c.fill();}}
 else if(kind==='one'){c.beginPath();c.arc(0,0,80,0,7);c.fill();T('1×',0,30,{s:84,w:900,al:'center',col:DK});}
 else if(kind==='cal'){rr(-85,-80,170,170,20,Y);c.fillStyle=DK;c.fillRect(-85,-40,170,6);rr(-50,-100,16,40,6,Y);rr(34,-100,16,40,6,Y);
   T(u.txt||'5',0,62,{s:u.txt&&u.txt.length>1?58:92,w:900,al:'center',col:DK});}
 else if(kind==='jar'){rr(-60,-105,120,26,8,Y);c.beginPath();c.moveTo(-50,-78);c.lineTo(50,-78);c.quadraticCurveTo(95,-60,92,10);c.lineTo(92,70);c.quadraticCurveTo(92,105,55,105);c.lineTo(-55,105);c.quadraticCurveTo(-92,105,-92,70);c.lineTo(-92,10);c.quadraticCurveTo(-95,-60,-50,-78);c.fill();
   c.strokeStyle=DK;c.lineWidth=5;for(const [cx,cy] of [[-30,60],[22,64],[-4,28],[34,22],[-38,18]]){c.beginPath();c.arc(cx,cy,20,0,7);c.stroke();}
   if(u.dust){c.globalAlpha*=u.dust;c.strokeStyle='#8A8A85';c.lineWidth=3;c.beginPath();c.moveTo(92,-78);c.lineTo(140,-130);c.moveTo(92,-50);c.lineTo(150,-90);c.moveTo(110,-104);c.lineTo(125,-70);c.stroke();}}
 else if(kind==='phone'){rr(-62,-112,124,224,22,Y);rr(-50,-88,100,160,8,DK);T('1930',0,0,{s:38,w:900,al:'center',col:Y});c.fillStyle=DK;c.beginPath();c.arc(0,90,10,0,7);c.fill();}
 else if(kind==='shield'){c.beginPath();c.moveTo(0,-95);c.lineTo(80,-62);c.lineTo(80,10);c.quadraticCurveTo(76,72,0,102);c.quadraticCurveTo(-76,72,-80,10);c.lineTo(-80,-62);c.closePath();c.fill();
   c.strokeStyle=DK;c.lineWidth=16;c.beginPath();c.moveTo(-34,4);c.lineTo(-8,30);c.lineTo(38,-24);c.stroke();}
 else if(kind==='bag'){c.beginPath();c.moveTo(-34,-70);c.quadraticCurveTo(-110,10,-96,60);c.quadraticCurveTo(-88,108,0,108);c.quadraticCurveTo(88,108,96,60);c.quadraticCurveTo(110,10,34,-70);c.closePath();c.fill();
   c.beginPath();c.moveTo(-40,-74);c.lineTo(-58,-112);c.quadraticCurveTo(0,-92,58,-112);c.lineTo(40,-74);c.fill();c.fillStyle=DK;c.fillRect(-42,-80,84,10);T('₹',0,64,{s:96,w:900,al:'center',col:DK});}
 else if(kind==='bank'){c.beginPath();c.moveTo(-110,-40);c.lineTo(0,-108);c.lineTo(110,-40);c.closePath();c.fill();rr(-110,-36,220,16,4,Y);
   for(let i=0;i<4;i++)rr(-92+i*52,-12,28,100,4,Y);rr(-120,92,240,22,4,Y);
   if(u.crack){c.strokeStyle=DK;c.lineWidth=7;c.beginPath();const p=u.crack;const pts=[[6,-100],[-8,-60],[14,-20],[-10,30],[8,70],[-4,112]];c.moveTo(...pts[0]);for(let i=1;i<pts.length*p;i++)c.lineTo(...pts[i]);c.stroke();}}
 else if(kind==='bulb'){c.beginPath();c.arc(0,-24,74,Math.PI*.78,Math.PI*2.22);c.lineTo(28,62);c.lineTo(-28,62);c.closePath();c.fill();rr(-30,68,60,14,5,Y);rr(-24,88,48,14,5,Y);
   c.strokeStyle=DK;c.lineWidth=6;c.beginPath();c.moveTo(-16,40);c.lineTo(-16,0);c.lineTo(0,-16);c.lineTo(16,0);c.lineTo(16,40);c.stroke();
   if(u.lit){c.strokeStyle=Y;c.lineWidth=9;c.globalAlpha*=u.lit;for(let i=0;i<7;i++){const a=-Math.PI*.95+i*Math.PI*.9/6*1.05;c.beginPath();c.moveTo(Math.cos(a)*100,-24+Math.sin(a)*100);c.lineTo(Math.cos(a)*(126+10*u.lit),-24+Math.sin(a)*(126+10*u.lit));c.stroke();}}}
 else if(kind==='car'){c.beginPath();c.moveTo(-130,40);c.lineTo(-130,0);c.quadraticCurveTo(-128,-24,-96,-28);c.lineTo(-60,-30);c.lineTo(-30,-78);c.lineTo(52,-78);c.lineTo(86,-30);c.quadraticCurveTo(128,-26,132,4);c.lineTo(132,40);c.closePath();c.fill();
   c.fillStyle=DK;c.beginPath();c.moveTo(-20,-66);c.lineTo(8,-66);c.lineTo(8,-34);c.lineTo(-42,-34);c.closePath();c.fill();c.beginPath();c.moveTo(20,-66);c.lineTo(46,-66);c.lineTo(68,-34);c.lineTo(20,-34);c.closePath();c.fill();
   for(const wx of [-74,78]){c.fillStyle=DK;c.beginPath();c.arc(wx,42,34,0,7);c.fill();c.fillStyle=Y;c.beginPath();c.arc(wx,42,24,0,7);c.fill();c.fillStyle=DK;c.beginPath();c.arc(wx,42,8,0,7);c.fill();}}
 else if(kind==='plane'){c.beginPath();c.moveTo(-120,0);c.lineTo(120,-70);c.lineTo(40,70);c.closePath();c.fill();c.fillStyle=DK;c.beginPath();c.moveTo(120,-70);c.lineTo(-10,20);c.lineTo(10,80);c.closePath();c.fill();c.fillStyle=Y;c.beginPath();c.moveTo(120,-70);c.lineTo(4,30);c.lineTo(14,70);c.closePath();c.fill();}
 c.restore();}
// keyframes: [time, kind, x, y, size, extra]. Every change is a liquid morph (metaball goo).
let KF=[];
function buildKF(){KF=[
 [0,'bubble',540,880,170,{dig:'4821',n:4}],
 [1.42,'lock',540,870,170,{}],
 [2.30,'bag',540,880,160,{}],
 [q(2),'ball',540,880,150,{}],
 [q(3),'dot',0,0,40,{q:1}],
 [q(4),'bank',540,890,160,{}],
 [11.10,'ring',540,900,130,{}],
 [q(5),'hook',540,940,120,{}],
 [16.55,'bulb',540,880,150,{}],
 [cu('deal'),'seal',540,900,170,{}],
 [q(7),'pie',540,860,170,{}],
 [24.25,'coin',540,880,150,{}],
 [q(8),'bubble',540,880,150,{otp:1,dig:'4821',n:4}],
 [q(9),'three',540,880,110,{}],
 [q(10),'one',540,880,150,{}],
 [q(11),'bar',0,0,100,{}],
 [q(13),'phone',540,880,160,{}],
 [39.55,'cal',540,860,160,{}],
 [q(15),'dot',0,0,40,{q:2}],
 [q(16),'jar',540,880,170,{}],
 [49.70,'car',540,900,150,{}],
 [q(19),'phone',540,880,170,{}],
 [cu('send')-.05,'plane',540,880,130,{}],
 [q(20),'ball',540,880,150,{}],
 [q(21),'shield',540,880,160,{}],
 [B.sg,'dot',0,0,18,{stop:1}]];}
const TR=.72;
function kfPos(k,t){let [t0,kind,x,y,s,ex]=k;
 if(ex.q){fit('Toh asli paisa',CW,84);x=ex.q===1?L+tw('Would you',150,900)+38:L+tw('kiska hai',84,300)+30;y=ex.q===1?QY+8:QY2+6;}
 if(ex.stop){const z=fit('Follow the money.',CW,96);x=L+tw('Not the headline',z,300)+16;y=878;}
 if(kind==='bar'){x=L+120;y=880;s=110;}
 return [x,y,s];}
let QY=980,QY2=560;
// goo buffer: shapes are drawn as plain silhouettes, blurred, then alpha-thresholded so they fuse like liquid
const GO=document.createElement('canvas');GO.width=1080;GO.height=1920;const gox=GO.getContext('2d');
(function(){const d=document.createElement('div');d.innerHTML='<svg width="0" height="0" style="position:absolute"><filter id="goo" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceGraphic" stdDeviation="13"/><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 34 -15"/></filter></svg>';document.body.appendChild(d.firstChild);})();
function sil(fn){const keep=c,dk=DK;c=gox;DK=Y;try{fn();}finally{c=keep;DK=dk;}}
function blob(x,y,r){c.beginPath();c.arc(x,y,Math.max(0,r),0,7);c.fill();}
const hs=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v);};
function gooMorph(prev,cur,lt,t,i){const p=cl(lt/TR);const [x0,y0,s0]=kfPos(prev,t),[x1,y1,s1]=kfPos(cur,t);
 const melt=eio(pr(p,0,.55)),form=pr(p,.35,1);
 gox.clearRect(0,0,1080,1920);
 sil(()=>{c.fillStyle=Y;
  const sa=lerp(s0,s0*.18,melt);if(melt<1&&prev[1]!=='bar')GL(prev[1],x0,y0+melt*18,sa*(1+Math.sin(p*20)*.06*(1-melt)),t,prev[5]);
  if(prev[1]==='bar')blob(lerp(L+320,x0,0),lerp(1250,y0,0),60*(1-melt));
  const sb=lerp(.05,1,elastic(form))*s1;if(form>0&&cur[1]!=='bar')GL(cur[1],x1,y1,sb,t,cur[5]);
  if(cur[1]==='bar'&&form>0)rr(L+20,830,600*eo(form)*.15+40,100,12,Y);
  const n=9,same=Math.hypot(x1-x0,y1-y0)<40;
  for(let j=0;j<n;j++){const dl=hs(j+i*13)*.25,lp=cl((p-dl)/(.75));if(lp<=0||lp>=1)continue;const e=eio(lp);
    const ang=j/n*Math.PI*2+hs(j*7+i)*.8,R=(same?150:90)*(0.6+hs(j*3+i)*.7)*Math.sin(Math.PI*lp);
    const sx=lerp(x0,x1,e)+Math.cos(ang)*R,sy=lerp(y0,y1,e)+Math.sin(ang)*R-Math.sin(Math.PI*e)*(same?0:120);
    blob(sx,sy,(16+hs(j+5)*26)*Math.sin(Math.PI*lp)*(s1/150+.3));}
  blob(lerp(x0,x1,eio(p)),lerp(y0,y1,eio(p))-Math.sin(Math.PI*eio(p))*(Math.hypot(x1-x0,y1-y0)<40?0:120),46*Math.sin(Math.PI*p)*(s1/150+.3));});
 c.save();c.filter='url(#goo)';c.drawImage(GO,0,0);c.restore();
 // crisp detail fades out of the old form and into the new one
 const ao=1-pr(p,0,.22);if(ao>0&&prev[1]!=='bar'){c.save();c.globalAlpha*=ao;GL(prev[1],x0,y0+melt*18,lerp(s0,s0*.18,melt),t,prev[5]);c.restore();}
 const ai=pr(p,.8,1);if(ai>0){c.save();c.globalAlpha*=ai;drawK(cur,x1,y1,lerp(.05,1,elastic(form))*s1,t,lt);c.restore();}}
function elastic(x){x=cl(x);if(x===0||x===1)return x;return Math.pow(2,-9*x)*Math.sin((x*10-.75)*(2*Math.PI)/3.2)+1;}
function glyphLayer(t){let i=0;for(let j=0;j<KF.length;j++)if(t>=KF[j][0])i=j;const cur=KF[i],prev=KF[Math.max(0,i-1)];
 const lt=t-cur[0];const [x1,y1,s1]=kfPos(cur,t);
 if(cur[1]==='bar'&&lt>=0){ if(i>0&&lt<TR){c.save();c.globalAlpha*=1;}barCliff(t);if(i>0&&lt<TR){c.restore();gooTail(prev,cur,lt,t,i);}return;}
 if(i>0&&lt<TR){gooMorph(prev,cur,lt,t,i);return;}
 // jelly settle after the morph, then a slow breath
 const w=lt-TR,j=w<1.4?Math.sin(w*17)*Math.exp(-w*4.2)*.11:0,br=Math.sin(t*2.2)*.015;
 c.save();c.translate(x1,y1);c.scale(1+j+br,1-j+br);c.translate(-x1,-y1);drawK(cur,x1,y1,s1,t,lt);c.restore();}
function gooTail(prev,cur,lt,t,i){const p=cl(lt/TR);const [x0,y0,s0]=kfPos(prev,t);gox.clearRect(0,0,1080,1920);
 sil(()=>{c.fillStyle=Y;const m=eio(pr(p,0,.6));GL(prev[1],lerp(x0,L+60,m),lerp(y0,880,m),lerp(s0,30,m),t,prev[5]);
  for(let j=0;j<6;j++){const lp=cl(p*1.3-j*.06),e=eio(lp);blob(lerp(x0,L+40+j*100,e),880+Math.sin(Math.PI*lp)*(-60+j*12),26*Math.sin(Math.PI*lp));}});
 c.save();c.filter='url(#goo)';c.globalAlpha*=1-pr(p,.7,1);c.drawImage(GO,0,0);c.restore();}
function drawK(k,x,y,s,t,lt){const kind=k[1],t0=k[0];
 if(kind==='bubble'&&!k[5].otp){const n=Math.min(4,Math.floor(pr(t,.15,.95)*4.99));GL('bubble',x,y,s,t,{dig:'4821',n});return;}
 if(kind==='bubble'){GL('bubble',x,y+Math.sin(t*3)*5,s,t,{dig:'4821',n:4});return;}
 if(kind==='lock'){GL('lock',x,y+Math.sin(t*3)*4,s,t,{open:spring(pr(t,2.05,2.4))});return;}
 if(kind==='bag'){const fly=eio(pr(t,4.2,q(2)-.05));const sw=Math.sin(t*3.4)*.05;c.save();c.translate(x+fly*620,y-fly*260);c.rotate(sw+fly*.6);GL('bag',0,0,s*(1-fly*.4),t,{});c.restore();
   if(fly>0){c.save();c.strokeStyle='rgba(255,212,59,.35)';c.lineWidth=6;c.setLineDash([2,18]);c.beginPath();c.moveTo(x,y);c.lineTo(x+fly*620,y-fly*260);c.stroke();c.restore();}return;}
 if(kind==='ball'){const bt=t-t0;const bo=Math.abs(Math.sin(Math.min(bt,2.4)*4))*Math.exp(-bt*1.1)*160;GL('ball',x,y-bo,s,t,{});return;}
 if(kind==='bank'){const cr=pr(t,10.1,10.6);const sh=cr>0&&cr<1?Math.sin(t*90)*6:0;GL('bank',x+sh,y,s,t,{crack:cr});return;}
 if(kind==='ring'){c.save();c.translate(x,y);c.rotate(Math.sin(t*1.6)*.08);GL('ring',0,0,s,t,{});c.restore();return;}
 if(kind==='hook'){const dr=1-eo(pr(t,t0+TR*.6,t0+TR+.6));const sw=Math.sin(t*2.4)*.06;c.save();c.translate(x,y-400*s/100-dr*300);c.rotate(sw);GL('hook',0,400*s/100,s,t,{});c.restore();return;}
 if(kind==='bulb'){GL('bulb',x,y,s,t,{lit:eo(pr(t,16.75,17.1))*(0.85+Math.sin(t*9)*.15)});return;}
 if(kind==='pie'){GL('pie',x,y,s,t,{fill:.85*eo(pr(t,21.5,22.5))});return;}
 if(kind==='cal'){const n=Math.min(5,Math.floor(pr(t,t0+.2,40.5)*5.99));const sun=t>=q(14);GL('cal',x,y,s,t,{txt:sun?'SUN':String(n)});return;}
 if(kind==='jar'){const sh=pr(t,45.4,46.2);const wb=sh>0&&sh<1?Math.sin(sh*Math.PI*6)*.06:0;c.save();c.translate(x,y+100);c.rotate(wb);GL('jar',0,-100,s,t,{dust:pr(t,q(17),q(17)+.6)});c.restore();for(let j=0;j<3;j++){const cp=pr(t,45.6+j*.35,46.6+j*.35);if(cp>0&&cp<1){const cx=lerp(x,x+(j-1)*260,cp),cy=y-120-Math.sin(Math.PI*cp)*220+cp*cp*500;GL('coin',cx,cy,40,t,{});}}
   if(t>q(17)){const f=pr(t,q(17),q(17)+1.5);c.save();c.globalAlpha*=.5*(1-pr(t,q(18)-.2,q(18)));for(let j=0;j<10;j++){const a=hs(j)*6.28,r=60+hs(j+3)*140+f*40;c.fillStyle='#8A8A85';c.beginPath();c.arc(x+Math.cos(a)*r,y+Math.sin(a)*r-((t*20+j*30)%120),3+hs(j+9)*3,0,7);c.fill();}c.restore();}return;}
 if(kind==='car'){const tt=t-t0;const inx=(1-eo(pr(tt,.5,1.3)))*-0;const bob=Math.abs(Math.sin(tt*14))*3*(tt<1.4?1:0);GL('car',x+inx,y-bob,s,t,{});
   const cp=pr(t,51.0,51.9);if(cp>0){const cx=lerp(x+90,860,eio(cp)),cy=lerp(y-60,y-260,eio(cp))-Math.sin(Math.PI*cp)*200;c.save();c.globalAlpha*=1-pr(cp,.85,1);GL('coin',cx,cy,46,t,{});c.restore();}return;}
 if(kind==='plane'){const tt=t-t0-TR;const fx=tt>0?Math.sin(tt*1.6)*170:0,fy=tt>0?Math.sin(tt*3.2)*50:0;c.save();c.translate(x+fx,y+fy);c.rotate(tt>0?Math.cos(tt*1.6)*.25:0);GL('plane',0,0,s,t,{});c.restore();return;}
 GL(kind,x,y,s,t,k[5]);}
function barCliff(t){const x0=L+20,y0=880,full=600,edge=x0+full;
 c.save();c.strokeStyle=INK;c.lineWidth=4;c.beginPath();c.moveTo(L,y0+60);c.lineTo(edge,y0+60);c.lineTo(edge,y0+420);c.stroke();
 c.setLineDash([12,10]);c.beginPath();c.moveTo(edge,y0-140);c.lineTo(edge,y0+60);c.stroke();c.setLineDash([]);M('₹50,000',edge-8,y0-160,{s:22,col:MID,al:'right'});c.restore();
 const g=eo(pr(t,q(11)+.3,q(11)+1.6));let w=full*g;
 const ov=pr(t,q(12)+.2,q(12)+.9);w+=ov*36;
 const fall=pr(t,cu('nothing')-.15,cu('nothing')+.9);
 if(fall<=0){rr(x0,y0-50,w,100,12,Y);if(g>.5&&ov<=0)T('₹25,000 back',x0+24,y0+18,{s:44,w:900,col:DK,a:pr(g,.5,1)});if(ov>0)M('₹50,001',edge+44,y0-70,{s:26,col:INK,a:eo(ov)});}
 else{const a=eio(fall);c.save();c.translate(edge,y0+50);c.rotate(a*1.25);c.translate(0,a*a*700);rr(-w,-100,w,100,12,Y);c.restore();
   T('₹0',x0+20,y0+20,{s:96,w:900,col:INK,a:pr(fall,.75,1)});}}
// ---------- headlines (short; the object carries the story) ----------
let HL=[];
function buildHL(){HL=[[0,'₹92 crore hacked.','BCCI got every rupee back.'],[q(3),'Would you?',''],[q(4),"Bank's system hacked?",'You owe ₹0.'],[q(5),'Most of us get tricked.','Smart people too.'],
 [cu('deal'),'New deal.','From 1 January 2027.'],[q(7),'RBI pays back 85%.','Even if you shared the OTP.'],[q(9),'Three catches.',''],[q(10),'1. Once in your life.',''],
 [q(11),'2. Up to ₹50,000 only.','₹50,001? Nothing.'],[q(13),'3. Report in 5 days.','Sundays count.'],[q(15),'Toh asli paisa','kiska hai?'],[q(16),'Forgotten bank accounts.','Forgotten money. Again.'],
 [q(19),'Save 1930.','Send this to whoever answers every call.'],[q(20),'BCCI got it all back.','Now you know how you would.'],[B.sg,'Follow the money.','Not the headline.']];}
const H2AT={2:q=>q(4)+1.2,3:q=>q(6),5:q=>q(8),8:q=>q(12),9:q=>q(14),11:q=>q(17),12:q=>cu('send')-.1,13:q=>q(21)};
function headlines(t){let i=0;for(let j=0;j<HL.length;j++)if(t>=HL[j][0])i=j;const [t0,h1,h2]=HL[i];const nx=i+1<HL.length?HL[i+1][0]:B.end+5;
 const out=pr(t,nx-.25,nx);if(out>=1)return;const big=h1==='Would you?';const z=big?150:fit(h1,CW,i===10?84:76);const y=big?QY:(i===10?QY2-88:420);
 c.save();c.globalAlpha=1-eio(out);
 if(i===0&&t<.05){T(h1,L,y,{s:z,w:900});}else kin(h1,L,y,z,t,t0,{w:900,st:.02,du:.32});
 const h2t=i===0?0:(H2AT[i]?H2AT[i](q):t0+.35);if(h2&&t>=h2t){const z2=i===10?84:fit(h2,CW,i===12?48:62);const y2=i===10?QY2:y+z*1.0+6;
   if(i===0)T(h2,L,y2,{s:z2,w:300,col:MID});else kin(h2,L,y2,z2,t,h2t,{w:i===10?300:300,col:MID,st:.015,du:.3});}
 c.restore();}
// ---------- small proof cards, below the object ----------
function cards(t){const cd=(a,b,fn)=>{const e=env(t,a,b,.35);if(e<=0)return;c.save();c.globalAlpha=e;fn(e);c.restore();};
 cd(q(1)+.2,q(2),e=>{const v=lerp(0,925471502,eo(pr(t,q(1)+.3,q(1)+1.6)));T(inr(v),L,1210,{s:64,w:900});M('BANK OF MAHARASHTRA · 14 TO 17 DEC · 1,113 TRANSACTIONS',L,1258,{s:18,col:DIM});});
 cd(q(2)+.4,q(3),e=>{T('+ ₹3,92,00,000',L,1210,{s:64,w:900});M('BCCI ADVISORY · "NO LOSS"',L,1258,{s:18,col:DIM});});
 cd(cu('r25')-.3,q(9),e=>{const v=lerp(0,25000,eo(pr(t,cu('r25')-.1,cu('r25')+1.0)));T('up to '+inr(v),L,1210,{s:64,w:900});M('RBI DIRECTIONS · 24 JUN 2026 · PARA 76T',L,1258,{s:18,col:DIM});});
 cd(q(13)+.3,q(15),e=>{M('1930 OR CYBERCRIME.GOV.IN · AND YOUR BANK',L,1210,{s:22,col:INK});M('FIVE CALENDAR DAYS · PARA 76T(1)(b)',L,1250,{s:18,col:DIM});});
 cd(q(16)+.3,q(19),e=>{const p=eo(pr(t,q(18)+.2,q(18)+.6));const b=c.globalAlpha;c.globalAlpha=b*(1-p);T('₹19,118',L,1200,{s:64,w:900});M("RBI'S DEA FUND · UNCLAIMED DEPOSITS",L,1244,{s:18,col:DIM});
   if(p>0){c.globalAlpha=b*p;T('+ ₹2,941 + ₹2,941',L,1200,{s:64,w:900});M("YOUR BANK · THE SCAMMER'S BANK",L,1244,{s:18,col:DIM});}});
 cd(q(21)+.3,B.sg,e=>{M('UP TO ₹25,000 · ONCE · ≤ ₹50,000 · 5 DAYS',L,1220,{s:22,col:INK});});}
function sMain(t){headlines(t);cards(t);if(t<B.sg+.0||true)glyphLayer(t);
 const sg=pr(t,B.sg,B.sg+.4);if(sg>0)M('RECEIPTS #2 · SOURCES IN THE CAPTION',L,980,{s:20,col:DIM,a:eo(sg)});}
const OY=110;function sOver(t){}
function buildToken(){buildKF();buildHL();QY2=520;}
function token(t){}
