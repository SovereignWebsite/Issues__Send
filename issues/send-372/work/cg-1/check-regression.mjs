// Compare the painted renderer before and after the source-only preview refactor.
import {chromium} from 'playwright';
import {promises as fs} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const here=path.dirname(fileURLToPath(import.meta.url)), previous=path.resolve(process.argv[2]), scenes=path.resolve(process.argv[3]);
const browser=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
try{
  const context=await browser.newContext({serviceWorkers:'block'});
  const unexpected=[],errors=[];
  await context.route('**/*',async r=>{
    const u=new URL(r.request().url()),root={'before.invalid':previous,'after.invalid':here}[u.hostname];
    if(!root||r.request().method()!=='GET'||!/^\/(render\.html|art\.mjs|scenes\/0[12]\.png)$/.test(u.pathname)){unexpected.push(u.pathname);return r.abort()}
    const f=u.pathname.startsWith('/scenes/')?path.join(scenes,path.basename(u.pathname)):path.join(root,path.basename(u.pathname));
    const ext=path.extname(f);
    return r.fulfill({body:await fs.readFile(f),contentType:{'.html':'text/html','.mjs':'text/javascript','.png':'image/png'}[ext]});
  });
  const before=await context.newPage(),after=await context.newPage(),pages=[before,after];
  for(const p of pages)p.on('pageerror',e=>errors.push(e.message));
  await Promise.all(pages.map((p,i)=>p.goto('https://'+(i?'after':'before')+'.invalid/render.html')));
  // Deterministic synthetic mark fixture only for visual regression, no key or message.
  const sample={marks:Array.from({length:64},(_,i)=>(i*17+i*i*7+Math.floor(i/5))%4)};
  let count=0;
  for(const idea of [1,2])for(const [kind,width,height] of [['wide',960,540],['phone',640,800],['wide',1920,1080],['phone',1080,1920]]){
    await Promise.all(pages.map(p=>p.evaluate(x=>window.prepare(x),{idea,kind,width,height,sample})));
    for(const t of [0,1.2,3.5,6]){
      const frames=await Promise.all(pages.map(p=>p.evaluate(async t=>{window.frame(t);const c=document.querySelector('canvas');const rgba=c.getContext('2d').getImageData(0,0,c.width,c.height).data;return [...new Uint8Array(await crypto.subtle.digest('SHA-256',rgba))].map(b=>b.toString(16).padStart(2,'0')).join('')},t)));
      assert.equal(frames[0],frames[1],`Painted frame differs at ${idea}/${width}×${height}/${t}`);count++;
    }
    console.log('Verified '+idea+'/'+width+'×'+height);
  }
  assert.deepEqual(errors,[]);assert.deepEqual(unexpected,[]);
  console.log(`PASS ${count} painted frames are pixel-identical before/after, both concepts and all four sizes, no unexpected requests or page errors.`);
  await context.close();
}finally{await browser.close()}
