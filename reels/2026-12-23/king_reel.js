// ---------- KING: who holds the overseas risk (coin standard, 23 Dec 2026) ----------
let B={},Q=[];
function beats(){Q=STORY.segs.map(s=>s.start);B={end:STORY.end,sg:Q[17],keep:Q[16]+1.4};}
const q=i=>Q[Math.min(i,Q.length-1)];const cu=k=>(STORY.cues||{})[k];
const OY=110;
const CHIP='';let PEGS=[],BGW=[],PUSH=[];
function furn(){PUSH=[[9.8,12.6,14.2,17.3,540,860,1.12],[18.9,21.6,24.0,27.0,540,860,1.10],[35.8,38.6,39.4,41.9,540,900,1.12],[42.4,44.6,45.2,46.6,540,860,1.10]];PEGS=[[0,'OVERSEAS BOX OFFICE'],[q(3)-.2,'PRE-RELEASE RIGHTS · REPORTED'],[q(6)-.2,'OVERSEAS DEALS · REPORTED'],[q(14)-.2,'WHAT TO WATCH']];
  BGW=[[0,'$49M'],[q(3),'RISK'],[q(6),'SWITCH'],[q(10),'GAP'],[q(12),'SAFE'],[q(14),'MON 28'],[q(15),'THE BAR']];}
const sc=(t,a,b,fn,d=.4)=>{const e=env(t,a,b,d);if(e<=0)return;c.save();c.globalAlpha=e;fn(e);c.restore();};
// chart geometry shared by the hook, the gap and the loop
const BBASE=1120,BLINE=720;
function hatch(x,y,w,h,a=1){if(h<=0)return;c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.strokeStyle='rgba(255,212,59,'+(.55*a)+')';c.lineWidth=4;for(let i=-h;i<w+h;i+=22){c.beginPath();c.moveTo(x+i,y+h);c.lineTo(x+i+h,y);c.stroke();}c.restore();rs(x,y,w,h,8,'rgba(255,212,59,'+(.8*a)+')',2);}
function barLine(lbl){c.save();c.setLineDash([12,10]);c.strokeStyle=MID;c.lineWidth=3;c.beginPath();c.moveTo(L,BLINE);c.lineTo(R,BLINE);c.stroke();c.restore();M(lbl,L,BLINE-22,{s:20,col:MID});}
// custom forms for the coin
const XF={
 crown:(x,y,r,t)=>{c.save();c.translate(x,y);const s=r/60;c.scale(s,s);c.shadowColor='rgba(255,212,59,.5)';c.shadowBlur=30;c.fillStyle=Y;
   c.beginPath();c.moveTo(-70,40);c.lineTo(-80,-40);c.lineTo(-40,-5);c.lineTo(0,-60);c.lineTo(40,-5);c.lineTo(80,-40);c.lineTo(70,40);c.closePath();c.fill();c.shadowBlur=0;
   rr(-72,44,144,24,6,Y);c.fillStyle=DK;for(const xx of [-40,0,40]){c.beginPath();c.arc(xx,20,9,0,7);c.fill();}c.restore();},
 mouth:(x,y,r,t)=>{const o=.15+.55*Math.abs(Math.sin(t*14));c.save();c.translate(x,y);c.rotate(-Math.PI/2);c.shadowColor='rgba(255,212,59,.5)';c.shadowBlur=r*.8;c.fillStyle=Y;
   c.beginPath();c.moveTo(0,0);c.arc(0,0,r,o,Math.PI*2-o);c.closePath();c.fill();c.shadowBlur=0;c.fillStyle=DK;c.beginPath();c.arc(-r*.25,-r*.45,r*.12,0,7);c.fill();c.restore();},
};
// ---------- scenes ----------
function sHook(t){sc(t,-1,q(3)-.25,()=>{
  const z=fit('$49 million abroad.',CW,104);
  if(t<.05)T('$49 million abroad.',L,400,{s:z,w:900});else kin('$49 million abroad.',L,400,z,t+.3,0,{w:900,st:.012,du:.25});
  const h2=pr(t,q(1),q(1)+.35);if(h2>0)T('King has to match it.',L,400+z*1.05,{s:z,w:300,col:MID,a:eo(h2)});
  barLine('THE BAR · ABOUT $49M ABROAD, EACH');
  const g=eo(pr(t,.15,1.5));const cols=[['PATHAAN',L+30],['JAWAN',L+290],['KING',L+550]];
  cols.forEach(([n,x],i)=>{M(n,x+80,BBASE+44,{s:22,al:'center',col:i===2?INK:MID});
    if(i<2){rr(x,BBASE-(BBASE-BLINE)*g,160,(BBASE-BLINE)*g,10,'#E9E6DE');if(g>.9)T('$49M',x+80,BLINE+60,{s:40,w:900,al:'center',col:'#111',a:pr(g,.9,1)});}
    else{c.save();c.setLineDash([10,10]);rs(x,BLINE,160,BBASE-BLINE,10,'#4A4944',2);c.restore();}});
  // KING fill follows the coin
  const cs=coinState(t);if(t>q(1)+.4){const top=Math.min(BBASE,cs.y+30);rr(L+550,top,160,BBASE-top,10,Y);}
  const gp=pr(t,6.1,6.6);if(gp>0&&t>q(1)+.4){const top=Math.min(BBASE,cs.y-34);hatch(L+550,BLINE,160,top-BLINE,eo(gp));M('DUBAI CO. PAYS',L+630,BLINE-60,{s:18,al:'center',col:Y,a:eo(gp)});}
  stamp('OPENS THU 24 DEC',L+CW/2+40,560,pr(t,q(2),q(2)+.4),-.05,30,INK);
  M('BOX OFFICE INDIA / TRADE REPORTS',L,BBASE+90,{s:16,col:DIM});});}
