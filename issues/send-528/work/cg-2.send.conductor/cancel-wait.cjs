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
function trial(pt,clock={}) {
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
    setTimeout(fn,ms){jobs.set(++next,{fn,due:now+ms});return next},clearTimeout:id=>jobs.delete(id),...clock})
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

// Add --pending for a real eight-second wait. The local endpoint accepts a
// bodyless request and never answers. Model the pending completion phase,
// where requesting cancellation does not settle the outstanding operation.
async function pending(pt){
  const http=require('node:http')
  const {once}=require('node:events')
  const {setTimeout:sleep}=require('node:timers/promises')
  const server=http.createServer()
  let request,view,settled=false
  const label=pt?'pt':'en'
  const timers=[]
  const state=trial(pt,{
    setTimeout(fn,ms){timers.push(ms);return setTimeout(fn,ms)},
    clearTimeout
  })
  try{
    server.listen(0,'127.0.0.1')
    await once(server,'listening')
    view=state.start()
    view.bytes(1,5)
    view.step('complete')
    const arrived=once(server,'request',{signal:AbortSignal.timeout(4000)})
    request=http.get({hostname:'127.0.0.1',port:server.address().port,path:'/pending',agent:false})
    request.on('response',()=>{settled=true})
    request.on('error',()=>{settled=true})
    request.on('close',()=>{settled=true})
    const [incoming,response]=await arrived
    assert.equal(incoming.url,'/pending')
    const begin=performance.now()
    state.cancel.click()
    assert.ok(view.signal.aborted)
    assert.equal(state.focused,state.prog)
    assert.deepEqual(timers,[8000])
    const expected=pt?words[waiting]:waiting
    assert.ok(expected)
    const first=state.prog.textContent
    assert.notEqual(first,expected)
    await sleep(1000)
    assert.equal(state.prog.textContent,first)
    await sleep(7100)
    assert.ok(performance.now()-begin>=8000)
    assert.ok(!settled&&!response.headersSent&&!incoming.socket.destroyed)
    assert.equal(state.prog.textContent,expected)
    assert.equal(state.bar.attrs['aria-valuetext'],expected)
    assert.equal(state.focused,state.prog)
    assert.equal(state.cancel.disabled,true)
    console.log(label,'pending HTTP request, no response, eight-second message and focus passed')
  }finally{
    view?.end()
    request?.destroy()
    server.closeAllConnections()
    if(server.listening)await new Promise(resolve=>server.close(resolve))
  }
}
if(process.argv.includes('--pending'))Promise.all([pending(false),pending(true)]).catch(e=>{
  console.error(e);process.exitCode=1
})
