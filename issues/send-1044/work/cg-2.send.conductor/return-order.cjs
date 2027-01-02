// Node 24, only the offline drawing from #1419. No actual printing.
const assert=require('node:assert/strict')
const html=require('node:fs').readFileSync(process.argv[2],'utf8').replace(/\r\n/g,'\n')
assert.equal(require('node:crypto').createHash('sha256').update(html).digest('hex'),
 '42588af69c65a4dda9fb87870a05ccefafe38e5dfffe7ceafebe10520933956b','Expected index.html at ed4b9978')
const code=html.split('<script>')[1].split('</script>')[0]
const trial=code.replace('if(target){target.tabIndex=-1;target.focus()}',
 "if(target){if(target.tagName==='H1')target.tabIndex=-1;target.focus()}")
 .replace('window.print();return', "app.querySelector('[data-k=\"print\"]').focus();window.print();return")
function session(source){
 let click,controls,buttons,heading,active,markup,printCalls=0
 function item(key,tagName,tabIndex){
  return {key,tagName,tabIndex,focus(){active=this}}
 }
 const app={
  set innerHTML(s){
   // paint replaces every old control and its focus.
   active=null
   markup=s
   buttons=new Map()
   controls=[]
   heading=item('heading','H1',-1)
   for(const m of s.matchAll(/<(button|input)\b([^>]*)>/g)){
    const [tag,kind,attrs]=m
    const key=attrs.match(/(?:data-k|id)="([^"]+)"/)?.[1]
    assert(key)
    const el=item(key,kind.toUpperCase(),0)
    el.value=attrs.match(/value="([^"]*)"/)?.[1]
    el.disabled=tag.includes('disabled')
    if(kind==='button')buttons.set(key,el)
    controls.push(el)
   }
  },
  querySelector(q){
   if(q==='h1')return heading
   return buttons.get(q.match(/data-k="([^"]+)"/)[1])
  }
 }
 const doc={documentElement:{},getElementById:id=>id==='app'?app:controls.find(e=>e.key===id),
  addEventListener(name,f){if(name==='click')click=f}}
 new Function('document','window',source)(doc,{print(){printCalls++}})
 return {
  tap(key){
   const el=buttons.get(key)
   assert(el&&!el.disabled,key)
   el.focus()
   click({target:{closest:()=>({dataset:{k:key}})}})
  },
  get active(){return active?.key},
  get order(){return controls.filter(e=>!e.disabled&&e.tabIndex>=0).map(e=>e.key)},
  get content(){return markup},
  get printCalls(){return printCalls}
 }
}
const selectors=k=>'[data-k="'+k+'"]'
function check(source,fixed){
 let reached=0,inOrder=0,printReady=0
 for(const pt of [false,true])for(let i=0;i<10;i++){
  const ui=session(source)
  if(pt)ui.tap('pt')
  ui.tap('job'+i)
  ui.tap('make0')
  const before=ui.content
  if(i===1){
   ui.tap('print')
   assert.equal(ui.printCalls,1)
   if(ui.active==='print')printReady++
   assert.equal(ui.content,before)
  }
  ui.tap('send')
  assert.equal(ui.active,'heading')
  ui.tap('back')
  assert.equal(ui.content,before)
  assert.equal(ui.active,'send')
  reached++
  if(ui.order.includes('send'))inOrder++
  assert.equal(ui.order.includes('send'),fixed)
  assert(ui.order.indexOf('update')>=0)
 }
 assert.equal(printReady,fixed?2:0)
 console.log(fixed?'Trial':'Original',reached,'Send focus requests,',inOrder,'in sequential order,',printReady,'Print focus requests')
}
check(code,false)
check(trial,true)

async function browser(){
 const b=await require('playwright').chromium.launch()
 try{
  for(const width of [390,1280])for(const pt of [false,true]){
   const page=await b.newPage({offline:true,viewport:{width,height:800}})
   await page.setContent(html.replace(code,()=>trial))
   await page.evaluate(()=>{window.print=()=>{window.printStubCalled=true}})
   const tap=k=>page.click(selectors(k))
   const active=()=>page.evaluate(()=>document.activeElement.dataset.k)
   if(pt)await tap('pt')
   await tap('job1');await tap('make0');await tap('print')
   assert(await page.evaluate(()=>window.printStubCalled))
   assert.equal(await active(),'print')
   await tap('send');await tap('back')
   assert.equal(await active(),'send')
   await page.keyboard.press('Shift+Tab')
   assert.notEqual(await active(),'send')
   await page.keyboard.press('Tab')
   assert.equal(await active(),'send')
   await page.close()
  }
  console.log('Four Chromium focus routes passed with printing stubbed')
 }finally{await b.close()}
}
if(process.argv.includes('--browser'))browser().catch(e=>{console.error(e);process.exitCode=1})
