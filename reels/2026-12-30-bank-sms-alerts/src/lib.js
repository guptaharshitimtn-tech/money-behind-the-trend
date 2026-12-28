import * as THREE from 'three';
export const Y='#FFD43B',INK='#F2EFE8',MID='#A8A59C',DIM='#6B6A66',PAPER='#ECE8DF';
export const cl=(x,l=0,h=1)=>Math.max(l,Math.min(h,x)),lerp=(a,b,u)=>a+(b-a)*u,pr=(t,a,b)=>cl((t-a)/(b-a));
export const E={lin:x=>x,in2:x=>x*x,out2:x=>1-(1-x)*(1-x),out3:x=>1-Math.pow(1-x,3),io:x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,sm:x=>x*x*(3-2*x),
 back:x=>{const k=1.9;return 1+(k+1)*Math.pow(x-1,3)+k*Math.pow(x-1,2);},spring:x=>x>=1?1:1-Math.exp(-6*x)*Math.cos(10*x),
 bounce:x=>{const n=7.5625,d=2.75;if(x<1/d)return n*x*x;if(x<2/d)return n*(x-=1.5/d)*x+.75;if(x<2.5/d)return n*(x-=2.25/d)*x+.9375;return n*(x-=2.625/d)*x+.984375;}};
export const rnd=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v);};
export function tex(w,h,draw){const cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');draw(c,w,h);const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.userData={cv,c};return t;}
export function txt(c,s,x,y,o={}){c.save();c.font=o.mono?`${o.w||700} ${o.s}px JM`:`${o.w||800} ${o.s}px IV`;c.fillStyle=o.col||'#111';c.textAlign=o.al||'left';c.globalAlpha*=o.a??1;c.letterSpacing=(o.ls??(o.mono?o.s*.12:-.03*o.s))+'px';c.fillText(s,x,y);const m=c.measureText(s).width;c.restore();return m;}
