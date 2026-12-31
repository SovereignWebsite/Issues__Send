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

const facts=new Function(code.split('const app=document')[0]+';return {agents,time,facts,view}')()
assert.equal(facts.time('2026-02-30T11:30Z'),null)
assert.deepEqual(facts.facts().questions.map(x=>x.i),[2,0,4])
assert.equal(facts.facts().done.length,2)
assert.equal(facts.facts().unknown.length,1)
facts.agents[0].name='<b>Example</b>'
assert(!facts.view().includes('<b>Example'))
facts.agents[1].done.push({text:'Future',when:'2027-01-01T12:00Z'})
assert.equal(facts.facts().unknown.length,2)
tap('first');assert.match(ui.view(),/Finished in this example \(5\)/)
tap('now');assert.match(ui.view(),/No new dated/)
tap('noon');assert.match(ui.view(),/12:00 \(2\)/)
for(let i=0;i<5;i++){
 tap('agent'+i);assert.match(ui.view(),/Draft preview/);tap('back')
}
tap('toggle','ask2');assert.match(ui.view(),/not set up/)
tap('back');assert.equal(ui.s.visit,'2026-12-31T12:00Z')
console.log('Ordering, boundaries, missing times, escaping, drafts and setup fallback passed')
facts.agents[2].waits_for_dinis[0].since='2027-01-01T12:00Z'
assert.equal(facts.facts().questions[0].i,0)
for(const a of facts.agents)a.waits_for_dinis=[]
assert.match(facts.view(),/No questions/)
console.log('Future question and empty list passed')
