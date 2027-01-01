// Node 24. Run with #1380 at 8dcba2f9. No browser or file operations in the drawing.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const html=fs.readFileSync(process.argv[2],'utf8').replace(/\r\n/g,'\n')
assert.equal(require('node:crypto').createHash('sha256').update(html).digest('hex'),
 'c978795ada412fd4aec94878917549156f5b54b3c62afbb702a2f8528fa12bf7','Expected #1380 at 8dcba2f9')
const source=html.split('<script>')[1].split('</script>')[0]
function replaceOnce(text,old,next){
 assert.equal(text.split(old).length,2)
 return text.replace(old,()=>next)
}
// Reuse the existing focus change. Keep the visible note and its description together.
let trial=replaceOnce(source,"finish('Previous selection restored on every page.')",`finish(restored())`)
trial=replaceOnce(trial,'function act(k){',`function restored(){
 if(!s.chosen.length)return 'Undo complete. No files selected.'
 if(s.chosen.length===1){
  const i=s.chosen[0]
  return 'Undo complete. Only '+name(i)+' is selected, on page '+page(i)+'.'
 }
 const pages=[1,2,3,4].filter(p=>s.chosen.some(i=>page(i)===p))
 return 'Undo complete. '+s.chosen.length+' selected on '+(pages.length===1?'page ':'pages ')+pages.join(', ')+'.'
}
function act(k){`)
trial=replaceOnce(trial,'<h1 tabindex="-1">',`<h1 tabindex="-1"'+(s.note?' aria-describedby="feedback"':'')+'>`)
trial=replaceOnce(trial,"'<p class=\"slip\">'+s.note","'<p class=\"slip\" id=\"feedback\">'+s.note")
// A new page should not describe a previous action as if it just happened.
trial=replaceOnce(trial,"s.p=i;return","s.p=i;s.note='';return")
function run(script,revised){
 const events={},theme={}
 let focus
 const app={querySelector(q){
  assert(this.innerHTML.includes(q==='h1'?'<h1':q.slice(1,-1)),q)
  return {focus(){focus=q}}
 }}
 const doc={getElementById:id=>id==='app'?app:theme,addEventListener:(k,f)=>events[k]=f}
 const ui=new Function('document',script+';return ()=>s')(doc)
 function tap(key){
  assert(app.innerHTML.includes('data-k="'+key+'"'),key)
  focus=null
  events.click({target:{closest:()=>({dataset:{k:key}})}})
  assert(focus)
 }
 function choose(i){tap('p'+Math.ceil(i/5));tap('f'+i)}
 function description(){
  assert.equal(focus,'h1')
  const id=app.innerHTML.match(/<h1 [^>]*aria-describedby="([^"]+)"/)?.[1]
  if(!id)return ''
  const parts=app.innerHTML.split('id="'+id+'">')
  assert.equal(parts.length,2)
  return parts[1].split('</p>')[0]
 }
 let count=0,linked=0
 function path(prior,a,b){
  tap('reset')
  prior.forEach(choose)
  tap('begin');choose(a);choose(b)
  assert.equal(description(),'')
  const want=new Set(prior)
  for(let i=Math.min(a,b);i<=Math.max(a,b);i++)want.add(i)
  tap('add')
  assert.deepEqual(new Set(ui().chosen),want)
  if(revised)assert(description().startsWith('Added '+(want.size-prior.length)+'.'))
  tap('undo')
  assert.deepEqual(ui().chosen,prior)
  assert.equal(ui().p,Math.ceil(b/5))
  const text=description()
  if(text)linked++
  const pageNumbers=[...new Set(prior.map(i=>Math.ceil(i/5)))].sort()
  const result=prior.length===0?'No files selected.':prior.length===1?
   'Only Harbour '+String(prior[0]).padStart(2,'0')+'.jpg is selected, on page '+pageNumbers[0]+'.':
   prior.length+' selected on '+(pageNumbers.length===1?'page ':'pages ')+pageNumbers.join(', ')+'.'
  assert.equal(text,revised?'Undo complete. '+result:'')
  if(prior[0]===2&&a===4&&b===17)console.log('02 then 04–17:',text||'No description linked to heading')
  tap('p'+Math.ceil(a/5))
  assert.equal(description(),'')
  assert.deepEqual(ui().chosen,prior)
  tap('begin')
  assert.equal(description(),'')
  tap('cancel')
  assert.deepEqual(ui().chosen,prior)
  if(revised)assert.equal(description(),'Range cancelled. Your selection is unchanged.')
  count++
 }
 path([2],4,17)
 path([],17,4)
 path([20,2,8],4,17)
 path([2,3],17,4)
 for(let a=1;a<=20;a++)for(let b=1;b<=20;b++){
  if(Math.ceil(a/5)===Math.ceil(b/5))continue
  path([a],a,b)
 }
 console.log(revised?'Trial':'Original',linked+'/'+count,'undo descriptions. All selections and pages matched.')
}
run(source,false)
run(trial,true)
