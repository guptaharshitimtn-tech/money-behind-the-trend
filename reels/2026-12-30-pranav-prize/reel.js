const C=document.getElementById('c'),g=C.getContext('2d');const CR='#F5F3EE',GR='#A29D95',DK='#1C1C1C',Y='#FFD43B';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),L=(a,b,k)=>a+(b-a)*k;
const io=k=>{k=cl(k);return k*k*(3-2*k)},out=k=>1-Math.pow(1-cl(k),3);
const back=k=>{k=cl(k);const c=1.4;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
const p=(t,a,d=.4)=>cl((t-a)/d);
const win=(t,a,b,i=.35,o=.28)=>Math.min(out(p(t,a,i)),1-io(p(t,b-o,o)));
function T(s,x,y,sz,o={}){g.save();g.globalAlpha*=(o.a??1);g.font=`${o.w||850} ${sz}px ${o.f||'Inter'}`;g.letterSpacing=(o.ls??(-sz*.035))+'px';g.fillStyle=o.c||CR;g.textAlign=o.al||'left';g.textBaseline='alphabetic';g.fillText(s,x,y);const w=g.measureText(s).width;g.restore();return w}
const M=(s,x,y,sz,o={})=>T(s,x,y,sz,{f:'JB',w:700,ls:sz*.06,...o});
function rr(x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r)}
function clipT(s,x,y,sz,k,o){ // text rising out of a clip band
 if(k<=0)return;g.save();g.beginPath();g.rect(0,y-sz*1.0,1080,sz*1.28);g.clip();T(s,x,y+(1-out(k))*sz*1.2,sz,o);g.restore()}
function head(t,a,b,l1,l2,o={}){if(t<a||t>b)return;const q=1-io(p(t,b-.25,.25)),sz=o.sz||112;g.save();g.globalAlpha*=q;g.translate(0,-(1-q)*40);const k0=o.now?1:p(t,a,.38),k1=o.now?1:p(t,o.t2??a+.12,.38);
 clipT(l1,86,470,sz,k0,{c:CR});if(l2)clipT(l2,86,470+Math.max(sz*1.08,(o.sz2||sz)*1.0+14),o.sz2||sz,k1,{c:o.c2||GR});g.restore()}
function chip(s,a=1){g.save();g.globalAlpha*=a;g.font='700 27px JB';g.letterSpacing='3px';const w=g.measureText(s).width;g.strokeStyle=GR;g.lineWidth=2;g.strokeRect(87,280,w+48,58);g.restore();M(s,111,319,27,{ls:3,a})}
// one coin lying flat, th = thickness
const TH=54,RX=104,RY=30;
function coin(x,y,k=1,o={}){ // y = bottom centre
 if(k<=0)return;const s=o.s||1,h=TH*k*s,rx=RX*s,ry=RY*s;g.save();g.globalAlpha*=(o.a??1);g.translate(x,y);if(o.r)g.rotate(o.r);const m=o.grey;
 const q=g.createLinearGradient(-rx,0,rx,0);const a=m?['#4a4843','#8b877f','#5a5751']:['#b88a0c','#ffe27a','#c9980f'];q.addColorStop(0,a[0]);q.addColorStop(.35,a[1]);q.addColorStop(1,a[2]);
 g.fillStyle=q;g.beginPath();g.ellipse(0,0,rx,ry,0,0,Math.PI);g.lineTo(-rx,-h);g.ellipse(0,-h,rx,ry,0,Math.PI,0,true);g.closePath();g.fill();
 g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=2;g.beginPath();g.ellipse(0,0,rx,ry,0,0,Math.PI);g.stroke();
 g.fillStyle=m?'#9a968e':Y;g.beginPath();g.ellipse(0,-h,rx,ry,0,0,7);g.fill();g.strokeStyle=m?'#6d6962':'#c79a12';g.lineWidth=3*s;g.beginPath();g.ellipse(0,-h,rx*.8,ry*.78,0,0,7);g.stroke();g.restore()}
