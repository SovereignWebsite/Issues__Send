const {chromium}=require('playwright');const fs=require('fs');const B='http://127.0.0.1:8854';
const axe=fs.readFileSync(process.argv[2],'utf8');
(async()=>{const b=await chromium.launch();
for(const w of [390,1280])for(const p of process.argv.slice(3)){const ctx=await b.newContext({viewport:{width:w,height:900},bypassCSP:true});
 await ctx.route('**/*',r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.abort());
 const pg=await ctx.newPage();await pg.goto(B+p,{waitUntil:'networkidle'});await pg.waitForTimeout(800);await pg.addScriptTag({content:axe});
 const v=await pg.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']})).violations.map(v=>v.id+'('+v.impact+') x'+v.nodes.length+': '+v.nodes.slice(0,2).map(n=>n.target.join(' ')).join(' ; ')));
 console.log(w,p,v.length?'\n  '+v.join('\n  '):'0 violations');await ctx.close();}
await b.close();})();
