/** The trial page of a song, with the built pages of Send. Everything is answered on this machine; whatever else a page asks for is refused and written down.
 *   SEND_WWW=<the folder www of a tree of Send>  [AXE=<axe.min.js>]  [SHOT=<beginning of a name>]  node test_song.cjs */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), assert = require('assert/strict'), { createHash } = require('crypto')
const WWW = process.env.SEND_WWW, HOME = 'https://openrouter.platform.sovereignweb.site', SEND = 'https://send.sgit.ai', T = { timeout: 30000 }, sha = b => createHash('sha256').update(b).digest('hex')
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.wasm': 'application/wasm' }
const file = (dir, p) => { let f = path.join(dir, path.normalize(decodeURIComponent(p))); if (f.endsWith('/')) f += 'index.html'; return fs.existsSync(f) && fs.statSync(f).isFile() ? { status: 200, contentType: TYPES[path.extname(f)] ?? 'text/plain', body: fs.readFileSync(f) } : { status: 404, body: '' } }
async function visit(browser, { options = {}, at = HOME + '/' } = {}) {
    const context = await browser.newContext({ acceptDownloads: true, ...options }), other = [], faults = []
    await context.route('**/*', r => { const q = r.request(), u = new URL(q.url()); if (u.origin === HOME) return r.fulfill(file(__dirname, u.pathname)); if (u.origin === SEND) return r.fulfill(file(WWW, u.pathname)); other.push({ from: q.frame().page().url(), all: `${q.url()} ${q.postData() ?? ''}` }); return r.abort() })
    context.on('page', p => p.on('pageerror', e => faults.push(String(e)))); const page = await context.newPage(); page.on('console', m => m.type() === 'error' && !/404/.test(m.text()) && at.startsWith(HOME) && faults.push(m.text())); await page.goto(at)
    const says = re => page.waitForFunction(s => new RegExp(s).test(document.querySelector('#says').textContent), re.source, T), tries = n => page.waitForFunction(n => document.querySelectorAll('.try').length === n, n, T)
    const make = async (words, n) => { await page.fill('#words', words); await page.click('#go'); await tries(n) }
    const sound = () => page.evaluate(async () => { const a = [...document.querySelectorAll('.try')].find(t => t.querySelector('input').checked).querySelector('audio'); if (!a.duration) await new Promise((r, no) => { a.onloadedmetadata = r; a.onerror = () => no(new Error('no sound')); if (a.error) a.onerror() }); return a.duration })
    const saved = async (p, button) => { const [d] = await Promise.all([p.waitForEvent('download', T), p.click(button)]); return { name: d.suggestedFilename(), bytes: fs.readFileSync(await d.path()) } }
    return { context, page, other, faults, says, make, sound, saved }
}
const send = v => v.page.waitForFunction(() => /Send says that it was sent/.test(document.querySelector('#window').textContent), null, T)
/** Makes a song, takes it through Send into a picture, and opens that picture in another browser. */
async function whole(b, seconds, shot) {
    const v = await visit(b, { options: { viewport: { width: 390, height: 844 } } }), p = v.page; await p.selectOption('#long', String(seconds)); await v.make('For Tilda the kettle sings', 1); await v.make('Another try for Tilda', 2)
    await p.locator('.try input').nth(1).check(); assert.match(await p.innerText('.along'), /Try 1, as a sound/); assert.ok(Math.abs(await v.sound() - seconds) < .1); const mine = await v.saved(p, 'text="Save it here"')
    if (shot) await p.screenshot({ path: `${shot}-page.png`, fullPage: true })
    const [w] = await Promise.all([p.waitForEvent('popup'), p.click('text="Take it to Send"')]); await w.waitForSelector('#send-form[data-stage="file"]', T); await w.click('label:has(input[name=via][value=picture])'); await w.click('#go'); await w.waitForSelector('#result:not(.hidden)', T)
    const png = await v.saved(w, '#give-save'); await send(v); assert.deepEqual(v.faults, []); assert.deepEqual(v.other.filter(o => o.from.startsWith(HOME)), []); assert.ok(!v.other.some(o => /Tilda|kettle/.test(o.all))); await v.context.close()
    const o = await visit(b, { at: SEND + '/open/', options: { viewport: { width: 390, height: 844 } } }); await o.page.waitForLoadState('networkidle'); await o.page.setInputFiles('#open-picture', { name: 'got.png', mimeType: 'image/png', buffer: png.bytes })
    await o.page.waitForSelector('audio', { state: 'attached', ...T }); const long = await o.page.evaluate(async () => { const a = document.querySelector('audio'); if (!a.duration) await new Promise((r, no) => { a.onloadedmetadata = r; a.onerror = () => no(new Error('no sound')); if (a.error) a.onerror() }); a.muted = true; await a.play(); await new Promise(r => setTimeout(r, 400)); return [a.duration, a.currentTime] })
    assert.ok(Math.abs(long[0] - seconds) < .1 && long[1] > 0, `it plays: ${long}`); if (shot) await o.page.screenshot({ path: `${shot}-open.png` })
    const button = o.page.getByRole('button', { name: /^(Save|Download)/ }).locator('visible=true').first(), [d] = await Promise.all([o.page.waitForEvent('download', T), button.click()]), got = fs.readFileSync(await d.path()); assert.equal(sha(got), sha(mine.bytes), 'the same song, byte for byte'); await o.context.close()
    return { song: mine.bytes.length, picture: png.bytes.length }
}
const tests = {
    async 'a song goes through Send into a picture, and another browser opens it, plays it, and saves the same bytes'(b) { console.log('   ', await whole(b, 10, process.env.SHOT)) },
    async 'the same with 3 MB, as much as two minutes of a real one'(b) { const n = await whole(b, 68); assert.ok(n.song > 2.9e6); console.log('   ', n) },
    async 'words are proposed and can be changed; the price stands before the press, and the sum after it'(b) {
        const v = await visit(b), p = v.page; assert.match(await p.innerText('#price'), /One try costs \$0\.10, made up\. Proposed words cost \$0\.001\.$/); await p.click('#propose'); await v.says(/Say first who/); await p.fill('#about', 'Tilda'); await p.click('#propose'); await v.says(/It cost \$0\.001/); assert.match(await p.inputValue('#words'), /sings for Tilda/)
        await v.make((await p.inputValue('#words')) + '\nOne line more', 1); assert.match(await p.innerText('#price'), /So far: \$0\.10\./); await v.make('Again', 2); assert.match(await p.innerText('#price'), /So far: \$0\.20\./); assert.match(await p.innerText('.along'), /Try 2, as a sound/, 'the newest try is the chosen one'); await p.locator('.try summary').nth(1).click(); assert.match(await p.locator('.try .answer').nth(1).innerText(), /One line more/); await v.context.close()
    },
    async 'words that somebody writes while others are proposed stay'(b) { const v = await visit(b), p = v.page; await p.fill('#about', 'Tilda'); await p.click('#propose'); await p.fill('#words', 'My own'); await v.says(/your words stay/); assert.equal(await p.inputValue('#words'), 'My own'); await v.context.close() },
    async 'the name: the page never says that it stays when the words sing it'(b) {
        const v = await visit(b), p = v.page; await p.fill('#about', 'Tilda'); await p.click('#propose'); await v.says(/It cost/); await v.make(await p.inputValue('#words'), 1); assert.match(await p.inputValue('#words'), /Tilda/); const t = await p.innerText('.along')
        assert.match(t, /they go along too, with each name in them/); assert.match(t, /If the words say the name, one hears it/); assert.doesNotMatch(t, /whom you named/); assert.match(await p.innerText('#goes'), /So does the name, when you press "Propose words"/); await v.context.close()
    },
    async 'another try or another choice leaves the window of Send connected; a second one waits for it; closed, the next one goes'(b) {
        const v = await visit(b), p = v.page, win = re => p.waitForFunction(s => new RegExp(s).test(document.querySelector('#window').textContent), re.source, T); await v.make('First', 1); const [w] = await Promise.all([p.waitForEvent('popup'), p.click('text="Take it to Send"')]); await win(/^Try 1: Send has it/)
        await v.make('Second', 2); assert.match(await p.innerText('#window'), /^Try 1: Send has it/); await p.click('text="Save it here"'); assert.match(await p.innerText('#window'), /^Try 1: Send has it/); await p.click('text="Take it to Send"'); await win(/still has try 1\. Send it there or close/); assert.equal(v.context.pages().length, 2)
        await w.waitForSelector('#send-form[data-stage="file"]', T); await w.click('label:has(input[name=via][value=picture])'); await w.click('#go'); await w.waitForSelector('#result:not(.hidden)', T); await v.saved(w, '#give-save'); await win(/^Try 1: Send says that it was sent/)
        const [x] = await Promise.all([p.waitForEvent('popup'), p.click('text="Take it to Send"')]); await win(/^Try 2: Send has it/); await x.close(); await win(/^Try 2: The window of Send was closed/); const [y] = await Promise.all([p.waitForEvent('popup'), p.click('text="Take it to Send"')]); await win(/^Try 2: Send has it/); await y.close(); let asked = 0; p.on('dialog', d => { asked++; d.accept().catch(() => {}) }); await p.evaluate(() => { location.href = '/?again' }).catch(() => {}); await p.waitForTimeout(500); assert.equal(asked, 0, 'try 1 was sent and try 2 saved: nothing to ask'); assert.deepEqual(v.faults, []); await v.context.close()
    },
    async 'a try keeps the kind that was asked for, when the list changes meanwhile'(b) { const v = await visit(b), p = v.page; await p.fill('#words', 'For Tilda'); await p.click('#go'); await p.selectOption('#kind', 'waltz'); await v.says(/Here it is/); assert.match(await p.innerText('.try label'), /^Try 1, gentle,/); await v.context.close() },
    async 'leaving: it asks while a song is made, or is neither saved nor sent; not before, and not after'(b) {
        const v = await visit(b), p = v.page, asks = async () => { let n = 0; const on = d => { n++; d.dismiss().catch(() => {}) }; p.on('dialog', on); await p.evaluate(() => { location.href = '/?again' }).catch(() => {}); await p.waitForTimeout(500); p.off('dialog', on); return n }
        await p.click('#words'); assert.equal(await asks(), 0); await p.waitForLoadState(); await p.fill('#words', 'For Tilda'); await p.click('#go'); assert.equal(await asks(), 1, 'while it is made'); await v.says(/Here it is/); assert.equal(await asks(), 1, 'not saved'); await v.saved(p, 'text="Save it here"'); assert.equal(await asks(), 0, 'saved'); await v.context.close()
    },
    async 'two presses pay once'(b) { const v = await visit(b), p = v.page; await p.fill('#words', 'Once'); await p.evaluate(() => { const f = document.querySelector('#make'); f.requestSubmit(); f.dispatchEvent(new Event('submit', { cancelable: true })) }); await v.says(/Here it is/); await p.waitForTimeout(500); assert.equal(await p.locator('.try').count(), 1); assert.match(await p.innerText('#price'), /So far: \$0\.10\./); await v.context.close() },
    async 'no words, a refusal and a broken connection: no song, and the sum is honest'(b) {
        const v = await visit(b), p = v.page; await p.click('#go'); await v.says(/no words yet/); await p.fill('#words', 'Something'); await p.selectOption('#does', 'refuses'); await p.click('#go'); await v.says(/refused these words\. Nothing was paid/); assert.ok(!/So far/.test(await p.innerText('#price')))
        await p.selectOption('#does', 'cut'); await p.click('#go'); await v.says(/may have cost something/); assert.match(await p.innerText('#price'), /So far: at least \$0\.00\./); assert.ok(await p.isHidden('#tries')); await p.selectOption('#does', 'works'); await v.make('Something', 1); assert.match(await p.innerText('#price'), /at least \$0\.10\./); await v.context.close()
    },
    async 'the tune: the same words give the same bytes, another turn, other words or another kind give others, and nothing is cut off'(b) {
        const { tune, beats, KINDS } = await import('./tune.mjs'), t = (x = {}) => tune({ words: 'For Tilda', kind: 'gentle', ...x }), all = [t(), t({ turn: 2 }), t({ words: 'For Sunny' }), ...Object.keys(KINDS).slice(1).map(kind => t({ kind }))].map(sha); assert.equal(sha(t()), all[0]); assert.equal(new Set(all).size, all.length)
        const s = new Int16Array(t().buffer, 44); assert.equal(s.reduce((m, x) => Math.max(m, Math.abs(x)), 0), 28000); assert.deepEqual(beats('For Tilda\n\nola'), [1, 1, 1, 0, 1, 1, 0]); for (const x of [{ words: '' }, { words: '...' }, { kind: 'loud' }, { seconds: 0 }, { seconds: 301 }]) assert.throws(() => t(x), RangeError)
    },
    ...process.env.AXE && Object.fromEntries([['light', 360], ['dark', 1200]].map(([colorScheme, width]) => [`axe, ${colorScheme}, ${width} wide`, async b => {
        const v = await visit(b, { options: { colorScheme, viewport: { width, height: 800 } } }); await v.make('For Tilda', 1); const s = await v.context.newCDPSession(v.page); await s.send('Runtime.evaluate', { expression: fs.readFileSync(process.env.AXE, 'utf8') })
        assert.deepEqual(await v.page.evaluate(async () => (await axe.run()).violations.map(x => `${x.id}: ${x.nodes[0].html}`)), []); assert.ok(await v.page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await v.context.close()
    }])),
}
;(async () => {
    const browser = await chromium.launch({ proxy: { server: 'http://127.0.0.1:9' }, args: ['--host-resolver-rules=MAP * ~NOTFOUND'] }); let bad = 0
    try { await Promise.all(Object.entries(tests).map(async ([name, f]) => { try { await f(browser); console.log('ok', name) } catch (e) { bad++; console.log('NOT OK', name, '\n', String(e.stack).slice(0, 900)) } })) } finally { await browser.close() }
    console.log(`${Object.keys(tests).length - bad} of ${Object.keys(tests).length}`); process.exitCode = bad ? 1 : 0
})()
