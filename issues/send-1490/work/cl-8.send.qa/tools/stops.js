// Independent checks of cl-8.send.synthetic's stops on the #1490 PKI drawing (e8d309b7), local copy.
const {chromium}=require('playwright');const fs=require('fs');const DIR=process.argv[2];const OUT=DIR+'/stops';fs.mkdirSync(OUT,{recursive:true});
const U='http://127.0.0.1:8858/send-1490/work/cl-2.send.design/';const R=[];const outside=[];
async function ctxFor(b,o={}){const c=await b.newContext({viewport:o.vp||{width:1280,height:800},deviceScaleFactor:o.dsf||1,locale:o.locale||'en-GB',extraHTTPHeaders:{'Accept-Language':o.locale?o.locale+','+o.locale.split('-')[0]:'en-GB,en'}});
 await c.route('**/*',r=>{const u=new URL(r.request().url());if(u.hostname==='127.0.0.1')return r.continue();outside.push(u.href);return r.abort();});return c;}
async function page(c,o={}){const pg=await c.newPage();if(o.text){const s=await c.newCDPSession(pg);await s.send('Page.setFontSizes',{fontSizes:{standard:32,fixed:26}});}await pg.goto(U,{waitUntil:'networkidle'});return pg;}
const txt=async l=>(await l.innerText()).replace(/\s+/g,' ');const screens=l=>l.evaluate(e=>Math.round((e.getBoundingClientRect().top+scrollY)/innerHeight*100)/100);
async function shot(pg,id){await pg.screenshot({path:OUT+'/'+id+'.png'});return id+'.png';}
function rec(id,claim,verdict,ev,s){R.push({id,claim,verdict,evidence:ev,shot:s||null});console.log(id,'|',verdict,'|',ev);}
async function toEncrypted(pg,line){await pg.locator('#go').click();await pg.locator('#lock:not([disabled])').waitFor({timeout:30000});await pg.locator('#line').fill(line);await pg.locator('#lock').click();await pg.waitForTimeout(600);}
async function toCards(pg){await pg.locator('#people button').nth(2).click({force:true});await pg.waitForTimeout(300);await pg.locator('#next').click();await pg.waitForTimeout(400);await pg.locator('#open').click();await pg.waitForTimeout(500);await pg.locator('#make').click();await pg.locator('#make:not([disabled])').waitFor({timeout:30000});await pg.locator('#cards').scrollIntoViewIfNeeded();await pg.waitForTimeout(300);}
async function overflow(pg){return pg.evaluate(()=>{const cards=[...document.querySelectorAll('#cards > div')];return cards.map((c,i)=>{const cr=c.getBoundingClientRect();const num=c.querySelector('.number, [class*=num], p:not(.small)')||c;const kids=[...c.querySelectorAll('*')];
 const out=kids.filter(k=>{const r=k.getBoundingClientRect();return r.width>0&&(r.right>cr.right+1||r.left<cr.left-1)}).map(k=>k.tagName.toLowerCase()+(k.className?'.'+k.className:'')).slice(0,3);
 const btn=c.querySelector('button');const bo=btn?btn.scrollWidth>btn.clientWidth+1:false;return {card:i+1,w:Math.round(cr.width),outside:out,buttonTextOverflows:bo}})});}
