// #1400 follow-up, Node 24. Run from the root of an Issues checkout:
// d=issues/send-1382/work/cg-2.send.conductor
// git apply --check "$d/island-lines.patch" && git apply "$d/island-lines.patch"
// node "$d/check-island-lines.cjs" && node "$d/island-check.cjs"
// This test fails on the unpatched island.html.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')
const html=fs.readFileSync(path.join(__dirname,'island.html'),'utf8')
const script=html.split('<script>')[1].split('</script>')[0]
function inspect(markup,expected){
 const svg=markup.match(/<svg [^>]*aria-label="(?:Markdown to PDF|Markdown para PDF)[^"]*"[^>]*>.*?<\/svg>/s)?.[0]
 assert(svg,'Missing sheet')
 const label=svg.match(/aria-label="([^"]+)"/)[1]
 const lines=[...svg.matchAll(/<text x="62"[^>]*>([^<]*)<\/text>/g)].map(m=>m[1])
 assert.deepEqual(lines,expected)
 assert(label.endsWith(' · '+expected.join(' ')),label)
 assert(!label.includes('OMITTED'))
}
for(const pt of [false,true]){
 const bar={},app={},status={},stub={focus(){},addEventListener(){}}
 const document={documentElement:{},getElementById:id=>({bar,app,status})[id]||stub,addEventListener(){}}
 const location={hash:'',search:pt?'?pt':''}
 const ui=new Function('document','location','window','history',script+
  ';return {sample:()=>start("pdf"),show(v){add(v);render()},send(){act("send")},back(){act("back")}}')(
  document,location,stub,{replaceState(a,b,h){location.hash=h}})
 const sample=pt?['Guia da ilha','Abre às dez.','• Cais','• Farol']:['Island guide','Open at ten.','• Pier','• Lighthouse']
 inspect(app.innerHTML,sample)
 for(const eol of ['\n','\r\n','\r']){
  const words=['# Água & luz','- Barcos','01234567890123456789012OMITTED','Norte','OMITTED'].join(eol)
  const lines=['Água &amp; luz','• Barcos','01234567890123456789012','Norte']
  ui.show({...ui.sample(),words})
  inspect(app.innerHTML,lines)
  ui.send()
  inspect(app.innerHTML,lines)
  ui.back()
 }
 console.log(pt?'PT':'EN','gallery, three line endings, four-line and 23-character limits, editor and handoff passed')
}
