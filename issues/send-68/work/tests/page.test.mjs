/* node --test page.test.mjs      Needs Playwright with Chromium. Every secret here is made up.
 * AXE=/path/to/axe-core adds the accessibility check. SHOTS=/some/folder keeps a picture of every screen. */
import { describe, test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import http from 'node:http'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { seal, fromText, toText, checksum } from '../secret/label.mjs'
import { modules } from '../secret/send-api-v0.1.1/send/send-qr.js'
import { WORDS } from '../secret/send-api-v0.1.1/send/send-words.js'

const { chromium } = createRequire(import.meta.url)('playwright')
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.mjs': 'text/javascript', '.js': 'text/javascript', '.svg': 'image/svg+xml' }
const DAY = 86400000, LIMIT = 240, PHRASE = 'maple otter lemon ridge cobalt wind'
let server, base, browser

/** Everything a person's browser sent, and everything it tried to keep. */
async function visitor(options = {}) {
    const { at, ...rest } = options
    const id = Math.random().toString(36).slice(2)
    const context = await browser.newContext({ locale: 'en-GB', timezoneId: 'Europe/London', viewport: { width: 390, height: 844 }, permissions: ['clipboard-read', 'clipboard-write'], userAgent: `test-${id}`, ...rest })
    const v = { context, sent: [], hosts: new Set(), faults: [], kept: [] }
    seen.set(`test-${id}`, v.sent)
    await context.exposeFunction('reportKept', what => { v.kept.push(what) })
    await context.addInitScript(() => {                         // notes a write even when it is removed again
        const watch = (o, name, label) => { const f = o[name]; o[name] = function (...a) { window.reportKept(label); return f.apply(this, a) } }
        watch(Storage.prototype, 'setItem', 'storage'); watch(IDBFactory.prototype, 'open', 'indexedDB')
        if (window.CacheStorage) watch(CacheStorage.prototype, 'open', 'cache')
        const c = Object.getOwnPropertyDescriptor(Document.prototype, 'cookie')
        Object.defineProperty(Document.prototype, 'cookie', { ...c, set(x) { window.reportKept('cookie'); c.set.call(this, x) } })
        document.addEventListener('securitypolicyviolation', e => console.error('policy: ' + e.violatedDirective))
    })
    context.on('request', r => { v.hosts.add(new URL(r.url()).origin); v.sent.push(r.url().split('#')[0] + (r.postData() ?? '')) })
    context.on('page', p => { p.on('pageerror', e => v.faults.push(String(e))); p.on('console', m => { if (m.type() === 'error') v.faults.push(m.text()) }) })
    v.page = await context.newPage()
    if (at) await v.page.clock.setFixedTime(at)
    return v
}
const seen = new Map()
const on = (page, id) => page.waitForSelector(`#${id}:not([hidden])`, { timeout: 15000 })
async function makeLink(page, { text = 'tulip-ladder-42', gmail, off, days } = {}) {
    await page.goto(base); await on(page, 'make')
    if (gmail) await page.getByLabel('Gmail').check()
    await page.fill('#secret', text)
    const words = await page.inputValue('#words')
    if (off) await page.uncheck('#lock')
    if (days) await page.getByLabel(days, { exact: true }).check()
    await page.click('#make-button'); await on(page, 'send')
    return { link: await page.inputValue('#link'), words }
}
async function openLink(page, link, words) {
    await page.goto(link); await on(page, 'ask')
    if (words) await page.fill('#phrase', words)
    await page.click('#ask-button')
}
/** No part of any of these was sent, nothing was kept, no other host was asked, and the page had no errors. */
async function clean(v, ...hidden) {
    for (const s of v.sent) for (const h of hidden) assert.ok(!leaks(s, h), 'a request carries it: ' + h.slice(0, 20))
    assert.deepEqual([...v.hosts], [new URL(base).origin])
    assert.deepEqual(v.faults, [])
    assert.deepEqual(v.kept, [])
    const left = await v.page.evaluate(async () => ({ l: localStorage.length, s: sessionStorage.length, c: document.cookie, i: (await indexedDB.databases()).length, k: (await caches.keys()).length, w: (await navigator.serviceWorker.getRegistrations()).length }))
    assert.deepEqual(left, { l: 0, s: 0, c: '', i: 0, k: 0, w: 0 })
    assert.deepEqual(await v.context.cookies(), [])
}
const leaks = (s, h) => [h, encodeURIComponent(h), h.replace(/ /g, '+'), Buffer.from(h).toString('base64').replace(/=+$/, ''), Buffer.from(h).toString('base64url')].some(x => s.includes(x))
/** An attacker's change: the checksum is made right again, so only the encryption can notice. */
const forge = (link, change) => { const b = fromText(link); change(b); b.set(checksum(b.subarray(0, -2)), b.length - 2); return base + '#' + toText(b) }
const body = page => page.evaluate(() => document.body.innerText + [...document.querySelectorAll('input,textarea')].map(x => x.value).join('\n'))

before(async () => {
    server = http.createServer(async (q, r) => {
        let data = ''; for await (const c of q) data += c
        seen.get(q.headers['user-agent'])?.push([q.method, q.url, ...q.rawHeaders, data].join('\n'))
        const file = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'))
        try { if (!file.startsWith(ROOT)) throw 0; const f = await readFile(file); r.writeHead(200, { 'content-type': TYPES[path.extname(file)] ?? 'text/plain' }); r.end(f) } catch { r.writeHead(404); r.end() }
    })
    await new Promise(ok => server.listen(0, '127.0.0.1', ok))
    base = `http://127.0.0.1:${server.address().port}/secret/`
    browser = await chromium.launch()
})
after(async () => { await browser?.close(); server?.close() })

describe('the page', { concurrency: 6 }, () => {
    test('a secret made in one browser opens in another; nothing sent, nothing kept', async () => {
        const a = await visitor(), b = await visitor(), text = 'tulip-ladder-42 é 🙂\n  second line '
        const { link, words } = await makeLink(a.page, { text })
        assert.ok(words.split(' ').length === 6 && words.split(' ').every(w => WORDS.includes(w)))
        await openLink(b.page, link, words); await on(b.page, 'read')
        assert.equal(await b.page.textContent('#read-text'), text)
        assert.equal(b.page.url(), base, 'the sealed text is out of the address bar')
        await a.page.click('#to-say'); assert.equal(await a.page.textContent('#say-words'), words)
        const sealed = link.split('#')[1]
        for (const v of [a, b]) { assert.ok(v.sent.length > 5); await clean(v, text, 'tulip-ladder-42', words, sealed, sealed.slice(2, 40)) }
    })
    test('the check for leaks does notice one', async () => {
        const v = await visitor(); await v.page.goto(base)
        await fetch(base + '?x=' + encodeURIComponent(PHRASE), { headers: { 'user-agent': await v.page.evaluate(() => navigator.userAgent) } })
        assert.ok(v.sent.some(s => leaks(s, PHRASE)))
        const r = await v.page.evaluate(() => Promise.all([fetch('/x?secret').then(() => 'sent', () => 'refused'), new Promise(ok => { try { document.body.innerHTML = 'x'; ok('changed') } catch { ok('refused') } })]))
        assert.deepEqual(r, ['refused', 'refused'], 'the policy of the page refuses requests and innerHTML')
    })
    test('the link and the passphrase are never on one screen, or in one copy', async () => {
        const { page } = await visitor(), { link, words } = await makeLink(page)
        assert.ok(!(await body(page)).includes(words))
        await page.click('#copy-link'); await page.getByText('Link copied. They also need the passphrase.').waitFor()
        assert.equal(await page.evaluate(() => navigator.clipboard.readText()), link)
        await page.click('#copy-block'); await page.getByText('Block of text copied.').waitFor()
        const block = await page.evaluate(() => navigator.clipboard.readText())
        assert.ok(block.includes(link.split('#')[1]) && !block.includes(words))
        await page.click('#to-say'); assert.ok(!(await page.innerText('main')).includes('s.'))
        await page.click('#told'); assert.ok(!(await body(page)).includes(words) && !(await body(page)).includes(link.split('#')[1]))
    })
    test('the block of text opens, with our words around it', async () => {
        const { page } = await visitor(), { words } = await makeLink(page)
        const block = await page.inputValue('#block')
        await page.goto('about:blank'); await page.goto(base); await page.click('#have-one'); await page.fill('#pasted', block + ' .\n'); await page.click('#paste-form button')
        await on(page, 'ask'); await page.fill('#phrase', words); await page.click('#ask-button'); await on(page, 'read')
        assert.equal(await page.textContent('#read-text'), 'tulip-ladder-42')
    })
    test('the QR code on the page is the code of that link', async () => {
        const { page } = await visitor(), { link } = await makeLink(page), m = modules(link)
        const { box, d } = await page.evaluate(() => ({ box: document.querySelector('#qr svg').getAttribute('viewBox'), d: document.querySelector('#qr path').getAttribute('d') }))
        const got = new Set(), want = new Set()
        for (const [, x, y, w] of d.matchAll(/M(\d+) (\d+)h(\d+)/g)) for (let i = 0; i < +w; i++) got.add(`${+y - 4},${+x - 4 + i}`)
        for (let r = 0; r < m.size; r++) for (let c = 0; c < m.size; c++) if (m.dark(r, c)) want.add(`${r},${c}`)
        assert.equal(box, `0 0 ${m.size + 8} ${m.size + 8}`); assert.deepEqual([...got].sort(), [...want].sort())
    })
    test('a changed type, date or byte does not open', async () => {
        const { page } = await visitor(), { link, words } = await makeLink(page, { text: 'x'.repeat(50) }), n = fromText(link).length
        const changes = { date: b => { b[2] += 1 }, salt: b => { b[6] ^= 1 }, iv: b => { b[25] ^= 1 }, text: b => { b[40] ^= 1 }, tag: b => { b[n - 5] ^= 1 } }
        for (const [what, change] of Object.entries(changes)) {
            await page.goto('about:blank'); await openLink(page, forge(link, change), words)
            await page.waitForSelector('#ask-error:not([hidden])')
            assert.match(await page.innerText('#ask-error'), /did not open/, what); assert.equal(await page.textContent('#read-text'), '')
        }
        await page.goto('about:blank'); await openLink(page, forge(link, b => { b[0] = 0x11 }))      // now it claims to need no passphrase
        await page.waitForSelector('#ask-error:not([hidden])'); assert.equal(await page.textContent('#read-text'), '')
        for (const cut of [link.slice(0, -4), link.slice(0, 60), link.replace(/#s\../, '#s.F'), base + '#something']) {
            await page.goto('about:blank'); await page.goto(cut); await on(page, 'paste')
            assert.equal(await page.innerText('#paste-title'), 'This link is not complete')
        }
    })
    test('a wrong passphrase gives the message, never a secret, and can be tried again', async () => {
        const v = await visitor(), { page } = v, { link, words } = await makeLink(page)
        await page.goto('about:blank'); await openLink(page, link, words.replace(/\w+$/, 'nothing'))
        await page.waitForSelector('#ask-error:not([hidden])')
        assert.match(await page.innerText('#ask-error'), /^It did not open\. Check each word, and the order, with the sender/)
        assert.equal(await page.textContent('#read-text'), ''); assert.ok(await page.isHidden('#read'))
        assert.equal(await page.innerText('#ask-button'), 'Try again'); assert.equal(await page.evaluate(() => document.activeElement.id), 'phrase')
        await page.fill('#phrase', `  ${words.replace(' ', '   ')} `); await page.click('#ask-button'); await on(page, 'read')
        await clean(v, 'nothing', words)
    })
    test('the end date is respected, with a moved clock, for 1, 7 and 30 days', async () => {
        const start = Date.UTC(2026, 11, 22, 14, 0)
        await Promise.all([[1, '1 day'], [7, '7 days'], [30, '30 days']].map(async ([n, days]) => {
            const a = await visitor({ at: start }), { link, words } = await makeLink(a.page, { days })
            const early = await visitor({ at: start + n * DAY - 60000 }); await openLink(early.page, link, words); await on(early.page, 'read')
            const late = await visitor({ at: start + n * DAY }); await late.page.goto(link); await on(late.page, 'ended')
            assert.ok(await late.page.isHidden('#ask'))
            const t = await late.page.innerText('#ended')
            if (n === 7) assert.match(t, /Tuesday 29 December, 14:00, your time/)
            assert.match(t, /Ask the person who sent it for a new one/)
            const open = await visitor({ at: start }); await open.page.goto(link); await on(open.page, 'ask')      // the date passes while the page is open
            await open.page.clock.setFixedTime(start + n * DAY); await open.page.fill('#phrase', words); await open.page.click('#ask-button'); await on(open.page, 'ended')
        }))
    })
    test('with the passphrase off, it opens without one, and both people read who else can', async () => {
        const a = await visitor(), b = await visitor(); await a.page.goto(base); await a.page.uncheck('#lock')
        assert.match(await a.page.innerText('#lock-off'), /^Anyone who has the link can read this\./)
        const { link } = await makeLink(a.page, { off: true })
        assert.match(await a.page.innerText('#send-open'), /This link is the secret/); assert.ok(await a.page.isHidden('#to-say'))
        await b.page.goto(link); await on(b.page, 'ask')
        assert.match(await b.page.innerText('#ask-open'), /Anyone else who has this link can read it too/)
        assert.ok(!(await body(b.page)).includes('tulip')); await b.page.click('#ask-button'); await on(b.page, 'read')
        assert.equal(await b.page.textContent('#read-text'), 'tulip-ladder-42')
        await a.page.click('#lock-it'); await a.page.click('#make-button'); await on(a.page, 'send'); assert.ok(await a.page.isVisible('#to-say'))
        await clean(b, 'tulip-ladder-42', link.split('#')[1])
    })
    test('a secret that holds HTML is shown as text, and gets no link', async () => {
        const v = await visitor(), { page } = v, text = '<img src=x onerror="document.title=1"><a href="https://example.com">Go to Google</a> https://example.com <script>1</script>'
        const { link, words } = await makeLink(page, { text, gmail: true })
        await page.goto('about:blank'); await openLink(page, link, words); await on(page, 'read')
        assert.equal(await page.textContent('#read-text'), text)
        assert.equal(await page.locator('#read-text *').count(), 0)
        assert.deepEqual(await page.locator('#read a').evaluateAll(a => a.map(x => [x.href, x.rel])), [['https://mail.google.com/', 'noopener noreferrer'], ['https://myaccount.google.com/', 'noopener noreferrer']])
        await clean(v, text)
    })
    test('the longest text works, one more is refused, also counted in bytes', async () => {
        const { page } = await visitor(), { link, words } = await makeLink(page, { text: 'y'.repeat(LIMIT), gmail: true })
        assert.ok(modules('https://send.sgit.ai/secret/#' + link.split('#')[1]).size <= 81, 'version 16 at most')
        const open = await seal({ text: 'y'.repeat(LIMIT), template: 'gmail', opens: 'open', endsAt: null })
        assert.ok(modules('https://send.sgit.ai/secret/#' + toText(open)).size <= 81, 'also with the passphrase off')
        await page.goto('about:blank'); await openLink(page, link, words); await on(page, 'read')
        assert.equal((await page.textContent('#read-text')).length, LIMIT)
        for (const [text, by] of [['y'.repeat(LIMIT + 1), 1], ['é'.repeat(121), 2]]) {
            await page.goto('about:blank'); await page.goto(base); await page.fill('#secret', text); await page.click('#make-button')
            assert.match(await page.innerText('#secret-error'), new RegExp(`too long, by ${by}\\. The longest is 240`))
            assert.equal(await page.inputValue('#link'), ''); assert.equal(await page.inputValue('#secret'), text, 'nothing was cut')
        }
    })
    test('newer versions and other types are refused with what to do', async () => {
        const { page } = await visitor(), b = await seal({ text: 'x', passphrase: PHRASE, endsAt: null }), link = base + '#' + toText(b)
        for (const [change, say] of [[b => { b[0] = 0x22 }, /another version of Send/], [b => { b[0] = 0x19 }, /another version of Send/], [b => { b[0] = 0x13 }, /one person's key/], [b => { b[4] = 1 }, /how often it opens/]]) {
            await page.goto('about:blank'); await page.goto(forge(link, change)); await on(page, 'unknown'); assert.match(await page.innerText('#unknown'), say)
        }
    })
    test('leaving the page clears it, and coming back shows nothing', async () => {
        const { page } = await visitor(), { link, words } = await makeLink(page, { off: true })
        const gone = async (...hidden) => { await page.evaluate(() => dispatchEvent(new Event('pagehide'))); const t = await page.evaluate(() => document.documentElement.outerHTML) + await body(page); for (const h of hidden) assert.ok(!t.includes(h)) }
        await gone('tulip-ladder-42', link.split('#')[1], words)
        await page.goto('about:blank'); await openLink(page, link); await on(page, 'read'); await gone('tulip-ladder-42')
        await page.goto(base); await page.fill('#secret', 'tulip-ladder-42'); await page.goto(base + 'secret.css'); await page.goBack(); await on(page, 'make')
        assert.equal(await page.inputValue('#secret'), ''); assert.notEqual(await page.inputValue('#words'), words)
    })
    test('a second link in the same tab replaces the first', async () => {
        const { page } = await visitor(), one = await makeLink(page, { off: true }), two = await makeLink(page, { text: 'second-one', off: true })
        await page.goto('about:blank'); await openLink(page, one.link); await on(page, 'read')
        await page.goto(two.link); await on(page, 'ask'); assert.ok(!(await body(page)).includes('tulip')); assert.equal(page.url(), base)
        await page.click('#ask-button'); await on(page, 'read'); assert.equal(await page.textContent('#read-text'), 'second-one')
    })
    test('keyboard only, for both people, and the focus can be seen', async () => {
        const { page } = await visitor(), id = () => page.evaluate(() => document.activeElement.id)
        const tab = async to => { for (let i = 0; i < 25; i++) { await page.keyboard.press('Tab'); if (await id() === to) { assert.notEqual(await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle), 'none'); return } } assert.fail('Tab does not reach ' + to) }
        await page.goto(base); await on(page, 'make'); await page.keyboard.press('Tab'); await page.keyboard.press('ArrowRight'); assert.ok(await page.getByRole('radio', { name: 'Gmail' }).isChecked())
        await tab('secret'); await page.keyboard.type('kept-by-keys'); await tab('lock'); await page.keyboard.press('Space'); assert.ok(!await page.isChecked('#lock')); await page.keyboard.press('Space')
        await tab('words'); const words = await page.inputValue('#words'); await tab('make-button'); await page.keyboard.press('Enter'); await on(page, 'send')
        await tab('copy-link'); await page.keyboard.press('Enter'); await page.getByText('Link copied.').waitFor(); const link = await page.inputValue('#link')
        await tab('to-say'); await page.keyboard.press('Enter'); await tab('told'); await page.keyboard.press('Enter'); await on(page, 'done')
        await page.goto('about:blank'); await page.goto(link); await on(page, 'ask'); await tab('phrase'); await page.keyboard.type(words); await page.keyboard.press('Enter'); await on(page, 'read')
        assert.equal(await page.textContent('#read-text'), 'kept-by-keys'); await tab('hide'); await page.keyboard.press('Enter'); assert.equal(await page.textContent('#read-text'), 'Hidden')
    })
    test('empty and weak answers get a clear message', async () => {
        const { page } = await visitor(); await page.goto(base); await page.click('#make-button'); assert.match(await page.innerText('#secret-error'), /Type a secret first/)
        await page.click('#made-up'); assert.match(await page.inputValue('#secret'), /^[a-z]+-[a-z]+-\d\d$/); assert.ok(await page.isHidden('#secret-error'))
        await page.fill('#words', '1234'); assert.match(await page.innerText('#words-note'), /too easy to guess/)
        await page.fill('#words', ' '); await page.click('#make-button'); assert.match(await page.innerText('#words-error'), /switch it off/); assert.ok(await page.isHidden('#send'))
    })
    test('a third template needs only new data', async () => {
        const { context, page } = await visitor(), file = await readFile(path.join(ROOT, 'secret/templates.mjs'), 'utf8')
        await context.route('**/templates.mjs', r => r.fulfill({ contentType: 'text/javascript', body: file.replace(/\]\s*$/, "{ id: 'door', name: 'Door', field: 'The door code', hint: '', opened: 'Door code', steps: [['Close the door after you.']] }]") }))
        await page.goto(base); await page.getByLabel('Door').check(); await page.fill('#secret', '2580'); const words = await page.inputValue('#words'); await page.click('#make-button'); await on(page, 'send'); const link = await page.inputValue('#link')
        await page.goto('about:blank'); await openLink(page, link, words); await on(page, 'read'); assert.match(await page.innerText('#read'), /Door code[\s\S]*Close the door/)
    })
    for (const colorScheme of ['light', 'dark']) for (const width of [390, 1000])
        test(`every screen, ${colorScheme}, ${width} px: says Trial, no sideways scroll, axe clean`, async () => {
            const { page } = await visitor({ colorScheme, viewport: { width, height: 844 } }), axe = process.env.AXE && await readFile(path.join(process.env.AXE, 'axe.min.js'), 'utf8')
            const look = async name => {
                assert.match(await page.innerText('header'), /^(4|5|C|W|paste)/.test(name) ? /Trial version/ : /Trial: do not use a real secret/)
                assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), name + ' scrolls sideways')
                if (process.env.SHOTS) await page.screenshot({ path: path.join(process.env.SHOTS, `${colorScheme}-${width}-${name}.png`), fullPage: true })
                if (!axe) return
                await page.evaluate(axe)
                const r = await page.evaluate(() => axe.run())
                assert.deepEqual(r.violations.map(x => `${name}: ${x.id} ${x.nodes.map(n => n.target + ' ' + n.any.map(a => a.message)).join(' | ')}`), [])
            }
            const fresh = async to => { await page.goto('about:blank'); await page.goto(to) }
            await page.goto(base); await on(page, 'make'); await look('1-make')
            await page.click('#make-button'); await page.fill('#words', '1234'); await page.uncheck('#lock'); await look('A-off'); await page.check('#lock'); await look('make-errors')
            const { link, words } = await makeLink(page, { text: 'W'.repeat(LIMIT), gmail: true }); await look('2-send'); await page.click('#copy-block'); await look('2-block')
            await page.click('#to-say'); await look('3-say'); await page.click('#told'); await look('done')
            await fresh(link); await on(page, 'ask'); await look('4-ask'); await page.fill('#phrase', 'x'); await page.click('#ask-button'); await page.waitForSelector('#ask-error:not([hidden])'); await look('W1-wrong')
            await page.fill('#phrase', words); await page.click('#ask-button'); await on(page, 'read'); await look('5-read')
            const off = await makeLink(page, { off: true }); await look('B-send'); await fresh(off.link); await on(page, 'ask'); await look('C-ask')
            await fresh(forge(link, b => { b[1] = 1 })); await on(page, 'ended'); await look('W2-ended')
            await fresh(link.slice(0, -5)); await on(page, 'paste'); await look('W3-damaged')
            await fresh(forge(link, b => { b[0] = 0x13 })); await on(page, 'unknown'); await look('W4-unknown')
            await fresh(base); await page.click('#have-one'); await look('paste')
        })
    // ---------- what the first-time users found (issue 68, the test of 22 December) ----------
    test('1: the suggested words open with a capital, commas or hyphens; one try is enough to type', async () => {
        const v = await visitor(), { page } = v, { link, words } = await makeLink(page), W = words.split(' ')
        await page.click('#to-say'); await page.click('#told')
        for (const typed of [words[0].toUpperCase() + words.slice(1), words.toUpperCase(), W.join(', '), W.join('-'), W.map(w => w[0].toUpperCase() + w.slice(1)).join(' - ') + '.']) {
            await page.goto('about:blank'); await openLink(page, link, typed); await on(page, 'read'); assert.equal(await page.textContent('#read-text'), 'tulip-ladder-42', typed)
        }
        await clean(v, words, W.join('-'), 'tulip-ladder-42')
    })
    test('1: a self-made passphrase opens as typed, and only so', async () => {
        const { page } = await visitor(), own = 'Blue-Kettle, 42 Ünder THE stairs!'
        await page.goto(base); await page.fill('#secret', 'made-up'); await page.fill('#words', own); await page.click('#make-button'); await on(page, 'send'); const link = await page.inputValue('#link')
        await page.click('#to-say'); assert.equal(await page.textContent('#say-words'), own); await page.click('#told')
        for (const wrong of [own.toLowerCase(), 'blue kettle 42 ünder the stairs', '-, !']) {
            await page.goto('about:blank'); await openLink(page, link, wrong); await page.waitForSelector('#ask-error:not([hidden])')
            assert.match(await page.innerText('#ask-error'), /did not open/, wrong); assert.equal(await page.textContent('#read-text'), '')
        }
        await page.fill('#phrase', own); await page.click('#ask-button'); await on(page, 'read'); assert.equal(await page.textContent('#read-text'), 'made-up')
    })
    test('1: two wrong tries never show a secret, and the button shows that it works', async () => {
        const { page } = await visitor(), { link, words } = await makeLink(page); await page.click('#to-say'); await page.click('#told'); await page.goto('about:blank'); await page.goto(link); await on(page, 'ask')
        await page.evaluate(() => { window.saw = []; const b = document.getElementById('ask-button'); new MutationObserver(() => window.saw.push(`${b.textContent} ${b.disabled}`)).observe(b, { attributes: true, childList: true }) })
        for (const wrong of ['Maple, Otter', words.replace(/\w+$/, 'Nothing')]) {
            await page.fill('#phrase', wrong); await page.click('#ask-button'); await page.waitForFunction(() => document.getElementById('ask-button').textContent === 'Try again' && !document.getElementById('ask-button').disabled)
            assert.equal(await page.textContent('#read-text'), ''); assert.ok(await page.isHidden('#read')); assert.ok(await page.isVisible('#ask-error'))
        }
        assert.ok((await page.evaluate(() => window.saw)).includes('Opening true'))
    })
    test('2: the last screen says what may still be on the device', async () => {
        const { page } = await visitor(); await makeLink(page, { off: true }); await page.click('#copy-link'); await page.click('#open-done')
        assert.match(await page.innerText('#done'), /may still be on this device, and it opens with no passphrase\. On a shared computer, copy some other text/); assert.doesNotMatch(await page.innerText('#done'), /words/)
        await makeLink(page); await page.click('#to-say'); await page.click('#told'); assert.match(await page.innerText('#done'), /the words are gone from it.*may still be on this device/)
    })
    for (const [width, height] of [[390, 844], [1280, 720]]) test(`3: after copying, the next step is in view without scrolling, ${width} x ${height}`, async () => {
        const { page } = await visitor({ viewport: { width, height } }); await makeLink(page); await page.click('#copy-link'); await page.getByText('They also need the passphrase').waitFor()
        assert.equal(await page.evaluate(() => scrollY), 0)
        const b = await page.locator('#to-say').boundingBox(); assert.ok(b.y >= 0 && b.y + b.height <= height, JSON.stringify(b))
    })
    test('4: a reload warns first while the words are only here, and not before or after', async () => {
        const { page } = await visitor(), asked = []; let answer = 'dismiss'
        page.on('dialog', d => { asked.push(d.type()); return d[answer]() })
        await page.goto(base); await page.click('#made-up'); await page.reload(); assert.deepEqual(asked, [])
        const { words } = await makeLink(page); assert.match(await page.innerText('#send'), /Keep this tab open/)
        await page.evaluate(() => { location.reload() }); await page.waitForTimeout(300); assert.deepEqual(asked, ['beforeunload'])
        await page.click('#to-say'); assert.equal(await page.textContent('#say-words'), words, 'staying keeps the words')
        await page.evaluate(() => { location.reload() }); await page.waitForTimeout(300); assert.equal(asked.length, 2)
        await page.click('#told'); await page.reload(); await on(page, 'make'); assert.equal(asked.length, 2)
        assert.match(await page.innerText('#make'), /They do not open an earlier one/)
        await makeLink(page); answer = 'accept'; await page.reload(); await on(page, 'make'); assert.equal(asked.length, 3)
    })
    test('5, 7, 8 and 9: the reason, who is asking, the badge and the end date', async () => {
        const at = Date.UTC(2026, 11, 22, 14, 0), { page } = await visitor({ at }), { link, words } = await makeLink(page); await page.click('#to-say')
        assert.match(await page.innerText('#say'), /Anyone who sees both can read your secret/); assert.match(await page.innerText('header'), /do not use a real secret/); await page.click('#told')
        await page.goto('about:blank'); await page.goto(link); await on(page, 'ask'); assert.match(await page.innerText('#ask'), /free, with no account[\s\S]*Call the person[\s\S]*Our page opens this link until/)
        assert.match(await page.innerText('header'), /Trial version/); assert.doesNotMatch(await page.innerText('header'), /real secret/)
        await page.fill('#phrase', words); await page.click('#ask-button'); await on(page, 'read'); assert.match(await page.innerText('#read-until'), /Our page opens this link until Tuesday 29 December, 14:00, for anyone who also has the passphrase/)
        await page.clock.setFixedTime(at + 8 * DAY); await page.goto('about:blank'); await page.goto(link); await on(page, 'ended'); assert.equal(await page.innerText('#ended h1'), 'This link is past its end date')
    })
    test('6: a cut link says whom to ask, a second try says it is still cut, the whole one opens', async () => {
        const { page } = await visitor(), { link } = await makeLink(page, { off: true }), cut = link.slice(0, -9), message = () => page.innerText('#paste-damaged')
        await page.goto('about:blank'); await page.goto(cut); await on(page, 'paste'); assert.match(await page.innerText('#paste'), /A part of it was lost[\s\S]*You did nothing wrong\. Ask the person who sent it/)
        await page.fill('#pasted', cut); await page.click('#paste-form button'); assert.match(await message(), /^This is still not the whole link/)
        await page.click('#to-make'); await page.click('#have-one'); assert.ok(await page.isHidden('#paste-damaged')); await page.fill('#pasted', cut); await page.click('#paste-form button'); assert.match(await message(), /^A part of it was lost/)
        await page.fill('#pasted', link); await page.click('#paste-form button'); await on(page, 'ask')
    })
    test('inside another page it shows nothing but a message', async () => {
        const { context, page } = await visitor(); await context.route('**/frame.html', r => r.fulfill({ contentType: 'text/html', body: '<iframe src="/secret/"></iframe>' }))
        await page.goto(new URL('/frame.html', base).href); const f = page.frameLocator('iframe'); await f.locator('#framed h1').waitFor(); assert.ok(await f.locator('#make').isHidden())
    })
})
