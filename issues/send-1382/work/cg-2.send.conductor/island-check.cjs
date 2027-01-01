// Node 24, no dependencies for the simulated journeys.
const assert=require('node:assert/strict')
const path=require('node:path').join(__dirname,'island.html')
const html=require('node:fs').readFileSync(path,'utf8')
const code=html.split('<script>')[1].split('</script>')[0]
assert(!/https?:|fetch\(|XMLHttpRequest|localStorage|sessionStorage|cookie|<form|type="file"/i.test(html))
function visit(pt,job=''){
 const loc={hash:job?'#'+job:'',search:pt?'?pt':''}
 const events={},fields={},status={},bar={}
 let markup,focus
 const app={set innerHTML(text){
  markup=text
  assert(!/undefined|NaN/.test(text))
  const ids=Array.from((bar.innerHTML+text).matchAll(/ id="([^"]+)"/g),m=>m[1])
  assert.equal(new Set(ids).size,ids.length)
  for(const key of Object.keys(fields))delete fields[key]
  for(const id of ids)fields[id]={focus(){focus=id},value:''}
  if(fields.caption){
   fields.caption.value=text.match(/id="caption"[^>]* value="([^"]*)"/)[1]
   fields.words.value=text.match(/<textarea[^>]*>([^<]*)/)[1]
   for(const id of ['colour','zoom'])if(fields[id]){
    const options=text.split('id="'+id+'">')[1].split('</select>')[0]
    fields[id].value=options.match(/value="([^"]+)" selected/)?.[1]||options.match(/value="([^"]+)"/)[1]
   }
  }
 }}
 const doc={documentElement:{},getElementById:id=>({app,status,bar})[id]||fields[id],addEventListener(k,f){events[k]=f}}
 const win={addEventListener:doc.addEventListener}
 const hist={replaceState(a,b,hash){loc.hash=hash}}
 const api=new Function('document','window','location','history',code+
  ';return {get v(){return currentV()},get all(){return historyList},get balance(){return left},keys,local,art,start}')(doc,win,loc,hist)
 assert.equal(doc.documentElement.lang,pt?'pt-PT':'en-GB')
 function blocked(id){
  const tag=(bar.innerHTML+markup).match(new RegExp('<button id="'+id+'"[^>]*>'))?.[0]
  assert(tag,id)
  return tag.includes('disabled')
 }
 function tap(id){
  assert(!blocked(id),id)
  const before=loc.hash
  events.click({target:{closest:()=>({id})}})
  if(['home','resume'].includes(id)&&before!==loc.hash)events.hashchange()
 }
 function send(){
  const v=api.v
  tap('send')
  assert.equal(focus,'heading')
  assert.equal(markup.split('<svg').length,2)
  assert(markup.includes(api.art(v)))
  assert(!fields.words)
  assert(!markup.includes('DO NOT INCLUDE THIS IN THE RESULT'))
  assert(markup.includes('island-'+v.j+'-V'+(api.all.indexOf(v)+1)+'.'))
  events.keydown({key:'Escape'})
  assert.equal(focus,'send')
  tap('send');tap('finish')
  assert.equal(api.v,v)
  assert(status.textContent.includes(pt?'Nada enviado':'Nothing sent'))
 }
 return {api,fields,tap,blocked,send,get page(){return markup},get focus(){return focus}}
}
for(const pt of [false,true]){
 const gallery=visit(pt)
 assert.equal(gallery.api.keys.length,10)
 assert.equal((gallery.page.match(/<a href=/g)||[]).length,10)
 gallery.tap('free')
 for(const key of gallery.api.keys){
  assert.equal(gallery.page.includes('#'+key+'"'),gallery.api.local(key))
  const u=visit(pt,key)
  assert(u.fields.words.value)
  assert(u.fields.caption.value)
  assert.equal(u.api.v.j,key)
  assert.equal(Boolean(u.fields.quick),!u.api.local(key))
  u.send()
 }
 // 1. Frame the lighthouse. Keep the crop after trying two other formats.
 let u=visit(pt,'crop')
 u.tap('edit');assert.equal(u.focus,'caption')
 u.fields.caption.value='Porto';u.fields.zoom.value='1.45';u.tap('apply')
 const crop=u.api.v
 assert.equal(crop.zoom,1.45)
 u.tap('to-deck');u.tap('to-pdf')
 assert.equal(u.api.v.caption,'Porto')
 assert.equal(u.api.v.from,2)
 u.tap('pick1');u.tap('home');u.tap('resume')
 assert.equal(u.api.v,crop)
 assert.equal(u.api.balance,20);u.send()
 // 2. Compare four small proofs. Enlarge one and correct the name locally.
 u=visit(pt,'birthday')
 u.fields.caption.value='Lio';u.fields.words.value='DO NOT INCLUDE THIS IN THE RESULT';u.tap('four')
 assert.equal(u.api.balance,16)
 assert.equal(new Set(u.api.all.slice(1).map(u.api.art)).size,4)
 assert(u.blocked('send'));assert(u.blocked('to-pdf'))
 u.tap('v3');u.tap('large')
 assert.equal(u.api.v.colour,2)
 u.fields.change.value='Lia';u.tap('revise')
 assert.equal(u.api.v.caption,'Lia')
 assert.equal(u.api.all[5].caption,'Lio')
 assert.equal(u.api.balance,10);u.send()
 // 3. Preview the visitor guide with its own heading and markup characters.
 u=visit(pt,'pdf')
 u.fields.words.value='# Pier & sea\n- <boats>'
 u.tap('apply');assert(u.page.includes('Pier &amp; sea'));assert(!u.page.includes('<boats>'));u.send()
 // 4. Keep the bilingual letter on the device.
 u=visit(pt,'letter')
 u.fields.change.value=pt?'azul':'blue';u.tap('revise')
 assert(u.page.includes('Dear friends,')&&u.page.includes('Caros amigos,'))
 assert.equal(u.api.v.colour,1);assert.equal(u.api.balance,20);u.send()
 // 5. Try a voice example as a letter, then return to its first version.
 u=visit(pt,'voice')
 u.tap('to-letter');assert.equal(u.api.v.j,'letter')
 u.tap('pick0');assert.equal(u.api.v.j,'voice');u.send()
 // 6. Compare costs, run out of budget and keep editing locally.
 u=visit(pt,'chart')
 u.tap('careful');u.tap('quick');u.tap('quick')
 assert.equal(u.api.balance,3)
 assert(u.blocked('quick')&&u.blocked('careful'))
 u.tap('apply');assert.equal(u.api.balance,3);u.send()
 // Do not offer an enlargement over the limit.
 u=visit(pt,'poster')
 u.tap('quick');u.tap('careful');u.tap('four')
 assert(u.blocked('large'));assert.equal(u.api.balance,3)
 u.tap('pick0');u.send()
 console.log(pt?'PT':'EN','10 starts, six scripted journeys and the enlargement limit passed')
}
if(process.argv.includes('--art'))for(const key of visit(false).api.keys){
 const {api}=visit(false,key)
 console.log(api.art(api.v))
}

