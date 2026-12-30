#!/bin/bash
cd "$(dirname "$0")"
node -e "
const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage();p.on('pageerror',e=>console.log(e.message));await p.goto('file://'+process.cwd()+'/index.html');await p.evaluate(()=>ready());await p.evaluate(w=>setup(w),JSON.parse(fs.readFileSync('../words.json')));
for(let s=${1:-0};s<${2:-43};s+=1){const ts=[];for(let i=0;i<30;i++)ts.push(+(s+i/30).toFixed(3));const r=await p.evaluate(ts=>dbg(ts),ts);for(const [t,h,v,bb,low,pos] of r){const hs=Object.entries(h).filter(e=>e[1]>.015).map(e=>e[0]+'@'+e[1].toFixed(2));const fl=[];if(hs.length)fl.push('HIT '+hs.join(' | '));if(v<.6)fl.push('VIS '+v.toFixed(2));if(low<-.02)fl.push('FLOOR '+low);if(bb[0]<20||bb[2]>1060||bb[1]<250||bb[3]>1440)fl.push('BOX '+bb);if(fl.length||process.env.ALL)console.log(t,pos.join(','),'low',low,'bb',bb.join(','),fl.join('  '));}}
await b.close();})()"
