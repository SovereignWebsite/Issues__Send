const assert=require('node:assert/strict')
const html=require('node:fs').readFileSync(__dirname+'/index.html','utf8')
assert(!/https?:|<(img|svg|form)|fetch\(|XMLHttpRequest|(local|session)Storage|cookie|indexedDB|window\.open/i.test(html))
const code=html.split('<script>')[1].split('</script>')[0]
const ui=new Function(code.split('const app=document')[0]+';return {get s(){return s},act,view}')()
function tap(k,input){
 const button=ui.view().match(new RegExp('<button data-k="'+k+'"[^>]*>'))
 assert(button&&!button[0].includes('disabled'),k)
 ui.act(k,input)
 assert(!/NaN|undefined/.test(ui.view()))
}
const edit={title:'Cove & Pier',numbers:['4','0','19']}
let transitions=0
for(const pt of [false,true]){
 for(let i=0;i<10;i++){
  tap('reset')
  if(pt)tap('pt')
  assert.equal(ui.view().match(/data-k="job/g).length,10)
  tap('job'+i)
  tap('update',edit)
  assert(ui.view().includes('Cove &amp; Pier'))
  tap('make0')
  assert.equal(ui.s.spent,i<2?0:3)
  tap('send')
  assert.equal(ui.s.mode,'send')
  tap('back')
  const first=JSON.stringify(ui.s.history[0])
  if(i>=2){
   tap('make1')
   assert.equal(ui.s.spent,10)
   tap('v0')
   assert.equal(ui.s.history[ui.s.at].variant,0)
  }
  for(let j=0;j<10;j++)if(i!==j){
   const before=ui.s.spent
   tap('to'+j)
   assert.equal(ui.s.at,-1)
   assert.equal(ui.s.job,j)
   assert.equal(ui.s.spent,before)
   assert.deepEqual(ui.s.values,[4,0,19])
   tap('v0')
   assert.equal(ui.s.job,i)
   transitions++
  }
  tap('gallery');tap('v0')
  assert.equal(JSON.stringify(ui.s.history[0]),first)
 }
}
tap('reset');tap('job2');tap('update',edit)
assert(ui.view().includes('23 visits'))
tap('make0');tap('make1');tap('to5')
for(let i=0;i<6;i++){tap('slide'+i);assert(ui.view().includes('0'+(i+1)+' / 06'))}
tap('make1');tap('make0');assert.equal(ui.s.spent,20)
const length=ui.s.history.length
for(const k of ['make0','make1']){ui.act(k);assert.equal(ui.s.history.length,length)}
tap('to1');tap('make0');tap('send')
assert.equal(ui.s.spent,20)
tap('back');tap('v0')
tap('update',{title:'<bay>',numbers:['0','0','0']})
assert(!ui.view().includes('<bay>'))
assert.equal(ui.s.at,-1)
tap('v0')
assert.deepEqual(ui.s.values,[4,0,19])
for(const invalid of ['-1','1000','','0.5']){
 tap('update',{title:'Check',numbers:['1',invalid,'2']})
 assert(ui.s.error)
 assert.deepEqual(ui.s.values,[4,0,19])
}
let click,printed=0,focus
const inputs={caption:{value:'Test'},n0:{value:'8'},n1:{value:'9'},n2:{value:'10'}}
const app={querySelector(q){
 assert(this.innerHTML.includes(q==='h1'?'<h1':q.slice(1,-1)))
 return {tabIndex:q==='h1'?-1:0,focus(){
  if(q!=='h1')assert.equal(this.tabIndex,0)
  focus=q
 }}
}}
const doc={documentElement:{},getElementById:id=>id==='app'?app:inputs[id],addEventListener:(name,cb)=>click=cb}
new Function('document','window',code)(doc,{print(){assert.equal(focus,'[data-k="print"]');printed++}})
for(const k of ['job1','update','print','make0','send','back']){
 assert(app.innerHTML.includes('data-k="'+k+'"'))
 click({target:{closest:()=>({dataset:{k}})}})
}
assert.equal(printed,1)
assert.equal(focus,'[data-k="send"]')
assert(app.innerHTML.includes('27 visits'))
console.log('passed 20 bilingual routes,',transitions,'transforms, versions, six slides, limit, invalid entries, escaping, simulated print and focus')
function press(k){
 assert(app.innerHTML.includes('data-k="'+k+'"'))
 focus=null
 click({target:{closest:()=>({dataset:{k}})}})
 assert(focus)
}
for(let lang=0;lang<2;lang++)for(let job=0;job<10;job++){
 press('reset')
 if(lang)press('pt')
 press('job'+job)
 press('make0')
 for(let pass=0;pass<2;pass++){
  if(job===1)press('print')
  press('send')
  assert.equal(focus,'h1')
  press('back')
  assert.equal(focus,'[data-k="send"]')
 }
}
assert.equal(printed,5)
console.log('passed 40 repeat returns and 5 print focus checks using a stub document')
