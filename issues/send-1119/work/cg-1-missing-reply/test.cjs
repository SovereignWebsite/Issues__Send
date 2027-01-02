const assert=require('node:assert/strict')
const vm=require('node:vm')
const html=require('node:fs').readFileSync(__dirname+'/index.html','utf8')
const nodes={}
function node(){
  return {children:[],setAttribute(k,v){this[k]=v},focus(){},append(x){this.children.push(x)},replaceChildren(...xs){this.children=xs}}
}
for(const [,id] of html.matchAll(/id="(\w+)"/g)) nodes[id]=node()
const ctx=vm.createContext({document:{getElementById:id=>nodes[id],createElement:node}})
const run=s=>vm.runInContext(s,ctx)
run(html.split('<script>')[1].split('</script>')[0])
function press(i=0){
  const old=nodes.actions.children[i]
  assert(old)
  old.onclick()
}
let cases=0
for(let n=1;n<=20;n++){
  for(const result of ['yes','no','delay']){
    for(const complete of [false,true]){
      nodes.at.value=n
      nodes.case.value=result
      nodes.reset.onclick()
      assert.equal(run('phase'),'before')
      press()
      const count=n-Number(result==='no')
      const before=nodes.actions.children[0]
      assert.equal(nodes.actions.children.length,1)
      assert.equal(nodes.count.textContent,(n-1)+' moved · 1 to check · '+(20-n)+' waiting')
      assert.equal(nodes.files.children[n-1].className,'unknown')
      assert.equal(nodes.files.children.filter(li=>li.className==='moved').length,n-1)
      assert.equal(run('writes.length'),count)
      press()
      if(result==='delay'){
        assert.equal(run('phase'),'offline')
        assert.equal(nodes.files.children[n-1].className,'unknown')
        assert.equal(nodes.actions.children.length,1)
        assert.equal(run('writes.length'),count)
        press()
      }
      before.onclick()
      assert.equal(run('drive.size'),count)
      assert.equal(run('writes.length'),count)
      assert.equal(run('checked'),result==='delay'?2:1)
      assert.equal(nodes.files.children[n-1].className,result==='no'?'waiting':'moved')
      if(count<20) assert.equal(nodes.actions.children[0].textContent,'Move remaining '+(20-count))
      if(complete && count<20) press()
      const total=complete?20:count
      assert.equal(run('writes.join()'),Array.from({length:total},(_,i)=>i).join())
      assert.equal(run('drive.size'),total)
      if(total){
        press(Number(total<20))
        assert.equal(run('phase'),'review')
        press()
        assert.equal(run('drive.size'),total)
        press(Number(total<20))
        assert.equal(nodes.actions.children[1].textContent,'Bring back '+total)
      }
      press(1)
      assert.equal(run('phase'),'back')
      assert.equal(run('drive.size'),0)
      assert(nodes.files.children.every(li=>li.className==='here'))
      cases++
    }
  }
}
console.log(cases+' simulated paths passed')
