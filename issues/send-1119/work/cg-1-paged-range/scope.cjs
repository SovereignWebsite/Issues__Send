// Selection simulation. No real files.
const assert=require('node:assert/strict')
const code=require('node:fs').readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0]
const events={},app={querySelector:()=>({focus(){}})}
const doc={getElementById:id=>id==='app'?app:{},addEventListener:(k,f)=>events[k]=f}
const ui=new Function('document',code+';return {run,get s(){return s}}')(doc)
const ids=Array.from({length:20},(_,i)=>i+1)
const page=i=>Math.ceil(i/5)
const available=k=>new RegExp('<button data-k="'+k+'"(?![^>]*disabled)').test(app.innerHTML)
function tap(k){assert(available(k),k);ui.run(k)}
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
  assert(html.includes('Add '+n+' to selection'))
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
