const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const html=fs.readFileSync(require('node:path').join(__dirname,'two-routes.html'),'utf8')
const source=html.split('<script>')[1].split('</script>')[0].split('const app=document')[0]
assert.doesNotMatch(html,/href=|src=|\bfetch\(|localStorage|sessionStorage|XMLHttpRequest/)
let count=0
for(const lang of ['en','pt'])for(const layout of ['A','B'])for(const job of ['sent','cost']){
 const run=(list="full")=>{
  const context=vm.createContext({location:{search:'?'+new URLSearchParams({lang,layout,job,list})},URLSearchParams})
  return vm.runInContext(source+';({choose,view,noticeWords,get path(){return path},get result(){return result}})',context,{timeout:600})
 }
 const fresh=run('empty')
 for(const k of ['area','sent','quick','lang']){
  fresh.choose(k)
  assert.doesNotMatch(fresh.view(),/data-do="(quick|sent)"|\/files\//)
  assert.equal(fresh.result,null)
 }
 fresh.choose('file')
 assert.equal(fresh.result,'file')
 fresh.choose('reset')
 fresh.choose('full')
 assert.equal(fresh.view().includes('data-do="quick"'),layout==='B')
 fresh.choose('empty')
 assert.doesNotMatch(fresh.view(),/data-do="(quick|sent)"/)
 const ui=run()
 const press=k=>{
  const rendered=ui.view().replace(/<div id="userlinks" hidden>.*?<\/div><\/div>/s,'')
  assert.ok(rendered.includes('data-do="'+k+'"'),k)
  ui.choose(k)
 }
 assert.equal(ui.view().includes('data-do="quick"'),layout==='B')
 assert.ok(ui.view().includes(ui.noticeWords()))
 const expected=job==='sent'?(layout==='A'?['area','sent']:['quick']):['usage']
 expected.forEach(press)
 assert.equal(ui.result,job);assert.deepEqual([...ui.path],expected)
 assert.ok(ui.view().includes('<code>'+(lang==='pt'?'/pt':'')+(job==='sent'?'/files/':'/use/credit/')+'</code>'))
 press('reset');assert.equal(ui.result,null);assert.equal(ui.path.length,0)
 if(job==='sent'){
  press('usage');assert.equal(ui.result,'cost');press('back')
  expected.forEach(press);assert.equal(ui.path[0],'usage');assert.equal(ui.result,'sent')
 }else{
  press('hide');assert.ok(!ui.view().includes(ui.noticeWords()));press('amount');assert.equal(ui.result,'cost')
 }
 press('lang');assert.equal(ui.result,job)
 press('reset');press(layout==='A'?'B':'A')
 assert.equal(ui.view().includes('data-do="quick"'),layout==='A')
 if(layout==='B'){
  press('B')
  const trial=key=>{
   press('area');press(key)
   assert.deepEqual([...ui.path],['area',key])
   assert.equal(ui.result,'sent')
   const trail=ui.view().match(/<p>(?:Choices|Escolhas) · (.*?)<\/p>/)[1]
   press('lang')
   const translated=ui.view().match(/<p>(?:Choices|Escolhas) · (.*?)<\/p>/)[1]
   assert.deepEqual([...ui.path],['area',key])
   press('lang');press('reset')
   return [trail,translated].sort()
  }
  assert.deepEqual(trial('quick'),['Persona → Os teus ficheiros (atalho)','User area → Your files (shortcut)'])
  assert.deepEqual(trial('sent'),['Persona → Os teus ficheiros (menu)','User area → Your files (menu)'])
  press('area');press('area');press('quick')
  assert.deepEqual([...ui.path],['area','area','quick'])
 }
 count++
}
console.log(count+' route combinations passed, including distinct menu and shortcut trails, reset, retry, hidden notice and language change')
