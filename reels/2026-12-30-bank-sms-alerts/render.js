// stills: node render.js stills 0.5,1.2 [dir]   |   film: node render.js film out.mp4 [workers]
const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),{spawn,execSync}=require('child_process');const FPS=30,END=68.0;
const W=JSON.parse(fs.readFileSync('words.json'));
async function open(){const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('PAGE ERROR',e.message));p.on('console',m=>['error','warning'].includes(m.type())&&!/GPU stall|swiftshader/i.test(m.text())&&console.log(m.type(),m.text().slice(0,400)));await p.goto('file://'+path.join(__dirname,'index.html'));await p.evaluate(()=>window.ready());await p.evaluate(w=>window.setup(w),W);return{b,p};}
const grab=async(p,t,n)=>Buffer.from((await p.evaluate(([t,n])=>window.frame(t,n),[t,n])).split(',')[1],'base64');
(async()=>{const[mode,a,c]=process.argv.slice(2);
 if(mode==='stills'){const d=c||'stills';fs.mkdirSync(d,{recursive:true});const{b,p}=await open();for(const t of a.split(',').map(Number))fs.writeFileSync(`${d}/s_${t.toFixed(2).padStart(5,'0')}.jpg`,await grab(p,t,Number(process.env.N||1)));await b.close();return;}
 const N=Number(c||4),tot=Math.round(END*FPS);const dir=a+'.frames';fs.mkdirSync(dir,{recursive:true});let next=0,done=0;const t0=Date.now();
 await Promise.all([...Array(N)].map(async()=>{const{b,p}=await open();while(next<tot){const s=next;next+=15;for(let f=s;f<Math.min(tot,s+15);f++){const fn=`${dir}/${String(f).padStart(5,'0')}.jpg`;if(fs.existsSync(fn))continue;fs.writeFileSync(fn,await grab(p,f/FPS,Number(process.env.N||6)));done++;}if(done%150<15)console.log(done,((Date.now()-t0)/1000).toFixed(0)+'s');}await b.close();}));
 execSync(`ffmpeg -v error -y -framerate ${FPS} -i ${dir}/%05d.jpg -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -movflags +faststart ${a}`);console.log('done',a);})();
