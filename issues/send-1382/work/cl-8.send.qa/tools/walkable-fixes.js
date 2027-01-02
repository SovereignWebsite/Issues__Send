// Checks the designer's six fixes on the walkable page (1856ae20). Local copy, nothing leaves 127.0.0.1.
const {chromium}=require('playwright');const fs=require('fs');const DIR=process.argv[2];const OUT=DIR+'/fixes';fs.mkdirSync(OUT,{recursive:true});
const B='http://127.0.0.1:8856/';const R=[];const outside=[];
async function ctxFor(b,o={}){const c=await b.newContext({viewport:o.vp||{width:1280,height:800},deviceScaleFactor:o.dsf||1,acceptDownloads:true,locale:o.locale||'en-GB',
 extraHTTPHeaders:o.locale?{'Accept-Language':o.locale+','+o.locale.split('-')[0]}:undefined});
 await c.route('**/*',r=>{const u=new URL(r.request().url());if(u.hostname==='127.0.0.1')return r.continue();outside.push(u.href);return r.abort();});return c;}
async function page(c,q=''){const pg=await c.newPage();await pg.goto(B+q,{waitUntil:'networkidle'});return pg;}
const txt=async l=>(await l.innerText()).replace(/\s+/g,' ');
function rec(id,claim,verdict,ev,s){R.push({id,claim,verdict,evidence:ev,shot:s||null});console.log(id,'|',verdict,'|',ev);}
async function shot(pg,id){await pg.screenshot({path:OUT+'/'+id+'.png'});return id+'.png';}
async function paid(pg){await pg.getByRole('button',{name:/^(Make it|Fazer) ·/}).first().click();await pg.waitForTimeout(300);await pg.locator('dialog[open] button:visible').first().click();await pg.waitForTimeout(9000);}
async function save(pg,id){const s=pg.getByRole('button',{name:/^(Save|Guardar)/}).or(pg.getByRole('link',{name:/^(Save|Guardar)/})).first();if(!await s.count())return 'no Save control';
 const d=pg.waitForEvent('download',{timeout:8000}).catch(()=>null);await s.click();const x=await d;if(!x)return 'Save pressed, no file';const p=OUT+'/'+id+'-'+x.suggestedFilename();await x.saveAs(p);
 const buf=fs.readFileSync(p);const magic=buf.slice(0,5).toString('latin1');const kind=magic.startsWith('%PDF')?'PDF':buf[0]===0x89&&magic.slice(1,4)==='PNG'?'PNG':buf[0]===0xff&&buf[1]===0xd8?'JPEG':magic.startsWith('RIFF')?'WAV':'text or other';
 let pages='';if(kind==='PDF'){const m=buf.toString('latin1').match(/\/Type\s*\/Page[^s]/g);pages=', '+(m?m.length:0)+' pages';}
 return x.suggestedFilename()+', '+buf.length+' bytes, '+kind+pages;}
