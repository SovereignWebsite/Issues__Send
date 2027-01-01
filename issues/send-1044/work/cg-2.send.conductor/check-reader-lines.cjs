const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
const vm=require('node:vm')
const html=fs.readFileSync(path.join(__dirname,'reader-lines.html'),'utf8')
assert.doesNotMatch(html,/href=|fetch\(|XMLHttpRequest|localStorage|sessionStorage|<input/)
const js=html.split('<script>')[1].split('</script>')[0]
const img=html.match(/src="([^"]+)"/)[1]
const data=fs.readFileSync(path.resolve(__dirname,img))
assert.equal(data.toString('ascii',8,12),'WEBP')
assert.equal(data.readUInt16LE(26)&16383,420)
assert.equal(data.readUInt16LE(28)&16383,560)
const original={}
let count=0
for(const job of ['read','pass'])for(const v of ['A','B']){
 for(const first of ['upper','lower','ask','neither']){
  let focus,onError
  const app={addEventListener(k,f){if(k==='error')onError=f},contains:()=>true}
  const document={getElementById(id){
   if(id==='app')return app
   assert.ok(app.innerHTML.includes('id="'+id+'"'))
   return {focus(){focus=id}}
  }}
  const ctx=vm.createContext({URLSearchParams,location:{search:'?'+new URLSearchParams({job,v})},document})
  vm.runInContext(js,ctx)
  const click=(key,target)=>{
   assert.ok(app.innerHTML.includes('data-act="'+key+'"'))
   focus=null
   app.onclick({target:{closest:()=>({dataset:{act:key}})}})
   assert.equal(focus,target)
  }
  const start=app.innerHTML
  const content=start.split('<details>')[0].replace(/class="(upper|lower)" >[^<]+/g,'class="$1" >')
  original[job]??=content
  assert.equal(content,original[job])
  assert.equal(start.includes('If you pass it on, send it as a file, not as a photo.'),v==='B')
  assert.equal(start.includes('You received'),job==='read')
  click(first,'result')
  const before=app.innerHTML.match(/First choice<\/b><br>([^<]+)/)[1]
  assert.equal(before,vm.runInContext('options()[picks[0]]',ctx))
  assert.equal(vm.runInContext('picks[0]',ctx),first)
  click('again','question')
  click(first==='upper'?'lower':'upper','result')
  assert.ok(app.innerHTML.includes('First choice</b><br>'+before+'</p>'))
  assert.match(app.innerHTML,/Second choice/)
  assert.doesNotMatch(app.innerHTML,/data-act="again"/)
  click('reset','question')
  assert.equal(app.innerHTML,start)
  click('neither','result')
  click(v==='A'?'B':'A','question')
  assert.doesNotMatch(app.innerHTML,/First choice/)
  click(job==='read'?'pass':'read','question')
  assert.equal(app.innerHTML.includes('You received'),job!=='read')
  onError({target:{tagName:'IMG'}})
  assert.match(app.innerHTML,/Harbour picture missing/)
  assert.doesNotMatch(app.innerHTML,/data-act=/)
  count++
 }
}
console.log(count+' initial choices passed, with reconsideration, reset, switch, missing scene and constant framing')
