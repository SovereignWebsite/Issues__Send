import {chromium} from 'playwright';
import {promises as fs} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const here=path.dirname(fileURLToPath(import.meta.url)), axe=process.argv[2], screenshots=process.argv[3];
const files=/^\/(comparison\.(html|css|mjs)|review\.css|art\.mjs)$/;
const browser=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
try{
  for(const [width,height] of [[320,720],[390,844],[1280,900]]){
    const ctx=await browser.newContext({viewport:{width,height},serviceWorkers:'block'});
    const errors=[],unexpected=[];
    await ctx.route('**/*',async r=>{
      const url=new URL(r.request().url());
      if(url.hostname!=='comparison.invalid'||!files.test(url.pathname)||r.request().method()!=='GET'){
        unexpected.push(url.pathname);return r.abort();
      }
      const ext=path.extname(url.pathname);
      return r.fulfill({body:await fs.readFile(path.join(here,path.basename(url.pathname))),contentType:{'.html':'text/html','.css':'text/css','.mjs':'text/javascript'}[ext]});
    });
    const p=await ctx.newPage();p.on('pageerror',e=>errors.push(e.message));
    await p.goto('https://comparison.invalid/comparison.html');
    await p.getByRole('button',{name:'Play 6-second loops'}).waitFor();
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    const dimensions=()=>p.locator('canvas').evaluateAll(cs=>cs.map(c=>[c.width,c.height]));
    const expected=width<=600?[640,800]:[960,540];assert.deepEqual(await dimensions(),[expected,expected]);
    const baseline=await p.locator('#one').evaluate(c=>c.toDataURL());
    assert(baseline.length>10000);
    await p.waitForTimeout(150);
    assert.equal(await p.locator('#one').evaluate(c=>c.toDataURL()),baseline,'initial still is stationary');
    if(axe){await p.addScriptTag({path:axe});const a=await p.evaluate(()=>window.axe.run());assert.equal(a.violations.length,0,JSON.stringify(a.violations.map(x=>x.id)))}
    if(screenshots){await fs.mkdir(screenshots,{recursive:true});await p.screenshot({path:path.join(screenshots,'comparison-'+width+'.png'),fullPage:true})}
    await p.getByRole('button',{name:'Play 6-second loops'}).click();
    await p.waitForTimeout(1300);
    assert.notEqual(await p.locator('#one').evaluate(c=>c.toDataURL()),baseline,'effect animates');
    await p.getByRole('button',{name:'Stop animation'}).click();
    assert.equal(await p.locator('#one').evaluate(c=>c.toDataURL()),baseline,'stop restores exact still');
    await p.getByLabel('Preview',{exact:true}).selectOption(width<=600?'wide':'phone');
    const other=width<=600?[960,540]:[640,800];
    await p.waitForFunction(dim=>[...document.querySelectorAll('canvas')].every(c=>c.width===dim[0]&&c.height===dim[1]),other);
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await p.emulateMedia({reducedMotion:'reduce'});
    await p.waitForFunction(()=>document.querySelector('#motion').disabled);
    const still=await p.locator('#one').evaluate(c=>c.toDataURL());
    await p.waitForTimeout(1400);assert.equal(await p.locator('#one').evaluate(c=>c.toDataURL()),still);
    assert.equal(errors.length,0,errors.join(';'));assert.deepEqual(unexpected,[]);
    console.log(`PASS ${width}×${height}: two illustrations drawn from source, responsive layout switch, optional motion and exact still restoration, reduced motion, no unexpected requests or page errors${axe?', zero axe violations':''}.`);
    await ctx.close();
  }
  const c=await browser.newContext({reducedMotion:'reduce',viewport:{width:390,height:844}});
  await c.route('**/*',async r=>{
    const u=new URL(r.request().url());if(u.hostname!=='comparison.invalid'||!files.test(u.pathname))return r.abort();
    const ext=path.extname(u.pathname);return r.fulfill({body:await fs.readFile(path.join(here,path.basename(u.pathname))),contentType:{'.html':'text/html','.css':'text/css','.mjs':'text/javascript'}[ext]});
  });
  const p=await c.newPage();await p.goto('https://comparison.invalid/comparison.html');
  await p.getByRole('button',{name:'Play 6-second loops'}).waitFor();
  assert(await p.getByRole('button',{name:'Play 6-second loops'}).isDisabled());
  console.log('PASS reduced motion on arrival: stills and disabled motion control.');
  await c.close();
}finally{await browser.close()}
