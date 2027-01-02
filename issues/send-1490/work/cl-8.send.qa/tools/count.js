// Presses to "That is PKI" on the #1490 PKI drawing (e8d309b7), local copy. Own count for cl-8.send.qa.
const {chromium}=require('playwright');const fs=require('fs');const OUT=process.argv[2];const U='http://127.0.0.1:8858/send-1490/work/cl-2.send.design/';
const DONE=/That is PKI, and you have used both keys|Isto é PKI, e já usaste as duas chaves/;
async function tabTo(pg,l,max=150){const h=await l.elementHandle();for(let i=1;i<=max;i++){await pg.keyboard.press('Tab');if(await pg.evaluate(t=>document.activeElement===t||t.contains(document.activeElement),h))return i;}return -1;}
async function run(b,path,width,lang,mode){const ctx=await b.newContext({viewport:{width,height:width<600?844:900},locale:lang==='pt'?'pt-PT':'en-GB',extraHTTPHeaders:{'Accept-Language':lang==='pt'?'pt-PT,pt':'en-GB,en'}});const other=[];
 await ctx.route('**/*',r=>{const u=new URL(r.request().url());if(u.hostname==='127.0.0.1'&&r.request().method()==='GET')return r.continue();other.push(r.request().method()+' '+u.href);return r.abort();});
 const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.goto(U+(lang==='pt-link'?'?lang=pt':''),{waitUntil:'networkidle'});await pg.waitForTimeout(300);
 let presses=0,tabs=0,doneAt=null,log=[];
 async function press(l,name){await l.waitFor({state:'visible',timeout:20000});if(mode==='mouse')await l.click({force:true});else{const t=await tabTo(pg,l);if(t<0)throw new Error('not reachable by Tab: '+name);tabs+=t;await pg.keyboard.press('Enter');}presses++;log.push(name);await pg.waitForTimeout(400);
  if(doneAt===null&&DONE.test(await pg.locator('main').innerText()))doneAt=presses;}
 await press(pg.locator('#go'),'Try it now');await pg.locator('#lock:not([disabled])').waitFor({timeout:30000});
 if(mode==='keyboard'){tabs+=await tabTo(pg,pg.locator('#line'));}await pg.locator('#line').fill('The spare key is under the blue pot');
 await press(pg.locator('#lock'),'Encrypt');
 const ppl=pg.locator('#people button');if(path==='full'){await press(ppl.nth(0),'on the way');await press(ppl.nth(1),'you');}await press(ppl.nth(2),'Maren');
 await press(pg.locator('#next'),'Let Maren write back');await press(pg.locator('#open'),'Open it with my key');
 let pick='';if(path==='full'){await press(pg.locator('#make'),'Make another key');await pg.locator('#make:not([disabled])').waitFor({timeout:30000});
  await press(pg.locator('#ring li button').last(),'Throw it away');
  const cards=pg.locator('#cards button');for(let i=0;i<2;i++){await press(cards.nth(i),'This one '+(i+1));const s=(await pg.locator('#which-says').innerText().catch(()=>'')).replace(/\s+/g,' ');pick+=' ['+(i+1)+': '+s.slice(0,70)+']';if(/^(Yes|Sim)/.test(s))break;}}
 const st=await pg.evaluate(async()=>({local:Object.keys(localStorage).length,session:Object.keys(sessionStorage).length,cookie:document.cookie.length,idb:indexedDB.databases?(await indexedDB.databases()).length:'n/a'}));await ctx.close();
 return {path,width,lang,mode,presses,doneAt,tabs,pick,log:log.join(' > '),other,errs,st};}
(async()=>{const b=await chromium.launch();const rows=[];
 for(const path of ['shortest','full'])for(const width of [390,1280])for(const lang of ['en','pt','pt-link'])for(const mode of ['mouse','keyboard']){
  let r;try{r=await run(b,path,width,lang,mode)}catch(e){r={path,width,lang,mode,error:e.message.split('\n')[0]}}rows.push(r);
  console.log([path,width,lang,mode,r.error||('"That is PKI" at press '+r.doneAt+' of '+r.presses+(mode==='keyboard'?' (Tab '+r.tabs+')':'')),r.pick||'','other '+(r.other||[]).length,'errors '+(r.errs||[]).length,'storage '+JSON.stringify(r.st||{})].join(' | '));}
 fs.writeFileSync(OUT+'/counts.json',JSON.stringify(rows,null,1));await b.close();})();
