import { chromium } from 'playwright';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
const here=path.dirname(fileURLToPath(import.meta.url)), output=path.resolve(process.argv[2]), axe=process.argv[3];
const browser=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
const media={webp:'image/webp',mp4:'video/mp4',mjs:'text/javascript',css:'text/css',html:'text/html'};
const allowed=/^\/(review\.(html|mjs|css)|output\/(01|02)-(wide|phone)-web\.(webp|mp4))$/;
try{
  for(const [width,height] of [[320,720],[390,844],[1280,900]]){
    const ctx=await browser.newContext({viewport:{width,height},serviceWorkers:'block'});
    const errors=[], requests=[];
    await ctx.route('**/*',async route=>{
      const url=new URL(route.request().url()), req=route.request();
      if(url.hostname!=='review.invalid'||!allowed.test(url.pathname)){errors.push('Unexpected resource');return route.abort()}
      requests.push(url.pathname);
      const f=url.pathname.startsWith('/output/')?path.join(output,path.basename(url.pathname)):path.join(here,path.basename(url.pathname));
      const ext=path.extname(f).slice(1),mime=media[ext];
      const body=await fs.readFile(f),range=req.headers().range;
      if(range&&ext==='mp4'){
        const m=range.match(/^bytes=(\d+)-(\d*)$/);
        if(m){const start=Number(m[1]),end=m[2]?Math.min(Number(m[2]),body.length-1):body.length-1;
          return route.fulfill({status:206,body:body.subarray(start,end+1),headers:{'Content-Type':mime,'Accept-Ranges':'bytes','Content-Range':`bytes ${start}-${end}/${body.length}`,'Content-Length':String(end-start+1)}})}
      }
      return route.fulfill({body,contentType:mime});
    });
    const p=await ctx.newPage();p.on('pageerror',e=>errors.push(e.name));
    await p.goto('https://review.invalid/review.html');
    await p.waitForFunction(()=>[...document.images].every(i=>i.complete&&i.naturalWidth>0));
    const expected=width<=600?'phone':'wide';
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'horizontal overflow');
    for(const img of await p.locator('picture img').all())assert((await img.evaluate(e=>e.currentSrc)).includes(expected+'-web.webp'));
    assert(!requests.some(r=>r.endsWith('.mp4')),'movie transferred before consent');
    if(axe){await p.addScriptTag({path:axe});const a=await p.evaluate(()=>window.axe.run());assert.equal(a.violations.length,0,JSON.stringify(a.violations.map(x=>x.id)))}
    const button=p.getByRole('button',{name:'Play 6-second loop'}).first(), video=p.locator('video').first();
    await button.click();
    await p.waitForFunction(()=>document.querySelector('video').currentTime>0.1&&!document.querySelector('video').hidden,{},{timeout:12000});
    assert((await video.getAttribute('src')).includes(expected+'-web.mp4'));
    assert(await video.evaluate(v=>v.muted&&v.loop));
    await p.getByRole('button',{name:'Stop animation'}).first().click();
    assert(await video.evaluate(v=>v.hidden&&!v.hasAttribute('src')));
    await p.emulateMedia({reducedMotion:'reduce'});
    await p.waitForFunction(()=>[...document.querySelectorAll('button')].every(b=>b.disabled));
    assert(await p.locator('picture img').first().isVisible());
    assert.equal(errors.length,0,errors.join(','));
    console.log(`PASS ${width}x${height}: correct poster, no overflow, no video initially, play/stop, reduced motion${axe?', 0 axe violations':''}.`);
    await ctx.close();
  }
}finally{await browser.close()}
