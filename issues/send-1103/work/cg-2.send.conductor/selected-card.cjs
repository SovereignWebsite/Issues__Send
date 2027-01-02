// Run beside selected-card.html with Node 24.
const assert=require('node:assert/strict')
const html=require('node:fs').readFileSync(__dirname+'/selected-card.html','utf8')
assert(!/https?:|fetch\(|XMLHttpRequest|storage|cookie|<form|<a |<textarea|window\.open/i.test(html))
const script=html.split('<script>')[1].split('</script>')[0]
function start(hash){
 let change,correct,reloads=0
 const stage={addEventListener(type,f){assert.equal(type,'change');change=f}}
 const mode={},current={}
 const doc={documentElement:{},getElementById:id=>({stage,mode,current})[id]}
 const win={addEventListener(type,f){assert.equal(type,'hashchange');correct=f}}
 const loc={hash,reload(){reloads++}}
 new Function('document','location','window',script)(doc,loc,win)
 const view=stage.innerHTML
 if(!change){
  assert(view.includes('Check the address'))
  assert(!/input|legend|Thank you|Obrigado|Choose a card|Escolhe um cartão/.test(view))
  return {fix(next){loc.hash=next;correct();assert.equal(reloads,1);return start(loc.hash)}}
 }
 const heading=view.match(/<h1>(.*?)<\/h1>/)[1]
 const first=view.match(/<legend id="current">(.*?)<\/legend>/)[1]
 const choices=[...view.matchAll(/<input type="radio" name="greeting" value="(\d)" autocomplete="off"( checked)?>(.*?)<\/label>/g)]
 assert.deepEqual(choices.map(c=>c[1]),['0','1','2'])
 assert.deepEqual(choices.map(c=>!!c[2]),[true,false,false])
 current.textContent=first
 const instructions=[first]
 for(const value of ['1','2','0']){
  change({target:{name:'greeting',value,checked:true}})
  instructions.push(current.textContent)
  assert.equal(stage.innerHTML,view,'Keep the original controls')
 }
 return {lang:doc.documentElement.lang,heading,instructions,names:choices.map(c=>c[3]),
  rest:mode.textContent+view.replace(heading,'').replace(first,'')}
}
for(const pt of [false,true]){
 const prefix=pt?'#pt-':'#en-',a=start(prefix+'a'),b=start(prefix+'b')
 assert.equal(a.lang,pt?'pt-PT':'en-GB')
 assert.equal(b.lang,a.lang)
 assert.equal(a.heading,pt?'Um de volta':'One back')
 assert.equal(b.heading,pt?'Escolhe um cartão':'Choose a card')
 assert.equal(a.rest,b.rest)
 assert.deepEqual(a.names,pt?['Obrigado','Até lá','Tem um bom dia']:['Thank you','See you there','Have a lovely day'])
 assert.deepEqual(a.instructions,Array(4).fill(pt?'Escolhe um. Está pronto a enviar tal como está.':'Pick one. It is ready to send as it is.'))
 assert.deepEqual(b.instructions,[0,1,2,0].map(i=>pt?
  'O cartão «'+b.names[i]+'» está selecionado. Mantém este ou escolhe outro.':
  b.names[i]+' is selected. Keep it or choose another card.'))
 for(const bad of ['B','b/','b%20'])assert.deepEqual(start(prefix+bad).fix(prefix+'b'),b)
 if(!pt)assert.deepEqual(start(''),a)
 console.log(a.lang,'identical cards, first checked, both instructions verified through 1 → 2 → 3 → 1, three corrections passed')
}
