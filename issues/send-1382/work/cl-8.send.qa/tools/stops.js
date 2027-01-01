// Independent checks of cl-8.send.synthetic's stops for #1382. Local copy, made-up OpenRouter (fake.js).
const {chromium}=require('playwright');const fs=require('fs');const fake=require('./fake.js');
const B='http://127.0.0.1:8855';const SP=process.argv[2];const OUT=SP+'/stops';fs.mkdirSync(OUT,{recursive:true});const R=[];const blocked=new Set();
async function ctxFor(b,o={}){const c=await b.newContext({viewport:o.vp||{width:390,height:844},deviceScaleFactor:o.dsf||1,locale:o.locale||'en-GB',acceptDownloads:true,
 extraHTTPHeaders:o.locale?{'Accept-Language':o.locale+','+o.locale.split('-')[0]}:undefined});c._log=await fake(c);return c;}
async function open(c,p){const pg=await c.newPage();pg.on('dialog',d=>d.accept());await pg.goto(B+p,{waitUntil:'networkidle'});await pg.waitForTimeout(800);return pg;}
const words=(pg,sel)=>pg.evaluate(sel=>{const g=document.querySelector(sel);const w=document.createTreeWalker(document.querySelector('main'),NodeFilter.SHOW_TEXT);let t='',x;while(x=w.nextNode()){if(g&&(g.compareDocumentPosition(x)&Node.DOCUMENT_POSITION_FOLLOWING))break;const e=x.parentElement;if(e&&e.offsetParent!==null&&getComputedStyle(e).visibility!=='hidden')t+=' '+x.textContent;}const a=t.trim().split(/\s+/).filter(Boolean);return a.length},sel);
const screens=(pg,sel)=>pg.locator(sel).first().evaluate(e=>Math.round((e.getBoundingClientRect().top+scrollY)/innerHeight*100)/100);
const txt=async pg=>(await pg.locator('body').innerText()).replace(/\s+/g,' ');
async function shot(pg,id){const f=id+'.png';await pg.screenshot({path:OUT+'/'+f});return f;}
function rec(id,claim,verdict,evidence,s){R.push({id,claim,verdict,evidence,shot:s||null});console.log(id,'|',verdict,'|',evidence);}
async function make(pg){await pg.locator('#go').click();for(let i=0;i<40;i++){if(await pg.locator('#made img').count())break;await pg.waitForTimeout(250);}}
const checks={
 async ben(b){const c=await ctxFor(b,{vp:{width:1280,height:800}});const pg=await open(c,'/pictures/');
  const w1=await words(pg,'#words');const tries=await pg.getByRole('group',{name:'Examples to begin with'}).getByRole('button').count();
  rec('B1','Ben: 82 words before the box; four "Try" buttons',w1===82&&tries===4?'holds':(tries===4?'holds in part':'does not hold'),w1+' words before the box (my count of visible text); '+tries+' Try buttons');
  await pg.locator('#words').fill('A birthday picture for my friend "Sam", with balloons and the words Happy birthday Sam in big letters');await pg.waitForTimeout(300);
  let t=await txt(pg);rec('B2','Ben: "Your words go to OpenRouter and to Google ... So write nothing private"',/Your words go to OpenRouter and to Google\. Google may keep what you send, to look for abuse\. So write nothing private\./.test(t)?'holds':'does not hold',(t.match(/Your words go to[^]*?private\./)||['not found'])[0]);
  const bw=await words(pg,'#go'),bs=await screens(pg,'#go');rec('B3a','Ben: the button 1.0 screen down, 242 words above it (1280)','see evidence',bw+' words above; '+bs+' screens');
  await make(pg);t=await txt(pg);const left=(t.match(/Signed in\.[^.]*\./)||['no "Signed in"'])[0];
  rec('B3','Ben: "Nano Banana 2.1 · cost 4 cents"; "Signed in. $1.96 of $2.00 left on this key"; Save, Copy, "The same words with another model"',/cost 4 cents/.test(t)&&/\$1\.96 of \$2\.00 left/.test(t)&&/The same words with another model/.test(t)?'holds':'does not hold','"'+left+'"; cost 4 cents: '+/cost 4 cents/.test(t),await shot(pg,'B3'));
  rec('B4','Ben: "To give it to somebody, encrypted: save it, then send it with SGit Send"',/To give it to somebody, encrypted: save it, then send it with SGit Send/.test(t)?'holds':'does not hold','link: '+await pg.getByRole('link',{name:'send it with SGit Send'}).first().getAttribute('href'));
  const d=pg.waitForEvent('download');await pg.getByRole('link',{name:'Save',exact:true}).click();const x=await d;rec('B5','Ben: Save gives picture-20270101-....png',/^picture-\d{8}-\d{4}\.png$/.test(x.suggestedFilename())?'holds':'does not hold',x.suggestedFilename());await c.close();},
 async ines(b){const c=await ctxFor(b,{locale:'pt-PT'});const pg=await open(c,'/pictures/');
  const lang=await pg.evaluate(()=>document.documentElement.lang);const h1=await pg.locator('h1').innerText();const first=(await pg.locator('main p').first().innerText()).replace(/\s+/g,' ');
  rec('I1','Inês (pt-PT phone): the page in English, lang en-GB; first line "For people of 18 or older"',lang==='en-GB'&&/Make a picture/.test(h1)?(/18 or older/.test(first)?'holds':'holds in part'):'does not hold','lang '+lang+', h1 "'+h1+'", first paragraph "'+first.slice(0,110)+'"',await shot(pg,'I1'));
  const bw=await words(pg,'#go'),bs=await screens(pg,'#go');rec('I2','Inês: the button 1.2 screens down, 146 words above it (390)',bs>1.1&&bs<1.3?(Math.abs(bw-146)<=10?'holds':'holds in part'):'does not hold',bs+' screens; '+bw+' words above it by my count (all visible text before the button)');
  let t=await txt(pg);rec('I2b','Inês: "You pay there, from your own credit ... No account yet? The guide shows how"',/You pay there, from your own credit/.test(t)&&/No account yet\? The guide shows how/.test(t)?'holds':'does not hold',(t.match(/The first time[^]*?shows how/)||['not found'])[0].slice(0,200));
  rec('I4','Inês: "Without an account and without money: look at the two pictures below"',/Without an account and without money: look at the two pictures below/.test(t)?'holds':'does not hold',(t.match(/Without an account[^.]*\./)||['not found'])[0]);
  const g=await open(c,'/guide/');const gw=(await g.locator('main').innerText()).trim().split(/\s+/).length;const gl=await g.evaluate(()=>document.documentElement.lang);const gt=await txt(g);
  rec('I3','Inês: /guide/ is 729 words, in English: an account at openrouter.ai, credit in it',Math.abs(gw-729)<=40&&gl.startsWith('en')&&/credit/i.test(gt)?'holds':(gl.startsWith('en')?'holds in part':'does not hold'),gw+' words in main, lang '+gl+', says credit: '+/credit/i.test(gt));await c.close();},
 async dara(b){const c=await ctxFor(b,{vp:{width:1280,height:800}});const pg=await open(c,'/pictures/');
  let n=0;for(;n<20;){await pg.keyboard.press('Tab');n++;if(await pg.evaluate(()=>document.activeElement.id==='words'))break;}
  await pg.keyboard.type('Our village bakery bakes 900 loaves a week, employs seven people, and cut its energy use by a fifth in 2026.');
  let m=0;for(;m<20;){await pg.keyboard.press('Tab');m++;if(await pg.evaluate(()=>document.activeElement.type==='radio'))break;}
  await pg.keyboard.press('ArrowRight');await pg.waitForTimeout(400);const chosen=await pg.evaluate(()=>document.querySelector('input[type=radio]:checked').closest('label')?.innerText.trim());let t=await txt(pg);
  rec('D1','Dara (keyboard, 1280): 3 Tabs to the box; 5 to "As what?", arrow to "Key points"',n===3&&m===5&&chosen==='Key points'?'holds':'holds in part',n+' Tabs to the box; '+m+' more to the radios; arrow gives "'+chosen+'"');
  rec('D2','Dara: "Paste a text. The most important points become a picture"',/Paste a text\. The most important points become a picture/.test(t)?'holds':'does not hold',(t.match(/Paste a text[^.]*\.[^.]*\./)||['not found'])[0]);
  const fi=await pg.locator('input[type=file]').count();rec('D3','Dara: no place for a logo on /pictures/',fi===0&&!/logo/i.test(await pg.locator('main').innerText())?'holds':'does not hold',fi+' file inputs; the word "logo" on the page: '+/logo/i.test(await pg.locator('main').innerText()));
  let k=0;for(;k<20;){await pg.keyboard.press('Tab');k++;if(await pg.evaluate(()=>document.activeElement.id==='go'))break;}
  await pg.keyboard.press('Enter');for(let i=0;i<40;i++){if(await pg.locator('#made img').count())break;await pg.waitForTimeout(250);}await pg.waitForTimeout(500);
  const f=await pg.evaluate(()=>{const a=document.activeElement;return a.id||a.tagName+' "'+(a.innerText||'').trim().slice(0,30)+'"'});
  rec('D4','Dara: Tab to the button (2), Enter; the infographic is made; focus stays on the button',k===2&&f==='go'?'holds':'holds in part',k+' Tabs to the button; after the picture, focus on '+f+'; pictures made: '+await pg.locator('#made img').count(),await shot(pg,'D4'));
  const p2=await open(c,'/pictures/change/');let j=0;for(;j<10;){await p2.keyboard.press('Tab');j++;if(await p2.evaluate(()=>document.activeElement.id==='file'))break;}
  rec('D5','Dara: /pictures/change/: 2 Tabs to "Choose a picture"','see D5b',j+' Tabs');
  const fc=p2.waitForEvent('filechooser');await p2.keyboard.press('Enter');await (await fc).setFiles(SP+'/out/made-up-result.png');await p2.waitForTimeout(1200);t=await txt(p2);
  rec('D5b','Dara: change page offers "Try: Blue sky, Plain background, Watercolour, Evening sun"',j===2&&/Try: Blue sky Plain background Watercolour Evening sun/.test(t)?'holds':'holds in part','2 Tabs: '+(j===2)+'; '+(t.match(/Try:[^.]{0,60}/)||['no Try'])[0]);await c.close();},
 async kofi(b){const c=await ctxFor(b,{vp:{width:1280,height:800}});const pg=await open(c,'/');const t=await pg.locator('main').innerText().catch(async()=>pg.locator('body').innerText());
  const n=t.trim().split(/\s+/).length;rec('K1','Kofi: home page 126 words; nothing about a deck, slides or a PDF',!/\b(deck|slides?|pdf)\b/i.test(t)?(Math.abs(n-126)<=10?'holds':'holds in part'):'does not hold',n+' words in main; deck/slides/PDF: '+((t.match(/\b(deck|slides?|pdf)\b/ig)||[]).join(',')||'none'));
  const p=await open(c,'/pictures/');await p.locator('#words').fill('Notes for Monday, as a deck of six pages, as a PDF: 1 welcome, 2 December, 3 numbers, 4 what went wrong, 5 January, 6 questions');
  await p.getByRole('radio',{name:'Key points'}).check();await make(p);const ctl=await p.locator('#made article').first().locator('a,button').evaluateAll(a=>a.map(x=>x.innerText.trim()).filter(Boolean));
  rec('K2','Kofi: one picture comes back; Save and Copy only, 4 cents spent',await p.locator('#made img').count()===1&&!ctl.some(x=>/pdf|deck|page/i.test(x))?'holds':'does not hold','pictures: '+await p.locator('#made img').count()+'; controls: '+ctl.join(', ')+'; made-up image calls: '+c._log.images,await shot(p,'K2'));await c.close();},
 async agent(b){const l=fs.readFileSync(SP+'/or/site/llms.txt','utf8');const n=l.trim().split(/\s+/).length;
  rec('A1','agent: /llms.txt 236 words; "If you act for a visitor (read-only) ... Do not change anything"; no word of /pictures/',!/\/pictures/.test(l)&&/read-only/.test(l)?(Math.abs(n-236)<=10?'holds':'holds in part'):'does not hold',n+' words; names /pictures/: '+/\/pictures/.test(l)+'; "'+(l.match(/If you act for a visitor[^\n]{0,80}/)||['no read-only line'])[0]+'"');
  const c=await ctxFor(b);const pg=await open(c,'/agents/');const t=await pg.locator('body').innerText();rec('A2','agent: /agents/ names neither picture page',!/pictures/i.test(t)?'holds':'does not hold','mentions "pictures": '+/pictures/i.test(t));await c.close();},
 async marta(b){const c=await ctxFor(b,{vp:{width:195,height:422},dsf:2});const pg=await open(c,'/pictures/change/');
  const s1=await screens(pg,'label[for=file], #file'),w1=await words(pg,'#file');
  rec('M1','Marta (200%): "Choose a picture" 1.3 screens down, 59 words above it',Math.abs(s1-1.3)<=0.15?(Math.abs(w1-59)<=8?'holds':'holds in part'):'does not hold',s1+' screens; '+w1+' words above');
  const fc=pg.waitForEvent('filechooser');await pg.locator('label[for=file]').first().click();await (await fc).setFiles(SP+'/out/made-up-photo.jpg');await pg.waitForTimeout(1500);
  const sb=await screens(pg,'#words'),sg=await screens(pg,'#go'),wg=await words(pg,'#go');
  rec('M1b','Marta: after the photo, the box 2.0 screens down, the button 3.7, with 149 words above it',Math.abs(sb-2)<=0.25&&Math.abs(sg-3.7)<=0.3?'holds':'holds in part','box '+sb+' screens; button '+sg+' screens; '+wg+' words above the button',await shot(pg,'M1b'));
  let t=await txt(pg);rec('M2','Marta: "About 4 cents for a new picture. Yours goes along, and that can cost a little more"',/About 4 cents for a new picture\. Yours goes along, and that can cost a little more/.test(t)?'holds':'does not hold',(t.match(/About 4 cents[^.]*\.[^.]*\./)||['not found'])[0]);
  await pg.locator('#words').fill('Make it winter, put the sea behind, and take the bag away');await make(pg);await pg.waitForTimeout(500);t=await txt(pg);
  const imgs=await pg.locator('#made img').count();const mine=await pg.evaluate(()=>[...document.querySelectorAll('img')].filter(i=>i.offsetParent&&/^blob:|^data:/.test(i.src)).length);
  const ctl=await pg.locator('#made article').first().locator('a,button').evaluateAll(a=>a.map(x=>x.innerText.trim()).filter(Boolean));
  rec('M3','Marta: the result with cost 4 cents, Save, "Change this one further"; her own photo not beside it',/Change this one further/.test(ctl.join())?'holds in part, see evidence':'does not hold','result pictures '+imgs+'; visible blob/data pictures on the page '+mine+'; controls: '+ctl.join(', '),await shot(pg,'M3'));await c.close();},
};
(async()=>{const b=await chromium.launch();for(const [k,f] of Object.entries(checks)){try{await f(b)}catch(e){rec(k,'(check failed to run)','could not check','error: '+e.message.split('\n')[0]);}}
 fs.writeFileSync(OUT+'/results.json',JSON.stringify(R,null,1));await b.close();})();
