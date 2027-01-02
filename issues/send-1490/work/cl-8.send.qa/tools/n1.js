const {chromium}=require('playwright');const U='http://127.0.0.1:8858/send-1490/work/cl-2.send.design/';
(async()=>{const b=await chromium.launch();let first=0,n=0;const pats=[];for(let k=0;k<16;k++){const c=await b.newContext({viewport:{width:1280,height:900}});await c.route('**/*',r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.abort());
const pg=await c.newPage();await pg.goto(U,{waitUntil:'networkidle'});await pg.locator('#go').click();await pg.locator('#make:not([disabled])').waitFor({timeout:30000});await pg.locator('#lock:not([disabled])').waitFor({timeout:30000});
await pg.locator('#line').fill('x');await pg.locator('#lock').click();await pg.waitForTimeout(400);await pg.locator('#people button').nth(2).click({force:true});await pg.waitForTimeout(300);await pg.locator('#next').click();await pg.waitForTimeout(300);await pg.locator('#open').click();await pg.waitForTimeout(400);
const nums=await pg.evaluate(()=>[...document.querySelectorAll('#cards > div')].map(d=>(d.innerText.match(/[0-9a-f]{4}/g)||[]).slice(0,8)));
await pg.locator('#cards button').first().click();await pg.waitForTimeout(300);if(/^Yes/.test(await pg.locator('#which-says').innerText()))first++;n++;
if(nums.length===2)pats.push(nums[0].map((g,i)=>g===nums[1][i]?'=':'x').join(''));await c.close();}
const count={};for(const p of pats)count[p]=(count[p]||0)+1;console.log('patterns',count,'; true key first in',first,'of',n);await b.close();})();
