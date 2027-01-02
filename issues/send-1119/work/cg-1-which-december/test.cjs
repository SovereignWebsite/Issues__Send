const assert=require('node:assert/strict')
const vm=require('node:vm')
const html=require('node:fs').readFileSync(__dirname+'/index.html','utf8')
const ids={}
function element(){
 return {children:[],append(child){child.parentNode=this;this.children.push(child)},
  replaceChildren(...list){this.children.forEach(c=>c.parentNode=null);this.children=[];list.forEach(c=>this.append(c))},
  focus(){this.focused=true}}
}
for(const [,key] of html.matchAll(/id="(\w+)"/g))ids[key]=element()
const c=vm.createContext({document:{getElementById:key=>ids[key],createElement:element}})
const run=code=>vm.runInContext(code,c)
run(html.split('<script>')[1].split('</script>')[0])
const expected={
 taken:['Breakwater','Anchor','Jetty','Gull','Cloud','Quay','Compass'],
 sent:['Lantern','Ferry','Jetty','Gull','Cloud','Quay','Map']
}
const original=run('JSON.stringify(files)')
const names=()=>ids.move.children.map(li=>li.innerHTML.match(/<b>(.*?)\.jpg/)[1])
function press(i){
 const b=ids.actions.children[i]
 b.onclick()
 b.onclick() // detached control must be harmless
}
let paths=0
for(const basis of ['taken','sent']){
 for(const changes of [0,1,2,3]){
  for(const cancel of [false,true]){
   ids[basis].onchange()
   let key=basis
   for(let j=0;j<changes;j++){
    press(1)
    key=key==='taken'?'sent':'taken'
   }
   assert.deepEqual(names(),expected[key])
   assert.match(ids.explain.textContent,/add 3 and remove 3/)
   assert.equal(run("date('2026-12-01')"),'1 Dec 2026')
   assert.equal(run("date('2027-01-01')"),'1 Jan 2027')
   assert.equal(ids.stay.children.length,13)
   const stayed=ids.stay.children.map(x=>x.innerHTML).join('')
   assert.equal(stayed.split('Already there').length-1,2)
   assert.equal(stayed.split('Not a picture').length-1,4)
   assert.equal(stayed.split('unknown').length-1,2)
   assert.equal(stayed.split('Moves if').length-1,3)
   assert.equal(ids.move.children.filter(x=>x.innerHTML.includes('Stays if')).length,3)
   press(0)
   assert(ids.choice.disabled)
   assert.equal(ids.actions.children[0].textContent,'Cancel')
   assert.equal(run('JSON.stringify(files)'),original)
   if(cancel) press(0)
   else {
    press(1)
    assert.deepEqual(names(),expected[key])
    const after=JSON.parse(run('JSON.stringify(files)'))
    for(const f of JSON.parse(original)){
     if(expected[key].includes(f.name.split('.')[0]))f.place='December 2026'
     assert.deepEqual(after[f.id],f)
    }
    assert.equal(after.filter(f=>f.place==='December 2026').length,9)
    press(0)
   }
   assert.equal(run('JSON.stringify(files)'),original)
   assert(!ids.choice.disabled)
   assert.deepEqual(names(),expected[key])
   paths++
  }
 }
}
console.log(paths+' simulated paths passed')
