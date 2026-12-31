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

assert(ui.view().includes('7 steps shown'))
ui.s.events.push({text:'fictional input'},-1,80,'2')
assert(!ui.view().includes('fictional input'))
assert(ui.view().includes('7 steps shown'))
for(const [i,n] of [7,2,2,2,1].entries()){
 tap('group'+i)
 assert.equal(ui.view().match(/Preview report/g).length,n)
}
tap('group3','draft4')
assert(ui.view().includes('Page lookup unavailable · 820 ms'))
assert(!/Preview ready|billed tokens|Practice model|Service unavailable/.test(ui.view()))
tap('cancel','again')
assert(ui.view().includes('8 steps shown'))
tap('clear');assert(!ui.view().includes('Preview report'))
tap('toggle','toggle','hide')
ui.act('toggle');assert(!/Builder|Activity|Preview report/.test(ui.view()))
console.log('Filters, one-line preview, unknown inputs, reconnect, clear and visitor passed')