function sRisk(t){sc(t,q(3)-.25,q(6)-.25,()=>{
  slide('Who holds the risk?',L,480,fit('Who holds the risk?',CW,96),pr(t,q(3),q(3)+.35),0,{w:900});
  const y0=620;rr(L,y0,CW,470,20,PANEL);
  const r1=pr(t,q(4),q(4)+.4);if(r1>0){c.save();c.globalAlpha*=eo(r1);
    T('PRODUCER',L+40,y0+90,{s:46,w:900,col:Y});T('Shah Rukh\u2019s side',L+40,y0+140,{s:30,w:400,col:'#C9C7C1'});
    const v=lerp(0,665,eo(pr(t,13.0,14.6)));if(t>12.9){T('₹'+Math.round(v)+' crore',L+40,y0+215,{s:64,w:900});M('RIGHTS SOLD BEFORE RELEASE · REPORTED',L+40,y0+252,{s:16,col:DIM});}
    const tg=pr(t,15.2,15.6);if(tg>0){c.save();c.globalAlpha*=eo(tg);rs(L+CW-210,y0+52,170,52,6,Y,2);M('COVERED',L+CW-125,y0+86,{s:22,al:'center',col:Y});c.restore();}
    c.restore();}
  c.fillStyle='#2E2E2B';c.fillRect(L+40,y0+290,CW-80,2);
  const r2=pr(t,15.6,16.0);if(r2>0){c.save();c.globalAlpha*=eo(r2);T('OVERSEAS BUYER',L+40,y0+370,{s:46,w:900,col:Y});T('Paid before a single ticket sold',L+40,y0+420,{s:30,w:400,col:'#C9C7C1'});
    rs(L+CW-210,y0+332,170,52,6,'#6B6A66',2);M('EXPOSED',L+CW-125,y0+366,{s:22,al:'center',col:'#6B6A66'});c.restore();}
  stamp('NOT SHAH RUKH',L+CW/2,1180,pr(t,q(4)+.1,q(4)+.5),-.04,34,INK);});}
function card(x,y,w,h,light,lbl,name,sub){rr(x,y,w,h,20,light?'#E9E6DE':PANEL);if(!light)rs(x,y,w,h,20,'#3A3935',2);
  M(lbl,x+28,y+56,{s:18,col:light?'#6B6A66':MID});T(name,x+28,y+130,{s:fit(name,w-56,52),w:900,col:light?'#111':INK});T(sub,x+28,y+180,{s:30,w:400,col:light?'#55534D':'#C9C7C1'});}
const SL=[L+28,930,294,150],SR=[L+390+28,930,294,150];
function sSwitch(t){sc(t,q(6)-.25,q(10)-.25,()=>{
  slide("Here's the switch.",L,480,fit("Here's the switch.",CW,96),pr(t,q(6),q(6)+.35),0,{w:900});
  const dw=350;const l=spring(pr(t,q(7),q(7)+.6)),r=spring(pr(t,q(8),q(8)+.6));
  if(l>0){c.save();c.globalAlpha*=cl(l*2);card(L,600,dw,520,true,'PATHAAN · JAWAN','Yash Raj Films','For a fee');
    rs(...SL,12,'#9A978F',2);M('UPFRONT',SL[0]+20,SL[1]+40,{s:18,col:'#6B6A66'});const z0=pr(t,22.9,23.2);if(z0>0)T('₹0',SL[0]+20,SL[1]+118,{s:64,w:900,col:'#111',a:eo(z0)});c.restore();}
  if(r>0){c.save();c.globalAlpha*=cl(r*2);card(L+390,600,dw,520,false,'KING','Phars Films','Dubai');
    rs(...SR,12,Y,2);M('UPFRONT',SR[0]+20,SR[1]+40,{s:18,col:MID});
    const v=lerp(0,175,eo(pr(t,26.6,28.2)));if(t>26.4)T('₹'+Math.round(v)+' cr',SR[0]+20,SR[1]+118,{s:64,w:900});c.restore();}
  });}
