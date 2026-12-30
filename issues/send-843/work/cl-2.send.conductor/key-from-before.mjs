/* The letters of a contact, before and after "Bring them in", and after "Sign out". REPO=<a built checkout of the site> node key-from-before.mjs
 * Everything in it is made up. It uses tests/browser.mjs of the checkout, and sends nothing. */
const R=process.env.REPO; const M=await import(R+'/tests/browser.mjs'); await M.start()
const T=()=>{try{localStorage.setItem('send.sgit.ai.first.test','1')}catch{}}
const a=await M.visitor(),b=await M.visitor(),P=a.page,Q=b.page; 
// Elsa makes a card with no persona: the test flag is off, as in a browser of before
await M.go(P,'/use-cases/write-to-each-other/'); await P.click('#letter-start'); await P.fill('#swap-first-name','Elsa'); await P.click('#swap-make'); await P.waitForSelector('#swap-picture img'); const card=(await M.saved(P,()=>P.click('#save-card'))).body
await M.toOpen(Q); await Q.setInputFiles('#open-picture',M.picture(card)); await Q.fill('#swap-my-name','Bo'); await Q.click('#swap-answer'); await Q.waitForSelector('#save-answer'); const ans=(await M.saved(Q,()=>Q.click('#save-answer'))).body
await M.toOpen(P); await P.setInputFiles('#open-picture',M.picture(ans)); await P.click('#swap-keep'); await P.waitForURL('**/send/')
const letter=async(t)=>{await M.go(Q,'/contacts/'); await Q.getByRole('button',{name:'Write a letter to Elsa'}).first().click(); await Q.fill('.letter-place textarea',t); await Q.getByRole('button',{name:'Make the letter'}).click(); const s=Q.locator('.letter-place').getByRole('button',{name:'Save the picture'}); await s.waitFor(); return (await M.saved(Q,()=>s.click())).body}
const L1=await letter('first, before anything'); const keys=()=>P.evaluate(async()=>{await(await import('/assets/app/api.js')).loadApi();const K=await import('/assets/app/keystore.js');return [(await K.myKeys.list()).map(k=>[k.fingerprint.slice(0,16),k.name,(k.card||'').slice(-12)]),(await K.contacts.list()).map(c=>c.name)]})
const open=async(n,png)=>{await M.toOpen(P);await P.setInputFiles('#open-picture',M.picture(png));await P.waitForFunction(()=>/letter|Letter/.test(document.querySelector('#open-box').innerText)&&!/Opening/.test(document.querySelector('#open-box').innerText));await P.waitForTimeout(900);console.log(n,'->',(await P.locator('#open-box').innerText()).replace(/\n+/g,' / ').slice(0,230))}
console.log(JSON.stringify(await keys())); await open('before',L1)
await a.context.addInitScript(T); await M.go(P,'/login/'); await P.waitForTimeout(1500); console.log((await P.locator('main').innerText()).replace(/\n+/g,' / ').slice(0,500))
await P.getByRole('button',{name:/Bring them in/}).first().click(); await P.waitForTimeout(2500); console.log((await P.locator('main').innerText()).replace(/\n+/g,' / ').slice(0,400)); console.log(JSON.stringify(await keys())); await open('brought in',L1); await M.go(P,'/keys/'); await P.waitForTimeout(1500); console.log('after /keys/',JSON.stringify(await keys())); await open('after looking at Keys',L1)
const L2=await letter('second, Bo writes with the card that he has'); await open('a new letter of Bo',L2)

console.log('old store:',JSON.stringify(await P.evaluate(async()=>{const o=await new Promise(r=>{const q=indexedDB.open('send.sgit.ai.keys');q.onsuccess=()=>r(q.result)});const out={};for(const n of o.objectStoreNames){out[n]=await new Promise(r=>{const q=o.transaction(n).objectStore(n).getAll();q.onsuccess=()=>r(q.result.map(x=>[x.fingerprint?.slice(0,16),x.name]))})}return out})))
await M.go(P,'/login/'); await P.waitForTimeout(1200); await P.click('#sign-out'); await P.waitForTimeout(1500); await open('without the persona, first',L1); await open('without the persona, second',L2); console.log(JSON.stringify(await keys()))
await M.end(); process.exit(0)
