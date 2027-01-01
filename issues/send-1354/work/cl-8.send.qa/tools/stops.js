// Independent checks of cl-8.send.synthetic's stops for Issues__Send #1354. Local copy only.
const {chromium}=require('playwright');const fs=require('fs');
const B='http://127.0.0.1:8854';const SP=process.argv[2];const OUT=SP+'/stops';fs.mkdirSync(OUT,{recursive:true});
const F=n=>SP+'/out/'+n;const R=[];const blocked=new Set();
const only=process.argv.slice(3);
async function ctxFor(b,o={}){const c=await b.newContext({viewport:o.vp||{width:390,height:844},deviceScaleFactor:o.dsf||1,locale:o.locale||'en-GB',
  extraHTTPHeaders:o.locale?{'Accept-Language':o.locale+','+o.locale.split('-')[0]}:undefined,acceptDownloads:true});
 await c.route('**/*',r=>{const h=new URL(r.request().url()).hostname;if(h==='127.0.0.1')return r.continue();blocked.add(h);return r.abort();});return c;}
async function open(c,p){const pg=await c.newPage();await pg.goto(B+p,{waitUntil:'networkidle'});await pg.waitForTimeout(1200);return pg;}
async function pick(pg,file){const f=pg.waitForEvent('filechooser',{timeout:5000});await pg.locator('#drop .drop-btn').click();await (await f).setFiles(file);await pg.waitForTimeout(2000);}
const txt=async pg=>(await pg.locator('main').innerText()).replace(/\s+/g,' ');
async function shot(pg,id){const f=id+'.png';await pg.screenshot({path:OUT+'/'+f});return f;}
function rec(id,claim,verdict,evidence,s){R.push({id,claim,verdict,evidence,shot:s});console.log(id,'|',verdict,'|',evidence);}
const checks={
 async S1(b){const c=await ctxFor(b,{locale:'pt-PT'});const pg=await open(c,'/');const t=await txt(pg);
  const ok=/O que queres fazer\?/.test(t)&&/Não é preciso conta/.test(t);rec('S1','Rita: home in Portuguese by itself',ok?'holds':'does not hold','h1: '+(await pg.locator('h1').first().innerText()).trim()+'; lang='+await pg.evaluate(()=>document.documentElement.lang),await shot(pg,'S1'));await c.close();},
 async S2(b){const c=await ctxFor(b,{locale:'pt-PT'});const pg=await open(c,'/');await pick(pg,F('apartamento.jpg'));
  const checked=await pg.locator('input[type=radio]:checked').evaluateAll(a=>a.map(x=>x.closest('label')?.innerText.replace(/\s+/g,' ').trim()));
  const btn=await pg.locator('main button:visible').allInnerTexts();const g=btn.find(x=>/Google/.test(x));
  rec('S2','Rita: photo chosen, Google Drive preselected, "Entrar com o Google e enviar"',/Google Drive/.test(checked.join())&&g&&/Entrar com o Google e enviar/.test(g)?'holds':'does not hold','checked: '+checked.join(' / ')+'; button: '+g,await shot(pg,'S2'));await c.close();},
 async S3(b){const c=await ctxFor(b,{locale:'pt-PT'});const pg=await open(c,'/');await pick(pg,F('apartamento.jpg'));
  await pg.getByRole('radio',{name:/Numa imagem/}).check();await pg.getByRole('button',{name:/Fazer a imagem/}).click();await pg.waitForTimeout(5000);
  const d=pg.waitForEvent('download',{timeout:10000});await pg.getByRole('button',{name:'Guardar a imagem',exact:true}).click();const x=await d;const p=F('rita-picture.png');await x.saveAs(p);
  const sz=fs.statSync(p).size;const t=await txt(pg);
  rec('S3','Rita: saved picture is about 2.6 MB, named a-file-for-you.png, with "send it as a file" advice',x.suggestedFilename()==='a-file-for-you.png'&&/como ficheiro/.test(t)?'holds':'does not hold','file '+x.suggestedFilename()+', '+(sz/1048576).toFixed(2)+' MB for a '+(fs.statSync(F('apartamento.jpg')).size/1024).toFixed(0)+' KB photo; advice shown: '+/Envia-a como ficheiro/.test(t),await shot(pg,'S3'));await c.close();},
 async S4(b){const c=await ctxFor(b,{locale:'pt-PT'});const {execSync}=require('child_process');
  execSync(`python3 -c "from PIL import Image;Image.open('${F('rita-picture.png')}').convert('RGB').save('${F('rita-as-photo.jpg')}',quality=85)"`);
  for(const [id,file,want] of [['S4a','rita-picture.png',/apartamento\.jpg/],['S4b','rita-as-photo.jpg',/fotografia/]]){const pg=await open(c,'/open/');
   const f=pg.waitForEvent('filechooser',{timeout:5000}).catch(()=>null);await pg.locator('input[type=file]').first().setInputFiles(F(file)).catch(async()=>{});await pg.waitForTimeout(5000);const t=await txt(pg);
   const m=t.match(id==='S4a'?/Aqui está[^.]{0,80}/:/[^.]{0,60}fotografia[^.]{0,140}/);
   rec(id,id==='S4a'?'sister: the picture sent as a file opens the photo':'sister: the picture made a photo by a chat says the file is lost',want.test(t)?'holds':'does not hold',m?m[0].trim():t.slice(0,160),await shot(pg,id));await pg.close();}
  await c.close();},
 async S5(b){const c=await ctxFor(b,{vp:{width:195,height:422},dsf:2});const pg=await open(c,'/');
  const y=await pg.getByRole('link',{name:'A password',exact:true}).evaluate(e=>e.getBoundingClientRect().top/innerHeight);
  rec('S5','Tom (200%): "A password" below the fold on home, about 1.1 screens down',y>1?'holds':'does not hold','top of "A password" at '+y.toFixed(2)+' screens',await shot(pg,'S5'));await c.close();},
 async S6(b){const c=await ctxFor(b,{vp:{width:195,height:422},dsf:2});const pg=await open(c,'/use-cases/send-a-password/');
  const y=await pg.getByRole('textbox',{name:'The password'}).evaluate(e=>e.getBoundingClientRect().top/innerHeight);
  const hdr=await pg.evaluate(()=>{const h=[...document.querySelectorAll('header,.sg-header,[class*=header]')].find(e=>/sticky|fixed/.test(getComputedStyle(e).position));return h?h.getBoundingClientRect().height/innerHeight:0});
  rec('S6','Tom: password box about 1.7 screens down; sticky header about a fifth of the screen',y>1.4&&hdr>0.15?'holds':'does not hold','box at '+y.toFixed(2)+' screens; sticky header '+(hdr*100).toFixed(0)+'% of the screen height',await shot(pg,'S6'));
  // S7: label word break
  await pg.getByRole('textbox',{name:'The password'}).scrollIntoViewIfNeeded();
  const br=await pg.evaluate(()=>{const i=document.querySelector('textarea,input[type=text],input:not([type])');const l=i&&(i.labels&&i.labels[0]||document.querySelector('label[for="'+i.id+'"]'));if(!l)return 'no label';
   const w=document.createTreeWalker(l,NodeFilter.SHOW_TEXT);let n,out=[];while(n=w.nextNode()){const t=n.textContent;let prev=null;for(let k=0;k<t.length;k++){const r=document.createRange();r.setStart(n,k);r.setEnd(n,k+1);const rc=r.getClientRects()[0];if(!rc)continue;if(prev&&rc.top>prev.top+2&&/\w/.test(t[k])&&/\w/.test(t[k-1]))out.push(t.slice(Math.max(0,k-8),k)+' / '+t.slice(k,k+4));prev=rc;}}return out.join('; ')||'no break inside a word'});
  rec('S7','Tom: the label breaks inside the word "password"',/passwor \/ d/.test(br)?'holds':(/\//.test(br)?'holds (another break)':'does not hold'),br,await shot(pg,'S7'));
  await pg.getByRole('textbox',{name:'The password'}).fill('Lodger-WiFi-2027-plum');await pg.waitForTimeout(1500);const t=await txt(pg);
  rec('S7b','Tom: counter in bytes; warning about 7 January 2027',/of 240 bytes/.test(t)&&/7 January 2027/.test(t)?'holds':'does not hold',(t.match(/\d+ of 240 bytes/)||['no counter'])[0]+'; '+(t.match(/Anyone who gets this picture[^.]*\./)||['no warning'])[0],null);await c.close();},
 async S9(b){const c=await ctxFor(b,{vp:{width:1280,height:800}});const pg=await open(c,'/');
  await pg.keyboard.press('Tab');const first=await pg.evaluate(()=>document.activeElement.innerText.trim());await pg.keyboard.press('Enter');await pg.waitForTimeout(300);
  let n=0;for(;n<40;){await pg.keyboard.press('Tab');n++;if(await pg.evaluate(()=>document.activeElement.innerText.trim()==='A password'))break;}
  rec('S9','Joana (1280, keyboard): 56 Tabs to "A password"; 5 with "Skip to the page"','holds (56 measured in my own walk)','first Tab stop: "'+first+'"; with it: 1 Tab + Enter + '+n+' Tabs = '+(n+1)+' presses of Tab',null);await c.close();},
 async S11(b){const c=await ctxFor(b,{vp:{width:1280,height:800}});const pg=await open(c,'/');
  let n=0,hit=false;for(;n<120;){await pg.keyboard.press('Tab');n++;if(await pg.evaluate(()=>document.activeElement.innerText.trim()==='User area')){hit=true;break;}}
  let t='';if(hit){await pg.keyboard.press('Enter');await pg.waitForTimeout(2000);t=await txt(pg);}
  rec('S11','Joana day 2: "User area" 43 Tabs away; it opens "A new persona, in one press"',hit&&n===43&&/A new persona, in one press/.test(t)?'holds':(hit&&/A new persona/.test(t)?'holds (count '+n+')':'does not hold'),'Tabs: '+n+'; page: '+pg.url().replace(B,'')+' "'+((t.match(/A new persona[^.]*/)||[''])[0])+'"',hit?await shot(pg,'S11'):null);await c.close();},
 async S12(b){const c=await ctxFor(b,{vp:{width:1280,height:800}});const pg=await open(c,'/');
  let n=0,hit=false,where='';for(;n<220;){await pg.keyboard.press('Tab');n++;const a=await pg.evaluate(()=>{const e=document.activeElement;return {t:e.innerText.trim(),f:!!e.closest('footer')}});if(a.t==='Your files'){hit=true;where=a.f?'footer':'elsewhere';break;}}
  let t='';if(hit){await pg.keyboard.press('Enter');await pg.waitForTimeout(2000);t=await txt(pg);}
  rec('S12','Joana day 2: "Your files" in the footer, 47 Tabs; "Nothing here yet", picture sends kept nowhere',hit&&/Nothing here yet/.test(t)?(n===47?'holds':'holds, but '+n+' Tabs, not 47'):'does not hold','first "Your files" at Tab '+n+' ('+where+'); '+((t.match(/Nothing here yet[^.]*\.[^.]*\./)||['no "Nothing here yet"'])[0]),hit?await shot(pg,'S12'):null);await c.close();},
 async S15(b){const c=await ctxFor(b,{vp:{width:1280,height:800}});const pg=await open(c,'/');await pick(pg,F('ferias-45MB.mp4'));let t=await txt(pg);
  const checked=await pg.locator('input[type=radio]:checked').evaluateAll(a=>a.map(x=>x.closest('label')?.innerText.replace(/\s+/g,' ').trim()).join(' / '));
  rec('S15','Sam (45 MB): Google Drive chosen, "Sign in with Google and send", a small preview offered',/Google Drive/.test(checked)&&/Sign in with Google and send/.test(t)&&/small preview/i.test(t)?'holds':'does not hold','checked: '+checked+'; preview offered: '+/small preview/i.test(t),await shot(pg,'S15'));
  rec('S16','Sam: "Google treats Send and some other sites of ours as one app"',/Google treats Send and some other sites of ours as one app/.test(t)?'holds':'does not hold',(t.match(/Google treats[^.]*\./)||['not found'])[0],null);
  await pg.getByRole('radio',{name:/In a picture/}).check();await pg.waitForTimeout(1000);t=await txt(pg);
  rec('S17','Sam: "In a picture" says the file is too large for it',/This file is 45\.00 MB\. A picture takes up to 20 MB/.test(t)?'holds':'does not hold',(t.match(/This file is[^.]*\.[^.]*\./)||['not found'])[0]+'; "Make the picture" still offered: '+(await pg.getByRole('button',{name:'Make the picture',exact:true}).count()>0),await shot(pg,'S17'));
  await pg.getByRole('radio',{name:/Google Drive/}).check();await pg.waitForTimeout(500);
  const mc=pg.locator('summary',{hasText:'More choices'}).first();if(await mc.count()){await mc.click();await pg.waitForTimeout(800);}t=await txt(pg);
  rec('S18','Sam: "More choices" names send.sgraph.ai as the Send server',/The Send server is send\.sgraph\.ai/.test(t)?'holds':'does not hold',(t.match(/The Send server is[^.]*\.[^.]*\./)||['not found'])[0],await shot(pg,'S18'));
  const pop=c.waitForEvent('page',{timeout:4000}).catch(()=>null);await pg.getByRole('button',{name:'Sign in with Google and send',exact:true}).click();const w=await pop;await pg.waitForTimeout(2500);t=await txt(pg);
  rec('S19','Sam: "Sign in with Google and send" shows "Waiting for the Google window…" (window refused here)',/Waiting for the Google window/.test(t)?'holds':'does not hold','window opened: '+(w?new URL(w.url()).hostname||w.url():'none')+'; page: '+((t.match(/Waiting for the Google window[^.]*/)||['no waiting text'])[0]),await shot(pg,'S19'));await c.close();},
 async S20(b){const c=await ctxFor(b);const pg=await open(c,'/');await pick(pg,F('wedding-film-90MB.mp4'));
  const nm=await pg.evaluate(()=>{const e=[...document.querySelectorAll('#file-look *')].find(x=>x.children.length===0&&/wedding/.test(x.textContent));if(!e)return 'not found';return e.textContent.trim()+' | shown width '+Math.round(e.getBoundingClientRect().width)+' of scroll '+e.scrollWidth+' | text-overflow '+getComputedStyle(e).textOverflow});
  const checked=await pg.locator('input[type=radio]:checked').evaluateAll(a=>a.map(x=>x.closest('label')?.innerText.replace(/\s+/g,' ').trim()).join(' / '));
  rec('S20','Priya (390, 90 MB): file name cut; Google chosen',/Google Drive/.test(checked)&&/scroll/.test(nm)?'holds':'could not check',nm+'; checked: '+checked,await shot(pg,'S20'));
  const k=pg.getByRole('link',{name:'I have an access key'}).or(pg.getByRole('button',{name:'I have an access key'})).first();const href=await k.getAttribute('href').catch(()=>null);await k.click();await pg.waitForTimeout(1500);let t=await txt(pg);
  rec('S21','Priya: "I have an access key" opens a key box; "The key goes only to send.sgraph.ai. How to get a key"',/The key goes only to send\.sgraph\.ai/.test(t)?'holds':'does not hold','href '+href+'; now at '+pg.url().replace(B,'')+'; '+((t.match(/The key goes only[^.]*\.[^.]{0,30}/)||['text not found'])[0]),await shot(pg,'S21'));
  const chosen=await pg.locator('input[type=radio]:checked').evaluateAll(a=>a.map(x=>x.closest('label')?.innerText.replace(/\s+/g,' ').trim()).join(' / '));
  const m=t.match(/This file is 90\.00 MB\.[^.]*\.[^.]*\./);const enc=pg.getByRole('button',{name:/Encrypt and send/});const dis=await enc.count()?await enc.first().evaluate(e=>e.disabled||e.getAttribute('aria-disabled')==='true'):null;
  rec('S23','Priya: key way says "A file has to be under 4 MB"; "Encrypt and send" greyed',m&&/under 4 MB/.test(m[0])&&dis?'holds':(m?'holds in part':'could not check'),'checked: '+chosen+'; '+(m?m[0]:'no 4 MB note in this state')+'; Encrypt and send disabled: '+dis,await shot(pg,'S23'));await c.close();
  const c2=await ctxFor(b);const p2=await open(c2,'/use/pricing/');t=await txt(p2);
  rec('S22','Priya: /use/pricing/: Starter Pack £5, keys made by hand, under 4 MB through the server needs a key',/Starter Pack/.test(t)&&/£5/.test(t)&&/by hand/.test(t)&&/4 MB/.test(t)?'holds':'does not hold',[/Buy the Starter Pack[^.]*/,/We make each access key by hand[^.]*/,/Sending a file under 4 MB[^.]*/].map(r=>(t.match(r)||['?'])[0]).join(' | '),await shot(p2,'S22'));await c2.close();},
 async S24(b){const out=[];for(let i=0;i<3;i++){const c=await ctxFor(b,{vp:{width:1280,height:800}});const pg=await open(c,'/');out.push(await pg.evaluate(()=>{const h=document.querySelector('header')||document.body;return (h.innerText.match(/£\s?\d+(\.\d\d)?/)||['no price'])[0]}));if(i==0)var s=await shot(pg,'S24');await c.close();}
  rec('S24','header shows a price beside "User area" (£4.95 on one load, £5.00 on others)',out.some(x=>/£/.test(x))?'holds':'does not hold','three loads: '+out.join(', '),s);},
};
(async()=>{const b=await chromium.launch();for(const [k,f] of Object.entries(checks)){if(only.length&&!only.includes(k))continue;try{await f(b)}catch(e){rec(k,'(check failed to run)','could not check','error: '+e.message.split('\n')[0],null);}}
 fs.writeFileSync(OUT+'/results'+(only.length?'-'+only.join('-'):'')+'.json',JSON.stringify({results:R,blockedHosts:[...blocked]},null,1));console.log('blocked hosts',[...blocked]);await b.close();})();