(async()=>{const b=await chromium.launch();
 // F1 deck PDF six pages
 {const c=await ctxFor(b);const pg=await page(c);await pg.locator('main button:visible').nth(6).click();await pg.waitForTimeout(300);
  await pg.getByRole('textbox').first().fill('Bake sale, 6 March\nWe raised £410\nTwenty cakes sold out\nThe stall needs a roof\nNext time: two tills\nThank you all');await paid(pg);
  const deck=await txt(pg.locator('main'));await pg.getByRole('button',{name:/^A PDF/}).first().click();await pg.waitForTimeout(800);const v=await txt(pg.locator('main'));
  const pages=await pg.evaluate(()=>{const a=[...document.querySelectorAll('main *')].filter(e=>/page/i.test(e.className)&&e.offsetParent&&e.children.length>0);return a.length});
  const saved=await save(pg,'F1');
  rec('F1','The deck made into "A PDF" keeps its six pages',/Page 6|6 pages|six pages/i.test(v)&&!/Garden club/.test(deck)?'holds':(/Page 6|6 pages|six pages/i.test(v)?'holds (the deck still says "Garden club")':'does not hold'),'PDF view says six/Page 6: '+/Page 6|6 pages|six pages/i.test(v)+'; "Garden club" on his deck: '+/Garden club/.test(deck)+'; Save: '+saved,await shot(pg,'F1'));await c.close();}
 // F2 voice follows "As"
 {const out=[];for(const as of ['Points','All the text','A letter']){const c=await ctxFor(b);const pg=await page(c);const fc=pg.waitForEvent('filechooser');await pg.getByRole('button',{name:'A voice note',exact:true}).click();await (await fc).setFiles(DIR+'/made-up-voice-note.wav');await pg.waitForTimeout(600);
   await pg.getByRole('radio',{name:as,exact:true}).check();await paid(pg);const t=await txt(pg.locator('main'));const res=(t.match(/What you get(.{0,220})/)||['',''])[1];out.push(as+': '+res.slice(0,120));if(as==='A letter')await shot(pg,'F2');await c.close();}
  const letter=out[2],points=out[0];rec('F2','The voice note follows "As": Points, All the text, A letter give three different results',new Set(out.map(x=>x.split(': ')[1].slice(0,60))).size===3&&/Dear|letter/i.test(letter)?'holds':'does not hold',out.join(' || '),'F2.png');}
 // F3 Save on every result writes a real file
 {const jobs=[['1 birthday',3,null,false],['3 deck',6,null,true],['5 own photo',0,'made-up-photo.jpg',false],['7 text as PDF',5,null,false],['8 letter',7,null,true],['9 own voice note',2,'made-up-voice-note.wav',true]];const out=[];
  for(const [j,n,f,isPaid] of jobs){const c=await ctxFor(b);const pg=await page(c);const fc=f?pg.waitForEvent('filechooser'):null;await pg.locator('main button:visible').nth(n).click();if(fc)await (await fc).setFiles(DIR+'/'+f);await pg.waitForTimeout(600);if(isPaid)await paid(pg);out.push(j+': '+await save(pg,'F3-'+j.replace(/\W+/g,'-')));await c.close();}
  rec('F3','Save on every result writes a real file',out.every(x=>/bytes/.test(x)&&!/ 0 bytes/.test(x))?'holds':'does not hold',out.join(' || '));}
 // F4 windows reachable at 200% text (zoom and text size)
 {const out=[];for(const [how,o] of [['zoom 200% (195 px)',{vp:{width:195,height:422},dsf:2}],['text 200% (32 px font), 390',{vp:{width:390,height:844},text:true}]]){
   const c=await ctxFor(b,o);const pg=await c.newPage();if(o.text){const s=await c.newCDPSession(pg);await s.send('Page.setFontSizes',{fontSizes:{standard:32,fixed:26}});}await pg.goto(B,{waitUntil:'networkidle'});
   for(const [w,n] of [['ask',6],['send',3]]){await pg.goto(B,{waitUntil:'networkidle'});await pg.locator('main button:visible').nth(n).click();await pg.waitForTimeout(300);
    await pg.getByRole('button',{name:w==='ask'?/^Make it ·/:'Send it to somebody'}).first().click();await pg.waitForTimeout(400);const d=pg.locator('dialog[open]');
    const g=await d.evaluate(e=>{const r=e.getBoundingClientRect();const h=e.querySelector('h2,h1');const hr=h?h.getBoundingClientRect():null;const btns=[...e.querySelectorAll('button')];return {top:Math.round(r.top),bottom:Math.round(r.bottom),vh:innerHeight,scrollTop:e.scrollTop,scrolls:e.scrollHeight>e.clientHeight+1,headingInView:hr?hr.top>=r.top-1&&hr.bottom<=r.bottom+1:false,buttons:btns.length}});
    let reach=0;for(const btn of await d.locator('button').all()){await btn.scrollIntoViewIfNeeded();const ok=await btn.evaluate(e=>{const r=e.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight});if(ok)reach++;}
    out.push(how+' '+w+' window: top '+g.top+', bottom '+g.bottom+' of '+g.vh+', heading in view on opening: '+g.headingInView+', scrolls inside: '+g.scrolls+', buttons reachable '+reach+'/'+g.buttons);
    if(how.startsWith('zoom')&&w==='send')await shot(pg,'F4');await pg.keyboard.press('Escape');}
   await c.close();}
  rec('F4','The windows are reachable at 200% text: whole window on screen, its first lines in view, every button reachable',out.every(x=>/heading in view on opening: true/.test(x)&&/top \d+/.test(x)&&!/top -/.test(x))&&out.every(x=>{const m=x.match(/reachable (\d+)\/(\d+)/);return m&&m[1]===m[2]})?'holds':'does not hold',out.join(' || '),'F4.png');}
 // F5 face cover None by default
 {const c=await ctxFor(b,{vp:{width:390,height:844}});const pg=await page(c);const fc=pg.waitForEvent('filechooser');await pg.getByRole('button',{name:'A photo',exact:true}).click();await (await fc).setFiles(DIR+'/made-up-photo.jpg');await pg.waitForTimeout(700);
  const checked=await pg.locator('input[type=radio]:checked').evaluateAll(a=>a.map(x=>(x.closest('label')?.innerText||x.value).trim().replace(/\s+/g,' ')));
  rec('F5','The face cover is "None" until the person picks a side',checked.some(x=>/^None/i.test(x))&&!checked.some(x=>/left|middle|right/i.test(x))?'holds':'does not hold','checked: '+checked.join(' / '),await shot(pg,'F5'));await c.close();}
 // F6 navigator.language, no ?lang
 {const out=[];for(const loc of ['pt-PT','pt-BR','en-GB','fr-FR']){const c=await ctxFor(b,{locale:loc});const pg=await page(c);out.push(loc+': lang '+await pg.evaluate(()=>document.documentElement.lang)+', h1 "'+await pg.locator('h1').first().innerText()+'"');
   if(loc==='pt-PT'){await pg.getByRole('button',{name:'English'}).click();await pg.waitForTimeout(300);out.push('  pt-PT then "English": h1 "'+await pg.locator('h1').first().innerText()+'"');}await c.close();}
  rec('F6','The page follows navigator.language with no ?lang',/pt-PT: lang pt/.test(out[0])&&/O que/.test(out[0])&&/en-GB: lang en/.test(out.join())?'holds':'does not hold',out.join(' || '));}
 fs.writeFileSync(OUT+'/results.json',JSON.stringify({R,outside},null,1));console.log('requests to other hosts:',outside.length);await b.close();})();
