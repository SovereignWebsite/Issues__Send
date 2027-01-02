// Selection simulation. No real files.
const assert=require('node:assert/strict')
const code=require('node:fs').readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0]
let focus,visits=0
const events={},app={querySelector:q=>({focus(){focus=q}})}
const doc={getElementById:id=>id==='app'?app:{},addEventListener:(k,f)=>events[k]=f}
const ui=new Function('document',code+';return {run,get s(){return s}}')(doc)
const ids=Array.from({length:20},(_,i)=>i+1)
const page=i=>Math.ceil(i/5)
const available=k=>new RegExp('<button data-k="'+k+'"(?![^>]*disabled)').test(app.innerHTML)
function tap(k){
 assert(available(k),k)
 focus=null
 ui.run(k)
 const html=app.innerHTML
 if(ui.s.mode!=='review'){
  assert(!html.includes('proposal'))
  return
 }
 visits++
 assert.equal(focus,'h1')
 assert.match(html,/<h1 [^>]*aria-describedby="proposal"/)
 assert.equal(html.split('id="proposal"').length,2)
 const line=html.split('id="proposal">')[1].split('</div>')[0]
 const {a,b,chosen}=ui.s
 const missing=ids.filter(i=>i>=Math.min(a,b)&&i<=Math.max(a,b)&&!chosen.includes(i))
 assert(line.includes((missing.length===1?'Only '+file(missing[0]):missing.length)+' to add ·'))
 assert(line.includes('Total after adding: '+(chosen.length+missing.length)+'.'))
}
const file=i=>'Harbour '+String(i).padStart(2,'0')+'.jpg'
let reviews=0,changes=0,blocked=0
for(let p=1;p<=4;p++)for(let mask=0;mask<32;mask++)for(const outside of [false,true])for(const k of ['here','whole']){
 ui.run('reset')
 const local=ids.filter(i=>page(i)===p)
 const before=ids.filter(i=>page(i)===p?mask&(1<<local.indexOf(i)):outside&&i%5===2)
 for(const id of before){tap('p'+page(id));tap('f'+id)}
 tap('p'+p)
 const previous=ui.s.undo
 const addFor=key=>(key==='whole'?ids:local).filter(i=>!before.includes(i))
 const add=addFor(k),other=k==='whole'?'here':'whole'
 if(!add.length){assert(!available(k));blocked++;continue}
 function check(key){
  const html=app.innerHTML,n=addFor(key).length
  assert.equal(ui.s.scope,key)
  assert.deepEqual(ui.s.chosen,before)
  assert.equal(ui.s.undo,previous)
  assert(html.includes('Total after adding: '+(before.length+n)+'.'))
  assert(html.includes('Add '+(n===1?file(addFor(key)[0]):n)+' to selection'))
  assert.deepEqual([...html.matchAll(/<b>Harbour (\d+).jpg<\/b>/g)].map(m=>+m[1]),key==='whole'?ids:local)
  assert.equal(available('switch'),!!addFor(key==='whole'?'here':'whole').length)
 }
 tap(k);check(k)
 if(available('switch')){
  tap('switch');check(other);tap('switch');check(k);changes++
 }
 if(outside)events.keydown({key:'Escape',preventDefault(){}})
 else tap('cancel')
 assert.deepEqual(ui.s.chosen,before)
 assert.equal(ui.s.undo,previous)
 assert.equal(ui.s.p,p)
 tap(k);tap('add')
 assert.deepEqual(ui.s.chosen,[...before,...add])
 tap('undo')
 assert.deepEqual(ui.s.chosen,before)
 assert.equal(ui.s.p,p)
 assert.equal(ui.s.scope,'')
 reviews++
}
for(let p=1;p<=4;p++){
 ui.run('reset');tap('p'+p);tap('whole');tap('add')
 assert(!available('here')&&!available('whole'))
 tap('undo');assert.deepEqual(ui.s.chosen,[])
}
console.log('passed',reviews,'reviews and undo paths,',changes,'round trips,',blocked,'full pages and four full lists')
// Check the same gap from each scope, including reversed endpoints.
let gaps=0
for(const gap of ids)for(const scope of ['here','whole','forward','reverse']){
 ui.run('reset')
 const before=ids.filter(i=>i!==gap)
 for(const id of before){tap('p'+page(id));tap('f'+id)}
 tap('p'+page(gap))
 if(scope==='here'||scope==='whole')tap(scope)
 else{
  tap('begin')
  for(const id of scope==='forward'?[1,20]:[20,1]){tap('p'+page(id));tap('f'+id)}
 }
 const p=ui.s.p
 assert(app.innerHTML.includes('>Add '+file(gap)+' to selection</button>'))
 tap('add')
 assert(ui.s.note.includes(file(gap)))
 assert.equal(new Set(ui.s.chosen).size,20)
 tap('undo')
 assert.deepEqual(ui.s.chosen,before)
 assert.equal(ui.s.p,p)
 gaps++
}
console.log('passed',gaps,'single additions, named confirmations and Undo')

// Already selected range. The summary remains available after returning from the bottom.
ui.run('reset');tap('whole');tap('add');tap('begin');tap('f5');tap('p4');tap('f20')
assert(!available('add'));tap('back');tap('cancel')
assert.equal(ui.s.chosen.length,20)
console.log('passed',visits,'focused reviews with matching additions and totals')