function face(x,y,r,o={}){g.save();g.globalAlpha*=(o.a??1);g.translate(x,y);if(o.r)g.rotate(o.r);g.shadowColor='rgba(255,212,59,.55)';g.shadowBlur=r*.7;g.fillStyle=Y;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.shadowBlur=0;g.strokeStyle='#c79a12';g.lineWidth=r*.06;g.beginPath();g.arc(0,0,r*.82,0,7);g.stroke();T('₹',0,r*.4,r*1.12,{al:'center',c:'#5c4703',ls:0});g.restore()}
function shadow(x,y,w,a=.5){g.save();g.globalAlpha*=a;const q=g.createRadialGradient(0,0,0,0,0,w);q.addColorStop(0,'#000');q.addColorStop(1,'rgba(0,0,0,0)');g.translate(x,y);g.scale(1,.2);g.fillStyle=q;g.beginPath();g.arc(0,0,w,0,7);g.fill();g.restore()}
function stack(x,y,n,o={}){const s=o.s||1;if(n>0)shadow(x,y+8*s,190*s,.8*(o.a??1));for(let i=0;i<n;i++){const k=Math.min(1,n-i);coin(x+Math.sin(i*2.3)*6*s,y-i*TH*s,k,o)}return y-n*TH*s}
function king(x,y,h,o={}){const u=h/100;g.save();g.globalAlpha*=(o.a??1);g.translate(x,y);if(o.r)g.rotate(o.r);const q=g.createLinearGradient(-26*u,0,28*u,0);const c=o.dark?['#45423c','#a09b90','#3a3732']:['#b9b3a6','#fffdf6','#a59f92'];q.addColorStop(0,c[0]);q.addColorStop(.38,c[1]);q.addColorStop(1,c[2]);g.fillStyle=q;
 g.beginPath();g.moveTo(-26*u,0);g.lineTo(26*u,0);g.lineTo(26*u,-7*u);g.quadraticCurveTo(20*u,-11*u,18*u,-15*u);g.quadraticCurveTo(9*u,-30*u,9*u,-52*u);g.lineTo(15*u,-55*u);g.lineTo(15*u,-59*u);g.lineTo(9*u,-61*u);g.quadraticCurveTo(12*u,-72*u,17*u,-82*u);g.quadraticCurveTo(8*u,-88*u,0,-88*u);g.quadraticCurveTo(-8*u,-88*u,-17*u,-82*u);g.quadraticCurveTo(-12*u,-72*u,-9*u,-61*u);g.lineTo(-15*u,-59*u);g.lineTo(-15*u,-55*u);g.lineTo(-9*u,-52*u);g.quadraticCurveTo(-9*u,-30*u,-18*u,-15*u);g.quadraticCurveTo(-20*u,-11*u,-26*u,-7*u);g.closePath();g.fill();
 g.fillRect(-2.6*u,-104*u,5.2*u,17*u);g.fillRect(-7.5*u,-99.5*u,15*u,5*u);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(-18*u,-15.5*u,36*u,1.6*u);g.fillRect(-12*u,-55.5*u,24*u,1.4*u);g.restore()}