(async()=>{const b=await chromium.launch();
 // S2 Graca, pt-PT by itself, the wording on the way, and the two answers
 {const c=await ctxFor(b,{locale:'pt-PT'});const pg=await page(c);const lang=await pg.evaluate(()=>document.documentElement.lang);const h1=await pg.locator('h1').first().innerText();
  rec('G1','Graça (pt-PT browser): the page in Portuguese by itself; "PKI: duas chaves, e uma é para dar"',lang==='pt-PT'&&/PKI: duas chaves, e uma é para dar/.test(h1)?'holds':'does not hold','lang '+lang+', h1 "'+h1+'"');
  await toEncrypted(pg,'O jantar de domingo é às oito');await toCards(pg);const cards=pg.locator('#cards button');const said=[];
  for(let i=0;i<2;i++){await cards.nth(i).click();await pg.waitForTimeout(300);said.push((await txt(pg.locator('#which-says'))).slice(0,140));}
  const no=said.find(s=>/^Não/.test(s))||'',yes=said.find(s=>/^Sim/.test(s))||'';
  rec('G2','Graça: a wrong pick "Não. Olha para o meio: há uma parte diferente"; the right one "Sim. É o número que a Maren te leu..."',/^Não\. Olha para o meio: há uma parte diferente/.test(no)&&/^Sim\. É o número que a Maren te leu/.test(yes)?'holds':'does not hold','wrong: "'+no+'" | right: "'+yes+'"',await shot(pg,'G2'));await c.close();}
 // texts on the way, and "encrypt" at first use, in English at 390
 {const c=await ctxFor(b,{vp:{width:390,height:844}});const pg=await page(c);const t0=await txt(pg.locator('main'));
  const first=t0.search(/encrypt/i);const around=t0.slice(Math.max(0,first-60),first+120);
  rec('E1','"Encrypt" explained at its first use: "it scrambles the words until they cannot be read"',/encrypts: it scrambles the words until they cannot be read/.test(t0)&&t0.indexOf('scrambles the words')-first<60?'holds':'holds in part','first "encrypt" in the page text: "...'+around+'..."');
  await toEncrypted(pg,'Meet me at the skate park at 4');let t=await txt(pg.locator('main'));const w1=/Encrypted\. This is all that anybody sees on the way:/.test(t)&&/Who can open it\? Let them try\./.test(t);
  const says=[];for(const [i,re] of [[0,/It stays shut\. They have no key that fits\./],[1,/It stays shut for you too\. You wrote it, and you encrypted it, but only Maren has the key that opens it\./],[2,/Maren opened it, and reads:/]]){await pg.locator('#people button').nth(i).click({force:true});await pg.waitForTimeout(400);says.push(re.test(await txt(pg.locator('main'))));}
  await pg.locator('#next').click();await pg.waitForTimeout(400);t=await txt(pg.locator('main'));const w2=/Maren wrote back, and encrypted it with your public key/.test(t)&&/Only your private key opens this one, and you have it/.test(t);
  await pg.locator('#open').click();await pg.waitForTimeout(500);t=await txt(pg.locator('main'));const w3=/That is PKI, and you have used both keys\. ?The key that you gave away encrypted it\. The key that you kept opened it\./.test(t);
  await pg.locator('#make').click();await pg.locator('#make:not([disabled])').waitFor({timeout:30000});t=await txt(pg.locator('main'));const made=(t.match(/Key 1\. Made in [\d.]+ seconds/)||[''])[0];
  await pg.locator('#ring li button').last().click();await pg.waitForTimeout(400);t=await txt(pg.locator('main'));const gone=/Gone\. Without a copy of that key, what was encrypted with it stays shut for ever, for you too/.test(t);
  rec('E2','The words on the way: "Encrypted. This is all that anybody sees on the way", the three answers, "Maren wrote back...", "That is PKI...", "Key 1. Made in ... seconds", "Gone. Without a copy..."',w1&&says.every(Boolean)&&w2&&w3&&made&&gone?'holds':'holds in part','encrypted line '+w1+'; three answers '+says.join(',')+'; write back '+w2+'; done '+w3+'; "'+made+'"; gone '+gone);
  // S5 Leo 390: cards clean
  await pg.locator('#make').click();await pg.locator('#make:not([disabled])').waitFor({timeout:30000});await pg.locator('#cards').scrollIntoViewIfNeeded();const ov=await overflow(pg);const hs=await pg.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
  rec('L1','Leo (390): both cards sit cleanly, nothing overflows',ov.every(x=>!x.outside.length&&!x.buttonTextOverflows)&&!hs?'holds':'does not hold',JSON.stringify(ov)+'; page scrolls sideways: '+hs,await shot(pg,'L1'));await c.close();}
 // S3 Harriet at 200% zoom, and the same at 200% text size
 for(const [tag,o] of [['zoom 200% (195 CSS px)',{vp:{width:195,height:422},dsf:2}],['text 200% (32 px font, 390)',{vp:{width:390,height:844},text:true}]]){
  const c=await ctxFor(b,o);const pg=await page(c,o);await pg.locator('#go').click();await pg.locator('#lock:not([disabled])').waitFor({timeout:30000});await pg.waitForTimeout(400);
  const y=await screens(pg.locator('#line'));const yGo=await screens(pg.locator('#go'));
  await pg.locator('#line').fill('Your parcel is with the neighbour at number 12');await pg.locator('#lock').click();await pg.waitForTimeout(600);await pg.locator('#people').scrollIntoViewIfNeeded();
  const row=await pg.evaluate(()=>{const p=document.getElementById('people');const r=p.getBoundingClientRect();const bs=[...p.querySelectorAll('button')].map(b=>{const q=b.getBoundingClientRect();return Math.round(q.left)+'..'+Math.round(q.right)});return {innerWidth,docWidth:document.documentElement.scrollWidth,rowLeft:Math.round(r.left),rowRight:Math.round(r.right),buttons:bs}});
  const s3=await shot(pg,'H-row-'+(tag.startsWith('zoom')?'zoom':'text'));
  let tapOk=null,clickNote='';try{await pg.locator('#people button').nth(2).click({timeout:3000});tapOk=true;}catch(e){clickNote=(e.message.match(/intercepts pointer events|<[^>]+> from[^\n]*/)||[e.message.split('\n')[0]])[0].slice(0,120);
   const bb=await pg.locator('#people button').nth(2).boundingBox();await pg.mouse.click(bb.x+bb.width/2,bb.y+bb.height/2);await pg.waitForTimeout(400);tapOk=/Maren opened it|A Maren abriu/.test(await txt(pg.locator('main')));}
  await pg.waitForTimeout(300);if(!await pg.locator('#next').isVisible()){await pg.locator('#people button').nth(2).evaluate(e=>e.click());await pg.waitForTimeout(300);}
  rec('H1-'+tag,'Harriet ('+tag+'): after "Try it now" the box for her line is 5.2 screens down','see evidence','the box at '+y+' screens from the top; "Try it now" at '+yGo);
  rec('H2-'+tag,'Harriet ('+tag+'): the row of three people is wider than the screen and shifted, "Somebody on the way" cut on the left; a real tap on Maren still works',row.docWidth>row.innerWidth||row.rowLeft<0?'holds':'does not hold',JSON.stringify(row)+'; Playwright click on Maren: '+(clickNote?'refused ('+clickNote+'), a tap at her place: '+tapOk:'worked'),s3);
  await pg.locator('#next').click();await pg.waitForTimeout(400);await pg.locator('#open').click();await pg.waitForTimeout(500);await pg.locator('#make').click();await pg.locator('#make:not([disabled])').waitFor({timeout:30000});await pg.locator('#cards').scrollIntoViewIfNeeded();await pg.waitForTimeout(300);
  const ov=await overflow(pg);
  rec('H3-'+tag,'Harriet ('+tag+'): at "Which key is hers?" the two numbers spill out of their cards and run together; "This one" spills out of its button',ov.some(x=>x.outside.length)?(ov.some(x=>x.buttonTextOverflows)?'holds':'holds in part'):'does not hold',JSON.stringify(ov),await shot(pg,'H3-'+(tag.startsWith('zoom')?'zoom':'text')));await c.close();}
 // S4 the false number: which groups differ, and where the true key stands, over 12 loads
 {let first=0,n=0;const diffs=[];for(let k=0;k<12;k++){const c=await ctxFor(b);const pg=await page(c);await toEncrypted(pg,'x');await toCards(pg);
   const nums=await pg.evaluate(()=>[...document.querySelectorAll('#cards > div')].map(d=>(d.innerText.match(/([0-9a-f]{4} ?){8}/)||[''])[0].trim().replace(/\s+/g,' ')));
   const read=(await txt(pg.locator('main'))).match(/([0-9a-f]{4} ){7}[0-9a-f]{4}/g)||[];
   await pg.locator('#cards button').first().click();await pg.waitForTimeout(300);const s=await txt(pg.locator('#which-says'));if(/^Yes/.test(s))first++;n++;
   if(nums.length===2&&nums[0]&&nums[1]){const a=nums[0].split(' '),bb=nums[1].split(' ');diffs.push(a.map((g,i)=>g===bb[i]?'=':'x').join(''));}await c.close();}
  const hex=diffs.length;rec('N1','The false number: the first three and last three groups the same, the middle two different; the true key first in 7 of 8 loads',diffs.every(d=>d==='===xx==='||/^===.*===$/.test(d))?'holds (the pattern); the order: see evidence':'does not hold','groups (= same, x different) over '+diffs.length+' loads: '+[...new Set(diffs)].join(', ')+'; the true key first in '+first+' of '+n);}
 // the letters in the number (conductor): is there a word that a number can have letters a to f?
 {const c=await ctxFor(b);const pg=await page(c);await toEncrypted(pg,'x');await toCards(pg);const t=await txt(pg.locator('main'));const num=(t.match(/([0-9a-f]{4} ?){8}/)||[''])[0];
  rec('N2','The number has hex letters, and the page does not say that a number can have the letters a to f',/[a-f]/.test(num)&&!/\ba to f\b|letters? a|hexadecimal|hex\b/i.test(t)?'holds':'does not hold','a number shown: "'+num.trim()+'"; any line on letters a to f or hex: '+/\ba to f\b|letters? a|hexadecimal|hex\b/i.test(t));await c.close();}
 fs.writeFileSync(OUT+'/results.json',JSON.stringify({R,outside},null,1));console.log('requests to other hosts:',outside.length);await b.close();})();
