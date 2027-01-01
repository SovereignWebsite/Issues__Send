const fs=require('node:fs')
const vm=require('node:vm')
const assert=require('node:assert/strict')
const html=fs.readFileSync(__dirname+'/print-choice.html','utf8')
assert.doesNotMatch(html,/href=|src=|\bfetch\(|localStorage|sessionStorage|XMLHttpRequest/)
const js=html.split('<script>')[1].split('</script>')[0]
for(const lang of ['en','pt']){
 const pt=lang==='pt'
 let focused,scroll,boxHeight=410
 const element=id=>({
  focus(opts){focused=id;if(id==='heading')assert.ok(opts.preventScroll)},
  getBoundingClientRect(){return {height:boxHeight}},
  scrollIntoView(opts){assert.equal(id,'preview');scroll=opts.block}
 })
 const app={querySelector(selector){
  const key=selector.match(/"([^"]+)"/)[1]
  assert.ok(app.innerHTML.includes('data-act="'+key+'"'))
  return element(key)
 }}
 const document={documentElement:{},getElementById(id){
  if(id==='app')return app
  if(app.innerHTML.includes('id="'+id+'"'))return element(id)
 }}
 const ctx=vm.createContext({document,window:{innerHeight:664},location:{search:'?lang='+lang},URLSearchParams})
 vm.runInContext(js,ctx)
 function click(key,next){
  assert.ok(app.innerHTML.includes('data-act="'+key+'"'),key)
  focused=null;scroll=null
  app.onclick({target:{closest:()=>({dataset:{act:key}})}})
  assert.equal(focused,next)
  assert.equal(scroll,next==='heading'?(boxHeight>664?'start':'nearest'):null)
  assert.equal(app.innerHTML.match(/class="file"/g).length,3)
  assert.equal((app.innerHTML.match(/aria-expanded="true"/g)||[]).length,next==='heading'||next==='lang'?1:0)
 }
 function description(){
  const markup=app.innerHTML
  const ids=markup.match(/<h2[^>]*aria-describedby="([^"]+)"/)?.[1]
  assert.ok(ids,'the focused heading needs a description')
  const parts=ids.split(' ').map(id=>{
   const tag='id="'+id+'"'
   assert.equal(markup.split(tag).length,2,'one target for '+id)
   return markup.split(tag)[1].split('>')[1].split('<')[0]
  })
  return parts.join(' ')
 }
 const start=app.innerHTML
 assert.doesNotMatch(start,/<svg|id="preview"/)
 click('recent','heading')
 const first=description()
 assert.equal(first,pt?'31 dez · 2.4 MB Uma vela amarela ao pôr do sol':'31 Dec · 2.4 MB A yellow sail at sunset')
 assert.match(app.innerHTML,pt?/amarela/:/yellow/)
 click('earlier','heading')
 const second=description()
 assert.equal(second,pt?'30 dez · 1.8 MB Uma vela vermelha à luz do dia':'30 Dec · 1.8 MB A red sail in daylight')
 assert.notEqual(first,second)
 assert.match(app.innerHTML,pt?/vermelha à luz/:/red sail in daylight/)
 assert.doesNotMatch(app.innerHTML,/amarela|yellow/)
 click('check','heading')
 assert.equal(description(),'harbour.jpg · '+second)
 assert.match(app.innerHTML,pt?/harbour.jpg · 30 dez · 1.8 MB/:/harbour.jpg · 30 Dec · 1.8 MB/)
 assert.doesNotMatch(app.innerHTML,/data-act="check"/)
 click('lang','lang')
 assert.equal(document.documentElement.lang,pt?'en-GB':'pt-PT')
 assert.match(description(),pt?/30 Dec · 1.8 MB A red sail/:/30 dez · 1.8 MB Uma vela vermelha/)
 assert.match(app.innerHTML,pt?/No link was made/:/Não foi criado nenhum link/)
 click('lang','lang')
 click('back','earlier')
 assert.equal(app.innerHTML,start)
 boxHeight=720
 click('ended','heading')
 assert.doesNotMatch(app.innerHTML,/<svg|data-act="check"/)
 assert.match(description(),pt?/29 dez · 1.6 MB Este link expirou/:/29 Dec · 1.6 MB This link has expired/)
 assert.match(app.innerHTML,pt?/indisponível/:/unavailable/)
 vm.runInContext("act('check');paint()",ctx)
 assert.doesNotMatch(app.innerHTML,/Picture chosen|Imagem escolhida/)
 let handled=false
 app.onkeydown({key:'Escape',preventDefault(){handled=true}})
 assert.ok(handled)
 assert.equal(focused,'ended')
 assert.equal(app.innerHTML,start)
 click('recent','heading')
 click('check','heading')
 click('earlier','heading')
 assert.match(app.innerHTML,/data-act="check"/)
 click('earlier','earlier')
 assert.equal(app.innerHTML,start)
 console.log(lang,'passed: distinct descriptions, swap, choice, translation, back, expired, Escape, replace and collapse')
}
