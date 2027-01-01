const {chromium}=require('playwright');const fs=require('fs');const fake=require('./fake.js');const B='http://127.0.0.1:8855';
const axe=fs.readFileSync(process.argv[2],'utf8');const OUT=process.argv[3];
async function run(pg){await pg.addScriptTag({content:axe});return pg.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']})).violations.map(v=>v.id+'('+v.impact+') x'+v.nodes.length+': '+v.nodes.slice(0,2).map(n=>n.target.join(' ')).join(' ; ')));}
(async()=>{const b=await chromium.launch();
for(const w of [390,1280]){
 for(const [p,after] of [['/pictures/',false],['/pictures/',true],['/pictures/change/',false],['/pictures/change/',true]]){
  const ctx=await b.newContext({viewport:{width:w,height:900},bypassCSP:true});await fake(ctx);const pg=await ctx.newPage();pg.on('dialog',d=>d.accept());
  await pg.goto(B+p,{waitUntil:'networkidle'});await pg.waitForTimeout(600);
  if(after){if(p==='/pictures/change/'){const f=pg.waitForEvent('filechooser');await pg.locator('label[for=file], #file').first().click({force:true});await (await f).setFiles(OUT+'/made-up-photo.jpg');await pg.waitForTimeout(800);await pg.locator('#words, textarea').first().fill('Winter, with snow');}
   else await pg.locator('#words').fill('A birthday card for Ana');
   await pg.locator('#go').click();for(let i=0;i<40;i++){if(await pg.locator('#made img').count())break;await pg.waitForTimeout(250);}}
  const v=await run(pg);console.log(w,p,after?'(with a result)':'',v.length?'\n  '+v.join('\n  '):'0 violations');await ctx.close();}}
await b.close();})();
