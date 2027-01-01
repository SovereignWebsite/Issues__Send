// Run beside first-press.html with Node 24.
const assert=require('node:assert/strict')
const html=require('node:fs').readFileSync(__dirname+'/first-press.html','utf8')
assert(!/https?:|fetch\(|XMLHttpRequest|storage|cookie|<form|<a |<textarea|window\.open/i.test(html))
const script=html.split('<script>')[1].split('</script>')[0]
function play(hash,lang,label){
 let press,focus
 const mode={}
 const stage={addEventListener(type,handler){assert.equal(type,'click');press=handler}}
 const doc={documentElement:{},getElementById(id){
  if(id==='stage')return stage
  if(id==='mode')return mode
  assert(stage.innerHTML.includes('id="'+id+'"'))
  return {focus(){focus=id}}
 }}
 const window={addEventListener(type){assert.equal(type,'hashchange')}}
 new Function('document','location','window',script)(doc,{hash},window)
 assert.equal(doc.documentElement.lang,lang)
 const note=stage.innerHTML
 assert.equal((note.match(/<button /g)||[]).length,1)
 assert(note.includes('>'+label+'</button>'))
 assert(!/<input|<fieldset|Thank you|Obrigado/.test(note))
 press({target:{id:'open'}})
 const choices=stage.innerHTML
 assert.equal(focus,'heading')
 const rows=[...choices.matchAll(/<input type="radio" name="greeting"([^>]*)>([^<]+)/g)]
 assert.equal(rows.length,3)
 assert.equal(new Set(rows.map(row=>row[2])).size,3)
 assert.deepEqual(rows.map(row=>row[1].includes('checked')),[true,false,false])
 assert.equal(rows[0][2],lang==='pt-PT'?'Obrigado!':'Thank you!')
 assert.equal((choices.match(/<button /g)||[]).length,1)
 assert(choices.includes('id="back"'))
 press({target:{id:'back'}})
 assert.equal(focus,'open')
 assert.equal(stage.innerHTML,note)
 return {first:mode.textContent+note.replace('>'+label+'</button>','></button>'),choices}
}
for(const [lang,a,b] of [
 ['en-GB','Make one back','Choose a reply card'],
 ['pt-PT','Retribuir','Escolher um cartão de resposta']
]){
 const prefix='#'+lang.slice(0,2)
 const left=play(prefix+'-a',lang,a)
 const right=play(prefix+'-b',lang,b)
 assert.deepEqual(left,right)
 if(lang==='en-GB')assert.deepEqual(play('',lang,a),left)
 console.log(lang,'only the starting label differs. Same three choices, initial selection and return.')
}
