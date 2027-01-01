const fs=require('node:fs'),assert=require('node:assert/strict')
const code=fs.readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0]
new Function(code)
const ui=new Function(code.split('const app=document')[0]+';return {get s(){return s},act,view}')()
function tap(...ids){
 for(const id of ids){
  assert(id==='reset'||ui.view().includes('data-a="'+id+'"'),id)
  ui.act(id)
  assert(!ui.view().includes('undefined'))
 }
}

const expected=[['smaller','here'],['above','expand'],['strip','strip'],['alongside','alongside'],['unknown','unknown']]
let max=0
for(let i=0;i<5;i++)for(let j=0;j<2;j++){
 tap('mode'+i,'ask'+j)
 const value=ui.view().match(/<code>([^<]+)<\/code>/)[1]
 const r=JSON.parse(value)
 assert.deepEqual(Object.keys(r),['layout','cue'])
 assert.equal(r.cue,expected[i][j])
 assert.equal(r.layout,['whole','half','line','beside','unknown'][i])
 max=Math.max(max,Buffer.byteLength(value))
 if(i>1)assert(!ui.view().includes('arrow'))
 const before=ui.view()
 for(const x of ['mode9','ask2','mode1suffix'])ui.act(x)
 assert.equal(before,ui.view())
}
assert(max<=48)
console.log('Ten example responses and invalid control checks passed. Largest result',max,'bytes')
