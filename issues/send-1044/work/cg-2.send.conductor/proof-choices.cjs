// Node 24. No browser, storage or external requests.
const assert=require('node:assert/strict')
const fs=require('node:fs')
const vm=require('node:vm')
const html=fs.readFileSync(__dirname+'/proof-choices.html','utf8')
const code=html.split('<script>')[1].split('</script>')[0]
assert(!/https?:|fetch\(|XMLHttpRequest|storage|cookie|<form|<input|<a |window\.open/i.test(html))
const element=()=>({hidden:true,focus(){this.focused=true}})
function read(hash){
 const ui={title:element(),hint:element(),lines:element(),compare:element()}
 const location={hash,reload(){this.reloaded=true}}
 let change
 const window={addEventListener(type,f){assert.equal(type,'hashchange');change=f}}
 vm.runInNewContext(code,{document:{getElementById:id=>ui[id]},window,location})
 change()
 assert(location.reloaded)
 return ui
}
for(const hash of ['','#a','#AA','#ab/','#ab%20','#aaa','#x1']){
 const ui=read(hash)
 assert(ui.lines.hidden&&ui.compare.hidden&&!ui.compare.onclick)
 assert(!ui.lines.innerHTML)
}
const results={}
for(const id of ['aa','ab','ba','bb']){
 const ui=read('#'+id)
 assert(!ui.lines.hidden&&!ui.compare.hidden)
 const first=ui.lines.innerHTML
 const hint=ui.hint.textContent
 assert.equal(hint,id[0]==='a'?'2 texts that you have not looked at.':'Check the day and time before sharing.')
 assert(!/Original|<strong>|Saturday|Meet at 7/.test(first))
 ui.compare.onclick()
 assert(ui.compare.hidden&&ui.title.focused)
 const second=ui.lines.innerHTML
 const values=s=>Array.from(s.matchAll(/<span lang="pt-PT">([^<]*)<\/span>/g),m=>m[1])
 assert.equal(values(first).length,6)
 assert.deepEqual(values(first),values(second))
 const rows=second.split('<li>').slice(1)
 assert.equal(rows.length,6)
 rows.forEach((r,i)=>assert(r.includes('class="num">'+(i+1)+'</span>')))
 assert.deepEqual(rows.flatMap((r,i)=>r.includes('<strong>')?[i+1]:[]),[2,3])
 assert.match(rows[1],/Saturday, 8 May.*Domingo, 8 de maio/)
 assert.match(rows[2],/Meet at 7<.*Encontro às 19h/)
 assert.match(rows[5],/12 places.*12 lugares/)
 const marks=Array.from(second.matchAll(/<strong>(.*?)<\/strong>/g),m=>m[1])
 assert.deepEqual(marks,id[1]==='a'?['Check this text','Check this text']:['Check the day','Confirm morning or evening'])
 results[id]={first,hint,second,plain:second.replace(/<strong>.*?<\/strong>/g,'')}
}
for(const r of Object.values(results)){
 assert.equal(r.first,results.aa.first)
 assert.equal(r.plain,results.aa.plain)
}
assert.equal(results.aa.second,results.ba.second)
assert.equal(results.ab.second,results.bb.second)
console.log('Four independent wording combinations, six fixed lines, two marked rows, seven rejected starts passed')
