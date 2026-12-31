/* test_gate.mjs: the gate is green for the site as it is, and red for each thing that it is there for. No browser.   node --test tests/test_gate.mjs */
import { test, after } from 'node:test'
import assert from 'node:assert/strict'
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { ROOT, build } from '../tools/build.mjs'
import { faults } from '../tools/check.mjs'

const made = []; after(() => made.forEach(d => rmSync(d, { recursive: true, force: true })))
const copy = () => { const d = mkdtempSync(path.join(tmpdir(), 'admin-gate-')); made.push(d); for (const n of ['site.json', 'pages', 'assets', 'frame']) cpSync(path.join(ROOT, n), path.join(d, n), { recursive: true }); return d }
const change = (d, f, a, b) => { const p = path.join(d, f), s = readFileSync(p, 'utf8'); assert.ok(s.includes(a), `${f} has no ${a}`); writeFileSync(p, s.replace(a, () => b)) }
const red = (d, want) => { build(path.join(d, 'www'), d); const got = faults(path.join(d, 'www'), d); assert.ok(got.some(x => want.test(x)), `${want}: ${JSON.stringify(got)}`) }

test('the site as it is: green, and built twice it is the same', () => {
    const d = copy(), a = path.join(d, 'www'), b = path.join(d, 'two'); build(a, d); build(b, d); assert.deepEqual(faults(a, d), [])
    for (const f of ['index.html', 'issues/index.html', 'assets/issues.js', 'version.json']) assert.equal(readFileSync(path.join(a, f), 'utf8'), readFileSync(path.join(b, f), 'utf8'))
})
const PAGE = 'pages/index.html', LEAD = '<h1>Admin of Send</h1>'
for (const [name, f, a, b, want] of [
    ['a page asks for one address more', PAGE, 'reach:', 'reach: comments', /the policy is not the one of REACH/],
    ['an address in site.json changes alone', 'site.json', 'https://sovereignwebsite.github.io/Issues__Send/', 'https://sovereignwebsite.github.io/', /the policy is not the one of REACH/],
    ['a script in the page', PAGE, LEAD, LEAD + '<script>1</script>', /a script or a style in the page/],
    ['a style in the page', PAGE, LEAD, '<h1 style="color:red">x</h1>', /a script or a style in the page/],
    ['a script from somewhere else', PAGE, LEAD, LEAD + '<script src="https://stranger.example/x.js"></script>', /from somewhere else/],
    ['a picture from somewhere else', PAGE, LEAD, LEAD + '<img src="//stranger.example/x.png" alt="">', /from somewhere else/],
    ['a frame', PAGE, LEAD, LEAD + '<iframe src="https://send.sgit.ai/feedback/"></iframe>', /a frame, a form or a base/],
    ['a link that leads nowhere', PAGE, LEAD, LEAD + '<a href="/nobody/">x</a>', /leads to \/nobody\/, which is not there/],
    ['a link that is a program', PAGE, LEAD, LEAD + '<a href="javascript:alert(1)">x</a>', /which is not https/],
    ['a menu that forgets a page', 'site.json', '"href": "/issues/"', '"href": "/activity/"', /issues\/index\.html: is not marked in the menu/],
    ['something is kept', 'assets/admin-menu.js', '(() => {', '(() => { localStorage.x = 1;', /keeps something in the browser/],
    ['markup from text', 'assets/issues.js', 'show()', 'show(); document.body.innerHTML = ""', /makes markup from text/],
    ['a program that sends', 'assets/activity.js', 'show()', 'show(); navigator.sendBeacon("/")', /can send something/],
    ['a token in a file', 'site.json', '"name"', '"x": "ghp_' + 'a'.repeat(36) + '", "name"', /a token of GitHub/],
    ['two titles', PAGE, LEAD, LEAD + '<h1>x</h1>', /exactly one h1/]
]) test('red: ' + name, () => { const d = copy(); change(d, f, a, b); red(d, want) })

test('red: a page that REACH does not name', () => { const d = copy(); cpSync(path.join(d, PAGE), path.join(d, 'pages/new.html')); red(d, /new\.html: is not in REACH/) })
test('the build stops: a changed frame, a changed pin, an address without a name, a file that is not there', () => {
    for (const [f, a, b, want] of [['frame/v0.2.77/menu.js', "'use strict'", '', /not the one of its manifest/], ['frame/v0.2.77/manifest.json', '"menu.js": "0', '"menu.js": "1', /not the frame that site\.json pins/], ['site.json', '"hash": "6', '"hash": "7', /not the frame that site\.json pins/], [PAGE, 'reach:', 'reach: stranger', /no address with the name stranger/], ['pages/issues/index.html', '/assets/issues.js', '/assets/nobody.js', /nobody\.js is not there/]]) { const d = copy(); change(d, f, a, b); assert.throws(() => build(path.join(d, 'www'), d), want) }
})