async function browserCheck(){
 const browser=await require('playwright').chromium.launch()
 try{
  for(const [width,height] of [[390,664],[1280,800]])for(const pt of [false,true]){
   const page=await browser.newPage({viewport:{width,height},offline:true})
   const url=require('node:url').pathToFileURL(path)
   if(pt)url.search='?pt'
   const fit=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   await page.goto(url.href)
   await fit()
   const first=await page.locator('a[href="#crop"]').boundingBox()
   assert(first.y+first.height<=height)
   for(const key of visit(pt).api.keys){
    await page.click('a[href="#'+key+'"]')
    await page.waitForSelector('#send')
    await fit()
    await page.click('#edit')
    assert.equal(await page.evaluate(()=>document.activeElement.id),'caption')
    await page.fill('#caption','Porto')
    await page.click('#apply')
    await page.click('#send')
    await page.waitForSelector('#finish')
    assert((await page.locator('.review').innerText()).includes('Porto'))
    await fit()
    await page.keyboard.press('Escape')
    assert.equal(await page.evaluate(()=>document.activeElement.id),'send')
    await page.click('#home')
    await page.waitForSelector('.grid')
   }
   await page.close()
  }
  console.log('All 40 browser routes passed')
 }finally{await browser.close()}
}
if(process.argv.includes('--browser'))browserCheck().catch(e=>{console.error(e);process.exitCode=1})
