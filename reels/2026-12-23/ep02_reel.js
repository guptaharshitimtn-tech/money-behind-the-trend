// ---------- FORGOTTEN MONEY EP02: the electricity deposit interest (coin standard, 23 Dec 2026) ----------
let B={},Q=[];
function beats(){Q=STORY.segs.map(s=>s.start);B={end:STORY.end,sg:Q[25],keep:Q[24]+1.4};}
const q=i=>Q[Math.min(i,Q.length-1)];const cu=k=>(STORY.cues||{})[k];
const OY=110;
const CHIP='FORGOTTEN MONEY · EP 02';let PEGS=[],BGW=[],PUSH=[];
function furn(){PUSH=[[0.0,2.6,5.2,7.8,540,820,1.12],[8.3,10.6,11.0,13.6,540,860,1.16],[14.6,16.6,17.0,19.6,540,900,1.10],[20.2,23.0,24.6,28.0,540,760,1.10],[30.4,32.8,33.4,35.4,540,820,1.10],[35.9,38.2,38.9,41.3,540,700,1.16],[41.4,43.0,43.6,46.4,540,1000,1.12],[62.4,64.6,65.0,67.0,540,820,1.10]];PEGS=[[0,'INDIA TODAY · 10 JUN 2026'],[q(8)-.2,'ELECTRICITY ACT, 2003'],[q(15)-.2,'NEW INDIAN EXPRESS · INDIA TODAY'],[q(17)-.2,'WHAT THIS MEANS FOR YOU']];
  BGW=[[0,'₹300 CR'],[q(3),'EVERY YEAR'],[q(5),'DEPOSIT'],[q(8),'SEC 47'],[q(12),'CREDIT'],[q(15),'₹217 CR'],[q(17),'CATCHES'],[q(22),'CHECK']];}
const sc=(t,a,b,fn,d=.4)=>{const e=env(t,a,b,d);if(e<=0)return;c.save();c.globalAlpha=e;fn(e);c.restore();};
const XF={
 bulb:(x,y,r,t,o2)=>GL('bulb',x,y,r/0.9,t,{lit:.85+Math.sin(t*9)*.15}),
 house:(x,y,r,t)=>{c.save();c.translate(x,y);const s=r/60;c.scale(s,s);c.shadowColor='rgba(255,212,59,.5)';c.shadowBlur=30;c.fillStyle=Y;
   c.beginPath();c.moveTo(-70,-5);c.lineTo(0,-70);c.lineTo(70,-5);c.closePath();c.fill();c.shadowBlur=0;rr(-55,-10,110,75,6,Y);c.fillStyle=DK;c.fillRect(-14,22,28,43);c.fillRect(22,4,20,18);c.restore();},
};
// the electricity bill, shared by the hook, the "where" beat and the check
const BX=L,BY=600,BW=CW,BH=470;const IROW=BY+330;
function bill(t,o2={}){rr(BX,BY,BW,BH,20,'#E9E6DE');M('ELECTRICITY BILL',BX+36,BY+62,{s:20,col:'#6B6A66'});M('YOUR POWER COMPANY',BX+BW-36,BY+62,{s:16,col:'#9A978F',al:'right'});
  const rows=[['Energy charges',BY+150],['Fixed charges',BY+230]];rows.forEach(([n,y])=>{T(n,BX+36,y,{s:38,w:500,col:'#111'});c.fillStyle='#CFCBC1';c.fillRect(BX+36,y+28,BW-72,2);});
  if(o2.fill>0)rr(BX+24,IROW-48,(BW-48)*o2.fill,68,8,Y);
  T('Interest on security deposit',BX+36,IROW,{s:38,w:800,col:'#111'});
  if(o2.box){rs(BX+BW-96,IROW-40,52,52,8,'#111',3);if(o2.tick>0){c.save();c.strokeStyle='#111';c.lineWidth=7;c.lineCap='round';c.beginPath();const p=o2.tick;c.moveTo(BX+BW-84,IROW-14);c.lineTo(BX+BW-74,IROW-2);if(p>.4)c.lineTo(lerp(BX+BW-74,BX+BW-52,(p-.4)/.6),lerp(IROW-2,IROW-30,(p-.4)/.6));c.stroke();c.restore();}}
  if(o2.tag)M(o2.tag,BX+36,IROW+56,{s:18,col:'#6B6A66'});}
