const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const html=fs.readFileSync(__dirname+'/text-preview.html','utf8')
assert.doesNotMatch(html,/href=|src=|fetch\(|type="file"|localStorage|sessionStorage|XMLHttpRequest|sendBeacon/)
for(const lang of ['en','pt']){
 const pt=lang==='pt'
 let focus,align,resize,scrolls=0
 const nodes={}
 const app={}
 const el=id=>{
  if(id==='app')return app
  if(!app.innerHTML.includes('id="'+id+'"')&&!nodes.paper?.innerHTML?.includes('id="'+id+'"'))return null
  return nodes[id]??={id,focus(){focus=id},scrollIntoView(opts){
    if(id==='status'){assert.equal(opts.block,'nearest');scrolls++}
    else align=opts.block
   },
   getBoundingClientRect(){return {top:id==='paper'?0:Number(id.slice(1))*30-(nodes.paper?.scrollTop||0)}},
   offsetHeight:id==='panel'?670:30,clientHeight:180,scrollTop:0}
 }
 const ctx=vm.createContext({document:{getElementById:el,documentElement:{}},URLSearchParams,TextEncoder,
  location:{search:'?lang='+lang},window:{innerHeight:568,addEventListener(event,fn){assert.equal(event,'resize');resize=fn}}})
 vm.runInContext(html.split('<script>')[1].split('</script>')[0],ctx)
 const click=id=>{assert(el(id),id);app.onclick({target:{closest:()=>el(id)}})}
 const input=value=>{el('find').value=value;app.oninput({target:el('find')})}
 function key(key,shiftKey=false){
  let handled=false
  app.onkeydown({key,target:el('find'),shiftKey,preventDefault(){handled=true}})
  assert(handled)
 }
 const status=()=>el('status').textContent
 const first=app.innerHTML
 click('row0')
 assert.equal(focus,'heading')
 assert.equal(align,'start')
 assert.match(app.innerHTML,/aria-describedby="details"/)
 assert.match(app.innerHTML,pt?/2 de janeiro/:/2 January/)
 const rain=pt?'CHOVER':'RAIN'
 el('find').focus()
 ctx.document.activeElement=el('find')
 ctx.window.innerHeight=360
 input(rain)
 assert.equal(scrolls,1)
 assert.equal(focus,'find')
 resize()
 assert.equal(scrolls,2)
 assert.match(status(),pt?/1 de 2 · Linha 18.*biblioteca/:/1 of 2 · Line 18.*library/)
 assert(el('paper').scrollTop>0)
 key('Enter')
 assert.equal(scrolls,3)
 assert.equal(focus,'find')
 assert.match(status(),pt?/Linha 21/:/Line 21/)
 key('Enter')
 assert.match(status(),/18/)
 key('Enter',true)
 assert.equal(scrolls,5)
 assert.equal(focus,'find')
 assert.match(status(),/21/)
 click('prev');assert.match(status(),/18/)
 click('next');assert.match(status(),/21/)
 input(pt?'relogio':'clock')
 assert.match(status(),/17/)
 assert(el('next').disabled)
 assert.match(el('paper').innerHTML,pt?/<mark>relógio<\/mark>/:/<mark>clock<\/mark>/)
 input('<nonexistent>')
 assert.match(status(),pt?/Nenhuma/:/No matching/)
 assert(!el('paper').innerHTML.includes('<nonexistent>'))
 click('clear');assert.equal(focus,'find');assert.equal(el('paper').scrollTop,0)
 input(rain);key('Escape');assert.equal(focus,'row0')
 assert.equal(app.innerHTML,first)
 click('row1');assert.equal(el('find').value,'')
 input(rain);assert.match(status(),pt?/ponte/:/bridge/)
 click('lang');assert.equal(el('find').value,'')
 assert.equal(focus,'lang')
 click('lang');click('close');assert.equal(focus,'row1')
 assert.equal(app.innerHTML,first)
 console.log(lang,'two notes, line navigation, accents, no match, clearing, language and return passed')
}
