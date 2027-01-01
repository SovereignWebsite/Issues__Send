const fs=require('node:fs'),assert=require('node:assert/strict')
const code=fs.readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0]
new Function(code)
const ui=new Function(code.split('const app=document')[0]+';return {get s(){return s},act,view}')()
function tap(...ids){
 for(const id of ids){
  assert(id==='reset'||ui.view().includes('data-a="'+id+'"'),id)
  ui.act(id)
  assert(!ui.view().includes('undefined'))
 }
}
const first=JSON.stringify(ui.s.rows)
for(let i=0;i<5;i++){
 tap('reset','case'+i,'save')
 if([1,2,4].includes(i)){
  assert.equal(ui.s.step,'uncertain')
  assert.equal(ui.s.seen.length,9)
  assert(!ui.view().includes('data-a="save"'))
  ui.act('save')
  assert.equal(ui.s.attempts,1)
  tap('check')
 }
 if(i===4){
  assert.equal(ui.s.step,'unavailable')
  assert(!ui.view().includes('data-a="save"'))
  tap('check')
 }
 if(i===2){
  assert.equal(ui.s.step,'absent')
  tap('pause','resume','save')
 }
 if(i===3){
  assert.equal(ui.s.step,'short')
  assert(ui.view().includes('54 of 59 KB'))
  assert.equal(JSON.stringify(ui.s.rows),first)
  tap('pause','resume','room','save')
 }
 assert.equal(ui.s.step,'verified')
 assert(ui.view().includes('60 of 60 KB'))
 ui.act('save')
 assert.equal(ui.s.rows.length,10)
 assert.equal(JSON.stringify(ui.s.rows.slice(0,9)),first)
 assert.equal(ui.s.attempts,[2,3].includes(i)?2:1)
}
tap('reset','case2','save','check','review')
ui.s.rows.push({id:'draft-A',kb:6,text:'Another edit'})
tap('save')
assert.equal(ui.s.step,'conflict')
assert.equal(ui.s.rows.length,10)
console.log('Five save paths, paused drafts, late conflict, unchanged originals and duplicate checks passed')
for(const origin of [[],['review']]){
 for(const event of ['same','other']){
  tap('reset','case2','save','check',...origin,'pause',event)
  assert(ui.view().includes('6 KB free at last check'))
  ui.act(event)
  assert.equal(ui.s.rows.length,10)
  tap('resume')
  assert.equal(ui.s.step,event==='same'?'verified':'conflict')
  assert(ui.view().includes('60 of 60 KB used · 0 KB free'))
  assert(!ui.view().includes('data-a="save"'))
  assert.equal(ui.s.attempts,1)
  assert.equal(JSON.stringify(ui.s.rows.slice(0,9)),first)
 }
}
console.log('Matching and different late arrivals at both pause points passed')

for(const origin of [[],['review']])for(const kb of [1,3,6]){
 tap('reset','case2')
 const intro=ui.view()
 assert.match(intro,/Space for 1 more copy/)
 assert(intro.indexOf('Space for 1')<intro.indexOf('54 of 60 KB'))
 tap('save','check',...origin,'pause')
 if(kb===6)tap('separate')
 else ui.s.rows.push({id:'draft-B',kb,text:'Another rehearsal edit.'})
 const ten=JSON.stringify(ui.s.rows)
 tap('resume')
 assert.equal(ui.s.step,'short')
 assert.match(ui.view(),/No room for another copy/)
 assert(ui.view().includes(kb+' KB short'))
 assert(!ui.view().includes('data-a="save"'))
 ui.act('save')
 assert.equal(ui.s.attempts,1)
 if(kb===6){
  ui.s.capacity++
  tap('pause','resume')
  assert.match(ui.view(),/5 KB short/)
 }
 tap('room')
 assert.equal(ui.s.capacity,60+kb)
 assert.match(ui.view(),/Version 11 would leave 0 KB free/)
 tap('save')
 ui.act('save')
 assert.equal(ui.s.rows.length,11)
 assert.equal(ui.s.attempts,2)
 assert.equal(JSON.stringify(ui.s.rows.slice(0,10)),ten)
 assert.equal(ui.s.rows[10].id,'draft-A')
 assert.match(ui.view(),/Version 11 checked/)
}
console.log('Six separate draft cases and copy counts passed')