function tag(s,x,y,o={}){g.save();g.globalAlpha*=(o.a??1);const sz=o.sz||30;g.font=`700 ${sz}px JB`;g.letterSpacing='3px';const w=g.measureText(s).width+36;g.translate(x,y);if(o.r)g.rotate(o.r);const k=o.k??1;g.scale(k,k);g.fillStyle=o.bg||'#3a3833';rr(-w/2,-sz*.95,w,sz*1.6,6);g.fill();M(s,-w/2+18,sz*.22,sz,{ls:3,c:o.c||CR});g.restore()}
const FL=1330;
const NM=[['CARLSEN','2ND'],['SARANA','3RD'],['ABDUSATTOROV','4TH'],['CARUANA','5TH'],['ARONIAN','6TH'],['GIRI','7TH']];
const cell=i=>[230+(i%3)*310,960+Math.floor(i/3)*365];
function scene(t){
 // floor
 let q=g.createLinearGradient(0,1240,0,1920);q.addColorStop(0,'#141414');q.addColorStop(.25,'#24221f');q.addColorStop(1,'#0c0c0c');g.fillStyle='#101010';g.fillRect(-60,-60,1200,2040);g.fillStyle=q;g.fillRect(-60,1240,1200,740);
 q=g.createRadialGradient(540,900,60,540,900,820);q.addColorStop(0,'rgba(110,102,84,.30)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(-60,-60,1200,2040);
 const im=t>.52&&t<2?Math.exp(-(t-.52)*5):0;const cam=1+.035*Math.sin(t*.42)**2+.10*im;g.save();g.translate(540,900);g.scale(cam,cam);g.translate(-540+Math.sin(t*.5)*7+Math.sin(t*70)*10*im,-900+Math.cos(t*62)*26*im);
 // ---------- 1 hook 0-6.5 and 8 return 36.3-38.5
 const h1=t<6.5?1-io(p(t,6.2,.3)):win(t,36.25,38.62,.3,.2);
 if(h1>0){g.save();g.globalAlpha=h1;const ret=t>30,tt=ret?9:t;
  shadow(270,FL+6,210);shadow(790,FL+6,270);
  const fall=ret?1:tt<.52?Math.pow(p(tt,.04,.48),2.2):1-.07*Math.abs(Math.sin((tt-.52)*13))*Math.exp(-(tt-.52)*6);if(im>0){const q=g.createRadialGradient(0,0,0,0,0,520);q.addColorStop(0,'rgba(245,243,238,.75)');q.addColorStop(1,'rgba(245,243,238,0)');g.save();g.globalAlpha*=im;g.translate(790,FL-20);g.scale(1,.34);g.fillStyle=q;g.beginPath();g.arc(0,0,520,0,7);g.fill();g.restore();for(let i=0;i<14;i++){const k=1-im;g.save();g.globalAlpha*=im;g.fillStyle=CR;g.beginPath();g.arc(790+(i-6.5)*30*(1+k*2.2),FL-20-Math.abs(Math.sin(i*2.1))*300*k,7-i%4,0,7);g.fill();g.restore()}}king(270,FL,470,{});
  g.save();g.translate(690,FL);g.restore();king(570+fall*20,FL-fall*88,440,{dark:1,r:.10+fall*1.40});
  const land=ret?1:p(tt,4.95,.42);
  if(!ret){const by=tt<4.95?Math.sin(tt*2.6)*16:0;face(L(800,270,io(land)),L(790,FL-564,io(land))+by-Math.sin(land*Math.PI)*60,L(118,76,land),{r:Math.sin(tt*1.3)*.12+land*6.283})}else face(270,FL-564,76,{r:out(p(t,36.25,.5))*6.283});
  M('PRANAV',270,FL+66,34,{al:'center'});M('CARLSEN',L(590,790,ret?1:cl(fall)),FL+66,34,{al:'center',c:GR});g.restore()}
 if(t<6.5){{const o=1-io(p(t,6.2,.3)),s2=io(p(t,3.0,.25))*(1-io(p(t,4.8,.2)));if(s2<1)chip('WORLD RAPID CHESS · 28 DEC',o*(1-s2));if(s2>0){g.save();g.globalAlpha=s2;rr(86,L(330,280,s2),520,60,0);g.fillStyle=CR;g.fill();M('MAGNUS CARLSEN, TO NRK',110,L(371,321,s2),28,{c:'#111',ls:3});g.restore()}}if(t<4.95)head(t,0,4.95,'“A bit random.”','₹41 lakh says no.',{now:1,sz:118,sz2:112,c2:Y});else head(t,4.95,6.5,'The money','wasn’t random.',{sz:118,sz2:118})}
 // ---------- 2 Pranav 6.5-14.4
 head(t,6.5,12.6,'Pranav Venkatesh','World Rapid champion',{sz:106,sz2:82,t2:9.75});
 if(t>7.8&&t<12.6){const a=win(t,7.85,12.6);chip('20 YEARS OLD · CHENNAI',a)}
 if(t>6.5&&t<14.4){ // king strides to left, score tiles
  const a=win(t,6.5,14.4);g.save();g.globalAlpha=a;const e=io(p(t,9.6,.6));king(L(540,235,e),FL,L(640,400,e),{});shadow(L(540,235,e),FL+6,200);g.restore();
  const b=win(t,9.75,12.75);if(b>0){g.save();g.globalAlpha=b;const y=L(1010,880,b);rr(420,y-190,560,300,20);g.fillStyle=DK;g.fill();T('10',555,y+18,150,{al:'center'});T('9½',835,y+18,150,{al:'center',c:GR});M('PRANAV',560,y+78,28,{al:'center'});M('CARLSEN',835,y+78,28,{al:'center',c:GR});g.restore();
   const k=back(p(t,11.61,.35));if(t>11.61){g.save();g.globalAlpha=b;tag('BY HALF A POINT',700,1150,{k:k,sz:38,bg:CR,c:'#111'});g.restore()}}}
 // ---------- stacks: P = 7 coins; C quoted 5; C real 2.87
 head(t,12.6,14.5,'First prize:','₹'+Math.round(70*out(p(t,12.85,.95)))+' lakh',{sz:112,sz2:150,c2:Y});
 const pA=t<20.2?win(t,12.7,20.2):win(t,30.0,33.0);
 if(pA>0){g.save();g.globalAlpha=pA;const e=io(p(t,14.45,.5)),x=t>25?300:L(650,300,e);let top=FL;for(let i=0;i<7;i++){const st=t>25?30.02+i*.05:12.75+i*.13,k=p(t,st,.32);if(k<=0)continue;const yy=FL-i*TH;if(i==0)shadow(x,FL+8,190,.8);coin(x+Math.sin(i*2.3)*6,L(yy-420,yy,k*k),1);}
  if(t>14.4){M('PRANAV',x,FL+76,34,{al:'center'});T('₹70 lakh',x,FL-7*TH-70,64,{al:'center',a:p(t,t>25?30.4:14.8,.3)})}
  g.restore()}
 // 3 quoted second prize
 head(t,14.5,18.5,'Second prize:','“₹50 lakh”',{sz:112,sz2:150,t2:15.95});
 head(t,18.5,20.25,'Not','what he gets.',{sz:122,sz2:122});
 if(t>14.5&&t<20.3){const a=win(t,14.5,20.2);g.save();g.globalAlpha=a;const x=760,d=p(t,18.6,.7);
  for(let i=0;i<5;i++){const k=p(t,15.95+i*.14,.32);if(k<=0)continue;const yy=FL-i*TH;const f=cl(d*1.5-(4-i)*.12);if(i==0)shadow(x,FL+8,190,.8);coin(x+Math.sin(i*2.3)*6+f*f*(i>2?500:0),L(yy-420,yy,k*k)-(i>2?Math.sin(f*3.1)*90:0),1,{grey:1,r:i>2?f*.7:0})}
  M('CARLSEN',x,FL+76,34,{al:'center'});if(t<16.1)T('?',x,FL-60,260,{al:'center',c:'#55514a',a:win(t,14.75,16.05,.3,.15)});if(t>16.9)tag('AS REPORTED',x,FL-5*TH-90,{k:back(p(t,16.9,.3)),r:-.05,sz:34});
  if(t>18.6){const k=out(p(t,18.6,.3));g.strokeStyle=CR;g.lineWidth=16;g.lineCap='round';g.beginPath();g.moveTo(580,FL-5*TH-20);g.lineTo(L(580,945,k),L(FL-5*TH-20,FL-20,k));g.stroke()}
  g.restore()}
 // 4-5 six players
 const six=win(t,20.25,30.05);
 head(t,20.25,22.55,'Six players.','One score: 9½.',{sz:118,sz2:112,t2:21.2});
 if(t>22.45&&t<26.0){const k=out(p(t,22.45,.4)),o=1-io(p(t,25.75,.25));g.save();g.globalAlpha=o;g.translate(0,L(-420,0,k));g.rotate(-.008);rr(76,262,928,362,10);g.fillStyle=CR;g.fill();M('FIDE REGULATIONS 2026 · 4.4.2 · EXCERPT',112,318,26,{c:'#6d6962',ls:1});
  const ln=['“…all prize money is','divided equally among','all players with the','same score.”'];const h=p(t,24.1,.9);g.fillStyle=Y;if(h>0){g.fillRect(106,404,cl(h*1.6)*610,64);}T(ln[0],112,392,56,{c:'#111',w:700});T(ln[1],112,454,56,{c:'#111',w:800});T(ln[2],112,516,56,{c:'#111',w:700});T(ln[3],112,578,56,{c:'#111',w:800});g.restore()}
 if(six>0){g.save();g.globalAlpha=six;const foc=t>25.85?io(p(t,25.85,.4)):0,g7=t>28.3?io(p(t,28.3,.35)):0;
  NM.forEach((n,i)=>{const[x,y]=cell(i),k=back(p(t,20.3+i*.16,.4));if(p(t,20.3+i*.16,.4)<=0)return;const on=i==0?1:i==5?L(1-foc*.72,1,g7):1-foc*.72;g.save();g.globalAlpha*=on;shadow(x,y+6,130,.7);const share=p(t,24.95+i*.05,.55);king(x-(share>0?62*io(share):0),y+(1-cl(k))*60,225*k,{dark:i==0?0:0});
   M(n[0],x,y+50,i==2?27:31,{al:'center',ls:1});
   if(share>0){for(let c=0;c<3;c++){const kk=c==2?.87:1,ks=cl(share*1.35-c*.17);if(ks<=0)continue;const yy=y-4-c*TH*.62;coin(L(540,x+70,out(ks)),L(600,yy,ks*ks),kk,{s:.62})}}
   else if(t>21.2)T('9½',x+104,y-70,54,{c:GR,al:'center',a:p(t,21.2+i*.05,.3)});
   if((i==0&&t>27.0)||(i==5&&g7>0))tag(n[1],x,y-262,{k:back(p(t,i?28.35:27.0,.3)),sz:36,bg:CR,c:'#111'});
   g.restore()});g.restore()}
 head(t,26.0,28.2,'Carlsen gets','about ₹'+Math.round(29*out(p(t,26.3,1.1)))+' lakh',{sz:112,sz2:122,c2:Y});
 head(t,28.2,30.05,'2nd place','pays like 7th.',{sz:118,sz2:118});
 // 6 half point gap
 head(t,30.05,32.95,'Half a point:','₹'+Math.round(41*out(p(t,31.45,.8)))+' lakh',{sz:112,sz2:160,c2:Y,t2:31.45});
 if(t>30&&t<33){const a=win(t,30.0,33.0);g.save();g.globalAlpha=a;const x=760;for(let i=0;i<3;i++){const k=p(t,30.02+i*.05,.32);if(k>0){if(i==0)shadow(x,FL+8,190,.8);coin(x+Math.sin(i*2.3)*6,L(FL-i*TH-420,FL-i*TH,k*k),i==2?.87:1)}}
  M('CARLSEN',x,FL+76,34,{al:'center'});T('₹29 lakh',x,FL-2.87*TH-70,64,{al:'center',a:p(t,30.4,.3)});
  const b=out(p(t,31.2,.5));if(b>0){const y1=FL-7*TH-30,y2=FL-2.87*TH-30;g.strokeStyle=CR;g.lineWidth=5;g.setLineDash([16,12]);g.beginPath();g.moveTo(430,y1);g.lineTo(L(430,940,b),y1);g.stroke();g.setLineDash([]);g.lineWidth=7;g.beginPath();g.moveTo(545,y1);g.lineTo(545,L(y1,y2,b));g.moveTo(522,y2);g.lineTo(568,y2);g.stroke()}
  g.restore()}
 // 7 podium
 head(t,32.95,36.3,'Second prize needs','second place to itself.',{sz:92,sz2:80,t2:34.3});
 if(t>32.9&&t<36.35){const a=win(t,32.95,36.3);g.save();g.globalAlpha=a;const r=out(p(t,32.95,.5));g.fillStyle='#2b2925';rr(110,FL-340*r,300,340*r+4,8);g.fill();g.fillStyle='#211f1c';rr(420,FL-200*r,560,200*r+4,8);g.fill();T('1',260,FL-110,150,{al:'center',c:'#6d6962'});T('2',700,FL-45,150,{al:'center',c:'#6d6962'});king(260,FL-340*r,250,{});face(260,FL-340*r-304,42);
  const alone=io(p(t,34.75,.55));for(let i=5;i>=0;i--){const k=p(t,33.15+i*.13,.32);if(k<=0)continue;const sh=Math.sin(t*7+i*1.7)*5*(1-alone),x0=475+i*90;king(L(x0,i?x0+0:700,alone)+sh,L(FL-200-300,FL-200,k*k)+(i?alone*alone*0:0),230,{a:i?1-alone*.82:1,r:(1-alone)*Math.sin(t*6+i)*.04})}
  g.restore()}
 // 8 return: head + slip
 head(t,36.3,38.62,'“Random?”','Ask his bank.',{sz:122,sz2:122,t2:37.2});
 if(t>37.1&&t<38.65){const a=win(t,37.15,38.62,.35,.2);g.save();g.globalAlpha=a;g.translate(L(1100,540,out(p(t,37.15,.4))),800);g.rotate(.03);rr(0,0,430,250,10);g.fillStyle=CR;g.fill();M('FIRST PRIZE',34,62,30,{c:'#6d6962'});g.fillStyle=Y;g.fillRect(26,92,360,92);T('₹70 lakh',34,166,86,{c:'#111'});M('ILLUSTRATION',34,222,22,{c:'#8A8A85'});g.restore()}
 g.restore();
 // 9 end card
 if(t>38.5){const k=io(p(t,38.5,.35));g.save();g.globalAlpha=k;g.fillStyle='#0e0e0e';g.fillRect(0,0,1080,1920);g.restore();g.save();g.globalAlpha=k;M('THE MONEY BEHIND THE TREND',86,660,34,{ls:4,c:GR});clipT('Follow the money.',86,830,108,p(t,38.55,.35),{});clipT('Not the headline.',86,950,108,p(t,39.62,.35),{c:GR});const w=895,r=out(p(t,39.0,.7));face(L(1200,150,r),1120,54,{r:-r*9});M('HARSHIT GUPTA',240,1132,34,{a:p(t,39.8,.4)});g.restore()}
}
function caps(t){if(t>38.5)return;const P=window.P;let i=-1;for(let k=0;k<P.length;k++)if(t>=P[k].a-.06)i=k;if(i<0)return;const ph=P[i];const nx=P[i+1]?P[i+1].a-.06:99;if(t>Math.min(nx,ph.b+.45))return;
 g.save();const sz=62;g.font=`800 ${sz}px Inter`;g.letterSpacing='-1.5px';const sp=17;const tw=ph.w.reduce((z,q)=>z+g.measureText(q[2]).width+sp,0),lim=tw>820?tw*.56:820;let ls=[[]],w=0;ph.w.forEach(q=>{const m=g.measureText(q[2]).width;if(w+m>lim){ls.push([]);w=0}ls[ls.length-1].push([q,w,m]);w+=m+sp});
 const y0=1590-(ls.length-1)*37;ls.forEach((l,r)=>l.forEach(([q,x,m])=>{const on=t>=q[0]-.03,cur=on&&t<q[1]+.05;g.fillStyle=on?CR:'rgba(245,243,238,.38)';g.fillText(q[2],86+x,y0+r*74-(cur?3:0))}));g.restore()}
let noise;function grain(f){if(!noise){noise=[0,1,2,3].map(s=>{const n=document.createElement('canvas');n.width=n.height=270;const x=n.getContext('2d'),d=x.createImageData(270,270);let r=s*7919+1;for(let i=0;i<d.data.length;i+=4){r=(r*16807)%2147483647;const v=r%255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=13}x.putImageData(d,0,0);return n})}g.save();g.globalCompositeOperation='overlay';g.fillStyle=g.createPattern(noise[f%4],'repeat');g.fillRect(0,0,1080,1920);g.restore()}
const B=document.createElement('canvas');B.width=1080;B.height=1920;const b=B.getContext('2d');
window.frame=(t,n=1)=>{b.globalAlpha=1;for(let i=0;i<n;i++){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;scene(Math.max(0,t+(n>1?(i/n-.5)*.5/30:0)));if(n>1){b.globalAlpha=1/(i+1);b.drawImage(C,0,0)}}if(n>1){g.globalAlpha=1;g.drawImage(B,0,0)}caps(t);const v=g.createRadialGradient(540,940,640,540,940,1230);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=v;g.fillRect(0,0,1080,1920);grain(Math.round(t*30));return C.toDataURL('image/jpeg',.93)};
window.ready=()=>Promise.all([document.fonts.load('850 100px Inter'),document.fonts.load('700 30px JB')]);
