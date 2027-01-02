// node page-or-all.cjs path/to/patched/index.html   Node 24, simulated document
const assert=require('node:assert/strict')
const fs=require('node:fs')
const html=fs.readFileSync(process.argv[2],'utf8')
const js=html.split('<script>')[1].split('</script>')[0]
const events={}
let focus
const app={querySelector(q){
  assert.ok(this.innerHTML.includes(q==='h1'?'<h1':q.slice(1,-1)))
  return {focus(){focus=q}}
}}
const document={getElementById:id=>id==='app'?app:{},addEventListener:(k,f)=>events[k]=f}
const state=new Function('document',js+';return ()=>s')(document)
const button=k=>app.innerHTML.match(new RegExp('<button data-k="'+k+'"[^>]*>'))?.[0]
function tap(k){
  assert.ok(button(k)&&!button(k).includes('disabled'),k)
  focus=null
  events.click({target:{closest:()=>({dataset:{k}})}})
  assert.ok(focus)
}
const ids=Array.from({length:20},(_,i)=>i+1)
const at=i=>Math.ceil(i/5)
const addText=()=>app.innerHTML.match(/<button data-k="add"[^>]*>([^<]+)<\/button>/)?.[1]
const addLabel=gaps=>'Add '+(gaps.length===1?'Harbour '+String(gaps[0]).padStart(2,'0')+'.jpg':gaps.length)+' to selection'
function verifyOne(gap){
  tap('whole')
  assert.equal(addText(),addLabel([gap]))
  const prior=state().chosen.slice()
  if(button('switch')){
    tap('switch')
    assert.equal(addText(),addLabel([gap]))
    tap('switch')
    assert.equal(addText(),addLabel([gap]))
  }
  tap('add')
  assert.deepEqual(state().chosen,prior.concat(gap))
  tap('undo')
  assert.deepEqual(state().chosen,prior)
}
// The reviewer arrived at page 4 via the range 02 to 20.
tap('begin');tap('f2');tap('p4');tap('f20');tap('add')
verifyOne(1)
for(const gap of ids){
  tap('reset')
  for(const i of ids) if(i!==gap){tap('p'+at(i));tap('f'+i)}
  tap('p'+at(gap))
  verifyOne(gap)
}
console.log('02–20 and all 20 single missing names, confirmation and Undo passed')
let reviews=0, full=0
for(const p of [1,2,3,4]){
  const here=ids.filter(i=>at(i)===p)
  const elsewhere=ids.filter(i=>at(i)!==p)
  for(let mask=0;mask<32;mask++)for(const other of [[],elsewhere.slice(0,1),elsewhere]){
    const prior=[...other,...here.filter((_,i)=>mask&(1<<i))]
    tap('reset')
    for(const i of prior){tap('p'+at(i));tap('f'+i)}
    tap('p'+p)
    for(const [key,target] of [['here',here],['whole',ids]]){
      const missing=target.filter(i=>!prior.includes(i))
      const expected=[...prior,...missing]
      assert.equal(button(key).includes('disabled'),!missing.length)
      if(!missing.length){full++;continue}
      const undo=state().undo
      tap(key)
      assert.equal(focus,'h1')
      assert.equal(addText(),addLabel(missing))
      assert.ok(!button('edit')&&!button('here')&&!button('whole'))
      assert.ok(app.innerHTML.includes(key==='here'?'Check all 5 on page '+p:'Check all 20 across 4 pages'))
      assert.ok(app.innerHTML.includes('Total after adding: '+expected.length+'.'))
      const seen=[...app.innerHTML.matchAll(/Harbour (\d+)\.jpg<\/b><span>(To add|Already selected)<\/span>/g)]
      assert.deepEqual(seen.map(m=>+m[1]),target)
      assert.deepEqual(seen.filter(m=>m[2]==='To add').map(m=>+m[1]),missing)
      assert.deepEqual(state().chosen,prior)
      if(key==='whole') events.keydown({key:'Escape',preventDefault(){}})
      else tap('cancel')
      assert.deepEqual(state().chosen,prior)
      assert.equal(state().undo,undo)
      tap(key);tap('add')
      assert.deepEqual(state().chosen,expected)
      assert.equal(state().p,p)
      events.click({target:{closest:()=>({dataset:{k:'add'}})}})
      assert.deepEqual(state().chosen,expected)
      tap('undo')
      assert.deepEqual(state().chosen,prior)
      assert.equal(state().p,p)
      assert.equal(focus,'h1')
      reviews++
    }
  }
}
console.log(reviews,'reviews, cancellations, repeated confirmations and undo passed.',full,'full choices disabled.')
