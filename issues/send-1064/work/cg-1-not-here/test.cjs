const assert=require('node:assert/strict')
const html=require('node:fs').readFileSync(__dirname+'/index.html','utf8')
assert(!/https?:|<(img|svg|form|input)|fetch\(|XMLHttpRequest|(local|session)Storage|indexedDB|cookie|crypto\.|window\.open/i.test(html))
assert.equal((html.split('<script>')[0].match(/<summary>/g)||[]).length,2)
const code=html.split('<script>')[1].split('</script>')[0]
let click,focus
const app={querySelector(q){
 const expected=q[0]==='#'?'id="'+q.slice(1)+'"':q.slice(1,-1)
 assert(app.innerHTML.includes(expected),expected)
 return {focus(){focus=q}}
}}
const doc={documentElement:{classList:{toggle(){}},style:{setProperty(){}}},getElementById:()=>app,addEventListener:(k,fn)=>{if(k==='click')click=fn}}
const ui=new Function('document',code+';return {act,view}')(doc)
function tap(a){
 assert(app.innerHTML.includes('data-a="'+a+'"'),a)
 focus=''
 click({target:{closest:()=>({dataset:{a}})}})
 assert(focus)
 assert(!app.innerHTML.includes('undefined'))
}
function removed(){
 assert(!/Persona FB27|Sail club|Clube de vela|data-a="(name|remove)"/.test(app.innerHTML))
 assert(app.innerHTML.includes(doc.documentElement.lang==='pt-PT'?'Chave removida':'Key removed'))
}
let count=0
for(let i=0;i<7;i++)for(let mask=0;mask<64;mask++){
 tap('restart')
 assert.equal(focus,'#title')
 assert(app.innerHTML.includes('Persona FB27'))
 for(let j=0;j<i;j++)tap('tone')
 for(const [bit,a] of ['pt','dark','side','name','why','preview'].entries())if(mask&(1<<bit))tap(a)
 assert(app.innerHTML.includes(mask&1?'Não aqui':'Not here'))
 if(mask&8)assert(app.innerHTML.includes(mask&1?'Clube de vela':'Sail club'))
 tap('remove')
 assert.equal(focus,'#notice')
 removed()
 assert.equal(app.innerHTML.includes('class="slip warm"'),!!(mask&32))
 assert.equal(app.innerHTML.includes('<aside'),!!(mask&4))
 const snapshot=app.innerHTML
 ui.act('remove');ui.act('name')
 assert.equal(ui.view(),snapshot)
 for(const a of ['preview','pt','dark','side','tone','why','preview']){
  tap(a)
  removed()
 }
 count++
}
console.log('passed',count,'removal states, repeat removal, stale naming, preview, settings, reset and focus requests')
