const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const html=fs.readFileSync(__dirname+'/picture-contents.html','utf8')
assert.doesNotMatch(html,/fetch\(|href=|src=|download=|localStorage|sessionStorage|XMLHttpRequest|<input/)
for(const lang of ['en','pt']){
 const pt=lang==='pt',app={}
 let focused,scrolled
 const el=id=>{
  if(id==='app')return app
  assert(app.innerHTML.includes('id="'+id+'"'),id)
  return {id,offsetHeight:id==='panel'?640:48,
   focus(){focused=id},scrollIntoView({block}){scrolled=[id,block]}}
 }
 const document={documentElement:{},getElementById:el}
 vm.runInNewContext(html.split('<script>')[1].split('</script>')[0],
  {window:{innerHeight:568},document,location:{search:'?lang='+lang},URLSearchParams,TextEncoder})
 function tap(id){
  app.onclick({target:{closest:()=>el(id)}})
  assert.doesNotMatch(app.innerHTML,/undefined|NaN/)
 }
 function escape(expected=true){
  let handled=false
  app.onkeydown({key:'Escape',preventDefault(){handled=true}})
  assert.equal(handled,expected)
 }
 const start=app.innerHTML
 assert.match(start,pt?/3 ficheiros dentro/:/3 files inside/)
 assert.match(start,pt?/Só imagem/:/Picture only/)
 assert.doesNotMatch(start,/gate.txt|20:15|20h15/)
 tap('row1')
 assert.doesNotMatch(app.innerHTML,/id="item|20:15|20h15/)
 tap('back');assert.equal(focused,'row1')
 for(let i=0;i<3;i++)for(const method of ['button','escape']){
  tap('row0')
  assert.deepEqual(scrolled,['panel','start'])
  const cover=app.innerHTML
  assert.equal((cover.match(/class="item"/g)||[]).length,3)
  assert.doesNotMatch(cover,/20:15|20h15/)
  tap('item'+i)
  assert.equal(focused,'heading')
  assert.match(app.innerHTML,/aria-describedby="details"/)
  assert(app.innerHTML.includes((pt?'Ficheiro ':'File ')+(i+1)))
  if(i===0)assert.match(app.innerHTML,pt?/17h30/:/17:30/)
  if(i===1)assert.match(app.innerHTML,pt?/20h15/:/20:15/)
  if(i===2)assert.match(app.innerHTML,/class="warn"/)
  const child=app.innerHTML
  tap('lang');assert.equal(document.documentElement.lang,pt?'en-GB':'pt-PT')
  tap('lang');assert.equal(app.innerHTML,child)
  const goBack=()=>method==='button'?tap('back'):escape()
  goBack();assert.equal(focused,'item'+i)
  assert.deepEqual(scrolled,['item'+i,'nearest'])
  assert.equal(app.innerHTML,cover)
  goBack();assert.equal(focused,'row0')
  assert.equal(app.innerHTML,start)
  escape(false)
 }
 tap('row0');tap('item1');tap('row1')
 assert.doesNotMatch(app.innerHTML,/return.txt|20:15|20h15/)
 tap('row0');assert.match(app.innerHTML,/id="item1"/)
 tap('row0');assert.equal(app.innerHTML,start)
 console.log(lang,'ordinary picture, all entries, both returns, language and direct switch passed')
}
