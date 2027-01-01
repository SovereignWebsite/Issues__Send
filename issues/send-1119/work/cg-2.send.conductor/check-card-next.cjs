// Node 24. Add --browser for the optional local Playwright check.
const assert=require('node:assert/strict')
const file=require('node:path').join(__dirname,'card-next.html')
const html=require('node:fs').readFileSync(file,'utf8')
assert(!/fetch\(|XMLHttpRequest|localStorage|sessionStorage|indexedDB|https?:|<input|<form/i.test(html))
const events={},status={}
let focus,greeting
const app={
 addEventListener(k,f){events[k]=f},
 set innerHTML(s){
  this.markup=s
  const ids=[...s.matchAll(/ id="(.*?)"/g)].map(m=>m[1])
  assert.equal(new Set(ids).size,ids.length)
  greeting={textContent:s.match(/<figcaption[^>]*>(.*?)<\/figcaption>/)?.[1]}
  focus=null
 }
}
function has(id){return app.markup.includes(' id="'+id+'"')}
const doc={
 documentElement:{},
 getElementById(id){
  if(id==='app')return app
  if(id==='status')return status
  assert(has(id),id)
  return id==='greeting'?greeting:{focus(){focus=id}}
 },
 addEventListener(k,f){events[k]=f}
}
new Function('document',html.split('<script>')[1].split('</script>')[0])(doc)
function tap(id,target=id){
 if(id==='Escape')events.keydown({key:id})
 else {
  assert(app.markup.includes('<button id="'+id+'"')||app.markup.includes('<button class="row" id="'+id+'"'),id)
  focus=id
  events.click({target:{closest:()=>({id})}})
 }
 assert.equal(focus,target)
 assert(!app.markup.includes('undefined'))
}
let paths=0
for(const pt of [false,true]){
 if(pt)tap('language')
 assert.equal(doc.documentElement.lang,pt?'pt-PT':'en-GB')
 const start=app.markup
 assert(!has('reply')&&!has('card')&&!has('original'))
 for(const [action,name] of [['original','Bay.jpg'],['card','Postcard.png'],['reply','Thanks.png']]){
  const row=action==='reply'?'received':'photo'
  for(const end of ['back','Escape','finish','switch']){
   tap(row)
   const open=app.markup
   assert.equal(has('reply'),row==='received')
   assert.equal(has('card'),row==='photo')
   assert.equal(has('original'),row==='photo')
   tap(action,'heading')
   assert(app.markup.includes('<p><b>'+name+'</b></p>'))
   assert.equal(has('swap'),action!=='original')
   assert.equal(app.markup.includes('class="art"'),action!=='reply')
   assert(!app.markup.includes(pt?'Quem me dera':'Wish you were here'))
   if(has('swap')){
    const first=greeting.textContent
    tap('swap')
    const second=greeting.textContent
    assert(first&&second&&first!==second)
    tap('language');assert.notEqual(greeting.textContent,second)
    tap('language');assert.equal(greeting.textContent,second)
   }else assert(!has('greeting'))
   if(end==='finish'){
    tap(end,row)
    assert(status.textContent.includes(pt?'Nada foi enviado':'Nothing sent'))
   }else if(end==='switch'){
    const other=row==='photo'?'received':'photo'
    tap(other)
    assert(!has('finish'))
    assert.equal(has('reply'),other==='received')
    tap(row);assert.equal(app.markup,open)
    tap(row)
   }else{
    tap(end,action)
    assert.equal(app.markup,open)
    tap('Escape',row)
   }
   assert.equal(app.markup,start)
   paths++
  }
 }
}
console.log(paths,'simulated exits passed in English and Portuguese')

async function browserCheck(){
 const browser=await require('playwright').chromium.launch()
 try{
  for(const [width,height] of [[320,568],[390,844],[1280,800]])for(const pt of [false,true]){
   const page=await browser.newPage({offline:true,viewport:{width,height},colorScheme:pt?'dark':'light'})
   await page.goto(require('node:url').pathToFileURL(file).href)
   const click=id=>page.click('#'+id)
   async function visible(id){
    assert.equal(await page.evaluate(()=>document.activeElement.id),id)
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    const b=await page.locator('#'+id).boundingBox()
    assert(b.y>=0&&b.y+b.height<=height,JSON.stringify({id,width,pt,b}))
   }
   if(pt)await click('language')
   for(const a of ['card','original','reply']){
    const row=a==='reply'?'received':'photo'
    await click(row);await click(a);await visible('heading')
    await page.keyboard.press('Escape');await visible(a)
    await page.keyboard.press('Enter')
    await click('finish');await visible(row)
   }
   await page.close()
  }
  console.log('Browser focus and width passed')
 }finally{await browser.close()}
}
if(process.argv.includes('--browser'))browserCheck().catch(e=>{console.error(e);process.exitCode=1})
