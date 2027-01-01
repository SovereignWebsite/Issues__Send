const fs=require('node:fs'),assert=require('node:assert/strict')
const code=fs.readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0]
new Function(code)
const ui=new Function(code.split('const app=document')[0]+';return {view,act,get s(){return s}}')()
const has=k=>ui.view().includes('data-do="'+k+'"')
function tap(...keys){
 for(const k of keys){
  if(k!=='reset')assert(has(k),k)
  ui.act(k)
  assert(!ui.view().includes('undefined'))
 }
}
for(let a=0;a<20;a++)for(let b=0;b<20;b++){
 if(a===b)continue
 tap('reset','begin','f'+a,'f'+a)
 assert.equal(ui.s.mode,'last')
 tap('f'+b)
 const expected=ui.s.ids.filter(i=>i>=Math.min(a,b)&&i<=Math.max(a,b))
 assert.deepEqual(ui.s.range,expected)
 assert.deepEqual(ui.s.chosen,[])
 assert.equal(ui.view().split('class="item"').length-1,expected.length)
 tap('apply')
 assert.deepEqual(ui.s.chosen,expected)
 ui.act('apply')
 tap('undo')
 assert.deepEqual(ui.s.chosen,[])
}
console.log('380 ordered pairs, preview, duplicate taps and undo passed')
tap('reset','f1','f7','begin','f4','f1')
assert.match(ui.view(),/4 in this range · 3 new · 5 selected afterwards/)
tap('apply')
assert.deepEqual(ui.s.chosen,[1,2,3,4,7])
tap('begin','f2','f4')
assert(!has('apply'))
tap('cancel','undo')
assert.deepEqual(ui.s.chosen,[1,7])
for(const route of [[],['f9'],['f9','f10']]){
 tap('reset','f0','begin',...route,'arrive')
 assert.equal(ui.s.mode,'idle')
 assert(!has('apply'))
 ui.act('apply')
 assert.deepEqual(ui.s.chosen,[0])
 tap('begin','f10','f9')
 assert.deepEqual(ui.s.range,[9,20,10])
 tap('apply','undo')
 assert.deepEqual(ui.s.chosen,[0])
 assert.equal(ui.s.ids.length,21)
}
tap('reset','all','arrive')
assert.equal(ui.s.chosen.length,20)
tap('all')
assert.equal(ui.s.chosen.length,21)
tap('undo')
assert(!ui.s.chosen.includes(20))
console.log('Overlap, no-op, three arrival points and select all passed')

let focus,prevented=false
const events={}
const container={querySelector(q){return {focus(){focus=q}}}}
const doc={getElementById:()=>container,addEventListener:(type,fn)=>{events[type]=fn}}
const model=new Function('document',code+';return ()=>s')(doc)
function click(key){
 assert(container.innerHTML.includes('data-do="'+key+'"'))
 events.click({target:{closest:()=>({dataset:{do:key}})}})
}
click('begin')
click('f5')
assert.equal(focus,'[data-do="f5"]')
click('f2')
assert.equal(focus,'h1')
events.keydown({key:'Escape',preventDefault(){prevented=true}})
assert(prevented)
assert.equal(model().mode,'idle')
assert.deepEqual(model().chosen,[])
assert.equal(focus,'h1')
console.log('Simulated Escape and focus requests passed')

function rowLabel(id){
 return ui.view().split('data-do="f'+id+'"')[1].split('</button>')[0].split('<span>')[1].split('</span>')[0]
}
for(const [a,b] of [[9,10],[10,9]]){
 tap('reset','f9','f10','begin')
 assert.equal(rowLabel(a),'Selected · Start here')
 tap('f'+a)
 assert.equal(rowLabel(a),'Selected · First end')
 assert.equal(rowLabel(b),'Selected · End here')
 tap('f'+b)
 assert(!has('apply'))
 tap('arrive','begin','f'+a)
 assert.equal(rowLabel(20),'End here')
 tap('f'+b,'apply')
 assert.deepEqual(ui.s.chosen,[9,20,10])
 tap('undo')
 assert.deepEqual(ui.s.chosen,[9,10])
 assert.equal(rowLabel(20),'Select')
}
console.log('Selected ends and arrival between them passed in both directions')
