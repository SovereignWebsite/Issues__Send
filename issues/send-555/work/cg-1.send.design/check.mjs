import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
const { signs,grid }=createRequire(import.meta.url)('./letters.js')
const ref=process.argv[2] && await import(process.argv[2])
assert.equal(new Set(signs).size,51)
for(const bad of ['', 'ABCDE','ß','!','á!',' A','🚲']) assert.throws(()=>grid(bad),RangeError)
assert.deepEqual(grid('ac\u0327a\u0303o'),grid('AÇÃO'))
const cases=new Set(['12J','AÇÚ','CAFÉ','AÇÃO','MÃE','AVÓ','AVÔ','SÃO','I1O0','J21','♥★','OLÁ'])
for(let n=0;n<10000;n++) cases.add(String(n).padStart(4,'0'))
for(const year of ['2000','2027','2080']){
  const g=grid(year)
  assert(g.slice(23*64+22,23*64+26).every(v=>!v),'clear centre of zero')
  assert((g.findLastIndex(Boolean)>>6)-(g.findIndex(Boolean)>>6)+1>=32)
}
for(const sign of signs){
  for(let n=1;n<=4;n++) cases.add(sign.repeat(n))
  for(const other of signs) cases.add(sign+other)
}
for(let n=1;n<=4;n++) for(let pos=0;pos<n;pos++){
  const seen=new Set()
  for(const c of signs){
    const on=grid('A'.repeat(pos)+c+'A'.repeat(n-1-pos))
    const key=on.join('')
    assert(!seen.has(key),'duplicate sign '+c)
    seen.add(key)
  }
}
let min=Infinity,max=0,bytes=0
for(const word of cases){
  const on=grid(word)
  assert.equal(on.length,3072)
  const cells=on.reduce((x,y)=>x+y,0)
  assert(cells>=100,word)
  min=Math.min(min,cells)
  if(ref){
    const band=ref.writeArea(on), patches=ref.patchesOf(on)
    assert.deepEqual(ref.readArea(band),on)
    assert(band.length<=330 && patches.length<=384)
    max=Math.max(max,patches.length)
    bytes=Math.max(bytes,band.length)
  }
}
console.log(cases.size,'examples passed. Fewest cells',min)
if(ref) console.log('Most patches',max,'Largest band in bytes',bytes)
