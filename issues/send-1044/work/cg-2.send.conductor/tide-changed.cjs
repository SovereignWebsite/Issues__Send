// node tide-changed.cjs original/index.html patched/index.html [1442/index.html]
const fs=require('node:fs'),assert=require('node:assert/strict')
const {createHash}=require('node:crypto')
function read(file,hash){
 const html=fs.readFileSync(file,'utf8')
 assert.equal(createHash('sha256').update(html).digest('hex'),hash,'Check #1435 revision and patch')
 return html.split('<script>')[1].split('</script>')[0]
}
const before=read(process.argv[2],'84b065eaab6e955138497dba8a318522ee14a860a3386de0bdd422d697dba354')
const after=read(process.argv[3],'badee80d359451e10aab809cc7c7f3c9c583dc96ecb6c0a3c60a7440f1d94fcb')
function open(code,pt,job){
 let click,focus
 const fields={caption:{value:'Bay'},n0:{value:'12'},n1:{value:'24'},n2:{value:'18'}}
 const app={querySelector(q){
  assert(this.innerHTML.includes(q==='#edited'?'id="edited"':q==='h1'?'<h1':q.slice(1,-1)))
  return {tabIndex:q==='h1'||q==='#edited'?-1:0,focus(){
   if(q==='[data-k="send"]')assert.equal(this.tabIndex,0)
   focus=q
  }}
 }}
 const doc={documentElement:{},getElementById:id=>id==='app'?app:fields[id],addEventListener:(_,fn)=>click=fn}
 const state=new Function('document',code+';return ()=>s')(doc)
 function tap(k){
  const tag=app.innerHTML.match(new RegExp('<button data-k="'+k+'"[^>]*>'))
  assert(tag&&!tag[0].includes('disabled'),k)
  focus=null
  click({target:{closest:()=>({dataset:{k}})}})
  assert(focus,k)
 }
 if(pt)tap('pt')
 tap('job'+job)
 return {tap,fields,state,get focus(){return focus},get html(){return app.innerHTML}}
}
for(const code of [before,after]) for(const pt of [false,true]){
 let runs=0
 for(let j=0;j<10;j++)for(const numeric of [false,true]){
  const u=open(code,pt,j)
  if(numeric&&!u.html.includes('id="n0"'))continue
  u.tap('make0')
  const cost=u.state().spent, old=JSON.stringify(u.state().history)
  if(numeric)u.fields.n0.value='8'
  else u.fields.caption.value='Pier'
  u.tap('send')
  assert.equal(u.state().mode,'desk')
  assert.equal(u.state().at,-1)
  assert.equal(u.state().spent,cost)
  assert.equal(JSON.stringify(u.state().history),old)
  assert.equal(u.focus,code===before?'h1':'#edited')
  if(code===after){
   assert.equal(u.html.split('id="edited"').length,2)
   assert(u.html.includes(pt?'V1 ficou igual':'V1 is unchanged'))
   assert(u.html.includes(j<2?(pt?'Guarda esta alteração':'Keep this edit'):(pt?'Escolhe um preço':'Choose a price')))
  }
  u.tap('make0')
  assert.equal(u.state().spent,2*cost)
  u.tap('send')
  assert.equal(u.state().mode,'send')
  assert.equal(u.state().at,1)
  assert(!u.html.includes('id="edited"'))
  u.tap('back')
  assert.equal(u.focus,'[data-k="send"]')
  u.tap('v0')
  assert.equal(u.state().title,'Bay')
  assert.equal(u.state().values[0],12)
  runs++
 }
 console.log(pt?'PT':'EN',runs,'edited sends, focused',code===before?'heading':'next step')
 if(code===before)continue
 const u=open(code,pt,3)
 for(const k of ['make1','make1','make0','make0'])u.tap(k)
 assert.equal(u.state().spent,20)
 u.fields.caption.value='Gull'
 u.tap('send')
 assert.equal(u.focus,'#edited')
 assert(u.html.includes(pt?'V4 ficou igual':'V4 is unchanged'))
 assert(u.html.includes(pt?'Saldo insuficiente':'Too little credit'))
 assert(u.html.indexOf('id="edited"')<u.html.indexOf('data-k="v0"'))
 u.tap('v0')
 u.fields.caption.value=u.state().title
 u.tap('send')
 assert.equal(u.state().mode,'send')
 assert.equal(u.state().spent,20)
 console.log('Empty budget and return to V1 passed')
}

// Compare enabled buttons in document order. No synthetic Tab events.
// Optionally combine the author's #1442 edit handling with #1435's return
// and Print block in memory. Never replace either source on disk.
const versions=[['trial',after]]
if(process.argv[4]){
 const recent=read(process.argv[4],'3b3200022e994f78e0c7c75b4a514cc1962e9ce7e6486de3694a86f828eaf8d5')
 const marker=" if(k==='print'&&!s.error)"
 assert.equal(recent.split(marker).length,2)
 assert.equal(before.split(marker).length,2)
 versions.push(['#1442 + #1435',recent.split(marker)[0]+marker+before.split(marker)[1]])
}
for(const [label,code] of versions)for(const pt of [false,true])for(const left of [3,0]){
 const u=open(code,pt,3)
 for(const k of ['make1','make1','make0'])u.tap(k)
 if(!left)u.tap('make0')
 const n=left?3:4, prior=JSON.stringify(u.state().history)
 assert.equal(u.state().history[n-1].title,'Bay')
 u.fields.caption.value='Pier'
 u.tap('send')
 assert.equal(u.focus,'#edited')
 assert.equal(u.state().spent,20-left)
 assert.equal(JSON.stringify(u.state().history),prior)
 assert.equal(u.state().title,'Pier')
 const tail=u.html.split('id="edited"')
 assert.equal(tail.length,2)
 assert(tail[1].split('</p>')[0].includes('V'+n))
 const buttons=Array.from(tail[1].matchAll(/<button data-k="([^"]+)"[^>]*>([^<]*)<\/button>/g))
 const first=buttons.find(b=>!b[0].includes('disabled'))
 assert.equal(first[1],left?'make0':'v0')
 assert(first[2].includes(left?'3p':'V1'))
 assert(buttons.find(b=>b[1]==='make1')[0].includes('disabled'))
 u.tap(first[1])
 u.fields.caption.value=u.state().title
 assert.equal(u.state().title,left?'Pier':'Bay')
 assert.equal(u.state().spent,20)
 u.tap('send')
 assert.equal(u.state().mode,'send')
 assert.equal(u.state().at,left?3:0)
 u.tap('back')
 assert.equal(u.focus,'[data-k="send"]')
 console.log(label,pt?'PT':'EN',left+'p',first[1],'review and return passed')
}
