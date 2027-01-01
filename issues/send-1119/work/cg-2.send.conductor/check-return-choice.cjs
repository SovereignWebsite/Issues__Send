const fs=require('node:fs')
const vm=require('node:vm')
const assert=require('node:assert/strict')
const html=fs.readFileSync(__dirname+'/return-choice.html','utf8')
assert.doesNotMatch(html,/href=|src=|\bfetch\(|localStorage|sessionStorage|XMLHttpRequest/)
const source=html.split('<script>')[1].split('</script>')[0]
new vm.Script(source)
const ui=vm.runInNewContext(source.split('const app=document')[0]+';({act,view,get s(){return s}})')
const initial=JSON.stringify(ui.s)
function tap(...keys){
 for(const key of keys){
  assert.ok(ui.view().includes('data-a="'+key+'"'),key)
  ui.act(key)
  assert.doesNotMatch(ui.view(),/undefined|NaN/)
 }
}
function counts(here,away){
 const rows=ui.s.rows
 assert.equal(rows.length,20)
 assert.equal(new Set(rows.map(r=>r.name)).size,20)
 assert.equal(rows.filter(r=>r.place==='away').length,away)
 assert.equal(rows.filter(r=>r.place==='back').length,here)
 assert.ok(ui.view().includes('<strong>'+here+'</strong><br>This browser'))
 assert.ok(ui.view().includes('<strong>'+away+'</strong><br>Practice drive'))
 assert.equal(ui.view().match(/<li /g).length,20)
}
let trials=0
for(const i of [0,1,2,3])for(const action of i<2?['none']:['keep','latest']){
 tap('try'+i,'review')
 assert.match(ui.view(),/class="decide"><button data-a="cancel".*?class="confirm"><button data-a="move"/)
 ui.act('review')
 assert.equal(ui.s.phase,'review')
 tap('cancel')
 assert.ok(ui.s.rows.every(r=>r.place==='here'))
 tap('review','move','undo')
 assert.match(ui.view(),/class="decide"><button data-a="stay".*?class="confirm"><button data-a="return"/)
 ui.act('undo')
 assert.equal(ui.s.phase,'check')
 tap('stay')
 counts(0,20)
 tap('undo','return')
 if(i===1||i===3){
  counts(7,13)
  assert.match(ui.view(),/Go on with the other 13/)
  const snapshot=JSON.stringify(ui.s.rows)
  tap('offline','offline')
  assert.equal(JSON.stringify(ui.s.rows),snapshot)
  assert.match(ui.view(),/Still offline/)
  tap('resume')
 }
 if(i>=2){
  counts(19,1)
  const edited=ui.s.rows.find(r=>r.changed)
  assert.equal(edited.name,'Bay.pdf')
  assert.equal(edited.place,'away')
  assert.match(ui.view(),/Keep it on the drive/)
  assert.match(ui.view(),/Return the edited Bay.pdf/)
  if(i===3)assert.match(ui.view(),/while you were offline/)
  tap(action)
  assert.equal(edited.changed,true)
  if(action==='keep'){
   assert.equal(ui.s.phase,'kept')
   counts(19,1)
   assert.match(ui.view(),/Return finished/)
   assert.match(ui.view(),/<ol[^>]*><li[^>]*><b>Bay.pdf · edited<\/b><span>Drive \/ Harbour \/ Documents/)
   assert.doesNotMatch(ui.view(),/folders were removed|data-a="resume"|All 20 back/)
  }else assert.match(ui.view(),/Bay.pdf keeps the edit/)
 }
 if(action!=='keep'){
  counts(20,0)
  assert.equal(ui.s.phase,'done')
 }
 const end=JSON.stringify(ui.s)
 for(const stale of ['latest','keep','offline','resume','return'])ui.act(stale)
 assert.equal(JSON.stringify(ui.s),end)
 tap('reset')
 assert.equal(JSON.stringify(ui.s),initial)
 trials++
}
console.log(trials+' paths passed, including both decisions after an edit while offline')
