const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const html=fs.readFileSync(__dirname+'/december-sort.html','utf8')
assert.doesNotMatch(html,/href=|src=|fetch\(|localStorage|sessionStorage|XMLHttpRequest|<input/)
const code=html.split('<script>')[1].split('</script>')[0]
function trial(){
 let focused
 const point=id=>({focus(){focused=id}})
 const has=k=>app.innerHTML.includes('data-do="'+k+'"')
 const app={querySelector(selector){
  const id=selector.split('"')[1]
  assert.ok(has(id))
  return point(id)
 }}
 const document={getElementById(id){return id==='app'?app:app.innerHTML.includes('id="'+id+'"')?point(id):null}}
 const ctx=vm.createContext({document})
 const ui=vm.runInContext(code+';({act,get data(){return s.rows}})',ctx)
 function press(...keys){
  for(const key of keys){
   focused=null
   if(key==='Escape'){
    let prevented=false
    app.onkeydown({key,preventDefault(){prevented=true}})
    assert.ok(prevented)
   }else{
    assert.ok(has(key),key)
    app.onclick({target:{closest:()=>({dataset:{do:key}})}})
   }
   assert.equal(focused,['stay','move','all'].includes(key)?key:'title')
   assert.doesNotMatch(app.innerHTML,/undefined|NaN/)
  }
 }
 const rows=()=>JSON.parse(JSON.stringify(ui.data))
 const original=rows()
 assert.equal(original.length,20)
 return {ui,app,press,rows,original,has}
}
const change=['Jetty.jpg','Map.png','Ferry.webp','Flyer.png','Stars.jpg','Lamps.jpg','Table.png','Clouds.JPG']
for(const role of ['choir organiser','photographer','archivist']){
 const {ui,app,press,rows,original,has}=trial()
 assert.ok(!has('apply')&&!has('undo'))
 ui.act('apply')
 press('review')
 assert.match(app.innerHTML,/2 pictures here/)
 assert.match(app.innerHTML,/10 will be here/)
 assert.match(app.innerHTML,/class="actions"><button data-do="cancel"[^>]*>Cancel<\/button><button data-do="apply"/)
 assert.ok(!has('review'))
 ui.act('review')
 assert.deepEqual(rows(),original)
 press('cancel')
 assert.deepEqual(rows(),original)
 press('review')
 if(role==='choir organiser'){
  press('stay')
  assert.equal(app.innerHTML.match(/<li>/g).length,12)
  assert.match(app.innerHTML,/Poster.jpg.pdf/)
  assert.match(app.innerHTML,/Sent date unknown/)
  assert.match(app.innerHTML,/other pictures/)
  press('top','cancel','review')
 }else if(role==='photographer'){
  press('move')
  assert.equal(app.innerHTML.match(/<li>/g).length,8)
  for(const name of change)assert.ok(app.innerHTML.includes(name))
  assert.match(app.innerHTML,/1 Dec 2026/)
  assert.match(app.innerHTML,/31 Dec 2026/)
  press('Escape','review','move')
 }else{
  press('stay')
  for(const name of ['Pier.jpg','Footbridge.jpg','Beach.jpg','Lights.jpg','Tree.webp'])assert.ok(app.innerHTML.includes(name))
  assert.equal(app.innerHTML.match(/Already there/g).length,2)
  assert.equal(app.innerHTML.match(/Outside December 2026/g).length,3)
  press('all','top')
 }
 assert.deepEqual(rows(),original)
 press('apply')
 const expected=original.map(row=>change.includes(row.name)?{...row,folder:'December pictures'}:row)
 assert.deepEqual(rows(),expected)
 assert.match(app.innerHTML,/10 pictures here/)
 ui.act('apply')
 assert.deepEqual(rows(),expected)
 press('move','top','undo')
 assert.deepEqual(rows(),original)
 assert.ok(!has('undo'))
 ui.act('undo')
 assert.deepEqual(rows(),original)
 press('review','cancel')
 assert.deepEqual(rows(),original)
 console.log(role,'passed: 20 records restored')
}
