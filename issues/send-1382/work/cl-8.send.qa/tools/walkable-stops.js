// Independent checks of cl-8.send.synthetic's stops on the designer's walkable page (#1382).
const {chromium}=require('playwright');const fs=require('fs');const DIR=process.argv[2];const OUT=DIR+'/stops';fs.mkdirSync(OUT,{recursive:true});
const B='http://127.0.0.1:8856/';const R=[];let outside=[];
async function ctxFor(b,vp={width:1280,height:800},dsf=1){const c=await b.newContext({viewport:vp,deviceScaleFactor:dsf,acceptDownloads:true});
 await c.route('**/*',r=>{const u=new URL(r.request().url());if(u.hostname==='127.0.0.1')return r.continue();outside.push(u.href);return r.abort();});return c;}
const txt=async l=>(await l.innerText()).replace(/\s+/g,' ');
const act=pg=>pg.evaluate(()=>{const a=document.activeElement;return a.tagName+(a.id?'#'+a.id:'')+' "'+(a.innerText||'').trim().replace(/\s+/g,' ').slice(0,40)+'"'});
const screens=(l)=>l.evaluate(e=>Math.round((e.getBoundingClientRect().top+scrollY)/innerHeight*100)/100);
async function shot(pg,id){const f=id+'.png';await pg.screenshot({path:OUT+'/'+f});return f;}
function rec(id,claim,verdict,ev,s){R.push({id,claim,verdict,evidence:ev,shot:s||null});console.log(id,'|',verdict,'|',ev);}
async function tabTo(pg,l,max=80){const h=await l.elementHandle();for(let i=1;i<=max;i++){await pg.keyboard.press('Tab');if(await pg.evaluate(t=>document.activeElement===t||t.contains(document.activeElement),h))return i;}return -1;}
const checks={
 async ines(b){const c=await ctxFor(b,{width:390,height:844});const pg=await c.newPage();await pg.goto(B+'?lang=pt',{waitUntil:'networkidle'});
  const lang=await pg.evaluate(()=>document.documentElement.lang);const t0=await txt(pg.locator('body'));
  rec('I1','Inês ?lang=pt: lang pt-PT; "Sem sessão. O que está primeiro funciona sem ela."; "Feliz aniversário Mila", "Grátis, sem conta", "Fazer um assim"',lang==='pt-PT'&&/Sem sessão\. O que está primeiro funciona sem ela\./.test(t0)&&/Feliz aniversário Mila/.test(t0)&&/Fazer um assim/.test(t0)?'holds':'does not hold','lang '+lang);
  await pg.locator('main button:visible').nth(3).click();await pg.waitForTimeout(400);let t=await txt(pg.locator('main'));
  rec('I2','Inês: "O nome", Rosa, Azul, Verde, Balões, Um jardim; "A página escreve o nome ela própria, por isso está sempre bem escrito"',['O nome','Rosa','Azul','Verde','Balões','Um jardim','A página escreve o nome ela própria, por isso está sempre bem escrito'].every(w=>t.includes(w))?'holds':'does not hold','all seven found: '+['O nome','Rosa','Azul','Verde','Balões','Um jardim','A página escreve o nome ela própria'].map(w=>w+'='+t.includes(w)).filter(x=>x.endsWith('false')).join(',')||'yes');
  await pg.getByRole('textbox',{name:'O nome'}).fill('Joana');await pg.getByRole('radio',{name:'Verde'}).check();await pg.waitForTimeout(300);
  const img=await pg.locator('main img, main [role=img]').first().getAttribute('aria-label').catch(()=>null)||await pg.locator('main img').first().getAttribute('alt').catch(()=>null);t=await txt(pg.locator('main'));
  rec('I3','Inês: the card changes as she types: "Feliz aniversário Joana"',/Feliz aniversário Joana/.test(t)?'holds':'does not hold','picture name: '+img);
  await pg.getByRole('button',{name:'Enviar a alguém'}).click();await pg.waitForTimeout(400);const d=await txt(pg.locator('dialog[open]'));
  rec('I4','Inês: send window: "Vai este ficheiro: birthday-Joana.png"; "O SGit Send abre num novo separador"; "A tua chave fica aqui, neste endereço" (doubts)',/birthday-Joana\.png/.test(d)&&/novo separador/.test(d)&&/A tua chave fica aqui, neste endereço/.test(d)?'holds':'does not hold',d.slice(0,220),await shot(pg,'I4'));await c.close();},
 async marta(b){const c=await ctxFor(b,{width:195,height:422},2);const pg=await c.newPage();await pg.goto(B,{waitUntil:'networkidle'});
  const sPhoto=await screens(pg.getByRole('button',{name:'A photo',exact:true}));const sTile=await screens(pg.getByRole('button',{name:/^A photo: crop it/}));
  rec('M1','Marta (200%): the crop tile 2.2 screens down; "Bring your own: A photo" 1.3',Math.abs(sTile-2.2)<=0.2&&Math.abs(sPhoto-1.3)<=0.2?'holds':'holds in part','tile '+sTile+', A photo '+sPhoto+' screens');
  const fc=pg.waitForEvent('filechooser');await pg.getByRole('button',{name:'A photo',exact:true}).click();await (await fc).setFiles(DIR+'/made-up-photo.jpg');await pg.waitForTimeout(800);
  const h1=await pg.locator('h1').first().innerText();const checked=await pg.locator('input[type=radio]:checked').evaluateAll(a=>a.map(x=>(x.closest('label')?.innerText||x.value).trim().replace(/\s+/g,' ')));
  rec('M2','Marta: her photo goes straight to "A photo: crop it, cover a face, smaller", Square and Smaller chosen, a face cover "On the left" already on (doubts)',/crop it/.test(h1)&&checked.some(x=>/Square/.test(x))&&checked.some(x=>/Smaller/.test(x))&&checked.some(x=>/left/i.test(x))?'holds':'does not hold','h1 "'+h1+'"; checked: '+checked.join(' / '),await shot(pg,'M2'));
  const mid=pg.getByRole('radio',{name:/middle/i});if(await mid.count())await mid.first().check();await pg.waitForTimeout(500);
  const res=pg.locator('main canvas, main img').last();const rs=await screens(res);const rw=await res.evaluate(e=>Math.round(e.getBoundingClientRect().width));const an=await res.evaluate(e=>e.getAttribute('aria-label')||e.getAttribute('alt')||e.getAttribute('role')||'(none)');
  const send=pg.getByRole('button',{name:'Send it to somebody'});const fixed=await send.evaluate(e=>{let p=e;while(p){const s=getComputedStyle(p).position;if(s==='fixed'||s==='sticky')return s;p=p.parentElement}return 'no'});
  rec('M3','Marta: the result 3.6 screens down, 133 px wide; "Send it to somebody" fixed at the foot; (message: the result canvas has no accessible name)',Math.abs(rs-3.6)<=0.3&&fixed!=='no'?'holds':'holds in part','result '+rs+' screens, '+rw+' px wide, tag '+await res.evaluate(e=>e.tagName)+', name '+an+'; send bar position: '+fixed);
  await send.click();await pg.waitForTimeout(400);const dl=pg.locator('dialog[open]');const g=await dl.evaluate(e=>{const r=e.getBoundingClientRect();return {top:Math.round(r.top),h:Math.round(r.height),vh:innerHeight,scrollH:e.scrollHeight,clientH:e.clientHeight}});
  rec('M4','Marta: the send window is taller than the screen, its first lines above the top, scrolled inside (doubts)',g.top<0||g.scrollH>g.clientH+2||g.h>g.vh?'holds':'does not hold',JSON.stringify(g),await shot(pg,'M4'));await c.close();},
 async dara(b){const c=await ctxFor(b);const pg=await c.newPage();await pg.goto(B,{waitUntil:'networkidle'});
  const a=await tabTo(pg,pg.getByRole('button',{name:'A text',exact:true}));await pg.evaluate(()=>document.activeElement.blur());await pg.goto(B,{waitUntil:'networkidle'});
  const t=await tabTo(pg,pg.getByRole('button',{name:/^Your text as a clean PDF/}));await pg.keyboard.press('Enter');await pg.waitForTimeout(400);const f=await act(pg);
  rec('D1','Dara (keyboard): 4 Tabs to "A text", 8 to "Your text as a clean PDF"; Enter moves focus to the heading',a===4&&t===8&&/^H1/.test(f)?'holds':'holds in part',a+' and '+t+' Tabs; focus after Enter: '+f);
  const own=pg.getByRole('button',{name:/Use my own text file/});const n=await tabTo(pg,own);const fc=pg.waitForEvent('filechooser',{timeout:4000}).catch(()=>null);await pg.keyboard.press('Enter');const ch=await fc;
  fs.writeFileSync(DIR+'/made-up-plan.md','# Plan for the bake sale\n\n- Saturday 9 to 1\n- Four tables\n- Cakes from six people\n');if(ch)await ch.setFiles(DIR+'/made-up-plan.md');await pg.waitForTimeout(700);const m=await txt(pg.locator('main'));
  rec('D2','Dara: "Use my own text file" (1 Tab), Enter opens the chooser; her plan shows as an A4 page',n===1&&ch&&/bake sale/i.test(m)?'holds':(ch&&/bake sale/i.test(m)?'holds in part':'does not hold'),n+' Tab; chooser: '+!!ch+'; her text shown: '+/bake sale/i.test(m));
  const btns=(await pg.locator('main button:visible, main a:visible').allInnerTexts()).map(x=>x.replace(/\s+/g,' ').trim());
  rec('D3','Dara: no "Save the PDF": only "Make it into: A deck, Another language" and "Send it to somebody" (doubts)',!btns.some(x=>/save|download|guardar/i.test(x))?'holds':'does not hold','controls: '+btns.join(' | '),await shot(pg,'D3'));
  const s=pg.getByRole('button',{name:'Send it to somebody'});const k=await tabTo(pg,s);await pg.keyboard.press('Enter');await pg.waitForTimeout(400);const inD=await act(pg);await pg.keyboard.press('Escape');await pg.waitForTimeout(300);const back=await act(pg);
  rec('D4','Dara: "Send it to somebody" 4 Tabs, Enter: focus in the window ("Open SGit Send"); Escape closes it and brings focus back',k===4&&/Open SGit Send/.test(inD)&&/send/i.test(back)?'holds':'holds in part',k+' Tabs; in the window: '+inD+'; after Escape: '+back);await c.close();},
 async ben(b){const c=await ctxFor(b);const pg=await c.newPage();await pg.goto(B,{waitUntil:'networkidle'});await pg.locator('main button:visible').nth(7).click();await pg.waitForTimeout(400);
  let t=await txt(pg.locator('main'));rec('B1','Ben: "When you press, your words go to OpenRouter and to the company of the way you choose"; "Quick · about 1 cent · about 5 s"',/When you press, your words go to OpenRouter and to the company of the way you choose/.test(t)&&/Quick · about 1 cent · about 5 s/.test(t)?'holds':'does not hold','both found: '+(/company of the way you choose/.test(t)&&/Quick · about 1 cent · about 5 s/.test(t)));
  const lt=pg.getByRole('textbox').first();await lt.fill('Dear Mr Silva, thank you for your order of six chairs. They will arrive on Friday.');
  const pt=pg.getByRole('radio',{name:/Português/});if(await pt.count())await pt.first().check();else{const b2=pg.locator('main').getByRole('button',{name:'Português'});if(await b2.count())await b2.click();}
  await pg.getByRole('button',{name:/^Make it ·/}).click();await pg.waitForTimeout(400);const d=await txt(pg.locator('dialog[open]'));
  rec('B2','Ben: "Before you pay. This one: about 1 cent ... a key that has a limit of $2 and ends after one day ... you are not asked again, unless a press costs more than is left"',/Before you pay/.test(d)&&/about 1 cent/.test(d)&&/\$2/.test(d)&&/one day/.test(d)&&/not asked again/.test(d)?'holds':'does not hold',d.slice(0,260),await shot(pg,'B2'));
  await pg.locator('dialog[open] button:visible').first().click();await pg.waitForTimeout(6500);t=await txt(pg.locator('main'));
  rec('B3','Ben: his letter, beside it the example "Caro Sr. Silva"; "In this drawing the translation is a fixed example; it does not follow your words"; "$1.99 of $2.00 left"',/Caro Sr\. Silva/.test(t)&&/fixed example; it does not follow your words/.test(t)&&/\$1\.99 of \$2\.00 left/.test(t)?'holds':'does not hold','Caro Sr. Silva: '+/Caro Sr\. Silva/.test(t)+'; fixed-example line: '+/fixed example/.test(t)+'; '+(t.match(/\$[\d.]+ of \$2\.00 left/)||['no limit line'])[0]+'; his letter shown: '+/six chairs/.test(t),await shot(pg,'B3'));await c.close();},
 async kofi(b){const c=await ctxFor(b);const pg=await c.newPage();await pg.goto(B,{waitUntil:'networkidle'});await pg.locator('main button:visible').nth(6).click();await pg.waitForTimeout(400);
  await pg.getByRole('textbox').first().fill('Bake sale, 6 March\nWe raised £410\nTwenty cakes sold out\nThe stall needs a roof\nNext time: two tills\nThank you all');
  await pg.getByRole('button',{name:/^Make it ·/}).click();await pg.waitForTimeout(300);await pg.locator('dialog[open] button:visible').first().click();await pg.waitForTimeout(8000);
  const t=await txt(pg.locator('main'));const p1=(t.match(/What you get[^]*?Page 2/)||[''])[0].slice(0,160);
  rec('K1','Kofi: six pages from his notes; page 1 still "Garden club" from the example (doubts)',/Garden club/.test(t)&&/Twenty cakes sold out/.test(t)?'holds':'does not hold','"Garden club" still on: '+/Garden club/.test(t)+'; his lines in: '+/Twenty cakes sold out/.test(t)+'; pages: '+((t.match(/Page \d/g)||[]).length+1),await shot(pg,'K1'));
  const pdf=pg.getByRole('button',{name:/A PDF/});if(!await pdf.count()){rec('K2','Kofi: "A PDF · free" gives one A4 page','could not check','no "A PDF" control');await c.close();return;}
  await pdf.first().click();await pg.waitForTimeout(800);const v=await txt(pg.locator('main'));const pages=await pg.evaluate(()=>document.querySelectorAll('main .a4, main [class*=page], main article').length);
  rec('K2','Kofi: "A PDF · free" shows his notes as one A4 page, not six (stops)',/A4|PDF/.test(v)&&!/Page 2/.test(v)?'holds':'does not hold','"Page 2" in the PDF view: '+/Page 2/.test(v)+'; h1 "'+await pg.locator('h1').first().innerText()+'"',await shot(pg,'K2'));await c.close();},
 async agent(b){const c=await ctxFor(b);const pg=await c.newPage();await pg.goto(B,{waitUntil:'networkidle'});
  const fc=pg.waitForEvent('filechooser');await pg.getByRole('button',{name:'A voice note',exact:true}).click();await (await fc).setFiles(DIR+'/made-up-voice-note.wav');await pg.waitForTimeout(800);
  const names=['Points','All the text','A letter'].map(n=>n);const have=[];for(const n of names)have.push(n+':'+(await pg.getByRole('radio',{name:n,exact:true}).count()));
  const q=await pg.getByRole('radio',{name:/^Quick · about 2 cents · about 30 s made-up model Q-2/}).count();
  rec('AG1','agent: radios "Points", "All the text", "A letter"; "Quick · about 2 cents · about 30 s made-up model Q-2"; the window is a dialog',have.every(x=>x.endsWith(':1'))&&q===1?'holds':'holds in part',have.join(', ')+'; Quick radio: '+q);
  await pg.getByRole('radio',{name:'A letter',exact:true}).check();await pg.getByRole('button',{name:/^Make it ·/}).click();await pg.waitForTimeout(300);
  const role=await pg.locator('dialog[open]').evaluate(e=>e.tagName+(e.getAttribute('role')?' role='+e.getAttribute('role'):''));await pg.locator('dialog[open] button:visible').first().click();await pg.waitForTimeout(9000);
  const t=await txt(pg.locator('main'));const res=(t.match(/What you get[^]{0,260}/)||[''])[0];
  rec('AG2','agent: "A letter" chosen, points come back, not a letter; "Made up: these points are not from your recording" (doubts)',/Made up: these points are not from your recording/.test(t)&&!/Dear /.test(res)?'holds':'does not hold','window '+role+'; result: '+res.slice(0,200),await shot(pg,'AG2'));await c.close();},
};
(async()=>{const b=await chromium.launch();for(const [k,f] of Object.entries(checks)){try{await f(b)}catch(e){rec(k,'(check failed to run)','could not check','error: '+e.message.split('\n')[0]);}}
 fs.writeFileSync(OUT+'/results.json',JSON.stringify({R,outside},null,1));console.log('requests to other hosts:',outside.length);await b.close();})();
