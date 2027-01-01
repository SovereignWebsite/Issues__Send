const assert=require('node:assert/strict')
const html=require('node:fs').readFileSync(__dirname+'/index.html','utf8')
const code=html.split('<script>')[1].split('</script>')[0]
new Function(code)
const ui=new Function(code.split('const app=document')[0]+';return {get s(){return s},act,view,size}')()
const has=k=>ui.view().includes('data-do="'+k+'"')
function press(...keys){
 for(const key of keys){
  if(key!=='reset')assert(has(key),key)
  ui.act(key)
  assert(!ui.view().includes('undefined'))
 }
}
for(let mask=0;mask<16;mask++){
 press('reset','remove-0','remove-1')
 let total=120
 for(let i=0;i<4;i++)if(mask&(1<<i)){
  press('add-'+i)
  total+=[4,3,2,5][i]
  ui.act('add-'+i)
  assert.equal(ui.size(),total)
  press('read-'+i,'back')
 }
 assert.equal(has('review'),mask!==0)
 const before=JSON.stringify(ui.s.inside)
 press('locked')
 assert(!has('save'))
 ui.act('save')
 assert.equal(ui.s.mode,'locked')
 press('back')
 if(!mask){ui.act('review');assert.equal(ui.s.mode,'edit');continue}
 press('review')
 assert(ui.view().includes('Simulate saving '+total+' KB'))
 assert(ui.view().indexOf('unencrypted ZIP')<ui.view().indexOf('data-do="save"'))
 assert(ui.view().includes('Send it as a file.'))
 ui.act('remove-0')
 ui.act('add-1')
 assert.equal(JSON.stringify(ui.s.inside),before)
 press('back','review','save')
 assert(ui.view().includes('No file was created.'))
 assert(!has('save'))
 press('back')
 assert.equal(JSON.stringify(ui.s.inside),before)
}
press('reset','rename-0')
for(const name of ['','  ','route','Route ','file.txt','x'.repeat(33)]){
 ui.act('confirm',name)
 assert.equal(ui.s.mode,'rename')
 assert(ui.s.note)
}
ui.act('confirm',' Tickets ')
press('add-3')
assert.equal(ui.s.names[3],'Tickets 2')
press('read-0')
assert(ui.view().includes('Lantern walk'))
press('back','remove-0','add-0')
assert.equal(ui.s.names[0],'Programme')
console.log('16 sets, counts, review, separate locked route, rename and recovery passed')
const cover={classList:{remove(){},toggle(){}}},app={querySelector:q=>{
 if(q!=='h1'&&!app.innerHTML.includes(q.slice(1,-1)))return null
 return {focus(){focused=q}}
}}
let focused
const listeners={}
const doc={getElementById:id=>({app,theme:{},cover})[id],addEventListener(k,fn){listeners[k]=fn}}
const state=new Function('document',code+';return ()=>s')(doc)
const drop={target:{closest:()=>cover},preventDefault(){}}
doc.ondrop(drop)
assert.equal(state().inside.length,2)
app.ondragstart({target:{closest:()=>({dataset:{do:'add-2'}})},dataTransfer:{setData(){}}})
doc.ondrop(drop)
assert.deepEqual(state().inside,[0,1,2])
console.log('Simulated internal drag and ignored external drop passed')

function tap(key){
 if(key==='escape')listeners.keydown({key:'Escape'})
 else listeners.click({target:{closest:()=>({dataset:{do:key}})}})
}
function onButton(key){assert.equal(focused,'[data-do="'+key+'"]')}
onButton('read-2')
for(const key of ['read-1','locked','review']){
 tap(key)
 assert.equal(focused,'h1')
 tap('escape')
 onButton(key)
}
tap('review');tap('save');tap('back');onButton('review')
tap('remove-1');onButton('read-2')
tap('remove-2');onButton('read-0')
tap('remove-0');onButton('add-0')
console.log('Row, review, locked route, empty list and Escape focus requests passed')
