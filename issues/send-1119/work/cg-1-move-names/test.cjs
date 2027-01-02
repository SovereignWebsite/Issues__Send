// Simulated files and controls only.
const assert=require('node:assert/strict')
const html=require('node:fs').readFileSync(__dirname+'/index.html','utf8')
assert(!/https?:|<(img|svg|form)|fetch\(|XMLHttpRequest|Storage|cookie|indexedDB|window\.open/i.test(html))
const code=html.split('<script>')[1].split('</script>')[0]
const events={}
let focus
const app={querySelector:q=>({focus(){focus=q}})}
const document={getElementById:()=>app,addEventListener:(k,f)=>events[k]=f}
const ui=new Function('document',code+';return {get s(){return s},plan,source,act}')(document)
const src=JSON.stringify(ui.source)
const original=ui.s.shelf.slice()
function press(action){
 if(action!=='reset')assert(app.innerHTML.includes('data-action="'+action+'"'),action)
 events.click({target:{closest:()=>({dataset:{action}})}})
 assert.equal(focus,'h1')
 assert(!/null|undefined|NaN/.test(app.innerHTML))
}
function choose(id,value){
 assert(app.innerHTML.includes('data-id="'+id+'"'))
 events.change({target:{value,name:'pick'+id,dataset:{id},matches:()=>true}})
 assert.equal(focus,'input[name="pick'+id+'"]:checked')
}
const gaps=[0,10,11,12]
function check(){
 const all=ui.plan(),taken=[...ui.s.shelf]
 assert.equal(all.length,20)
 assert.deepEqual(all.filter(f=>f.clash).map(f=>f.id),gaps)
 for(const f of all){
  if(f.stay){assert.equal(f.next,null);continue}
  assert(!taken.includes(f.next))
  if(f.clash)assert(!ui.source.some(x=>x.name===f.next))
  else assert.equal(f.name,f.next)
  taken.push(f.next)
 }
 assert.equal(new Set(taken).size,taken.length)
 return all.filter(f=>!f.stay)
}
let runs=0,late=0
for(let mask=0;mask<16;mask++)for(const arrival of [false,true]){
 press('reset')
 assert.equal(ui.plan()[0].next,'Pier (4).jpg')
 assert.equal(ui.plan()[10].next,'Pier (5).jpg')
 for(const [i,id] of gaps.entries())if(mask&(1<<i))choose(id,'stay')
 const first=check()
 assert.equal(first.length,20-mask.toString(2).split('1').length+1)
 press('review');press('edit')
 assert.deepEqual(check(),first)
 press('review')
 if(arrival&&mask!==15){
  const added=first.find(f=>f.clash).next
  press('arrive')
  assert.equal(ui.s.stage,'choose')
  assert.deepEqual(ui.s.shelf,[...original,added])
  assert(!app.innerHTML.includes('data-action="confirm"'))
  ui.act('confirm')
  assert(!ui.s.batch.length)
  assert(!check().some(f=>f.next===added))
  press('review')
  late++
 }else if(mask===15)assert(!app.innerHTML.includes('data-action="arrive"'))
 const before=ui.s.shelf.slice(),planned=check()
 assert(app.innerHTML.includes('Move '+planned.length+' to Show'))
 press('confirm')
 assert.deepEqual(ui.s.batch,planned)
 assert.deepEqual(ui.s.shelf,[...before,...planned.map(f=>f.next)])
 assert.equal(ui.s.stage,'done')
 press('undo')
 assert.deepEqual(ui.s.shelf,before)
 assert.deepEqual(check(),planned)
 assert.equal(JSON.stringify(ui.source),src)
 assert.equal(ui.s.batch.length,0)
 runs++
}
press('reset');choose(0,'stay')
assert.equal(ui.plan()[10].next,'Pier (4).jpg')
choose(0,'move')
assert.equal(ui.plan()[10].next,'Pier (5).jpg')
console.log('passed 16 choice sets,',runs,'move and Undo paths,',late,'late arrivals and a reversed choice')
