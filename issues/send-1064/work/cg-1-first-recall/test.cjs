const assert=require('node:assert/strict')
const vm=require('node:vm')
const html=require('node:fs').readFileSync(__dirname+'/index.html','utf8')
const script=new vm.Script(html.split('<script>')[1].split('</script>')[0])
function run(pt,tone,dark,messages,variant){
 let focus
 const controls={},events={},timers=[]
 for(const [,id] of html.matchAll(/ id="(\w+)"/g)){
   assert(!controls[id])
   controls[id]={id,checked:false,selectedIndex:0,replaceChildren(...children){this.children=children},focus(){focus=id}}
 }
 const root={style:{setProperty(k,v){this[k]=v}},classList:{toggle(k,v){this[k]=v}}}
 const document={documentElement:root,getElementById:id=>controls[id],addEventListener(k,f){events[k]=f}}
 script.runInNewContext({document,location:{search:pt?'?lang=pt':''},Option:function(v){this.text=v},
   setTimeout(fn,t){assert.equal(t,30000);timers.push(fn);return timers.length},clearTimeout(){}},{timeout:1000})
 const u=controls
 const click=id=>u[id].onclick()
 u.tone.selectedIndex=tone
 u.dark.checked=dark
 u.messages.checked=messages
 u.variant.selectedIndex=variant
 u.tone.onchange()
 assert.equal(root.classList.dark,dark)
 assert.equal(u.tone.children.length,7)
 assert.equal(root.lang,pt?'pt-PT':'en-GB')
 click('begin')
 assert.equal(focus,'hero')
 assert.equal(u.side.hidden,!messages)
 assert.equal(u.stage.children[variant].id,'intro')
 assert.equal(u.stage.children[1-variant].id,'example')
 assert(u.proof.hidden)
 click('try')
 assert(!u.proof.hidden)
 assert.equal(u.caption.textContent,u.line.textContent)
 timers[0]()
 assert(u.screen.hidden&&u.answer.hidden&&!u.questions.hidden)
 assert.equal(focus,'ask')
 assert.match(u.mode.textContent,/30/)
 click('compare')
 assert.match(u.guide.textContent,pt?/Viste/:/You opened/)
 click('reset')
 click('begin')
 click('extend')
 timers[1]()
 assert(!u.screen.hidden&&u.extend.hidden)
 click('finish')
 assert.match(u.mode.textContent,pt?/Sem limite/:/Untimed/)
 click('compare')
 assert.doesNotMatch(u.guide.textContent,/Viste|You opened/)
 click('reset')
 click('begin')
 document.hidden=true
 events.visibilitychange()
 assert(u.screen.hidden)
 assert.match(u.mode.textContent,pt?/Interrompido/:/Interrupted/)
 document.hidden=false
 click('reset')
 click('language')
 click('free')
 timers[2]()
 assert(!u.screen.hidden&&u.extend.hidden&&u.proof.hidden)
 assert.equal(root.lang,pt?'en-GB':'pt-PT')
 assert.equal(timers.length,3)
 click('finish')
 click('reset')
 click('begin')
 click('finish')
 assert.match(u.mode.textContent,pt?/early/:/antes/)
}
let count=0
for(const pt of [true,false])for(let tone=0;tone<7;tone++)for(const dark of [true,false])
 for(const msg of [true,false])for(const variant of [0,1]){run(pt,tone,dark,msg,variant);count++}
console.log(count+' settings, five visits each')
