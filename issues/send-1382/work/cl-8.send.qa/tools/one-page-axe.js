const {chromium}=require('playwright');const fs=require('fs');const U='http://127.0.0.1:8857/send-1388/work/cl-2.send.openrouter/';const AXE=fs.readFileSync(process.argv[2]+'/axe.min.js','utf8');const SP=process.argv[2];
async function axe(pg){await pg.addScriptTag({content:AXE});return pg.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']})).violations.map(v=>v.id+'('+v.impact+') x'+v.nodes.length+': '+v.nodes.slice(0,2).map(n=>n.target.join(' ')).join(' ; ')));}
(async()=>{const b=await chromium.launch();let n=0,bad=[];
for(const w of [390,1280])for(const lang of ['','?lang=pt']){const screens=[['first screen',async pg=>{}],
 ['birthday',async pg=>{await pg.locator('main article button').first().click()}],
 ['infographic',async pg=>{await pg.locator('main article button').nth(2).click()}],
 ['deck',async pg=>{await pg.locator('main article button').nth(5).click()}],
 ['deck sign-in window',async pg=>{await pg.locator('main article button').nth(5).click();await pg.waitForTimeout(300);await pg.locator('button:visible').filter({hasText:/^(Make page 1|Fazer a página 1)/}).first().click()}],
 ['photo job with a photo',async pg=>{await pg.locator('main button:visible').nth(0).click();const f=pg.waitForEvent('filechooser');await pg.locator('label[for=bring-file], #bring-file').first().click({force:true});await (await f).setFiles(SP+'/made-up-photo.jpg');await pg.waitForTimeout(600);await pg.locator('main article button').first().click()}],
 ['birthday send window',async pg=>{await pg.locator('main article button').first().click();await pg.waitForTimeout(300);await pg.locator('button:visible').filter({hasText:/^(Send|Enviar)/}).first().click()}]];
 for(const [name,go] of screens){const c=await b.newContext({viewport:{width:w,height:w<600?844:900},bypassCSP:true});await c.route('**/*',r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.abort());
  const pg=await c.newPage();await pg.goto(U+lang,{waitUntil:'networkidle'});await pg.waitForTimeout(400);try{await go(pg);await pg.waitForTimeout(600);const v=await axe(pg);n++;if(v.length)bad.push(w+' '+(lang||'en')+' '+name+': '+v.join(' | '));}catch(e){bad.push(w+' '+(lang||'en')+' '+name+': could not open ('+e.message.split('\n')[0]+')');}await c.close();}}
console.log('screens checked:',n);console.log(bad.length?bad.join('\n'):'0 violations');await b.close();})();
