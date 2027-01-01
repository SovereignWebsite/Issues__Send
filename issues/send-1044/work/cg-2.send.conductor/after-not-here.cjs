// Offline review of the fictional copy in #1374. Node 24, no dependencies.
const fs = require('node:fs')
const assert = require('node:assert/strict')
const html = fs.readFileSync(process.argv[2],'utf8').replace(/\r\n/g,'\n')
assert.equal(require('node:crypto').createHash('sha256').update(html).digest('hex'),
 '6a6df8508072e414334e485546d85f5974658abb044945fe8d08570165f36df6',
 'Use the #1374 drawing at fe8214d2')
const script = html.split('<script>')[1].split('</script>')[0]
const trial = script.replace(' const privacy=', ` const privacy=!s.here?
  '<section class="slip"><h2>'+t('What changed?','O que mudou?')+'</h2><p>'+
  t('You removed the example key from this browser. Without a copy you may lose access to replies.',
    'Removeste a chave de exemplo deste navegador. Sem uma cópia podes perder o acesso às respostas.')+
  '</p></section>':
  `)
assert.notEqual(trial,script)
const versions=[script,trial]
function start(source){
 let click,focus
 const app={querySelector(q){
  const marker=q.startsWith('#')?'id="'+q.slice(1)+'"':q.slice(1,-1)
  assert(app.innerHTML.includes(marker))
  return {focus(){focus=q}}
 }}
 const doc={
  documentElement:{style:{setProperty(){}},classList:{toggle(){}}},
  addEventListener(type,fn){if(type==='click')click=fn},
  getElementById:id=>{assert.equal(id,'app');return app}
 }
 new Function('document',source)(doc)
 return {
  tap(a){
   assert(app.innerHTML.includes('<button data-a="'+a+'"'),a)
   focus=null
   click({target:{closest:()=>({dataset:{a}})}})
   assert(focus)
   if(a==='remove')assert.equal(focus,'#notice')
  },
  markup:()=>app.innerHTML
 }
}
function details(text){
 return text.match(/<section class="slip">([\s\S]*?)<\/section>/)?.[1]||''
}
let paths=0,after=0
for(const pt of [false,true])for(const open of [false,true])
 for(const preview of [false,true])for(const named of [false,true]){
  const [old,updated]=versions.map(start)
  const tap=a=>{old.tap(a);updated.tap(a)}
  const equal=()=>assert.equal(updated.markup(),old.markup())
  function compare(language){
   const a=old.markup(),b=updated.markup()
   const before=details(a),now=details(b)
   assert(before&&now)
   assert.equal(a.replace(before,''),b.replace(now,''))
   assert(b.includes(language?'Chave removida deste navegador':'Key removed from this browser'))
   assert(!b.includes('data-a="remove"'))
   assert(before.includes(language?'até escolheres Não aqui':'until you choose Not here'))
   assert(now.includes(language?'O que mudou?':'What changed?'))
   assert(now.includes(language?'Removeste a chave de exemplo':'You removed the example key'))
   assert(now.includes(language?'Sem uma cópia':'Without a copy'))
   assert(!/Not here|Não aqui|until you|até escolheres/i.test(now))
   after++
  }
  if(pt)tap('pt')
  if(preview)tap('preview')
  if(named)tap('name')
  if(open)tap('why')
  equal()
  tap('remove')
  if(!open){equal();tap('why')}
  compare(pt)
  tap('pt');compare(!pt)
  tap('why');equal()
  tap('why');compare(!pt)
  tap('pt');compare(pt)
  tap('restart');equal()
  tap('why');equal()
  assert(details(updated.markup()).includes('until you choose Not here'))
  paths++
 }
console.log(paths,'paths,',after,'detail comparisons after the choice. Only the open details changed.')
