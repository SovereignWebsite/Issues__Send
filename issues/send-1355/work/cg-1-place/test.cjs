const assert=require('node:assert/strict')
const html=require('node:fs').readFileSync(__dirname+'/index.html','utf8')
const code=html.split('<script>')[1].split('</script>')[0]
assert(!/https?:|<(img|svg)|fetch\(|XMLHttpRequest|Storage|cookie|indexedDB|window\.open/i.test(html))
assert.equal((html.split('</noscript>')[0].match(/<summary>/g)||[]).length,2)
const listeners={}
let focus
const app={querySelector(q){
 if(q==='h1'?this.innerHTML.includes('<h1'):this.innerHTML.includes(q.slice(1,-1)))return {focus(){focus=q}}
}}
const doc={getElementById:()=>app,documentElement:{classList:{toggle(){}},style:{setProperty(){}}},addEventListener(k,fn){listeners[k]=fn}}
new Function('document',code)(doc)
const has=a=>app.innerHTML.includes('data-a="'+a+'"')
function tap(a){
 assert(has(a),a)
 focus=null
 listeners.click({target:{closest:()=>({dataset:{a}})}})
 assert(focus)
 assert(!/undefined|NaN/.test(app.innerHTML))
}
let count=0,returns=0,resumed=0
for(let pt=0;pt<2;pt++){
 for(let dark=0;dark<2;dark++){
  for(let colour=0;colour<7;colour++){
   for(let d=1;d<=3;d++)for(let page of ['home','send']){
    tap('day'+d);tap(page)
    const base=app.innerHTML
    assert.equal(doc.documentElement.lang,pt?'pt':'en-GB')
    const level=(pt?'Nível ':'Level ')+d+' ·'
    assert(base.includes(level))
    assert.equal((base.match(/class="primary"/g)||[]).length,1)
    assert.equal(has('google'),d<3)
    assert.equal(has('tools'),d===3)
    assert.equal(has('history'),d>1)
    assert.equal(base.includes('Bay.mp4'),d===3)
    for(const a of ['you','history','preview','google','tools'].filter(has)){
     tap(a)
     assert(app.innerHTML.includes(level))
     assert.equal(focus,'h1')
     if(a==='you')assert(app.innerHTML.includes('Persona FB27'))
     if(a==='history')assert(app.innerHTML.includes('Bay.png'))
     if(a!=='you'){
      const original=app.innerHTML
      for(const leave of ['you','close','Escape']){
       tap('you')
       assert(app.innerHTML.includes('Persona FB27'))
       if(leave==='Escape')listeners.keydown({key:'Escape'})
       else tap(leave)
       assert.equal(focus,'[data-a="you"]')
       assert.equal(app.innerHTML,original)
       resumed++
      }
     }
     if(page==='home')tap('close')
     else listeners.keydown({key:'Escape'})
     assert.equal(focus,'[data-a="'+a+'"]')
     assert.equal(app.innerHTML,base)
     returns++
    }
    if(d>1){
     tap('simple')
     assert(app.innerHTML.includes(level)&&has('history'))
     assert(!app.innerHTML.includes('Bay.mp4'))
     tap('simple');assert.equal(app.innerHTML,base)
    }
    count++
   }
   tap('tone')
  }
  tap('dark')
 }
 tap('pt')
}
for(const route of ['home','send','day1','day2','day3']){
 tap('day3');tap('send');tap('preview');tap('you')
 tap(route)
 assert(!has('close'))
 const chosen=app.innerHTML
 tap('you');tap('close')
 assert.equal(app.innerHTML,chosen)
}
tap('day1');tap('send');tap('preview');tap('you')
tap('pt');tap('dark');tap('tone');tap('close')
assert(app.innerHTML.includes('Quem tiver esta imagem'))
tap('close')
assert.equal(focus,'[data-a="preview"]')
console.log('passed',resumed,'interruptions and five navigation resets')
console.log('passed',count,'view combinations and',returns,'panel returns with a stub document')