function sHook(t){sc(t,-1,q(3)-.25,()=>{
  const z=fit('₹300 crore of interest.',CW,100);if(t<.05)T('₹300 crore of interest.',L,400,{s:z,w:900});else kin('₹300 crore of interest.',L,400,z,t+.3,0,{w:900,st:.012,du:.25});
  const h2=pr(t,q(1),q(1)+.35);if(h2>0)T('Not paid on time.',L,400+z*1.05,{s:z,w:300,col:MID,a:eo(h2)});
  {const bp=spring(pr(t,.3,.8));c.save();c.translate(540,BY+BH/2);c.scale(lerp(.6,1,bp),lerp(.6,1,bp));c.translate(-540,-BY-BH/2);c.globalAlpha*=cl(bp*2);bill(t,{});c.restore();}stamp('NOT CREDITED',BX+BW-190,IROW+60,pr(t,4.6,5.0),-.08,34,'#111');
  const u=pr(t,q(2),q(2)+.4);if(u>0)M('UTTAR PRADESH · STILL PENDING IN JUNE 2026',L,BY+BH+60,{s:20,col:INK,a:eo(u)});});}
const DC=[540,860],DR=210;
function sPromise(t){sc(t,q(3)-.25,q(5)-.25,()=>{
  const z=fit('Last episode\u2019s promise.',CW,88);kin('Last episode\u2019s promise.',L,420,z,t,q(3),{w:900,st:.015,du:.3});
  const g2=pr(t,q(4),q(4)+.3);if(g2>0)T('Interest. Every single year.',L,420+z*1.05,{s:fit('Interest. Every single year.',CW,z),w:300,col:MID,a:eo(g2)});
  c.save();c.strokeStyle='#3A3935';c.lineWidth=3;c.beginPath();c.arc(DC[0],DC[1],DR,0,7);c.stroke();
  for(let i=0;i<12;i++){const a=i/12*6.283;c.beginPath();c.moveTo(DC[0]+Math.cos(a)*(DR-18),DC[1]+Math.sin(a)*(DR-18));c.lineTo(DC[0]+Math.cos(a)*(DR-4),DC[1]+Math.sin(a)*(DR-4));c.stroke();}c.restore();
  const cs=coinState(t);c.save();c.strokeStyle=INK;c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(DC[0],DC[1]);c.lineTo(lerp(DC[0],cs.x,.82),lerp(DC[1],cs.y,.82));c.stroke();c.restore();
  c.fillStyle=INK;c.beginPath();c.arc(DC[0],DC[1],9,0,7);c.fill();
  const yr=2023+Math.min(3,Math.floor(pr(t,q(4),q(5)-.3)*4));M('INTEREST OWED',DC[0],DC[1]+80,{s:18,al:'center',col:MID});T(String(yr),DC[0],DC[1]+140,{s:52,w:900,al:'center'});
  M('TIMES MENTIONED: 0',DC[0],DC[1]+DR+70,{s:22,al:'center',col:INK});});}
function sDeposit(t){sc(t,q(5)-.25,q(8)-.25,()=>{
  const z=fit('You paid a security deposit.',CW,80);kin('You paid a security deposit.',L,420,z,t,q(5),{w:900,st:.015,du:.3});
  const g2=pr(t,q(6),q(6)+.3);if(g2>0)T('About two months of bills.',L,420+z*1.05,{s:z,w:300,col:MID,a:eo(g2)});
  const g3=pr(t,q(7),q(7)+.3);if(g3>0)T('Still with them.',L,420+z*2.1,{s:z,w:900,a:eo(g3)});
  [0,1].forEach(i=>{const p=spring(pr(t,q(5)+.3+i*.15,q(5)+.8+i*.15));if(p<=0)return;const x=L+i*380,y=700;c.save();c.translate(x+180,y+90);c.scale(p,p);c.translate(-x-180,-y-90);
    rr(x,y,360,180,16,'#E9E6DE');M('ELECTRICITY BILL',x+28,y+50,{s:18,col:'#6B6A66'});T('Month '+(i+1),x+28,y+130,{s:52,w:900,col:'#111'});c.restore();});
  const hp=spring(pr(t,q(7)-.3,q(7)+.3));if(hp>0){c.save();c.globalAlpha*=cl(hp*2);rr(L,960,CW,220,20,PANEL);rs(L,960,CW,220,20,'#3A3935',2);
    M('SECURITY DEPOSIT · HELD BY YOUR POWER COMPANY',L+36,1020,{s:18,col:MID});T('≈ 2 months of bills',L+36,1110,{s:56,w:900});c.restore();}});}
