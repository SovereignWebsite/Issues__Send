const vm=require('node:vm')
const assert=require('node:assert/strict')
const source=require('node:fs').readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0]
function trial(pt,night,panel,tone){
 const nodes={},events={},timers=[]
 let focus
 function node(){return {children:[],hidden:false,selectedIndex:0,style:{setProperty(k,v){this[k]=v}},
  classList:{toggle(k){this[k]=!this[k]}},setAttribute(k,v){this[k]=v},
  append(...xs){this.children.push(...xs)},replaceChildren(...xs){this.children=xs},
  focus(){focus=this}}}
 const get=id=>nodes[id]??=node()
 const root=node()
 const d={getElementById:id=>id==='draft'?get('details').children[0].children[2]:get(id),
  createElement:node,documentElement:root,addEventListener(k,fn){events[k]=fn}}
 get('messages').firstElementChild=node()
 get('messages').hidden=true
 vm.runInNewContext(source,{document:d,location:{search:pt?'?lang=pt':''},Option:function(x){this.text=x},
   setTimeout(fn,ms){assert.equal(ms,3500);timers.push(fn)}},{timeout:1000})
 const click=k=>get(k).onclick()
 if(night)click('theme')
 if(panel)click('panel')
 get('tones').selectedIndex=tone
 get('tones').onchange()
 assert.equal(get('tones').children.length,7)
 assert.equal(root.lang,pt?'pt-PT':'en-GB')
 assert.equal(get('messages').hidden,!panel)
 assert.equal(!!root.classList.night,night)
 assert.match(root.style['--a'],/^#[0-9A-F]{6}$/)
 assert(get('other').hidden)
 click('resume')
 const resume=get('resume').onclick
 const local=d.getElementById('draft')
 assert.match(local.value,pt?/cais/:/pier/)
 const original=local.value
 const caption=()=>get('details').children[0].children[0].textContent
 const marker=pt?'Editado aqui, por guardar':'Edited here, unsaved'
 const localLabel=pt?'Este navegador':'This browser'
 local.value='A1'
 local.oninput()
 const edited=localLabel+' · 09:10 · '+marker
 assert.equal(caption(),edited)
 timers.shift()()
 assert.equal(caption(),edited)
 assert.equal(focus,local)
 assert.equal(local,d.getElementById('draft'))
 assert.equal(local.value,'A1')
 assert.equal(resume,get('resume').onclick)
 events.keydown({key:'Escape'})
 assert.equal(get('details').children.length,0)
 assert(get('localTime').textContent.endsWith(marker))
 assert(!get('status').textContent.includes(marker))
 click('compare')
 let cards=get('details').children
 assert.equal(cards.length,2)
 assert.equal(cards[0].children[2].textContent,'A1')
 assert.match(cards[1].children[2].textContent,pt?/salão/:/hall/)
 cards[1].children[3].onclick()
 const remote=d.getElementById('draft')
 remote.value='B2'
 remote.oninput()
 assert.equal(caption(),'Google Drive · 09:24 · '+marker)
 d.hidden=true
 events.visibilitychange()
 d.hidden=false
 assert.equal(get('details').children.length,0)
 click('resume')
 assert.equal(d.getElementById('draft').value,'A1')
 click('switch')
 assert(get('list').hidden)
 assert.equal(get('details').children.length,1)
 assert(!get('details').children[0].textContent.includes('A1'))
 click('switch')
 click('switch')
 click('switch')
 timers.shift()()
 assert(get('other').hidden)
 const idle=get('resume').onclick
 timers.shift()()
 assert.equal(get('resume').onclick,idle)
 assert(!get('other').hidden)
 idle()
 assert.equal(d.getElementById('draft').value,'A1')
 click('cover')
 click('other')
 assert.equal(d.getElementById('draft').value,'B2')
 click('cover')
 click('resume')
 const again=d.getElementById('draft')
 again.value=original
 again.oninput()
 assert.equal(caption(),localLabel+' · 09:10')
 click('cover')
 assert(!get('localTime').textContent.includes(marker))
 assert(get('status').textContent.endsWith(marker))
 click('lang')
 assert.equal(get('details').children.length,0)
 click('other')
 assert.match(d.getElementById('draft').value,pt?/hall/:/salão/)
}
let n=0
for(const pt of [true,false])for(const night of [true,false])for(const panel of [true,false])
 for(let tone=0;tone<7;tone++){trial(pt,night,panel,tone);n++}
console.log(n+' simulated settings passed')
