// Run with node cancel-wait.cjs /path/to/site-checkout, before and after applying the patch.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const path = require('node:path')
const root = process.argv[2] || '.'
const read = file => fs.readFileSync(path.join(root,'website',file),'utf8')
const js = read('assets/app/send.js')
const ui = read('assets/app/ui.js')
const watch = js.match(/^function watch\(\) \{[\s\S]*?^\}/m)[0]
const friend = ui.match(/^export (const forFriend = .*)$/m)[1]
const status = ui.match(/^export (function status\([\s\S]*?^\})/m)[1]
const words = JSON.parse(read('lang/pt/send-box.json'))
const waiting = 'Cancellation is still unconfirmed. Check your connection and keep this tab open.'
// Use the site's dictionary lookup before it starts walking page elements.
const lang = read('assets/lang/say.mjs')
const lookup = lang.slice(lang.indexOf('function say('),lang.indexOf('    const hidden ='))+'return turn }'
const translate = vm.runInNewContext(lang.match(/const NAMES = .*/)[0]+'\n'+lookup+';say("pt-PT",words)',{words})
function trial(pt) {
  let now=0, next=0
  const jobs=new Map()
  function tick(ms) {
    now+=ms
    for(const [id,job] of jobs)if(job.due<=now){jobs.delete(id);job.fn()}
  }
  let focused
  function node(){
    return {dataset:{},attrs:{},focus(){focused=this},scrollIntoView(){},
      setAttribute(k,v){this.attrs[k]=v}, removeAttribute(k){delete this.attrs[k]},
      addEventListener(k,fn){this[k]=fn},removeEventListener(k,fn){if(this[k]===fn)delete this[k]}}
  }
  const cancel=node(),bar=node(),prog=node(),form=node(),title=node()
  const scope=vm.createContext({AbortController,el:{prog,form},stageNow:()=>'file',titleOf:()=>pt?'Ficheiro':'File',askFirst(){},megabytes:()=>'',
    $:k=>({'#send-cancel':cancel,'#send-bar':bar,'#stage-title':title})[k],
    setTimeout(fn,ms){jobs.set(++next,{fn,due:now+ms});return next},clearTimeout:id=>jobs.delete(id)})
  if(pt)scope.sgWords=translate
  const start=vm.runInContext([friend,status,watch,'watch'].join('\n'),scope)
  return {start,cancel,bar,prog,tick,jobs,title,get focused(){return focused}}
}
let count=0
for(const pt of [false,true])for(const ending of ['fast','late','pending','normal']){
  const state=trial(pt)
  const {start,cancel,bar,prog,tick,jobs,title}=state
  const requested=pt?'Cancelamento pedido':'Cancellation requested'
  const normal=pt?'A enviar o ficheiro':'Sending the file'
  bar.setAttribute('aria-label',normal)
  const view=start()
  assert.equal(state.focused,cancel)
  const sending=title.textContent
  view.bytes(1,5)
  assert.equal(prog.attrs['aria-live'],'off')
  if(ending!=='normal'){
    cancel.click()
    assert.ok(view.signal.aborted && cancel.disabled)
    assert.equal(prog.attrs['aria-live'],'polite')
    assert.equal(title.textContent,requested)
    assert.equal(bar.attrs['aria-label'],requested)
    assert.equal(prog.attrs.tabindex,'-1')
    assert.equal(state.focused,prog)
    const first=prog.textContent
    tick(7999)
    assert.equal(prog.textContent,first)
    if(ending!=='fast'){
      tick(1)
      const expected=pt?words[waiting]:waiting
      assert.ok(expected && (!pt || expected!==waiting))
      assert.equal(prog.textContent,expected)
      assert.equal(bar.attrs['aria-valuetext'],expected)
      assert.equal(title.textContent,requested)
      assert.equal(bar.attrs['aria-label'],requested)
      assert.equal(state.focused,prog)
      view.bytes(8,9);view.step('complete');view.made(1);tick(60000)
      assert.equal(prog.textContent,expected)
      assert.equal(jobs.size,0)
    }
  }else{
    view.last();assert.ok(cancel.disabled && !view.signal.aborted)
    assert.equal(jobs.size,0)
  }
  if(ending!=='pending'){
    prog.textContent='Final result'
    view.end()
    assert.equal(prog.attrs.tabindex,undefined)
    assert.equal(bar.attrs['aria-label'],normal)
    assert.equal(title.textContent,pt?'Ficheiro':'File')
    assert.equal(jobs.size,0)
    assert.equal(cancel.click,undefined)
    assert.equal(prog.attrs['aria-live'],undefined)
    tick(10000)
    assert.equal(prog.textContent,'Final result')
    const another=start()
    assert.equal(title.textContent,sending)
    assert.ok(sending && sending!==requested)
    assert.equal(bar.attrs['aria-label'],normal)
    assert.equal(state.focused,cancel)
    tick(30000)
    assert.equal(prog.textContent,'Encrypting')
    another.end()
  }
  count++
}
console.log(count+' simulated progress cases passed')