const LAW=['"The distribution licensee','shall pay interest','equivalent to the bank rate','or more ... on the security"'];
function sLaw(t){sc(t,q(8)-.25,q(12)-.25,()=>{
  M('ELECTRICITY ACT, 2003',L,480,{s:26,col:INK,ls:8,a:eo(pr(t,q(8),q(8)+.3))});
  const pp=spring(pr(t,q(8)+.05,q(8)+.7));c.save();c.translate(540,760);c.rotate((1-pp)*.05);c.scale(lerp(.82,1,pp),lerp(.82,1,pp));c.translate(-540,-760);c.globalAlpha*=cl(pp*2);
  rr(L,520,CW,440,20,'#E9E6DE');M('SECTION 47(4) · EXCERPT',L+36,580,{s:18,col:'#6B6A66',ls:2});
  const h1=26+(tw(LAW[1],46,800)+12)*eio(pr(t,20.5,21.7));if(t>20.5)rr(L+28,700-40,h1,56,6,Y);
  const h2=26+(tw(LAW[2],46,800)+12)*eio(pr(t,25.6,26.7));if(t>25.6)rr(L+28,768-40,h2,56,6,Y);
  LAW.forEach((ln,i)=>T(ln,L+36,632+i*68,{s:46,w:i===1||i===2?800:400,col:'#111'}));c.restore();
  const sec=pr(t,q(9),q(9)+.35);if(sec>0)M('SECTION 47',L,1010,{s:22,col:MID,a:eo(sec)});
  const v=lerp(0,5.76,eo(pr(t,28.5,29.6)));if(t>28.3){T(v.toFixed(2)+'%',L,1180,{s:170,w:900});M('UP · FY 2026-27 · INDIA TODAY',L,1236,{s:22,col:MID});}});}
function sWhere(t){sc(t,q(12)-.25,q(15)-.25,()=>{
  slide("Where's the money?",L,480,fit("Where's the money?",CW,96),pr(t,q(12),q(12)+.35),0,{w:900});
  const f=pr(t,34.0,35.0);bill(t,{fill:eio(f),tag:t>q(13)?'CREDITED ONCE A YEAR':''});});}
function panel(y,lbl,val,sub,p,a=1){if(p<=0)return;c.save();c.globalAlpha*=cl(p*2)*a;rr(L,y,CW,250,20,PANEL);rs(L,y,CW,250,20,'#3A3935',2);M(lbl,L+36,y+56,{s:18,col:MID});if(val)T(val,L+36,y+160,{s:96,w:900});M(sub,L+36,y+214,{s:18,col:DIM});c.restore();}
function sProof(t){sc(t,q(15)-.25,q(17)-.25,()=>{
  M('INTEREST ON YOUR DEPOSIT',L,480,{s:26,col:INK,ls:8});
  const v1=lerp(0,217,eo(pr(t,37.6,39.4)));panel(560,'ODISHA · TATA POWER DISCOMS · 2024-25',t>37.55?'₹'+Math.round(v1)+' crore':'','CREDITED IN BILLS · AT 6.5% · NEW INDIAN EXPRESS',spring(pr(t,q(15),q(15)+.6)));
  const v2=lerp(0,4616,eo(pr(t,42.8,45.0)));c.save();c.translate((1-eo(pr(t,q(16),q(16)+.6)))*760,0);panel(860,'UTTAR PRADESH · POWER COMPANIES',t>42.75?inr(v2)+' crore':'','DEPOSITS HELD · INDIA TODAY, JUN 2026',pr(t,q(16),q(16)+.2));c.restore();stamp('CREDITED',L+CW-160,600,pr(t,39.45,39.85),-.08,34,INK);});}
