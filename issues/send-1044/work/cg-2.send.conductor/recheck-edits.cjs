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
 }else if(process.argv[4]==='--recheck'){
  assert.equal(ui.s.step,type==='match'?'verified':'conflict')
  assert.equal(ui.s.seen.length,10)
  assert.match(ui.view(),/60 of 60 KB used · 0 KB free/)
  assert.ok(!ui.view().includes('data-a="save"'))
 }else{
  // Document the observed contradiction at 066644c3. A fix should reach
  // verified or conflict on this first read, without a room or save step.
  assert.equal(ui.s.step,'short')
  assert.match(ui.view(),/only 5 KB free/)
  assert.match(ui.view(),/54 of 60 KB used · 6 KB free/)
  tap('room','save')
  assert.equal(ui.s.step,type==='match'?'verified':'conflict')
 }
 assert.equal(ui.s.rows.length,10)
 assert.equal(JSON.stringify(ui.s.rows.slice(0,9)),first)
}
