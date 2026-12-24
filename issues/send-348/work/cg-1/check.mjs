import {chromium} from 'playwright';import fs from 'node:fs';import path from 'node:path';import {pathToFileURL} from 'node:url';
const root=path.resolve(process.argv[2]||'work'), out=process.argv[3]||'screens';fs.mkdirSync(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
const results=[];
for(const width of [320,390,1280]){
 const p=await browser.newPage({viewport:{width,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(pathToFileURL(path.join(root,'preview.html')).href);await p.evaluate(()=>document.fonts.ready);
 await p.addScriptTag({content:fs.readFileSync(process.env.AXE||'axe.min.js','utf8')});
 const result=await p.evaluate(async()=>({width:document.documentElement.scrollWidth,logos:[...document.images].map(i=>({src:i.getAttribute('src'),ok:i.complete&&i.naturalWidth>0})),axe:(await axe.run()).violations.map(x=>x.id)}));
 await p.screenshot({path:path.join(out,'preview-'+width+'.png'),fullPage:true});
 for(const key of ['confluence','passage','aperture']) if(width===1280) await p.locator('#'+key).screenshot({path:path.join(out,key+'.png')});
 results.push({viewport:width,...result,errors:errs});
 await p.close();
}
await browser.close();fs.writeFileSync(path.join(out,'results.json'),JSON.stringify(results,null,2));
if(results.some(x=>x.viewport!==x.width||x.errors.length||x.axe.length||x.logos.some(l=>!l.ok)))process.exitCode=1;console.log(results.map(x=>({width:x.viewport,scrollWidth:x.width,logos:x.logos.length,broken:x.logos.filter(l=>!l.ok),axe:x.axe,errors:x.errors})));
