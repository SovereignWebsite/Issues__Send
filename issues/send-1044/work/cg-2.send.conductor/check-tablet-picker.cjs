const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const html=fs.readFileSync(__dirname+'/tablet-picker.html','utf8')
assert.doesNotMatch(html,/<input|href=|src=|fetch\(|localStorage|sessionStorage|XMLHttpRequest|showOpenFilePicker/)
const js=html.split('<script>')[1].split('</script>')[0]
for(const lang of ['pt','en']){
 let focus
 const element=id=>({focus(){focus=id}})
 const has=key=>app.innerHTML.includes('data-do="'+key+'"')
 const app={querySelector(selector){
  const key=selector.split('"')[1]
  assert.ok(has(key),key)
  return element(key)
 }}
 const document={documentElement:{},getElementById(id){
  if(id==='app')return app
  if(app.innerHTML.includes('id="'+id+'"'))return element(id)
 }}
 const scope=vm.createContext({document,location:{search:lang==='en'?'?lang=en':''},URLSearchParams})
 vm.runInContext(js,scope)
 function tap(...keys){
  for(const key of keys){
   focus=null
   if(key==='Escape'){
    let prevented=false
    app.onkeydown({key,preventDefault(){prevented=true}})
    assert.ok(prevented)
   }else{
    assert.ok(has(key),key)
    app.onclick({target:{closest:()=>({dataset:{do:key}})}})
   }
   assert.ok(focus)
   assert.doesNotMatch(app.innerHTML,/undefined|NaN/)
  }
 }
 const start=app.innerHTML
 assert.equal(document.documentElement.lang,lang==='en'?'en-GB':'pt-PT')
 tap('choose','photos')
 assert.ok(!has('violet'))
 tap('amber')
 assert.ok(!has('finish'))
 tap('Escape')
 assert.equal(focus,'amber')
 tap('chat','Escape')
 assert.equal(focus,'chat')
 assert.equal(app.innerHTML,start)
 tap('chat','save')
 assert.equal(focus,'choose')
 const saved=app.innerHTML
 tap('choose','downloads','moon')
 assert.ok(!has('finish'))
 tap('again','places')
 assert.equal(focus,'downloads')
 tap('photos','cancel')
 assert.equal(focus,'choose')
 assert.equal(app.innerHTML,saved)
 tap('choose','Escape')
 assert.equal(app.innerHTML,saved)
 tap('choose','photos','amber','again','violet','lang')
 assert.ok(has('finish'))
 assert.equal(document.documentElement.lang,lang==='en'?'pt-PT':'en-GB')
 tap('lang','finish')
 assert.match(app.innerHTML,lang==='en'?/No file was opened or sent/:/Nenhum ficheiro foi aberto ou enviado/)
 tap('reset')
 assert.equal(app.innerHTML,start)
 tap('choose','photos','Escape','choose','cancel')
 assert.equal(app.innerHTML,start)
 console.log(lang,'passed: missing picture, cancel, Escape, wrong folder, two distractors, language, confirmation and reset')
}
