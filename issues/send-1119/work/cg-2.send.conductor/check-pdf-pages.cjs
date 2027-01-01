const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
const html=fs.readFileSync(__dirname+'/pdf-pages.html','utf8')
assert.doesNotMatch(html,/href=|src=|fetch\(|localStorage|sessionStorage|XMLHttpRequest|<input|<iframe|<object/)
const script=html.split('<script>')[1].split('</script>')[0]
for(const lang of ['en','pt']){
 const pt=lang==='pt',app={}
 let focus,scroll=[]
 const el=id=>{
  if(id==='app')return app
  assert(app.innerHTML.includes('id="'+id+'"'),id)
  return {id,offsetHeight:700,focus(){focus=id},scrollIntoView(o){scroll.push([id,o.block])}}
 }
 const document={documentElement:{},getElementById:el}
 vm.runInNewContext(script,{window:{innerHeight:568},location:{search:'?lang='+lang},document,URLSearchParams})
 function click(id){
  app.onclick({target:{closest:()=>el(id)}})
  assert.doesNotMatch(app.innerHTML,/undefined|NaN/)
 }
 function jump(value){app.onchange({target:{id:'jump',value:String(value)}})}
 function key(id,key,handled=true){
  let prevented=false
  app.onkeydown({target:el(id),key,preventDefault(){prevented=true}})
  assert.equal(prevented,handled)
 }
 function check(file,page){
  assert.match(app.innerHTML,new RegExp('id="file'+file+'" aria-expanded="true"'))
  assert.match(app.innerHTML,new RegExp('id="pageLine" role="status">'+(pt?'Página ':'Page ')+page))
  assert.equal((app.innerHTML.match(/<article/g)||[]).length,1)
  assert.match(app.innerHTML,new RegExp('id="prev" aria-disabled="'+(page===1)+'"'))
  assert.match(app.innerHTML,new RegExp('id="next" aria-disabled="'+(page===3)+'"'))
  if(page===3){
   assert(app.innerHTML.includes(file?'17:00':'17:30'))
   assert(!app.innerHTML.includes(file?'17:30':'17:00'))
  }
 }
 const start=app.innerHTML
 for(const a of [1,2,3])for(const b of [1,2,3]){
  click('file1');assert.equal(focus,'heading')
  assert.deepEqual(scroll.at(-1),['panel','start'])
  jump(b-1);check(1,b);click('other');check(0,1)
  jump(a-1);check(0,a);click('other');check(1,b)
  click('close');assert.equal(focus,'file1')
  click('file0');check(0,a)
  click('reset');assert.equal(focus,'file0');assert.equal(app.innerHTML,start)
 }
 click('file0');click('prev');check(0,1)
 click('next');check(0,2);assert.equal(focus,'next')
 click('next');click('next');check(0,3)
 click('size');assert.equal(focus,'size');assert.match(app.innerHTML,/class="big"/)
 click('lang');assert.equal(document.documentElement.lang,pt?'en-GB':'pt-PT')
 click('lang');check(0,3)
 jump(-1);jump(3);check(0,3)
 key('jump','ArrowLeft',false);key('jump','Escape',false);check(0,3)
 key('sheet','ArrowLeft');check(0,2);assert.equal(focus,'sheet')
 key('sheet','ArrowRight');check(0,3)
 key('sheet','Escape');assert.equal(focus,'file0')
 click('file0');check(0,3)
 click('file0');assert.equal(focus,'file0')
 click('reset');assert.equal(app.innerHTML,start)
 console.log(lang,'9 page pairs, boundaries, times, language, size, keys, return and reset passed')
}
