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
for(let i=0;i<3;i++){
 tap('reset','try'+i,'review','cancel')
 const before=ui.s.rows.map(r=>r.name)
 assert.equal(new Set(before).size,20)
 tap('review','move','undo','stay','undo','return')
 const away=()=>ui.s.rows.filter(r=>r.place==='away')
 if(i===1){
  assert.equal(away().length,13)
  const snapshot=JSON.stringify(ui.s.rows)
  tap('offline','offline')
  assert.equal(snapshot,JSON.stringify(ui.s.rows))
  tap('resume')
 }
 if(i===2){
  assert.deepEqual(away().map(r=>r.name),['Bay.pdf'])
  tap('latest')
  assert(ui.s.rows[17].changed)
 }
 assert.equal(ui.s.phase,'done')
 assert.equal(away().length,0)
 assert.deepEqual(ui.s.rows.map(r=>r.name),before)
 assert.equal(ui.view().match(/<li /g).length,20)
}
console.log('Three returns passed')
