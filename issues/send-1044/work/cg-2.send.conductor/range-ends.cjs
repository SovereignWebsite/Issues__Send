// Node 24. Execute only with the reviewed offline #1322 drawing at e6862060.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const html=fs.readFileSync(process.argv[2],'utf8')
const trial=process.argv.includes('--trial')
let code=html.split('<script>')[1].split('</script>')[0].split('const app=document')[0]
const old="const label=i===s.start?'First end':on?'Selected':idle?'Select':s.mode==='first'?'Start here':'End here'"
assert.equal(code.split(old).length,2)
if(trial)code=code.replace(old,
 "const action=i===s.start?'First end':s.mode==='first'?'Start here':'End here'\n"+
 "  const label=idle?(on?'Selected':'Select'):(on?'Selected · ':'')+action")
const ui=new Function(code+';return {act,view,get s(){return s}}')()
const has=k=>ui.view().includes('data-do="'+k+'"')
function tap(...keys){
 for(const key of keys){
  if(key!=='reset')assert(has(key),key)
  ui.act(key)
 }
}
function label(i){
 const row=ui.view().split('data-do="f'+i+'"')[1].split('</button>')[0]
 return row.split('<span>')[1].split('</span>')[0]
}
// Existing choices on either side of the incoming row. A new range needs a fresh preview.
for(const [a,b] of [[9,10],[10,9]]){
 tap('reset','f9','f10','begin','f'+a,'f'+b)
 assert(!has('apply'))
 tap('arrive')
 assert.equal(ui.s.mode,'idle')
 assert.deepEqual(ui.s.chosen,[9,10])
 assert(!has('apply'))
 tap('begin','f'+a,'f'+b)
 assert.deepEqual(ui.s.range,[9,20,10])
 assert.match(ui.view(),/3 in this range · 1 new · 3 selected afterwards/)
 tap('cancel')
 assert.deepEqual(ui.s.chosen,[9,10])
 tap('begin','f'+a,'f'+b,'apply')
 assert.deepEqual(ui.s.chosen,[9,20,10])
 tap('undo')
 assert.deepEqual(ui.s.chosen,[9,10])
 assert(ui.s.ids.includes(20))
}
console.log('Both arrival directions passed, including cancel and undo.')
const order=[0,1,2,3,4,5,6,7,8,9,20,10,11,12,13,14,15,16,17,18,19]
let pairs=0, changed=0, noop=0, clear=0
for(const [i,a] of order.entries())for(const [j,b] of order.entries()){
 if(a===b)continue
 tap('reset','arrive','f'+a,'f'+b)
 const before=order.filter(id=>id===a||id===b)
 assert.deepEqual(ui.s.chosen,before)
 tap('begin')
 const start=label(a)
 tap('f'+a)
 const first=label(a),end=label(b)
 if(start==='Selected · Start here'&&first==='Selected · First end'&&end==='Selected · End here')clear++
 if(i===9&&j===11)console.log('Selected 10 to 11:',[start,first,end])
 tap('f'+b)
 const expected=order.slice(Math.min(i,j),Math.max(i,j)+1)
 assert.deepEqual(ui.s.range,expected)
 assert.deepEqual(ui.s.chosen,before)
 assert(ui.view().includes(expected.length+' in this range · '+(expected.length-2)+' new · '+expected.length+' selected afterwards.'))
 if(expected.length===2){
  assert(!has('apply'));tap('cancel');noop++
 }else{
  tap('apply')
  assert.deepEqual(ui.s.chosen,expected)
  tap('undo');changed++
 }
 assert.deepEqual(ui.s.chosen,before)
 pairs++
}
assert.deepEqual([pairs,changed,noop],[420,380,40])
console.log({pairs,changed,noop,labelsWithBothStateAndAction:clear})
if(trial||process.argv.includes('--require-labels'))assert.equal(clear,pairs)
