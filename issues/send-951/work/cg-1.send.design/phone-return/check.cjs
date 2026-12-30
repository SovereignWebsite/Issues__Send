const vm=require('node:vm'), assert=require('node:assert/strict'),html=require('fs').readFileSync('phone.html','utf8')
const js=html.split('<script>')[1].split('</script>')[0]
let n=0
for (const width of [320,390,832,833,1280]){
 let chat,fn,escape
 const narrow={matches:width<=832,addEventListener(_,cb){this.resize=cb}}
 const items={},doc={getElementById(id){assert.ok(items[id],id);return items[id]},body:{classList:{toggle(_,b){chat=b}}},addEventListener(k,f){escape=()=>f({key:'Escape'})}}
 for (const m of html.matchAll(/id="([^"]+)"/g)){
   let id=m[1];assert.ok(!items[id]);items[id]={id,checked:false,focus(){assert.ok(!this.hidden,id);doc.activeElement=this},click(){assert.ok(!this.hidden,id);this.focus();this.onclick()},contains(){return false}}
 }
 vm.runInNewContext(js,{document:doc,matchMedia:()=>narrow,setTimeout(f){fn=f},clearTimeout(){}})
 const {ask,stop,example,stay,allow,learn,draft,view,reverse,back,again,undo,reset,outcome}=items
 for(let dirty of [false,true]){
  reset.click();example.checked=dirty;example.onchange()
  const before=draft.textContent
  if(dirty){ask.click();escape();assert.equal(outcome.textContent,'Still on Send');again.click();n++}
  const go=()=>{ask.click();if(dirty)allow.click()}
  go();const stale=fn;escape();assert.equal(outcome.textContent,'Stopped');again.click();go();stale();assert.equal(items.running.hidden,false);n++
  const second=fn;reset.click();second();assert.ok(learn.hidden&&!ask.hidden);n++
  example.checked=dirty;example.onchange();go();fn();assert.ok(!learn.hidden&&!chat);assert.equal(doc.activeElement.id,width<=832?'target':'outcome');n++
  if(narrow.matches){back.click();assert.ok(chat&&!learn.hidden);view.click();assert.ok(!chat);reverse.click()}else{undo.click()}
  assert.ok(learn.hidden&&chat);assert.equal(draft.textContent,before);n++
  again.click();go();fn();if(narrow.matches)escape();undo.click();assert.equal(draft.textContent,before);n++
 }
}
console.log(n,'simulated state checks')