function sGap(t){sc(t,q(10)-.25,q(12)-.25,()=>{
  const z=fit('King earns less abroad?',CW,84);kin('King earns less abroad?',L,420,z,t,q(10),{w:900,st:.015,du:.3});
  const g2=pr(t,33.3,33.6);if(g2>0)T('Phars eats the gap.',L,420+z*1.05,{s:z,w:300,col:MID,a:eo(g2)});
  barLine('THE BAR · PATHAAN, ABOUT $49M');
  rr(L+60,BLINE,180,BBASE-BLINE,10,'#E9E6DE');M('PATHAAN',L+150,BBASE+44,{s:22,al:'center',col:MID});
  const kx=L+420;M('KING',kx+90,BBASE+44,{s:22,al:'center',col:INK});c.save();c.setLineDash([10,10]);rs(kx,BLINE,180,BBASE-BLINE,10,'#4A4944',2);c.restore();
  const cs=coinState(t);const fillTop=t<33.35?Math.min(BBASE,cs.y+30):880;rr(kx,fillTop,180,BBASE-fillTop,10,Y);
  const gt=pr(t,31.9,32.3);if(gt>0){const top=t<33.35?BLINE:BLINE;const bot=t<33.35?880:Math.max(BLINE,cs.y-8);hatch(kx,top,180,bot-top,eo(gt));M('THE GAP',kx+90,BLINE-60,{s:20,al:'center',col:Y,a:eo(gt)});}
  stamp('BRAVE',L+CW-130,1250,pr(t,q(11),q(11)+.35),-.08,56,INK);});}
function sSafe(t){sc(t,q(12)-.25,q(14)-.25,()=>{
  const z=fit('₹665 crore before release.',CW,80);kin('₹665 crore before release.',L,420,z,t,q(12),{w:900,st:.015,du:.3});
  const g2=pr(t,38.8,39.1);if(g2>0)T('Producer: safe.',L,420+z*1.05,{s:z,w:300,col:MID,a:eo(g2)});
  const g3=pr(t,q(13),q(13)+.3);if(g3>0)T('The film: not yet.',L,420+z*2.1,{s:z,w:900,a:eo(g3)});
  rr(L,700,CW,200,20,PANEL);T('PRODUCER',L+40,790,{s:46,w:900,col:Y});T('Paid before the first show',L+40,846,{s:30,w:400,col:'#C9C7C1'});
  rr(L,930,CW,200,20,PANEL);c.save();c.setLineDash([10,10]);rs(L,930,CW,200,20,'#4A4944',2);c.restore();
  T('THE FILM',L+40,1020,{s:46,w:900,col:MID});T('Still has to earn it back',L+40,1076,{s:30,w:400,col:'#8A8A85'});
  const tg=pr(t,q(13)+.2,q(13)+.6);if(tg>0){c.save();c.globalAlpha*=eo(tg);rs(L+CW-210,982,170,52,6,'#6B6A66',2);M('NOT YET',L+CW-125,1016,{s:22,al:'center',col:'#6B6A66'});c.restore();}});}
const DAYS=[['THU','24','OPENS'],['FRI','25',''],['SAT','26',''],['SUN','27',''],['MON','28','FIGURE']];
const dayX=i=>L+i*150+65;
function sWatch(t){sc(t,q(14)-.25,q(15)-.25,()=>{
  const z=fit('Watch Monday, 28 Dec.',CW,86);kin('Watch Monday, 28 Dec.',L,440,z,t,q(14),{w:900,st:.015,du:.3});
  T('King\u2019s first overseas weekend figure.',L,440+z*1.05,{s:fit('King\u2019s first overseas weekend figure.',CW,52),w:300,col:MID,a:eo(pr(t,q(14)+.3,q(14)+.6))});
  DAYS.forEach(([d,n,s],i)=>{const p=spring(pr(t,q(14)+.1+i*.07,q(14)+.6+i*.07));if(p<=0)return;const x=L+i*150,y=700,last=i===4;c.save();c.translate(x+65,y+110);c.scale(p,p);c.translate(-x-65,-y-110);
    rr(x,y,130,220,12,last?'#E9E6DE':PANEL);if(!last)rs(x,y,130,220,12,'#3A3935',2);M(d,x+65,y+50,{s:20,al:'center',col:last?'#6B6A66':MID});T(n,x+65,y+160,{s:80,w:900,al:'center',col:last?'#111':INK});
    if(s)M(s,x+65,y+262,{s:18,al:'center',col:last?INK:MID});c.restore();});});}
