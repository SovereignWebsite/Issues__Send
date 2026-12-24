// Render private review files. Run with Node 24, Playwright and ffmpeg.
// No network, real service, account or key material is exported.
import { chromium } from 'playwright';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import assert from 'node:assert/strict';
const here=path.dirname(fileURLToPath(import.meta.url));
const [sceneDir,apiDir,outDir,subset='all']=process.argv.slice(2);
if(!sceneDir||!apiDir||!outDir||!['all','web','film','stills'].includes(subset)){
  console.error('Usage: node render.mjs SCENES PINNED_RELEASE OUTPUT [all|web|film|stills]');process.exit(2)
}
const scenes=path.resolve(sceneDir),out=path.resolve(outDir);
await fs.mkdir(out,{recursive:true});
const release=path.resolve(apiDir);
const {VERSION,lockFile,openFile,crypto}=await import(pathToFileURL(path.join(release,'send/send-api.js')));
assert.equal(VERSION,'v0.1.3');
const filename='picnic.txt',sentence='Tea at 4.\nBring a blue blanket.';
const plain=new TextEncoder().encode(sentence);
const locked=await lockFile({bytes:plain,filename});
const opened=await openFile(locked.payload,locked.keyString);
if(opened.filename!==filename||new TextDecoder().decode(opened.bytes)!==sentence)throw Error('Local fixture round trip failed');
const sample={marks:[...locked.payload.slice(crypto.IV_BYTES,crypto.IV_BYTES+16)].flatMap(b=>[b>>6,(b>>4)&3,(b>>2)&3,b&3])};
assert.equal(sample.marks.length,64);
console.log('Pinned API v0.1.3: made-up file round trip passed; 16 ciphertext bytes represented as 64 two-bit cells. No key exported.');
const browser=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
const context=await browser.newContext({serviceWorkers:'block'});
const requests={local:0,blocked:0};
await context.route('**/*',async route=>{
  const u=new URL(route.request().url());
  const paths={'/render.html':path.join(here,'render.html'),'/art.mjs':path.join(here,'art.mjs'),'/scenes/01.png':path.join(scenes,'01.png'),'/scenes/02.png':path.join(scenes,'02.png')};
  const f=paths[u.pathname];
  if(u.hostname==='render.invalid'&&f&&route.request().method()==='GET'){
    requests.local++;
    return route.fulfill({path:f,contentType:f.endsWith('.mjs')?'text/javascript':f.endsWith('.png')?'image/png':'text/html'})
  }
  requests.blocked++;return route.abort();
});
const p=await context.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.name));
await p.goto('https://render.invalid/render.html');await p.waitForFunction(()=>typeof window.prepare==='function');
const formats=[
  ['wide-web',960,540,'wide',true],
  ['phone-web',640,800,'portrait',true],
  ['wide-film',1920,1080,'wide',false],
  ['tall-film',1080,1920,'portrait',false]];
const result=[];
async function fromCanvas(type,quality){
  const url=await p.evaluate(([t,q])=>document.querySelector('canvas').toDataURL(t,q),[type,quality]);
  return Buffer.from(url.slice(url.indexOf(',')+1),'base64');
}
const FFMPEG=process.env.FFMPEG||'ffmpeg';
async function video(file,web){
  const proc=spawn(FFMPEG,['-v','error','-y','-f','image2pipe','-framerate','24','-vcodec','mjpeg','-i','pipe:0','-c:v','libx264','-preset','fast','-crf',web?'26':'20','-pix_fmt','yuv420p','-movflags','+faststart','-an',file],{stdio:['pipe','ignore','inherit']});
  const closed=once(proc,'close');
  for(let i=0;i<144;i++){
    await p.evaluate(t=>window.frame(t),i/24);
    const buf=await fromCanvas('image/jpeg',.95);
    if(!proc.stdin.write(buf))await once(proc.stdin,'drain');
  }
  proc.stdin.end();const [code]=await closed;if(code!==0)throw Error('ffmpeg failed');
  if(web&&(await fs.stat(file)).size>500000){
    const temp=file.replace('.mp4','.small.mp4');
    const trans=spawn(FFMPEG,['-v','error','-y','-i',file,'-c:v','libx264','-preset','slow','-b:v','450k','-maxrate','500k','-bufsize','900k','-pix_fmt','yuv420p','-movflags','+faststart','-an',temp],{stdio:'inherit'});
    if((await once(trans,'close'))[0]!==0)throw Error('Transcode failed');
    await fs.rename(temp,file);
  }
}
try {
  for(const idea of [1,2])for(const [kind,width,height,layout,web] of formats){
    if((subset==='web'&&!web)||(subset==='film'&&web))continue;
    const prefix=path.join(out,String(idea).padStart(2,'0')+'-'+kind);
    await p.setViewportSize({width,height});
    await p.evaluate(args=>window.prepare(args),{idea,kind:layout,width,height,sample});
    const first=await fromCanvas('image/png');
    await p.evaluate(()=>window.frame(6));
    assert(first.equals(await fromCanvas('image/png')),'loop endpoint pixels differ');
    await p.evaluate(()=>window.frame(0));
    let poster=prefix+(web?'.webp':'.png');
    if(web){
      for(const q of [.87,.78,.68,.57]){
        const buf=await fromCanvas('image/webp',q);await fs.writeFile(poster,buf);if(buf.length<=150000)break;
      }
      assert((await fs.stat(poster)).size<=150000,'website still too large')
    }else await fs.writeFile(poster,first);
    let movie=null;
    if(subset!=='stills'){
      movie=prefix+'.mp4';await video(movie,web);
      if(web)assert((await fs.stat(movie)).size<=500000,'website video too large');
    }
    const rec={idea,kind,width,height,still:path.basename(poster),stillBytes:(await fs.stat(poster)).size,loopEndpoint:'equal',movie:movie?path.basename(movie):null,movieBytes:movie?(await fs.stat(movie)).size:null};
    result.push(rec);console.log(JSON.stringify(rec));
  }
  assert.equal(errors.length,0);assert.equal(requests.blocked,0);
  await fs.writeFile(path.join(out,'render-results.json'),JSON.stringify({release:VERSION,fixture:'Fictional file, local round trip',requests,results:result},null,2)+'\n');
} finally {await context.close();await browser.close()}
