// Offline peer review of Issues__Send #1300. Run only with the reviewed drawing.
// node pin-return.cjs /path/to/index.html [--require-draft]
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const html = fs.readFileSync(process.argv[2], 'utf8')
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1]

function openDrawing(pt) {
  let requested
  const app = {
    querySelector(selector) {
      if (selector === 'h1' ? !this.innerHTML.includes('<h1 tabindex="-1">') :
          !this.innerHTML.includes(selector.slice(1, -1))) return null
      return {focus() { requested = selector }}
    }
  }
  const root = {classList: {toggle() {}}, style: {setProperty() {}}}
  const document = {documentElement: root, getElementById(id) {
    assert.equal(id, 'app')
    return app
  }}
  vm.runInNewContext(script, {document}, {timeout: 1000})
  function buttons() {
    return [...app.innerHTML.matchAll(/<button data-a="([^"]+)" class="([^"]*)">([^<]+)<\/button>/g)]
      .map(([, id, style, label]) => ({id, style, label}))
  }
  function press(...ids) {
    for (const id of ids) {
      assert(buttons().some(b => b.id === id), 'absent action ' + id)
      requested = null
      app.onclick({target: {closest(selector) {
        assert.equal(selector, 'button')
        return {dataset: {a: id}}
      }}})
      const stays = ['lang', 'theme', 'switch', 'dock', 'see'].includes(id)
      assert.equal(requested, stays ? '[data-a="' + id + '"]' : 'h1', id)
    }
  }
  if (pt) press('lang')
  assert.equal(root.lang, pt ? 'pt-PT' : 'en-GB')
  return {press, buttons, page: () => app.innerHTML}
}

const away = {home: [], draft: ['altDraft'], link: ['link'], sent: ['list']}
let cases = 0, draftLeads = 0
for (const pt of [false, true]) for (const [place, route] of Object.entries(away)) {
  for (const next of ['link', 'altDraft']) {
    const {press, buttons, page} = openDrawing(pt)
    const main = () => buttons().filter(b => b.style === 'primary').map(b => b.id)
    const order = () => buttons().map(b => b.id).filter(id => ['link','altDraft','list'].includes(id))
    const covered = () => assert.doesNotMatch(page(), /Pier\.pdf|Tide\.notes/)
    const resume = pt ? 'Retomar rascunho' : 'Resume draft'
    press('list','see')
    assert.match(page(), /Pier\.pdf/)
    press('pin')
    covered()
    assert.deepEqual(main(), ['link'])
    assert.deepEqual(order(), ['link','altDraft','list'])
    press(...route)
    if (place !== 'home') press('see')
    press('time')
    covered()
    if (place !== 'home') press('home')
    const firstReturn = main()
    assert.equal(firstReturn.length, 1)
    assert(['link','altDraft'].includes(firstReturn[0]))
    assert.deepEqual(order(), ['link','altDraft','list'])
    // A week later in the same simulated session. Visit the empty profile, then return.
    press('switch')
    assert.deepEqual(order(), [])
    press('switch')
    covered()
    assert(page().includes(pt ? 'Ligação expirada' : 'Link expired'))
    assert.deepEqual(order(), ['link','altDraft','list'])
    assert.equal(buttons().find(b => b.id === 'altDraft').label, resume)
    assert.deepEqual(main(), firstReturn)
    if (main()[0] === 'altDraft') draftLeads++
    press(next)
    covered()
    if (next === 'link') {
      assert(page().includes(pt ? 'A tua ligação fixada' : 'Your pinned link'))
      press('see')
      assert.match(page(), /Pier\.pdf/)
      press('unpin')
      covered()
      assert.deepEqual(main(), ['draft'])
    } else {
      assert(page().includes(pt ? 'Rascunho retomado' : 'Draft resumed'))
      press('see')
      assert.match(page(), /Tide\.notes/)
      press('home')
      assert.deepEqual(order(), ['link','altDraft','list'])
    }
    cases++
  }
}
console.log(cases, 'paths passed for order, destination, covered names and requested focus.')
console.log('Resume draft primary after expiry:', draftLeads, 'of', cases)
if (process.argv.includes('--require-draft')) assert.equal(draftLeads, cases, 'design reply on #1300')