const CH=[['CASH',0],['CHEQUE',1],['DRAFT',2]];const chX=i=>L+40+i*170+70;
function sCatch(t){sc(t,q(17)-.25,q(21)-.25,()=>{
  slide('Two catches.',L,480,110,pr(t,q(17),q(17)+.35),0,{w:900});
  const r1=pr(t,q(18),q(18)+.4);if(r1>0){c.save();c.globalAlpha*=eo(r1);T('1',L+30,620,{s:64,w:900,col:MID});T('Paid in cash, cheque or draft.',L+100,620,{s:fit('Paid in cash, cheque or draft.',CW-100,50),w:900});
    CH.forEach(([n,i])=>{rr(L+40+i*170,670,140,70,10,'#E9E6DE');M(n,L+40+i*170+70,714,{s:20,al:'center',col:'#111'});});
    c.save();c.setLineDash([8,8]);rs(L+550,670,190,70,10,'#4A4944',2);c.restore();M('BANK GUARANTEE',L+645,700,{s:14,al:'center',col:DIM});M('NO INTEREST',L+645,724,{s:14,al:'center',col:DIM});c.restore();}
  const r2=pr(t,q(19),q(19)+.4);if(r2>0){c.save();c.globalAlpha*=eo(r2);T('2',L+30,860,{s:64,w:900,col:MID});T('Moving house? It\u2019s refundable.',L+100,860,{s:fit('Moving house? It\u2019s refundable.',CW-100,50),w:900});c.restore();}
  const bx=pr(t,q(20)-.2,q(20)+.3);if(bx>0){c.save();c.globalAlpha*=eo(bx);rr(L+330,930,410,170,18,PANEL);rs(L+330,930,410,170,18,Y,2);M('ASK FOR',L+360,980,{s:18,col:MID});T('Deposit + interest',L+360,1056,{s:44,w:900});c.restore();}});}
function sForgot(t){sc(t,q(21)-.25,q(22)-.25,()=>{
  const z=fit('Forgotten money.',CW,110);kin('Forgotten money.',L,640,z,t,q(21),{w:900,st:.02,du:.3});
  const g2=pr(t,59.0,59.3);if(g2>0)T('Again.',L,640+z*1.05,{s:z,w:300,col:MID,a:eo(g2)});
  stamp('FORGOTTEN MONEY · EP 02',L+CW/2,1060,pr(t,q(21)+.3,q(21)+.7),-.04,30,MID);});}
function sCheck(t){sc(t,q(22)-.25,B.sg-.15,()=>{
  const z=fit('Check this year\u2019s bill.',CW,88);kin('Check this year\u2019s bill.',L,420,z,t,q(22),{w:900,st:.015,du:.3});
  const g2=pr(t,q(23),q(23)+.3);if(g2>0)T('Not there? Ask them.',L,420+z*1.05,{s:z,w:300,col:MID,a:eo(g2)});
  bill(t,{box:1,tick:pr(t,61.45,61.9),fill:0});
  const g3=pr(t,cu('send')||64.66,(cu('send')||64.66)+.35);if(g3>0)M('SEND THIS TO WHOEVER PAYS THE BILL AT HOME',L,BY+BH+60,{s:20,col:INK,a:eo(g3)});});
  const sg=pr(t,B.sg,B.sg+.5);if(sg>0){c.save();c.globalAlpha=eo(sg);const z=fit('Follow the money.',CW,96);T('Follow the money.',L,780,{s:z,w:900});T('Not the headline.',L,880,{s:z,w:300,col:MID});
    M('SOURCES IN THE CAPTION',L,980,{s:20,col:DIM});c.restore();}}