function sLoop(t){sc(t,q(15)-.25,B.sg-.15,()=>{
  const z=fit('Pathaan set the bar.',CW,92);kin('Pathaan set the bar.',L,440,z,t,q(15),{w:900,st:.015,du:.3});
  const g2=pr(t,q(16),q(16)+.3);if(g2>0)T('Dubai paid for it.',L,440+z*1.05,{s:z,w:300,col:MID,a:eo(g2)});
  barLine('THE BAR · ABOUT $49M');rr(L+30,BLINE,160,BBASE-BLINE,10,'#E9E6DE');M('PATHAAN',L+110,BBASE+44,{s:22,al:'center',col:MID});
  const k=spring(pr(t,q(16)-.1,q(16)+.5));if(k>0){c.save();c.globalAlpha*=cl(k*2);card(L+330,BLINE+40,410,320,false,'KING · OVERSEAS','Phars Films','₹175 cr upfront, reported');c.restore();}});
  const sg=pr(t,B.sg,B.sg+.5);if(sg>0){c.save();c.globalAlpha=eo(sg);const z=fit('Follow the money.',CW,96);T('Follow the money.',L,780,{s:z,w:900});T('Not the headline.',L,880,{s:z,w:300,col:MID});
    M('SOURCES IN THE CAPTION',L,980,{s:20,col:DIM});c.restore();}}
function SCENES(t){sHook(t);sRisk(t);sSwitch(t);sGap(t);sSafe(t);sWatch(t);sLoop(t);}
// ---------- the coin's path ----------
function buildCoin(){const z0=fit('Who holds the risk?',CW,96);const qd=[L+tw('Who holds the risk',z0,900)+tw('?',z0,900)*.5+2,480-z0*.05];
  const zs=fit('Follow the money.',CW,96);
  CK=[
  {t:0,x:L+630,y:1060,f:'crown',r:58},
  {t:q(1)+.4,d:.55,x:L+630,y:1080,f:'coin',r:30},
  {t:q(1)+2.0,d:1.5,x:L+630,y:860,r:30,ease:eio},
  {t:q(2)+.5,d:.5,x:L+630,y:860,r:30},
  {t:q(3)+.4,d:.5,x:qd[0],y:qd[1],r:Math.max(12,z0*.075),arc:160},
  {t:13.0,d:.6,x:L+CW-70,y:620+200,r:34,arc:140,spin:[13.0,14.6]},
  {t:q(7)+.6,d:.6,x:SL[0]+SL[2]-40,y:SL[1]+36,r:30,arc:160},
  {t:22.75,d:.5,x:SL[0]+SL[2]/2+40,y:SL[1]+60,r:30,arc:40},
  {t:23.25,d:.45,x:SL[0]+SL[2]/2+70,y:SL[1]-120,r:30,arc:30,ease:eo},
  {t:24.2,d:.5,x:L+260,y:760,f:'plane',r:80},
  {t:25.5,d:1.2,x:L+600,y:740,f:'plane',r:80,arc:140},
  {t:26.45,d:.6,x:SR[0]+SR[2]-40,y:SR[1]+36,f:'coin',r:30,spin:[26.5,28.2]},
  {t:q(10)+.6,d:.6,x:L+510,y:1090,r:30,arc:120},
  {t:32.6,d:1.6,x:L+510,y:850,r:30,ease:eio},
  {t:33.7,d:.4,x:L+510,y:850,f:'mouth',r:40},
  {t:34.5,d:.8,x:L+510,y:BLINE+30,f:'mouth',r:40,ease:x=>x},
  {t:q(12)+1.1,d:.7,x:L+CW-90,y:800,f:'shield',r:60,arc:120},
  {t:q(14)+.9,d:.6,x:dayX(0),y:660,f:'coin',r:28,arc:160},
  ...[1,2,3,4].map(i=>({t:q(14)+1.1+i*.55,d:.36,x:dayX(i),y:660,r:28,arc:70})),
  {t:q(15)+.6,d:.55,x:L+110,y:BLINE-34,r:30,arc:140},
  {t:q(16)+.7,d:.6,x:L+330+410-50,y:BLINE+90,r:30,arc:150},
  {t:B.sg+.55,d:.55,x:L+tw('Not the headline',zs,300)+15,y:872,r:10,arc:120}];
  CK.forEach((k,i)=>{k.f=k.f||(i?CK[i-1].f:'coin');k.d=k.d||0;});}
