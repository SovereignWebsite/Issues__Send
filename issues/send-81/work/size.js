// SEND_RELEASE=/path/to/releases/v0.1.2 node size.js whole|reader|open|lock|parts file.bin   (Linux, with Playwright)
// Make a file of zeros that takes no space: truncate -s 1900M file.bin. Nothing leaves this computer.
// one size, one way, one fresh browser: what happens, how long, and the most memory the page used
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),cp=require('child_process');
const [,,way,file]=process.argv;const REL=path.join(process.env.SEND_RELEASE,'send/');   // a copy of releases/v0.1.2 of SGit-AI__Website__Send__API
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];
 if(u==='/'){r.setHeader('content-type','text/html');return r.end('<input type=file id=f>')}
 if(u==='/big'){const n=fs.statSync(file).size;r.writeHead(200,{'content-length':n});return fs.createReadStream(file,{highWaterMark:4<<20}).pipe(r)}
 r.setHeader('content-type','text/javascript');fs.createReadStream(REL+path.basename(u)).on('error',()=>{r.statusCode=404;r.end()}).pipe(r)}).listen(0,async()=>{
const b=await chromium.launch({args:['--no-sandbox']});const p=await b.newPage();let peak=0,crash=false;p.on('crash',()=>crash=true);
await p.goto(`http://localhost:${srv.address().port}/`);await p.setInputFiles('#f',file);
const kids=()=>cp.execSync(`ps -eo pid,ppid,rss,args`).toString().split('\n').filter(l=>l.includes('--type=renderer')&&!l.includes('grep')).map(l=>l.trim().split(/\s+/)).filter(a=>{try{return fs.readFileSync(`/proc/${a[0]}/cmdline`,'utf8').includes('renderer')&&tree(a[0])}catch{return false}});
const tree=pid=>{for(let i=0;i<6&&pid>1;i++){if(+pid===process.pid)return true;try{pid=+fs.readFileSync(`/proc/${pid}/stat`,'utf8').split(') ')[1].split(' ')[1]}catch{return false}}return false};
const t=setInterval(()=>{for(const a of kids())peak=Math.max(peak,+a[2])},150);
const run=p.evaluate(async way=>{const f=document.querySelector('#f').files[0],out={size:f.size};const t0=performance.now();const at=n=>out[n]=Math.round(performance.now()-t0);let s='start';
 try{const c=await import('/send-crypto.js'),e=await import('/send-envelope.js');const key=await c.generateKey();
 if(way==='whole'){s='read';let b=new Uint8Array(await f.arrayBuffer());at(s);s='wrap';const w=e.wrap({filename:f.name},b);at(s);s='encrypt';const x=await c.encryptBytes(key,w);at(s);out.enc=x.length}
 if(way==='reader'){s='read';const b=await new Promise((y,n)=>{const r=new FileReader();r.onload=()=>y(r.result);r.onerror=()=>n(r.error);r.readAsArrayBuffer(f)});at(s);out.got=b.byteLength}
 if(way==='alloc'){s='alloc';const b=new Uint8Array(f.size);b[f.size-1]=1;at(s)}
 if(way==='open'){s='download';const b=new Uint8Array(await (await fetch('/big')).arrayBuffer());at(s);out.got=b.length}
 if(way==='parts'){s='parts';const P=10485760;let n=0;const lim=performance.now()+30000;for(let o=0;o<f.size&&performance.now()<lim;o+=P){const a=new Uint8Array(await f.slice(o,o+P).arrayBuffer());n+=(await c.encryptBytes(key,a)).length}at(s);out.enc=n}
 if(way==='lock'){s='fill';const b=new Uint8Array(f.size);b[f.size-1]=1;at(s);s='encrypt';const x=await c.encryptBytes(key,b);at(s);out.enc=x.length}
 out.ok=true}catch(err){out.ok=false;out.stopped=s;out.error=err.name+': '+err.message.slice(0,140)}return out},way).catch(e=>({ok:false,error:'page died: '+e.message.slice(0,80)}));
const r=await Promise.race([run,new Promise(y=>setTimeout(()=>y({ok:false,error:'no answer in 50 s'}),50000))]);clearInterval(t);
console.log(way,path.basename(file),JSON.stringify({...r,crash,peakGB:+(peak/1048576).toFixed(2)}));await b.close().catch(()=>{});srv.close();process.exit(0)});