function SCENES(t){sHook(t);sPromise(t);sDeposit(t);sLaw(t);sWhere(t);sProof(t);sCatch(t);sForgot(t);sCheck(t);}
// ---------- the coin's path ----------
function buildCoin(){STORY.cues=STORY.cues||{};STORY.cues.send=64.66;
  const zq=fit("Where's the money?",CW,96);const qd=[L+tw("Where's the money",zq,900)+tw('?',zq,900)*.5+2,480-zq*.05];
  const zs=fit('Follow the money.',CW,96);const ROWEND=BX+BW-70;
  const dialAt=(t0,t1)=>t=>{const a=-Math.PI/2+cl((t-t0)/(t1-t0))*4*6.283;return {x:DC[0]+Math.cos(a)*DR,y:DC[1]+Math.sin(a)*DR};};
  CK=[
  {t:0,x:L+CW-90,y:BY-70,f:'bulb',r:62},
  {t:4.35,d:.7,x:ROWEND,y:IROW-14,f:'coin',r:30,arc:120},
  {t:4.9,d:.5,x:ROWEND+40,y:IROW-170,r:30,arc:30,ease:eo},
  {t:q(3)+.5,d:.6,x:DC[0],y:DC[1]-DR,r:28,arc:120},
  {t:q(4),d:0,fn:dialAt(q(4),q(5)-.3),r:28},
  {t:q(5)+.9,d:.55,x:L+300,y:740,r:28,arc:140},
  {t:q(6)+.6,d:.45,x:L+380+300,y:740,r:28,arc:90},
  {t:q(7)+.7,d:.55,x:L+CW-80,y:1050,r:32,arc:110},
  {t:20.5,d:.6,x:L+36+18,y:684,r:22,arc:150},
  {t:21.7,d:1.2,x:L+36+tw(LAW[1],46,800)+30,y:684,r:22,roll:1,ease:eio},
  {t:25.6,d:.6,x:L+36+18,y:752,r:22,arc:90},
  {t:26.7,d:1.1,x:L+36+tw(LAW[2],46,800)+30,y:752,r:22,roll:1,ease:eio},
  {t:28.5,d:.6,x:L+tw('5.76%',170,900)+70,y:1120,r:40,arc:130,spin:[28.5,29.6]},
  {t:q(12)+.4,d:.5,x:qd[0],y:qd[1],r:Math.max(12,zq*.075),arc:150},
  {t:34.0,d:.6,x:BX+60,y:IROW-14,r:28,arc:140},
  {t:35.0,d:1.0,x:ROWEND,y:IROW-14,r:28,roll:1,ease:eio},
  {t:37.6,d:.6,x:L+CW-80,y:560+120,r:36,arc:150,spin:[37.6,39.4]},
  {t:42.8,d:.6,x:L+CW-80,y:860+120,r:36,arc:110,spin:[42.8,45.0]},
  {t:49.95,d:.6,x:chX(0),y:640,r:26,arc:150},
  {t:50.7,d:.36,x:chX(1),y:640,r:26,arc:70},
  {t:51.2,d:.36,x:chX(2),y:640,r:26,arc:70},
  {t:53.1,d:.7,x:L+170,y:1000,f:'house',r:60,arc:120},
  {t:56.9,d:1.0,x:L+CW-70,y:990,f:'coin',r:30,arc:60},
  {t:q(21)+.8,d:.6,x:L+CW/2+230,y:1010,r:30,arc:140},
  {t:61.45,d:.6,x:BX+BW-70,y:IROW-80,r:24,arc:150},
  {t:65.0,d:.5,x:BX+BW-70,y:IROW-160,f:'plane',r:80},
  {t:66.4,d:1.3,x:1300,y:560,f:'plane',r:80,arc:120,ease:x=>x*x},
  {t:q(25)-.2,jump:1,x:-90,y:820,f:'coin',r:20},
  {t:B.sg+.55,d:.55,x:L+tw('Not the headline',zs,300)+15,y:872,r:10,arc:120}];
  CK.forEach((k,i)=>{k.f=k.f||(i?CK[i-1].f:'coin');k.d=k.d||0;if(k.fn&&k.x===undefined){const p=k.fn(k.t);k.x=p.x;k.y=p.y;}});}
