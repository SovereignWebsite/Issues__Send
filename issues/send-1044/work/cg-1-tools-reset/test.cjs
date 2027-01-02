// Node 24. The argument is the folder with the paired tools drawings.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const read = name => fs.readFileSync(path.join(process.argv[2] || '.', name), 'utf8')
const script = new vm.Script(read('find.mjs'), {filename:'find.mjs'})
const urls = html => [...html.matchAll(/<a href="([^"]+)"/g)].map(m=>m[1])
let journeys=0, single=0, tied=0
for (const lang of ['en','pt']) {
  const PT = lang==='pt'
  const html = read('new-'+lang+'.html')
  const old = urls(read('old-'+lang+'.html').split('<main')[1].split('</main>')[0])
  assert.match(html, /<form [^>]*id="find"[^>]* hidden/)
  assert.equal(html.includes('window.PT=1'),PT)
  const clicks=[]
  // These selectors match the two fixed HTML drawings, not arbitrary pages.
  const groups = [...html.matchAll(/<section class="tl-group [^>]*>(.*?)<\/section>/gs)].map(m=>{
    const items = [...m[1].matchAll(/<li data-words="([^"]+)">(.*?)<\/li>/gs)].map(([,words,row])=>{
      const [href] = urls(row)
      const title = row.match(/<b>(.*?)<\/b>/)[1]
      return {title, href, hidden:false, dataset:{words},
        textContent:row.replace(/<[^>]+>/g,''),
        querySelector(q){assert.equal(q,'a');return {click(){clicks.push(href)}}}}
    })
    return {items, hidden:false, querySelector(q){
      assert.equal(q,'li:not([hidden])')
      return items.find(x=>!x.hidden)
    }}
  })
  const items=groups.flatMap(g=>g.items)
  const visible=()=>items.filter(x=>!x.hidden).map(x=>x.href)
  const all=visible()
  assert.equal(groups.length,4)
  assert.equal(new Set(all).size,14)
  assert.deepEqual([...all].sort(),old.sort())
  let few, prevented
  const handlers={}
  function bind(event,fn){handlers[event]=fn}
  const nodes={
    'find-in':{value:'guid',addEventListener:bind},
    find:{hidden:true,addEventListener:bind},
    'find-says':{textContent:''},
    tools:{classList:{toggle(k,on){assert.equal(k,'tl-few');few=on}}}
  }
  script.runInNewContext({window:{PT},document:{
    getElementById:id=>nodes[id],
    querySelectorAll:q=>({'#tools li':items,'#tools section':groups})[q]
  }},{timeout:1000})
  assert(!nodes.find.hidden)
  assert.equal(visible().length,1)
  assert.match(visible()[0],/\/uuid\//)
  function input(value){
    nodes['find-in'].value=value
    handlers.input()
    for(const g of groups) assert.equal(g.hidden,g.items.every(x=>x.hidden))
    return nodes['find-says'].textContent
  }
  function submit(expected){
    prevented=false
    clicks.length=0
    handlers.submit({preventDefault(){prevented=true}})
    assert(prevented)
    assert.deepEqual(clicks,expected)
  }
  for(const item of items){
    for(const query of [item.title, item.title.normalize('NFD').toUpperCase()]){
      const status=input(query)
      assert(visible().includes(item.href),query)
      const n=visible().length
      assert.equal(status,n+' '+(PT?'ferramenta':'tool')+(n===1?'':'s'))
      if(n===1){single++;submit([item.href])}
      else {tied++;submit([])}
      assert.match(input('zzq7359'),PT?/Aqui estão todas/:/Here are all/)
      assert.deepEqual(visible(),all)
      assert.equal(few,false)
      submit([])
      input('guid')
      assert.equal(few,true)
      assert.equal(input(''),'')
      assert.equal(few,false)
      assert.deepEqual(visible(),all)
      submit([])
      journeys++
    }
  }
}
console.log({journeys,single,tied})
