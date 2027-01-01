// Offline review for #1395. Pass the pinned check.mjs only. Node 24, no packages.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
const source=readFileSync(process.argv[2],'utf8').replace(/\r\n/g,'\n')
assert.equal(createHash('sha256').update(source).digest('hex'),
 'b2889de2512a759e182a3cf2dbeed87436676803293d66efce668052ae5c6f10','Expected #1395 at 8b2c174d')
const before='const calendar = (text, l) => {'
const after=before+String.raw`
    if (l === 'en' && /\?\s*$/.test(text))
        text = text.replace(/^\s*May(?=\s+(?:I|we)\b)/, '')`
assert.equal(source.split(before).length,2)
const load=async code=>(await import('data:text/javascript;charset=utf-8,'+encodeURIComponent(code))).check
const original=await load(source)
const trial=await load(source.replace(before,()=>after))

// English, Portuguese, French, expected calendar words on each side of a warning.
const cases=[
 ['May I bring the poster?','Posso levar o cartaz?','Puis-je apporter l’affiche ?',null],
 ['May we open the doors?','Podemos abrir as portas?','Pouvons-nous ouvrir les portes ?',null],
 ['May we meet in May?','Podemos encontrar-nos em maio?','Pouvons-nous nous rencontrer en mai ?',null],
 ['May I come on Friday?','Posso ir na sexta-feira?','Puis-je venir vendredi ?',null],
 ['May we meet in May?','Podemos encontrar-nos em junho?','Pouvons-nous nous rencontrer en juin ?',['May','junho','juin']],
 ['May I come on Friday?','Posso ir no sábado?','Puis-je venir samedi ?',['Friday','sábado','samedi']],
 ['May I bring the poster?','Posso levar o cartaz em maio?','Puis-je apporter l’affiche en mai ?',['','maio','mai']],
 ['May we meet in May?','Podemos encontrar-nos?','Pouvons-nous nous rencontrer ?',['May','','']],
 ['May 5','5 de maio','5 mai',null],
 ['May 5','5 de junho','5 juin',['May','junho','juin']],
 ['The visit is in May.','A visita é em maio.','La visite est en mai.',null],
 ['The visit is in May.','A visita é em junho.','La visite est en juin.',['May','junho','juin']]
]
let total=0,extra=0,missed=0,correct=0
for(const [en,pt,fr,want] of cases){
 const lines=[en,pt,fr],langs=['en','pt','fr']
 for(const other of [1,2])for(const [a,b] of [[0,other],[other,0]]){
  const opts={from:langs[a],to:langs[b]}
  const old=original(lines[a],lines[b],opts),now=trial(lines[a],lines[b],opts)
  const day=x=>x.filter(f=>f.kind==='day')
  const expected=want?[{kind:'day',was:want[a],is:want[b]}]:[]
  assert.deepEqual(day(now),expected,en+' '+opts.from+' → '+opts.to)
  assert.deepEqual(old.filter(f=>f.kind!=='day'),now.filter(f=>f.kind!=='day'))
  if(!want&&day(old).length)extra++
  if(want&&!day(old).length)missed++
  if(want)correct++
  total++
 }
}
for(const check of [original,trial]){
 const flags=check('May I bring 12 posters for Lumo?','Posso levar 15 cartazes para Nori?',{from:'en',to:'pt',keep:['Lumo']})
 for(const kind of ['name','number'])assert(flags.some(f=>f.kind===kind))
}
console.log(total,'directional comparisons. Original extra warnings:',extra,'missed:',missed)
console.log('Trial matched all expected calendar details, including',correct,'changed dates. Number and name controls passed.')
