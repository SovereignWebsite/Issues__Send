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

const count=()=>ui.view().match(/class="activity"/g)?.length||0
for(const language of ['en','pt']){
 tap('reset')
 if(language==='pt')tap('pt')
 assert.equal(count(),8)
 assert(!ui.view().includes('demo.invalid'))
 assert(!ui.view().includes('width:'))
 assert.match(ui.view(),/20 s/);assert.match(ui.view(),/>2 s</)
 ui.s.events.push({name:'test marker'},88,'2',-1)
 assert.equal(count(),8);assert(!ui.view().includes('test marker'))
 tap('faults');assert.equal(count(),3)
 tap('row4','draft')
 assert(ui.view().includes('connect-src · demo.invalid'))
 assert(!ui.view().includes('KB'))
 assert.equal(ui.act('cancel'),'draft')
 tap('visitor');assert.equal(count(),0)
 ui.act('row7');assert.equal(count(),0)
 tap('visitor');assert.equal(count(),3)
 tap('faults')
 for(const [i,n] of [8,3,2,2,1].entries()){
  ui.act('area'+i);assert.equal(count(),n)
 }
 tap('again','dark');assert.equal(count(),9)
 for(let i=0;i<=8;i++){
  tap('row'+i,'draft')
  assert(!ui.view().includes('test marker'))
  assert.equal(ui.view().includes('2 KB'),i===1)
  assert.equal(ui.view().includes('tokens'),i===6)
  tap('cancel')
 }
 tap('clear','visitor','visitor');assert.equal(count(),0)
}
console.log('EN and PT, filters, fault text, event details, draft isolation, return and clear passed')
