const fs=require('node:fs')
const vm=require('node:vm')
const assert=require('node:assert/strict')
const html=fs.readFileSync(__dirname+'/print-choice.html','utf8')
assert.doesNotMatch(html,/href=|src=|\bfetch\(|localStorage|sessionStorage|XMLHttpRequest/)
const js=html.split('<script>')[1].split('</script>')[0]
for(const lang of ['en','pt']){
 const pt=lang==='pt'
 let focused
 const element=id=>({focus(){focused=id}})
 const app={querySelector(selector){
  const key=selector.match(/"([^"]+)"/)[1]
  assert.ok(app.innerHTML.includes('data-act="'+key+'"'))
  return element(key)
 }}
 const document={documentElement:{},getElementById(id){
  if(id==='app')return app
  if(app.innerHTML.includes('id="'+id+'"'))return element(id)
 }}
 const ctx=vm.createContext({document,location:{search:'?lang='+lang},URLSearchParams})
 vm.runInContext(js,ctx)
 function click(key,next){
  assert.ok(app.innerHTML.includes('data-act="'+key+'"'),key)
  focused=null
  app.onclick({target:{closest:()=>({dataset:{act:key}})}})
  assert.equal(focused,next)
  assert.equal(app.innerHTML.match(/class="file"/g).length,3)
  assert.equal((app.innerHTML.match(/aria-expanded="true"/g)||[]).length,next==='heading'||next==='lang'?1:0)
 }
 const start=app.innerHTML
 assert.doesNotMatch(start,/<svg|id="preview"/)
 click('recent','heading')
 assert.match(app.innerHTML,pt?/amarela/:/yellow/)
 click('earlier','heading')
 assert.match(app.innerHTML,pt?/vermelha à luz/:/red sail in daylight/)
 assert.doesNotMatch(app.innerHTML,/amarela|yellow/)
 click('check','heading')
 assert.match(app.innerHTML,pt?/harbour.jpg · 30 dez · 1.8 MB/:/harbour.jpg · 30 Dec · 1.8 MB/)
 assert.doesNotMatch(app.innerHTML,/data-act="check"/)
 click('lang','lang')
 assert.equal(document.documentElement.lang,pt?'en-GB':'pt-PT')
 assert.match(app.innerHTML,pt?/No link was made/:/Não foi criado nenhum link/)
 click('lang','lang')
 click('back','earlier')
 assert.equal(app.innerHTML,start)
 click('ended','heading')
 assert.doesNotMatch(app.innerHTML,/<svg|data-act="check"/)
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
 console.log(lang,'passed: swap, choice, translation, back, expired, Escape, replace and collapse')
}
