const {chromium}=require('playwright');const U='http://127.0.0.1:8858/send-1490/work/cl-2.send.design/';const SP=process.argv[2];const outside=[];
async function overflow(pg){return pg.evaluate(()=>{const cards=[...document.querySelectorAll('#cards > div')];const cr=cards.map(c=>c.getBoundingClientRect());
 return {stacked:cards.length===2&&cr[1].top>=cr[0].bottom-1,cards:cards.map((c,i)=>{const r=cr[i];const out=[...c.querySelectorAll('*')].filter(k=>{const q=k.getBoundingClientRect();return q.width>0&&(q.right>r.right+1||q.left<r.left-1)}).length;const btn=c.querySelector('button');return {card:i+1,w:Math.round(r.width),outside:out,buttonOverflows:btn?btn.scrollWidth>btn.clientWidth+1:null}})}});}
(async()=>{const b=await chromium.launch();
for(const [tag,o] of [['text 200% at 390',{vp:{width:390,height:844},text:true}],['zoom 200% at 1280 (640 CSS px)',{vp:{width:640,height:450},dsf:2}],['zoom 200% at 390 (195 CSS px)',{vp:{width:195,height:422},dsf:2}]])for(const lang of ['en','pt']){
 const c=await b.newContext({viewport:o.vp,deviceScaleFactor:o.dsf||1,locale:lang==='pt'?'pt-PT':'en-GB',extraHTTPHeaders:{'Accept-Language':lang==='pt'?'pt-PT,pt':'en-GB,en'}});
 await c.route('**/*',r=>{const u=new URL(r.request().url());if(u.hostname==='127.0.0.1')return r.continue();outside.push(u.href);return r.abort();});
 const pg=await c.newPage();if(o.text){const s=await c.newCDPSession(pg);await s.send('Page.setFontSizes',{fontSizes:{standard:32,fixed:26}});}await pg.goto(U,{waitUntil:'networkidle'});
 await pg.locator('#go').click();await pg.locator('#lock:not([disabled])').waitFor({timeout:30000});await pg.locator('#line').fill('Your parcel is with the neighbour at number 12');await pg.locator('#lock').click();await pg.waitForTimeout(600);await pg.locator('#people').scrollIntoViewIfNeeded();
 const row=await pg.evaluate(()=>{const bs=[...document.querySelectorAll('#people button')].map(b=>b.getBoundingClientRect());return {innerWidth,docWidth:document.documentElement.scrollWidth,stacked:bs.length===3&&bs[1].top>=bs[0].bottom-1&&bs[2].top>=bs[1].bottom-1,inside:bs.every(q=>q.left>=-1&&q.right<=innerWidth+1)}});
 if(lang==='en')await pg.screenshot({path:SP+'/after-row-'+tag.split(' ')[0]+tag.split(' ').pop().replace(/\W/g,'')+'.png'});
 await pg.locator('#people button').nth(2).click();await pg.waitForTimeout(300);await pg.locator('#next').click();await pg.waitForTimeout(300);await pg.locator('#open').click();await pg.waitForTimeout(500);
 await pg.locator('#make').click();await pg.locator('#make:not([disabled])').waitFor({timeout:30000});await pg.locator('#cards').scrollIntoViewIfNeeded();await pg.waitForTimeout(300);
 const ov=await overflow(pg);if(lang==='en')await pg.screenshot({path:SP+'/after-cards-'+tag.split(' ')[0]+tag.split(' ').pop().replace(/\W/g,'')+'.png'});
 console.log(tag,lang,'| row: '+JSON.stringify(row),'| cards: '+JSON.stringify(ov));await c.close();}
console.log('requests to other hosts:',outside.length);await b.close();})();
