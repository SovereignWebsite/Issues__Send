const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const html=fs.readFileSync(__dirname+'/chat-arrival.html','utf8')
assert.doesNotMatch(html,/href=|src=|fetch\(|<input|localStorage|sessionStorage|XMLHttpRequest|sendBeacon|https?:/i)
const code=html.split('<script>')[1].split('</script>')[0]
const paths=[
 ['stop','000000'],
 ['help','000001'],
 ['preview stop','100000'],
 ['preview save stop','110000'],
 ['browser stop','000000'],
 ['browser visit pick amber help','001001'],
 ['browser visit pick back stop','001000'],
 ['preview save browser visit pick amber stop','111000'],
 ['preview save browser visit pick violet stop','111100'],
 ['preview save browser visit pick violet open stop','111110'],
 ['browser visit pick amber chat preview save browser visit pick amber pick violet open stop','111110']
]
let count=0
for(const lang of ['pt','en']){
 let template
 const lines=lang==='pt'?['Abre esta imagem em','Escolhe esta imagem em','Guarda esta imagem e abre-a em']:
 ['Open this picture at','Choose this picture at','Save this picture, then open it at']
 for (const [i,line] of ['open','choose','save'].entries()){
  let focus
  const app={querySelector(selector){
   if(selector==='h1'||app.innerHTML.includes(selector.slice(1,-1)))return {focus(){focus=selector}}
   return null
  }}
  const document={documentElement:{},getElementById(id){assert.equal(id,'app');return app}}
  vm.runInNewContext(code,{document,location:{search:'?line='+line+'&lang='+lang},URLSearchParams},{timeout:1000})
  function tap(key){
   assert(app.querySelector('[data-do="'+key+'"]'),key)
   focus=null
   app.onclick({target:{closest:()=>({dataset:{do:key}})}})
   assert.equal(focus,key==='lang'?'[data-do="lang"]':'h1')
   assert.doesNotMatch(app.innerHTML,/undefined|NaN/)
  }
  const first=app.innerHTML
  assert(first.includes(lines[i]+' marram.example/secret/'))
  const normalized=first.replace(lines[i],'LINE')
  template??=normalized
  assert.equal(normalized,template)
  for(const [actions,flags] of paths){
   for(const k of actions.split(' '))tap(k)
   function review(language){
    const yes=language==='pt'?'Sim':'Yes',no=language==='pt'?'Não':'No'
    const values=Array.from(app.innerHTML.matchAll(/<dd>([^<]+)<\/dd>/g),m=>m[1])
    assert.equal(values.length,7)
    const words=language==='pt'?['Ver imagem','Pedir ajuda','Ir para o navegador']:['Preview picture','Ask for help','Go to browser']
    const firstKey=actions.split(' ')[0]
    assert.equal(values.shift(),firstKey==='stop'?'—':words[['preview','help','browser'].indexOf(firstKey)])
    assert.deepEqual(values,Array.from(flags,c=>c==='1'?yes:no),actions)
   }
   review(lang)
   tap('lang'); review(lang==='pt'?'en':'pt')
   tap('lang');tap('reset')
   assert.equal(app.innerHTML,first)
   count++
  }
 }
}
console.log(count,'scripted paths passed including language changes and resets.')
