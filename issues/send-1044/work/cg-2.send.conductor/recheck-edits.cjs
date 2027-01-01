// node recheck-edits.cjs <#1289 folder> <#1290 folder>
// Two offline drawings, with one fictional event inserted while the reader pauses.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const vm=require('node:vm')
const path=require('node:path')
function open(dir){
 const html=fs.readFileSync(path.join(dir,'index.html'),'utf8')
 const code=html.split('<script>')[1].split('const app=document')[0]
 const ui=vm.runInNewContext(code+';({get s(){return s},act,view})',{}, {timeout:500})
 function tap(...ids){
  for(const id of ids){
   assert.ok(ui.view().includes('data-a="'+id+'"'),id)
   ui.act(id)
  }
 }
 return {tap,ui}
}
const [rename,save]=process.argv.slice(2)
for(const order of [['add','edit'],['edit','add']])for(const last of ['leave','apply']){
 const {tap,ui}=open(rename)
 tap('rename','check')
 for(const change of order){
  tap(change)
  assert.equal(ui.s.phase,'stale')
  assert.ok(!ui.view().includes('data-a="apply"'))
  tap('check')
 }
 assert.match(ui.view(),/Restore 18 names/)
 const names=()=>Array.from(ui.s.files,f=>f.name)
 const before=names()
 tap(last)
 const after=names()
 assert.equal(after.filter((name,i)=>name!==before[i]).length,last==='apply'?18:0)
 assert.equal(new Set(after).size,21)
 assert.deepEqual([after[0],after[1],after[20]],['Pier 01.pdf','Final print.jpg','Scan 01.pdf'])
}
console.log('Four rename paths passed with two changes during review.')
for(const type of ['none','match','different'])for(const where of ['absent','retry']){
 const {tap,ui}=open(save)
 const first=JSON.stringify(ui.s.rows)
 tap('case2','save','check')
 if(where==='retry')tap('review')
 tap('pause')
 // Model the same late arrival as the original test, one screen earlier.
 if(type!=='none')ui.s.rows.push({id:'draft-A',kb:6,text:type==='match'?'Rehearsal at the blue pier. Bring a coat.':'Another edit'})
 tap('resume')
 console.log(where,type,ui.s.step,'stored',ui.s.rows.length,'shown',ui.s.seen.length)
 assert.equal(ui.s.attempts,1)
 if(type==='none'){
  tap('save')
  assert.equal(ui.s.step,'verified')
 }else{
  assert.equal(ui.s.step,type==='match'?'verified':'conflict')
  assert.equal(ui.s.seen.length,10)
  assert.match(ui.view(),/60 of 60 KB used · 0 KB free/)
  assert.ok(!ui.view().includes('data-a="save"'))
 }
 assert.equal(ui.s.rows.length,10)
 assert.equal(JSON.stringify(ui.s.rows.slice(0,9)),first)
}
const patched=process.argv[4]==='--recheck'
for(const where of ['absent','retry'])for(const size of [6,3,1]){
 const {tap,ui}=open(save)
 tap('case2','save','check')
 if(where==='retry')tap('review')
 tap('pause')
 if(patched&&size===6)tap('separate')
 else ui.s.rows.push({id:'draft-B',kb:size,text:'A different note.'})
 const before=JSON.stringify(ui.s.rows)
 tap('resume')
 assert.equal(ui.s.step,'short')
 assert.equal(ui.s.seen.length,10)
 assert.ok(!ui.view().includes('data-a="save"'))
 assert.ok(ui.view().includes((54+size)+' of 60 KB used · '+(6-size)+' KB free'))
 ui.act('save')
 assert.equal(ui.s.attempts,1)
 assert.equal(JSON.stringify(ui.s.rows),before)
 if(!patched){
  assert.match(ui.view(),/only 5 KB free/)
  tap('room','save')
  assert.equal(ui.s.step,'short')
  continue
 }
 assert.ok(ui.view().includes(size+' KB short'))
 assert.ok(ui.view().includes('Simulate '+size+' KB more and review'))
 if(size===6){
  ui.s.capacity++ // only part of the space becomes available
  tap('pause','resume')
  assert.match(ui.view(),/5 KB short/)
  assert.match(ui.view(),/1 KB free/)
  assert.ok(!ui.view().includes('data-a="save"'))
 }
 tap('room')
 assert.equal(ui.s.capacity,60+size)
 assert.match(ui.view(),/Version 11 would leave 0 KB free/)
 tap('save')
 ui.act('save')
 assert.equal(ui.s.attempts,2)
 assert.match(ui.view(),/Version 11 checked/)
 assert.equal(ui.s.rows.length,11)
 assert.equal(JSON.stringify(ui.s.rows.slice(0,10)),before)
 assert.equal(ui.s.rows[10].id,'draft-A')
}
console.log(patched?'Six separate arrivals recovered.':'Six separate arrivals reproduced the space loop.')
