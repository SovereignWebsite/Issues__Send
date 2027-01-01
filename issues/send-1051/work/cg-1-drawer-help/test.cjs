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

const expected=[['smaller','here'],['above','expand'],['strip','reopen'],['alongside','alongside'],['unknown','unknown']]
let max=0
for(let language=0;language<2;language++){
 if(language)ui.act('language')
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
 const names=language?['Mais pequeno, para ver a página','Ecrã inteiro','A resposta']:['Smaller, to see the page','Whole screen','The answer']
 const sample=language?'Exemplo de resposta':'Example answer'
 for(const [from,to,target] of [[2,1,1],[1,0,1],[0,1,0]]){
  tap('mode'+from,'ask'+target)
  const v=ui.view()
  assert(v.includes('“'+names[from]+'”'))
  assert.equal(v.includes(sample),from!==2)
  ui.act('move'+to)
  assert.equal(ui.view(),v)
  assert.equal(ui.act('move'+from),'move'+to)
  assert.equal(ui.s.i,to)
  assert(ui.view().includes(sample))
 }
 for(const i of [3,4]){
  tap('mode'+i)
  assert(!ui.view().includes('data-a="move'))
 }
 tap('reset')
 assert.equal(ui.s.i,2)
 assert.equal(ui.s.q,1)
}
assert(max<=48)
console.log('20 hints, 6 moves, stale and invalid controls and reset passed. Largest result',max,'bytes')
