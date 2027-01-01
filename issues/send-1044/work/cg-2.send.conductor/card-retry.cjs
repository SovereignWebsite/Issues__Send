// Node 22+. Input is the reviewed #1314 patch at 86370391 only.
// No actual browser, device, file picker or share API.
const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const patch = fs.readFileSync(process.argv[2], 'utf8')
function added(file) {
  const section = patch.split('diff --git ').find(s => s.startsWith('a/website/assets/tools/' + file + ' '))
  assert(section, file)
  return section.split('\n').filter(s => s.startsWith('+') && !s.startsWith('+++')).map(s => s.slice(1)).join('\n')
}
let around = added('card-back.mjs')
around = around.slice(around.indexOf('const press =')).replace('export function around', 'function around')
let share = added('cards.mjs').split('\n').find(s => s.startsWith('const share = async'))
assert(share && around.startsWith('const press ='))
const trial = process.argv.includes('--trial')
function change(code, from, to) {
  assert.equal(code.split(from).length, 2, from)
  return code.replace(from, to)
}
// The existing picture listener is outside the patch hunks. Model it exactly
// as in website/assets/tools/cards.mjs at f2b46f23.
const picture = "$('card').addEventListener('click', () => { if (file && !$('share').hidden) share() })"
const timingOnly = process.argv.includes('--timing-only')
assert(!(trial && timingOnly))
if (trial || timingOnly) {
  // Give each menu and each return to the page its own identity.
  around = change(around, 'let open = false, left = false', 'let open = false, left = false, attempt = 0, turn = 0')
  around = change(around, 'if (document.hidden) left = true', 'const current = ++turn; if (document.hidden) left = true')
  around = change(around, 'if (open && left)', 'if (open && left && current === turn)')
  around = change(around, 'going() { open = true; left = false }',
    'going() { open = true; left = false; turn++; return ++attempt }')
  around = change(around, 'came(how) {', 'came(how, id) { if (id !== attempt) return false')
  share = change(share, 'menu?.going()', 'const id = menu?.going()')
  share = change(share, "step('hand-over'); menu?.came(true)", "step('hand-over'); menu?.came(true, id)")
  share = change(share, 'menu?.came(false);', 'if (menu?.came(false, id) === false) return;')
}
if (trial) {
  // The explicit retry closes the panel before calling share().
  around = change(around, 'going() {', 'blocked() { return !box.hidden }, going() {')
  share = change(share, 'const id = menu?.going()', 'if (menu?.blocked()) return; const id = menu?.going()')
}
function setup() {
  let time = 0, focus, visible, timers = []
  const ids = {}, menus = [], updates = []
  function h(tag, attrs = {}, ...children) {
    const node = {
      tag, children, dataset: {}, hidden: 'hidden' in attrs, classList: {add() {}},
      addEventListener(type, fn) { this[type] = fn },
      replaceChildren(...parts) { this.children = parts },
      querySelector(key) { return this.children.find(x => x.tag === key) || h(key) },
      focus() { focus = this.children[0] }, closest() { return this },
      after() {}, before() {}, scrollIntoView() {}
    }
    if (attrs.id) ids[attrs.id] = node
    return node
  }
  function $(id) { return ids[id] || h('div', {id}) }
  const document = {
    querySelector: () => h('div'),
    addEventListener(type, fn) { assert.equal(type, 'visibilitychange'); visible = fn }
  }
  const context = vm.createContext({
    $, h, document, location: {pathname:'/tools/cards/'}, file: {}, step() {},
    say: (_, message) => updates.push(message),
    setTimeout: (fn, ms) => timers.push({fn, due:time+ms}),
    navigator: {share: () => new Promise((ok, no) => menus.push({ok, no}))}
  })
  const start = vm.runInContext(around + '\n' + share + '\nconst menu = around(share); ' + picture + '; share', context, {timeout:1000})
  function wait(ms) {
    time += ms
    const due = timers.filter(t => t.due <= time)
    timers = timers.filter(t => t.due > time)
    due.forEach(t => t.fn())
  }
  const show = hidden => { document.hidden = hidden; visible() }
  return {
    start, wait, menus, updates, picture: () => ids.card.click(), leave: () => show(true), resume: () => show(false),
    confirm() { ids['it-went'].click(); assert.equal(focus,'It is on its way') },
    back() { ids['go-again'].click(); assert(ids['did-it-go'].hidden) },
    ask() { return !ids['did-it-go'].hidden && focus === 'Did it go?' },
    retry() { assert(this.ask()); ids['it-did-not'].click(); assert.equal(menus.length, 2) },
    async answer(index, how) {
      if (how === 'success') menus[index].ok()
      else menus[index].no({name: how})
      await new Promise(resolve => setImmediate(resolve))
    }
  }
}
async function run() {
  const failures = []
  let count = 0
  async function check(label, fn) {
    count++
    const page = setup()
    page.start()
    try { await fn(page); console.log('PASS', label) }
    catch (e) { failures.push(label); console.log('FAIL', label, e.message) }
  }
  await check('close without leaving', async p => {
    await p.answer(0,'AbortError'); p.wait(1200)
    assert(!p.ask()); assert.equal(p.menus.length,1)
  })
  await check('success before deadline', async p => {
    p.leave(); p.resume(); p.wait(999); await p.answer(0,'success'); p.wait(1)
    assert(!p.ask()); assert.match(p.updates[0], /^Shared/)
  })
  await check('no answer on return', p => {
    p.leave(); p.resume(); p.wait(999); assert(!p.ask()); p.wait(1); assert(p.ask())
    assert.equal(p.menus.length,1)
  })
  await check('second return gets a full second', p => {
    p.leave(); p.resume(); p.wait(600); p.leave(); p.wait(100); p.resume()
    p.wait(300); assert(!p.ask(),'the first return timer fired 300 ms after the second return')
    p.wait(700); assert(p.ask())
  })
  await check('success 700 ms after second return', async p => {
    p.leave(); p.resume(); p.wait(600); p.leave(); p.wait(100); p.resume()
    p.wait(700); await p.answer(0,'success'); p.wait(300)
    assert(!p.ask(),'prompt remains even though this menu answered inside the last second')
    assert.match(p.updates[0], /^Shared/)
  })
  await check('retry completes normally', async p => {
    p.leave(); p.resume(); p.wait(1000); p.retry()
    await p.answer(1,'success')
    assert.match(p.updates[0], /^Shared/); assert(!p.ask())
    assert.equal(p.menus.length,2)
  })
  await check('prior timer cannot end a retry', async p => {
    p.leave(); p.resume(); p.wait(100); await p.answer(0,'AbortError'); p.retry()
    p.wait(400); p.leave(); p.resume(); p.wait(500)
    assert(!p.ask(),'the old timer ended the retry 500 ms early')
    p.wait(500); assert(p.ask())
  })
  await check('picture cannot bypass the question', async p => {
    p.leave(); p.resume(); p.wait(1000); assert(p.ask())
    p.picture()
    assert.equal(p.menus.length,1,'one picture tap bypassed the question')
    p.picture()
    assert.equal(p.menus.length,1,'picture opened a menu before the retry choice')
    assert(p.ask())
    p.retry()
    assert.equal(p.menus.length,2)
    await p.answer(1,'success')
    assert(!p.ask()); assert.match(p.updates[0], /^Shared/)
  })
  await check('acknowledge, then return to the card', p => {
    p.leave(); p.resume(); p.wait(1000); assert(p.ask())
    p.confirm()
    p.picture()
    assert.equal(p.menus.length,1,'picture bypassed the confirmation panel')
    p.back(); p.picture()
    assert.equal(p.menus.length,2,'picture must work again after Back')
  })
  for (const how of ['success','AbortError','NotAllowedError']) {
    await check('late first answer after retry: ' + how, async p => {
      p.leave(); p.resume(); p.wait(1000); p.retry()
      await p.answer(0,how)
      assert.equal(p.updates.length,0,'old answer changed the status during the retry')
      p.leave(); p.resume(); p.wait(1000)
      assert(p.ask(),'the retry lost its return question')
      assert.equal(p.menus.length,2)
    })
  }
  console.log(count - failures.length, 'of', count, 'passed', trial ? 'with guard' : timingOnly ? 'timing only' : 'on #1314')
  if (failures.length) process.exitCode = 1
}
run().catch(e => {console.error(e); process.exitCode = 2})
