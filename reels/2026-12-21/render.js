const { chromium } = require('playwright');const fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const [story,out,...rest]=process.argv.slice(2);const S=JSON.parse(fs.readFileSync(story));const FPS=30;
const st=rest.indexOf('--stills');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
 p.on('pageerror',e=>console.log('PAGE ERROR',e.message));
 await p.goto('file://'+path.join(__dirname,'receipts2_engine.html'));await p.evaluate(()=>window.ready());await p.evaluate(s=>window.setup(s),S);
 const grab=async(t,n)=>Buffer.from((await p.evaluate(([t,n])=>window.frame(t,n),[t,n])).split(',')[1],'base64');
 if(st>=0){for(const t of rest[st+1].split(',').map(Number))fs.writeFileSync(`stills/s_${t.toFixed(2)}.jpg`,await grab(t,1));await b.close();return;}
 const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',out]);
 const n=Math.round(S.end*FPS);for(let f=0;f<n;f++){const buf=await grab(f/FPS,6);if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('done',out);})();
