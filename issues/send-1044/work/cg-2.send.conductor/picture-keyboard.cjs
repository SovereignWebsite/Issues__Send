// Node 24. Run only with the reviewed offline #1344 drawing at 7278e8b2.
const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const html = fs.readFileSync(process.argv[2], 'utf8')
assert.equal(require('node:crypto').createHash('sha256').update(html.replace(/\r\n/g,'\n')).digest('hex'),
  'a78e335ca964ffba990b8dfd50f873fd43115e44d6e726a1555541b2caa4f816',
  'Use the unmodified #1344 drawing at 7278e8b2')
const trial = process.argv.includes('--trial')
let script = html.split('<script>')[1].split('</script>')[0]
function replaceOnce(before, after) {
  assert.equal(script.split(before).length, 2)
  script = script.replace(before, after)
}
if (trial) {
  // Keep a stable button ID while the drawing replaces the list.
  replaceOnce('function run(k,v){', `function run(k,v){
 let target=''
 if(k==='back' || k==='confirm'){
  if(s.mode==='read'||s.mode==='rename')target=s.mode+'-'+s.id
  if(s.mode==='review')target='review'
 }
 if(k.startsWith('add-'))target='read-'+k.slice(4)
 if(k.startsWith('remove-')){
  const id=Number(k.slice(7)),pos=s.inside.indexOf(id)
  const next=s.inside[pos+1]??s.inside[pos-1]
  target=next===undefined?'add-'+id:'read-'+next
 }`)
  replaceOnce("else app.querySelector('h1').focus()",`else {
   const button=target && app.querySelector('[data-do="'+target+'"]')
   const destination=button || app.querySelector('h1')
   destination.focus()
 }`)
}

const events={}, theme={}, error={}
let focus, name
const element=id=>({focus(){ focus=id },select(){}})
const app={
  set innerHTML(value) {
    this.html=value
    name=value.includes('id="name"')? {...element('name'),value:''}:null
  },
  querySelector(selector) {
    if(selector==='h1')return element('h1')
    const id=selector.match(/^\[data-do="([^"]+)"\]$/)[1]
    return this.html.includes('data-do="'+id+'"') ? element(id) : null
  }
}
const document={
  getElementById:id=>({app,theme,name,error})[id],
  addEventListener(type,fn){ events[type]=fn }
}
vm.runInNewContext(script,{document},{timeout:1000})
let total=0, returned=0
function expectReturn(id){
  total++
  if(focus===id)returned++
  assert.equal(focus,trial?id:'h1')
  assert(app.querySelector('[data-do="'+id+'"]'))
}
function press(key){
  assert(app.querySelector('[data-do="'+key+'"]'),key)
  focus=null
  events.click({target:{closest:()=>({dataset:{do:key}})}})
}
function escape(){
  focus=null
  events.keydown({key:'Escape'})
}
function rename(value){
  name.value=value
  focus=null
  app.onsubmit({preventDefault(){}})
}
function advice(){
  const reason=app.html.indexOf('A chat that resizes the picture can strip them out.')
  const action=app.html.indexOf('Send it as a file.')
  assert(reason>=0 && action>reason)
  assert(app.html.lastIndexOf('data-do="add-')<reason)
  assert(action<app.html.indexOf('data-do="review"'))
}
advice()
for(const id of [2,3]){
  press('add-'+id)
  expectReturn('read-'+id)
  advice()
}
for(const id of [0,1,2,3]){
  for(const leave of [escape,()=>press('back')]){
    press('read-'+id);assert.equal(focus,'h1')
    leave();expectReturn('read-'+id)
    press('rename-'+id);assert.equal(focus,'name')
    leave();expectReturn('rename-'+id)
  }
}
press('rename-0')
rename('Route')
assert.equal(focus,'name')
assert.match(error.textContent,/already inside/)
rename('Lantern')
expectReturn('rename-0')
assert(app.html.includes('aria-label="Rename Lantern.txt"'))
press('review')
assert.equal(focus,'h1')
assert(app.html.includes('Send it as a file.'))
escape()
expectReturn('review')
press('remove-1');expectReturn('read-2')
press('remove-3');expectReturn('read-2')
press('remove-2');expectReturn('read-0')
press('remove-0');expectReturn('add-0')
assert(app.html.includes('No files inside.'))
assert(!app.html.includes('data-do="review"'))
press('add-1');expectReturn('read-1')
advice()
press('read-1')
assert(app.html.includes('lighthouse'))
escape();expectReturn('read-1')
console.log(trial?'Trial':'Original',returned,'of',total,'requests returned to the proposed button.')
console.log('Add, read, rename, duplicate recovery, review, remove, empty list and advice passed.')
