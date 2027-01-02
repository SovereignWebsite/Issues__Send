// Presses from the first screen to a saved file on cl-2's one page (#1456), mouse and keyboard, EN and PT, 390 and 1280.
const {chromium}=require('playwright');const fs=require('fs');const DIR=process.argv[2];const U='http://127.0.0.1:8857/send-1388/work/cl-2.send.openrouter/';
const SAVE=/^(Save|Guardar)/;
const JOBS={
 '1 birthday, a name':[['tile',0],['fill','Joana'],['save']],
 '2 infographic':[['tile',2],['make'],['confirm'],['wait'],['save']],
 '3 deck of six pages':[['tile',5],['fillnotes'],['make'],['confirm'],['wait'],['rest'],['wait'],['save']],
 '4 photo, another season':[['have',0],['choose','made-up-photo.jpg'],['tileAfter'],['make'],['confirm'],['wait'],['save']],
};
async function tabTo(pg,l,max=120){const h=await l.elementHandle();for(let i=1;i<=max;i++){await pg.keyboard.press('Tab');if(await pg.evaluate(t=>document.activeElement===t||t.contains(document.activeElement),h))return i;}return -1;}
async function run(b,job,steps,width,lang,mode){const ctx=await b.newContext({viewport:{width,height:width<600?844:900},acceptDownloads:true,locale:lang==='pt'?'pt-PT':'en-GB',extraHTTPHeaders:{'Accept-Language':lang==='pt'?'pt-PT,pt':'en-GB,en'}});const other=[];
 await ctx.route('**/*',r=>{const u=new URL(r.request().url());if(u.hostname==='127.0.0.1'&&r.request().method()==='GET')return r.continue();other.push(r.request().method()+' '+u.href);return r.abort();});
 const pg=await ctx.newPage();await pg.goto(U,{waitUntil:'networkidle'});await pg.waitForTimeout(500);let presses=0,tabs=0,file='';
 async function press(l){if(mode==='mouse')await l.click();else{const t=await tabTo(pg,l);if(t<0)throw new Error('not reachable by Tab');tabs+=t;await pg.keyboard.press('Enter');}presses++;}
 for(const [k,v] of steps){
  if(k==='tile')await press(pg.locator('main article button').nth(v));
  else if(k==='tileAfter')await press(pg.locator('main article button').filter({hasText:/another season|outra estação/}).first());
  else if(k==='have')await press(pg.locator('main button:visible').nth(v));
  else if(k==='choose'){const l=pg.locator('label[for=bring-file]').first();const fc=pg.waitForEvent('filechooser',{timeout:5000});if(mode==='mouse')await l.click();else{const t=await tabTo(pg,pg.locator('#bring-file'));tabs+=t;await pg.keyboard.press('Space');}presses++;await (await fc).setFiles(DIR+'/'+v);}
  else if(k==='fill'){const tb=pg.getByRole('textbox').filter({visible:true}).first();if(mode==='keyboard'){tabs+=await tabTo(pg,tb);}await tb.fill(v);}
  else if(k==='fillnotes'){const tb=pg.getByRole('textbox').filter({visible:true}).first();if(mode==='keyboard'){tabs+=await tabTo(pg,tb);}await tb.fill('# Welcome\n# December\n# Numbers\n# What went wrong\n# January\n# Questions');}
  else if(k==='make')await press(pg.locator('button:visible').filter({hasText:/^(Make|Fazer)/}).first());
  else if(k==='confirm'){const d=pg.locator('dialog[open] button:visible').first();await d.waitFor({timeout:4000});if(mode==='mouse')await d.click();else await pg.keyboard.press('Enter');presses++;}
  else if(k==='rest')await press(pg.locator('button:visible').filter({hasText:/other 5|outras 5|restantes/}).first());
  else if(k==='wait'){for(let i=0;i<40;i++){if(!/being made|a ser feit/i.test(await pg.locator('main').innerText()))break;await pg.waitForTimeout(300);}await pg.waitForTimeout(600);}
  else if(k==='save'){const l=pg.locator('button:visible').filter({hasText:SAVE}).first();const d=pg.waitForEvent('download',{timeout:10000});await press(l);file=(await d).suggestedFilename();}
  await pg.waitForTimeout(300);}
 const st=await pg.evaluate(()=>({local:Object.keys(localStorage).length,session:Object.keys(sessionStorage).length,cookie:document.cookie.length}));await ctx.close();
 return {job,width,lang,mode,presses,tabs,file,other,st};}
(async()=>{const b=await chromium.launch();const rows=[];
 for(const [job,steps] of Object.entries(JOBS))for(const width of [390,1280])for(const lang of ['en','pt'])for(const mode of ['mouse','keyboard']){
  let r;try{r=await run(b,job,steps,width,lang,mode)}catch(e){r={job,width,lang,mode,error:e.message.split('\n')[0]}}rows.push(r);
  console.log([job,width,lang,mode,r.error||('presses '+r.presses+(mode==='keyboard'?' (Tab '+r.tabs+')':'')+' -> '+r.file),'other '+(r.other||[]).length,'storage '+JSON.stringify(r.st||{})].join(' | '));}
 fs.writeFileSync(DIR+'/counts.json',JSON.stringify(rows,null,1));await b.close();})();
