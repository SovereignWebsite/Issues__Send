// Node 24. Use only the offline drawing in #1332 at 9bfbf347.
const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const html = fs.readFileSync(process.argv[2], 'utf8')
const script = html.split('<script>')[1].split('</script>')[0]
const settings = [...html.matchAll(/data-set="(\w+)">([\s\S]*?)<\/div>/g)].map(([,set,buttons]) => ({
  dataset: {set},
  children: [...buttons.matchAll(/value="(\w+)"/g)].map(([,value]) => ({value, setAttribute(){}}))
}))
assert.deepEqual(settings.map(s => s.children.length), [4,2,2])

function session(){
  const phone = {}, status = {}, handlers = {}
  let focus
  const document = {
    querySelectorAll(sel){ assert.equal(sel,'.pick'); return settings },
    querySelector(sel){
      if (sel==='#phone') return phone
      if (sel==='#says') return status
      assert.equal(sel,'#you')
      assert(phone.innerHTML.includes('id="you"'))
      return {focus(){ focus='you' }}
    },
    addEventListener(type,fn){ handlers[type]=fn }
  }
  vm.runInNewContext(script,{document,addEventListener:document.addEventListener},{timeout:1000})
  function click(button,group){
    focus=null
    button.closest=selector => { assert.equal(selector,'[data-set]'); return group }
    handlers.click({target:{closest:selector=>{assert.equal(selector,'button');return button}}})
  }
  function pick(key,value){
    const group=settings.find(g=>g.dataset.set===key)
    const button=group.children.find(b=>b.value===value)
    assert(button)
    click({value:button.value,dataset:{}},group)
  }
  function buttons(){
    return [...phone.innerHTML.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)].map(([,attrs,body])=>{
      const attr=name=>attrs.match(new RegExp('(?:^| )'+name+'="([^"]*)"'))?.[1]
      const dataset={}
      if(attr('data-goes'))dataset.goes=attr('data-goes')
      if(attr('data-lang'))dataset.lang=attr('data-lang')
      if(attrs.includes('data-shut'))dataset.shut=''
      return {dataset,id:attr('id'),text:body.replace(/<[^>]+>/g,''),expanded:attr('aria-expanded')}
    })
  }
  function press(match){
    const found=buttons().filter(match)
    assert.equal(found.length,1)
    click(found[0])
  }
  return {pick,buttons,press,status,focus:()=>focus,escape(){focus=null;handlers.keydown({key:'Escape'})}}
}

const results={routes:0,second:0,third:0,languagePair:0,escapeFocus:0,shadeFocus:0}
const you=b=>b.id==='you'
const files=b=>b.dataset.goes==='Your files'
const rows=ui=>ui.buttons().map(b=>b.dataset.goes).filter(k=>k&&k!=='Menu')
for(const lang of ['en','pt']) for(const who of ['new','one','two','back']){
  for(const page of ['home','open']) for(const sum of ['menu','bar']){
    const ui=session()
    // Set the language while the drawing offers it. Never inject an absent control.
    if(lang==='pt')ui.press(b=>b.dataset.lang==='pt')
    ui.pick('who',who);ui.pick('page',page);ui.pick('sum',sum)
    const corner=ui.buttons().find(you)
    assert.equal(corner.expanded,'false')
    assert(corner.text.endsWith(lang==='pt'?'Tu':'You'))
    assert.deepEqual(rows(ui),[])
    const langs=ui.buttons().map(b=>b.dataset.lang).filter(Boolean)
    assert.deepEqual(langs,page==='home'&&sum==='bar'?[]:['en','pt'])
    if(langs.length===2)results.languagePair++
    ui.press(you)
    assert.equal(ui.buttons().find(you).expanded,'true')
    const rank=rows(ui).indexOf('Your files')+1
    assert.equal(rank,who==='back'?3:2)
    assert.deepEqual(rows(ui).slice(rank-2,rank+2),['Your page','Your files','Your contacts','Your key'])
    assert.equal(ui.buttons().find(files).text,lang==='pt'?'Os teus ficheiros':'Your files')
    results[rank===2?'second':'third']++
    ui.press(files)
    assert.equal(ui.status.textContent,'“Your files” would open here.')
    results.routes++
    ui.escape()
    assert.deepEqual(rows(ui),[])
    if(ui.focus()==='you')results.escapeFocus++
    ui.press(you)
    ui.press(b=>'shut' in b.dataset)
    assert.deepEqual(rows(ui),[])
    if(ui.focus()==='you')results.shadeFocus++
  }
}
assert.equal(results.routes,32)
console.log(results)
