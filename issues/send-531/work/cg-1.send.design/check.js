// Run with node check.js in this folder. No browser or external dependencies.
const fs=require('node:fs')
function assert(ok,msg){if(!ok)throw Error(msg)}
class Element{
  constructor(){this.children=[];this.attr={}}
  append(...items){this.children.push(...items)}
  replaceChildren(...items){this.children=items}
  setAttribute(k,v){this.attr[k]=v}
  focus(){}
}
const elements={}
const find=s=>elements[s]??=new Element()
const choices=Array.from({length:3},()=>new Element())
const opts=Array.from({length:3},()=>new Element())
const doc={
  querySelector:find,querySelectorAll:s=>s==='input'?opts:choices,
  createElement:()=>new Element(),head:new Element()
}
const windowMock={}
const boot=fs.readFileSync('start.js','utf8')
const study=fs.readFileSync('study.js','utf8')
const init=Function('document','window','crypto',boot+';return ()=>{'+study+';return {control,show}}')
const execute=init(doc,windowMock,{randomUUID:()=> '0'.repeat(32)})
assert(!doc.head.children.length,'No script before a choice')
choices[0].onclick()
assert(doc.head.children[0].src==='study.js','Load only on demand')
execute()
doc.head.children[0].onload()
const art=()=>find('#art').innerHTML, press=i=>find('#controls').children[i].onclick()
function visual(){
  assert(art().includes('<title')&&!/undefined|NaN|Infinity|<image|<script/.test(art()),'Drawing')
  assert(find('figcaption').textContent,'Alternative description')
}
for(const c of choices){c.onclick();visual()}
assert(doc.head.children.length===1,'Load once')

choices[0].onclick()
const first=art(),id=find('figcaption').textContent
press(0)
assert(first!==art()&&find('figcaption').textContent!==id,'One bit changes the sky')
press(0)
assert(art()===first,'Same ID, same drawing')
for(let i=0;i<3;i++){
  choices[i].onclick()
  const before=art()
  press(0);visual();assert(art()!==before,'Change drawing')
  for(let j=0;j<3;j++){
    opts[j].onchange()
    find('#open').onclick()
    if(j===1){
      assert(find('#result').textContent.includes('Waiting'),'Two parts')
      find('#open').onclick()
    }
    assert(find('#result').textContent.includes('Simulated opening'),'Open')
  }
}
console.log('Passed three studies and nine audience paths')
