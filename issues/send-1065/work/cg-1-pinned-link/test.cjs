const fs=require('node:fs'),assert=require('node:assert/strict')
const code=fs.readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0]
new Function(code)
const ui=new Function(code.split('const app=document')[0]+';return {get s(){return s},act,view,tones}')()
const has=id=>ui.view().includes('data-a="'+id+'"')
function tap(...ids){
 for(const id of ids){
  assert(has(id),id)
  ui.act(id)
  assert(!ui.view().includes('undefined'))
 }
}
function covered(){assert.doesNotMatch(ui.view(),/Pier\.pdf|Tide\.notes/)}
let count=0
for(const pt of [true,false])for(const dark of [true,false])for(const dock of [true,false])for(let tone=0;tone<7;tone++){
 tap('reset')
 Object.assign(ui.s,{pt,dark,dock,tone})
 covered()
 assert(ui.view().includes(ui.tones[tone][+pt]))
 assert.equal(ui.view().includes('<aside'),dock)
 tap('draft','see')
 assert(ui.view().includes('Tide.notes'))
 tap('home','list')
 covered()
 tap('see')
 assert(ui.view().includes('Pier.pdf'))
 tap('pin')
 covered()
 ui.act('draft')
 assert.equal(ui.s.screen,'home')
 tap('altDraft')
 assert.equal(ui.s.screen,'draft')
 assert(ui.s.pin)
 tap('home','link','see','switch')
 covered()
 assert(!has('link')&&!has('draft'))
 ui.act('link')
 assert.equal(ui.s.screen,'home')
 tap('try','home','switch')
 covered()
 assert(ui.s.pin)
 tap('time')
 assert(ui.view().includes(pt?'Ligação expirada':'Link expired'))
 tap('link')
 covered()
 assert(ui.s.ended&&!has('pin'))
 tap('see')
 assert(ui.view().includes('Pier.pdf'))
 tap('unpin')
 covered()
 ui.act('link')
 assert.equal(ui.s.screen,'home')
 assert(has('draft'))
 tap('list')
 assert(!has('pin'))
 count++
}
tap('reset','list','see','time')
covered()
ui.act('pin')
assert(!ui.s.pin)
tap('home','lang','theme','dock')
assert(ui.s.pt&&ui.s.dark&&ui.s.dock)
console.log(count,'simulation settings and stale actions passed')

function checkPin(primary){
 const html=ui.view()
 const actions=[...html.matchAll(/data-a="(\w+)" class="([^"]*)"/g)]
 assert.deepEqual(actions.filter(m=>m[2]==='primary').map(m=>m[1]),[primary])
 assert(html.indexOf('data-a="link"')<html.indexOf('data-a="altDraft"'))
 covered()
}
let paths=0
for(const pt of [false,true])for(const via of ['home','link','list','altDraft'])for(const first of ['link','altDraft']){
 tap('reset')
 if(pt)tap('lang')
 tap('list','pin')
 checkPin('link')
 if(via!=='home')tap(via,'see')
 tap('time')
 covered()
 if(via!=='home')tap('home')
 checkPin('altDraft')
 tap('switch','switch')
 checkPin('altDraft')
 tap(first)
 assert.equal(ui.s.screen,first==='link'?'link':'draft')
 covered()
 tap('home')
 checkPin('altDraft')
 paths++
}
console.log(paths,'expiry and first press paths passed')
