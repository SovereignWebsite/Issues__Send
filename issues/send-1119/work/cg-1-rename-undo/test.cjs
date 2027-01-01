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
const names=()=>ui.s.files.map(f=>f.name)
const orig=names()
for(const events of [[],['add'],['edit'],['edit','add'],['add','edit']]){
 for(const action of ['apply','leave']){
  tap('reset','rename',...events,'check')
  const before=names()
  assert(ui.view().includes('Restore '+(20-events.length)+' names?'))
  const count=20-events.length
  assert(ui.view().includes('data-a="apply" class="primary">Restore '+count+' names</button>'))
  tap(action)
  assert.equal(names().filter((name,i)=>before[i]!==name).length,action==='apply'?count:0)
  const expected=before.map((name,i)=>action==='leave'||i===20||(i===0&&ui.s.add)||(i===1&&ui.s.edit)?name:orig[i])
  assert.deepEqual(names(),expected)
  assert.equal(new Set(names()).size,names().length)
  ui.act('apply')
  assert.deepEqual(names(),expected)
 }
}
tap('reset','rename','check','add')
for(const next of ['edit','leave']){
 const before=names()
 assert.equal(ui.s.phase,'stale')
 assert(!ui.view().includes('data-a="apply"'))
 ui.act('apply')
 assert.deepEqual(names(),before)
 if(next==='leave')tap('leave')
 else tap('check',next)
}
assert.equal(ui.s.phase,'kept')
tap('reset','rename','check')
ui.s.revision++
tap('apply')
assert.equal(ui.s.phase,'stale')
assert(names().every(n=>n.startsWith('Pier')))
console.log('10 apply or cancel paths, repeated changes and a last-moment revision check passed')
