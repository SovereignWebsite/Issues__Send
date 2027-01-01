// QA walk harness for Issues__Send #1354 (cl-8.send.qa). Local copy only: every host but 127.0.0.1 is aborted.
// node walk.js <journey.json> <outdir>
const {chromium}=require('playwright');const fs=require('fs');
const B='http://127.0.0.1:8855';const fake=require('./fake.js');
const [,,jfile,out]=process.argv;const J=JSON.parse(fs.readFileSync(jfile,'utf8'));
fs.mkdirSync(out,{recursive:true});
const loc=(pg,t)=>t.css?pg.locator(t.css).first():pg.getByRole(t.role,{name:t.name instanceof Array?new RegExp(t.name[0],t.name[1]||''):t.name,exact:!!t.exact}).first();
async function geom(pg,l){return l.evaluate(e=>{const r=e.getBoundingClientRect();const cx=r.left+r.width/2,cy=r.top+r.height/2;
  const at=document.elementFromPoint(Math.min(Math.max(cx,0),innerWidth-1),Math.min(Math.max(cy,0),innerHeight-1));
  let clip=false;for(let p=e.parentElement;p;p=p.parentElement){const s=getComputedStyle(p);if(/(hidden|clip)/.test(s.overflowX+s.overflowY)){const q=p.getBoundingClientRect();if(r.right>q.right+1||r.bottom>q.bottom+1||r.left<q.left-1){clip=true;break}}}
  return {w:Math.round(r.width),h:Math.round(r.height),inView:r.right<=innerWidth+1&&r.left>=-1,covered:!!at&&!(e===at||e.contains(at)||at.contains(e)),clipped:clip,
   hscroll:document.documentElement.scrollWidth>innerWidth+1,docW:document.documentElement.scrollWidth,vw:innerWidth}});}
async function act(pg,s,l,how){ // how: 'mouse' or 'key'
  if(s.action==='file'){const fc=pg.waitForEvent('filechooser',{timeout:2500}).catch(()=>null);
    if(how==='key')await pg.keyboard.press(s.key||'Enter');else await l.click({force:true}).catch(()=>{});
    let c=await fc;if(!c&&how==='key'){const fc2=pg.waitForEvent('filechooser',{timeout:1500}).catch(()=>null);await pg.keyboard.press('Space');c=await fc2;}
    if(!c)return 'no file chooser opened';await c.setFiles(s.value);return 'ok';}
  if(s.action==='fill'){if(how==='key'){await pg.keyboard.type(s.value,{delay:5});}else await l.fill(s.value);return 'ok';}
  if(s.action==='check'){if(how==='key'){for(const k of (s.keys||['Space']))await pg.keyboard.press(k);await pg.waitForTimeout(300);return (await l.isChecked())?'ok':'not checked after keys '+(s.keys||['Space']).join(',');}else await l.check({force:true});return 'ok';}
  if(s.action==='download'){const d=pg.waitForEvent('download',{timeout:8000}).catch(()=>null);if(how==='key')await pg.keyboard.press('Enter');else await l.click();const x=await d;return x?'ok (download '+x.suggestedFilename()+')':'no download';}
  if(s.action==='look')return 'ok';
  if(s.action==='absent'){return 'ok';}
  if(s.action==='expect'){const t=await pg.locator('main').innerText();return t.includes(s.value)?'ok (shows "'+s.value+'")':'not shown: "'+s.value+'"';}
  if(how==='key')await pg.keyboard.press('Enter');else await l.click();return 'ok';}
async function tabTo(pg,l,max=200){ // Tab from where focus is until target (or something inside/around it) has focus
  const h=await l.elementHandle().catch(()=>null);if(!h)return {n:-1};
  for(let i=1;i<=max;i++){await pg.keyboard.press('Tab');
    const hit=await pg.evaluate(t=>{const a=document.activeElement;return !!a&&(a===t||t.contains(a)||(a.labels&&[...a.labels].some(x=>x===t||x.contains(t)||t.contains(x))))},h);
    if(hit){const vis=await pg.evaluate(()=>{const a=document.activeElement;const s=getComputedStyle(a);return {outline:s.outlineStyle!=='none'&&parseFloat(s.outlineWidth)>0,shadow:s.boxShadow!=='none',tag:a.tagName.toLowerCase(),name:(a.getAttribute('aria-label')||a.innerText||a.value||'').trim().slice(0,50)}});return {n:i,...vis};}}
  return {n:0};}
