// Counts presses from the first screen to the send step on the designer's walkable page (cl-8.send.qa, #1382).
// node count.js <dir-with-axe.min.js-and-files> <outdir>
const {chromium}=require('playwright');const fs=require('fs');
const [,,DIR,OUT]=process.argv;fs.mkdirSync(OUT,{recursive:true});const AXE=fs.readFileSync(DIR+'/axe.min.js','utf8');
const B='http://127.0.0.1:8856/';
const SEND=/^(Send it to somebody|Enviar a alguém)$/;const MAKE=/^(Make it|Fazer) ·/;
const JOBS={
 '1 birthday':[['card',3],['send']],
 '3 deck':[['card',6],['make'],['confirm'],['send']],
 '5 own photo':[['card',0,'made-up-photo.jpg'],['send']],
 '7 text as PDF':[['card',5],['send']],
 '8 letter':[['card',7],['make'],['confirm'],['send']],
 '9 own voice note':[['card',2,'made-up-voice-note.wav'],['make'],['confirm'],['send']],
};
const axeRuns=[];
async function axe(pg,label){await pg.addScriptTag({content:AXE});const v=await pg.evaluate(async()=>(await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']})).violations.map(v=>v.id+'('+v.impact+') x'+v.nodes.length+': '+v.nodes.slice(0,2).map(n=>n.target.join(' ')).join(' ; ')));axeRuns.push({label,v});}
function target(pg,st,first){const [k,n]=st;
 if(k==='card')return pg.locator('main button:visible').nth(n);
 if(k==='make')return pg.getByRole('button',{name:MAKE}).first();
 if(k==='confirm')return pg.locator('dialog[open] button:visible').first();
 if(k==='send')return pg.getByRole('button',{name:SEND}).first();}
async function storage(pg,ctx){return pg.evaluate(async()=>({local:Object.keys(localStorage),session:Object.keys(sessionStorage),cookie:document.cookie,idb:indexedDB.databases?(await indexedDB.databases()).map(d=>d.name):'n/a',caches:'caches' in self?(await caches.keys()):[]}));}
async function run(b,job,steps,width,lang,mode,doAxe){
 const ctx=await b.newContext({viewport:{width,height:width<600?844:900},bypassCSP:doAxe});const reqs=[];
 await ctx.route('**/*',r=>{const q=r.request(),u=new URL(q.url());reqs.push(q.method()+' '+(u.hostname==='127.0.0.1'?u.pathname+u.search:u.href));return u.hostname==='127.0.0.1'?r.continue():r.abort();});
 const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto(B,{waitUntil:'networkidle'});await pg.waitForTimeout(300);
 let presses=0,tabs=0,detail=[],chooser=false;
 if(lang==='pt'){ // from a pt-PT browser the page opens in English: one press on "Português"
  const l=pg.getByRole('button',{name:'Português'});
  if(mode==='mouse'){await l.click();presses++;}else{const t=await tabTo(pg,l);tabs+=t;await pg.keyboard.press('Enter');presses++;}
  detail.push('Português');await pg.waitForTimeout(300);}
 if(doAxe)await axe(pg,`${width} ${lang} first screen`);
 for(const st of steps){const l=target(pg,st);await l.waitFor({state:'visible',timeout:6000});const name=(await l.innerText()).replace(/\s+/g,' ').trim().slice(0,40);
  const fc=st[2]?pg.waitForEvent('filechooser',{timeout:4000}):null;
  if(mode==='mouse'){await l.click();}else{const t=await tabTo(pg,l);if(t<0)return {job,width,lang,mode,result:'not reachable by Tab: '+name};tabs+=t;await pg.keyboard.press('Enter');}
  presses++;detail.push(name);
  if(fc){const c=await fc.catch(()=>null);if(!c)return {job,width,lang,mode,result:'no file chooser after '+name};await c.setFiles(DIR+'/'+st[2]);chooser=true;}
  await pg.waitForTimeout(st[0]==='confirm'?3500:500);
  if(doAxe&&st[0]!=='send')await axe(pg,`${width} ${lang} ${job} after "${name}"`);}
 const sent=await pg.locator('dialog[open]').first().innerText().catch(()=>'');
 if(doAxe&&sent)await axe(pg,`${width} ${lang} ${job} send dialog`);
 const st=await storage(pg,ctx);const blobs=await pg.evaluate(()=>[...document.querySelectorAll('img,audio,video,source')].map(e=>e.src||'').filter(s=>s.startsWith('blob:')).length);
 if(width===390&&lang==='en'&&mode==='mouse')await pg.screenshot({path:`${OUT}/${job.replace(/\W+/g,'-')}-send-390.png`});
 await ctx.close();
 const outside=reqs.filter(r=>!/^GET \/($|\?)/.test(r)&&!/^GET \/index\.html/.test(r));
 return {job,width,lang,mode,presses,tabs,chooser,detail:detail.join(' > '),sendDialog:sent.replace(/\s+/g,' ').slice(0,160),requests:reqs.length,otherRequests:outside,storage:st,blobs,errs};}
async function tabTo(pg,l,max=120){const h=await l.elementHandle();for(let i=1;i<=max;i++){await pg.keyboard.press('Tab');if(await pg.evaluate(t=>document.activeElement===t||t.contains(document.activeElement),h))return i;}return -1;}
(async()=>{const b=await chromium.launch();const rows=[];
 for(const [job,steps] of Object.entries(JOBS))for(const width of [390,1280])for(const lang of ['en','pt'])for(const mode of ['mouse','keyboard']){
  let r;try{r=await run(b,job,steps,width,lang,mode,mode==='mouse')}catch(e){r={job,width,lang,mode,result:'error: '+e.message.split('\n')[0]}}rows.push(r);
  console.log([job,width,lang,mode,r.result||('presses '+r.presses+(mode==='keyboard'?' (Tab '+r.tabs+')':'')+(r.chooser?' + file chooser':'')),r.detail||'', 'other requests: '+JSON.stringify(r.otherRequests||[]),'storage: '+JSON.stringify(r.storage||{}),'errs '+(r.errs||[]).length].join(' | '));}
 fs.writeFileSync(OUT+'/counts.json',JSON.stringify({rows,axeRuns},null,1));
 const bad=axeRuns.filter(a=>a.v.length);console.log('axe screens:',axeRuns.length,'with violations:',bad.length);for(const a of bad)console.log(' ',a.label,a.v.join(' | '));
 await b.close();})();