(async()=>{const b=await chromium.launch({acceptDownloads:true});const res=[];const blocked=new Set();const pg0log=[];
 for(const width of J.widths||[390,1280]){for(const mode of J.modes||['mouse','keyboard','zoom200','text200','agent']){
  const vp=mode==='zoom200'?{width:Math.round(width/2),height:422}:{width,height:width<600?844:900};
  const ctx=await b.newContext({viewport:vp,deviceScaleFactor:mode==='zoom200'?2:1,acceptDownloads:true});
  const flog=await fake(ctx);pg0log.push(flog);
  const pg=await ctx.newPage();pg.on('dialog',d=>d.accept());const errs=[];pg.on('pageerror',e=>errs.push(e.message));
  if(mode==='text200'){const c=await ctx.newCDPSession(pg);await c.send('Page.setFontSizes',{fontSizes:{standard:32,fixed:26}}).catch(e=>errs.push('setFontSizes '+e.message));pg._cdp=c;}
  let stopped=null;const t0=Date.now();
  for(const [i,s] of J.steps.entries()){const r={journey:J.id,width,mode,step:i+1,what:s.what};
   try{if(s.path){await pg.goto(B+s.path,{waitUntil:'networkidle'});if(mode==='text200')await pg._cdp.send('Page.setFontSizes',{fontSizes:{standard:32,fixed:26}}).catch(()=>{});await pg.waitForTimeout(400);}
    if(stopped){r.result='not reached (stopped at step '+stopped+')';res.push(r);continue;}
    const l=loc(pg,s.target);const n=await l.count();
    if(!n){r.result='target not found';r.found=false;stopped=i+1;}
    else{r.found=true;r.name=(await l.evaluate(e=>(e.getAttribute('aria-label')||e.innerText||e.value||'').trim().replace(/\s+/g,' ').slice(0,60)));
     if(mode==='keyboard'){if(s.path||i===0){await pg.evaluate(()=>document.activeElement&&document.activeElement.blur());}
       const t=await tabTo(pg,s.tabTarget?loc(pg,s.tabTarget):l);r.tab=t;
       if(t.n<=0){r.result=t.n===0?'not reachable by Tab (200 presses)':'no element';stopped=i+1;}
       else{r.result=await act(pg,s,l,'key');if(!/^ok/.test(r.result))stopped=i+1;}}
     else{await l.scrollIntoViewIfNeeded().catch(()=>{});r.geom=await geom(pg,l);
       if(mode==='agent'){r.role=s.target.role||'css';}
       r.result=await act(pg,s,l,'mouse');if(!/^ok/.test(r.result))stopped=i+1;}
     await pg.waitForTimeout(s.wait||1200);}
    if(s.shot||r.result!=='ok'&&!/^ok/.test(r.result)||(r.geom&&(r.geom.hscroll||r.geom.covered||r.geom.clipped))){const f=`${J.id}-s${i+1}-${mode}-${width}.png`;await pg.screenshot({path:out+'/'+f});r.shot=f;}
   }catch(e){r.result='error: '+e.message.split('\n')[0];stopped=i+1;}
   res.push(r);}
  res.push({journey:J.id,width,mode,seconds:((Date.now()-t0)/1000).toFixed(1),done:!stopped});if(errs.length)res.push({journey:J.id,width,mode,pageErrors:errs.slice(0,5)});
  await ctx.close();}}
 for(const l of pg0log)for(const h of l.blocked)blocked.add(h);res.push({blockedHosts:[...blocked],fakeOpenRouterCalls:pg0log.reduce((a,l)=>a+l.asked.length,0)});
 fs.writeFileSync(out+'/'+J.id+'.json',JSON.stringify(res,null,1));
 for(const r of res){if(r.step)console.log([r.journey,r.width,r.mode,'s'+r.step,r.result,r.tab?('tab '+r.tab.n+(r.tab.n>0?(' visible:'+(r.tab.outline||r.tab.shadow)):'')):'',r.geom?JSON.stringify(r.geom):'',r.shot||''].join(' | '));else console.log(JSON.stringify(r));}
 await b.close();})();
