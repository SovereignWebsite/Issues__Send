/* test.mjs: node --test test.mjs. Needs Playwright with Chromium, and pdftotext (poppler). AXE=<axe.min.js> adds the check for accessibility. */
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import http from 'node:http'
import path from 'node:path'
import { readFile, mkdtemp } from 'node:fs/promises'
import { execFileSync, execSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
const { chromium } = createRequire(execSync('npm root -g').toString().trim() + '/')('playwright'), here = import.meta.dirname, TYPE = { '.html': 'text/html', '.css': 'text/css', '.mjs': 'text/javascript', '.js': 'text/javascript', '.png': 'image/png', '.md': 'text/markdown', '.ttf': 'font/ttf' }
let server, browser, origin, out
before(async () => { out = await mkdtemp(path.join(tmpdir(), 'pdf-')); server = http.createServer(async (q, r) => { try { const p = path.join(here, decodeURIComponent(new URL(q.url, 'http://x').pathname).replace(/\/$/, '/index.html')); if (!p.startsWith(here)) throw 0; const b = await readFile(p); r.writeHead(200, { 'content-type': TYPE[path.extname(p)] ?? 'application/octet-stream' }).end(b) } catch { r.writeHead(404).end() } }); await new Promise(ok => server.listen(0, '127.0.0.1', ok)); origin = `http://127.0.0.1:${server.address().port}/`; browser = await chromium.launch() })
after(async () => { await browser.close(); server.close() })
async function visit(at = '', o = {}) { const c = await browser.newContext({ acceptDownloads: true, viewport: { width: 1280, height: 900 }, ...o }), page = await c.newPage(), asked = [], faults = []; page.on('request', r => asked.push(r.url())); page.on('pageerror', e => faults.push(e.message)); page.on('console', m => m.type() === 'error' && faults.push(m.text())); page.on('dialog', d => d.accept()); await page.goto(origin + at); await page.waitForSelector('#pages canvas'); return { page, c, asked, faults } }
const write = async (page, text) => { await page.fill('#words', text); await page.waitForTimeout(400); await page.waitForFunction(() => !document.querySelector('#pdf').disabled) }
const save = async (page, id, as) => { const [d] = await Promise.all([page.waitForEvent('download'), page.click(id)]), to = path.join(out, as); await d.saveAs(to); return { to, name: d.suggestedFilename() } }
const text = file => execFileSync('pdftotext', ['-layout', file, '-']).toString()

for (const [at, title, word] of [['', 'the-garden-of-lamp-street-one-year', 'Courgettes'], ['?lang=pt', 'a-horta-da-rua-do-candeeiro-um-ano', 'Feijão-verde']]) test(`${at || 'English'}: the example stands there, and the PDF has its words, its name, its structure and as many pages as one sees`, async () => {
    const { page, c, asked, faults } = await visit(at), seen = await page.locator('#pages canvas').count(), { to, name } = await save(page, '#pdf', 'a.pdf'), info = execFileSync('pdfinfo', [to]).toString()
    assert.equal(name, title + '.pdf'); assert.match(text(to), new RegExp(word)); assert.match(info, /Tagged:\s+yes/); assert.match(info, new RegExp(`Pages:\\s+${seen}\\b`)); assert.ok(seen >= 4)
    assert.ok(asked.every(u => u.startsWith(origin) || u.startsWith('blob:')), asked.join()); assert.deepEqual(faults, []); await c.close()
})
test('the text of a stranger stays text: no script, no picture from elsewhere, no dangerous address, in the PDF and in the web page', async () => {
    const { page, c, asked, faults } = await visit(); await write(page, '# Hello\n\n<script>window.bad=1</script>\n\n<img src=x onerror="window.bad=1">\n\n![far](https://far.example/x.png) [press](javascript:window.bad=1) [fine](https://example.org/) a &lt;b&gt;')
    assert.match(await page.innerText('#notes'), /This picture is not here: https:\/\/far\.example\/x\.png/); const pdf = await save(page, '#pdf', 'b.pdf'); assert.match(text(pdf.to), /<script>window\.bad=1<\/script>/); assert.doesNotMatch(await readFile(pdf.to, 'latin1'), /javascript:/); assert.match(await readFile(pdf.to, 'latin1'), /example\.org/)
    await page.click('#more summary'); const web = await save(page, '#html', 'b.html'), html = await readFile(web.to, 'utf8'); assert.doesNotMatch(html, /<script|<img|javascript:|far\.example\/x\.png"/); assert.match(html, /&lt;script&gt;/); assert.equal(await page.evaluate(() => window.bad), undefined); assert.ok(asked.every(u => u.startsWith(origin) || u.startsWith('blob:'))); assert.deepEqual(faults, []); await c.close()
})
test('a heading never stands alone at the foot of a page, in each look, wherever the page ends', async () => {
    const { page, c } = await visit(); for (const look of ['letter', 'report', 'article']) { await page.check(`[name=look][value=${look}]`); for (let n = 8; n < 44; n += 3) { await write(page, '# Top\n\n' + 'A short line.\n\n'.repeat(n) + '## Zebra\n\n| a | b |\n|---|---|\n' + '| Giraffe | 1 |\n'.repeat(4)); const pages = text((await save(page, '#pdf', 'z.pdf')).to).split('\f'), on = w => pages.findIndex(p => p.includes(w)); assert.equal(on('Zebra'), on('Giraffe'), `${look}, ${n} lines before`) } } await c.close()
})
test('a sign that our letters do not have is named; arrows, ticks and other alphabets come out', async () => {
    const { page, c } = await visit(); await write(page, '# Signs\n\nŁódź Ελλάδα Україна → ✓ 😀'); assert.match(await page.innerText('#notes'), /do not have these signs.*😀/); const t = text((await save(page, '#pdf', 'c.pdf')).to); for (const w of ['Łódź', 'Ελλάδα', 'Україна', '→', '✓']) assert.ok(t.includes(w), w); await c.close()
})
test('a picture goes in with a place for its words, and a note until somebody wrote them; what the camera wrote is gone; a logo goes in and out', async () => {
    const { page, c } = await visit(); await write(page, '# One'); await page.focus('#words'); await page.keyboard.press('Control+End')
    const jpg = Buffer.from(await page.evaluate(async () => { const k = Object.assign(document.createElement('canvas'), { width: 300, height: 200 }); k.getContext('2d').fillRect(0, 0, 200, 200); return k.toDataURL('image/jpeg').split(',')[1] }), 'base64'), note = Buffer.from('GPS made-up place'), withNote = Buffer.concat([jpg.subarray(0, 2), Buffer.from([0xff, 0xfe, 0, note.length + 2]), note, jpg.subarray(2)])
    await page.setInputFiles('#picture-file', { name: 'my photo.jpg', mimeType: 'image/jpeg', buffer: withNote }); await page.waitForFunction(() => /does not say what it shows yet/.test(document.querySelector('#notes').textContent)); assert.equal(await page.evaluate(() => { const w = document.querySelector('#words'); return w.value.slice(w.selectionStart, w.selectionEnd) }), 'Say here what the picture shows')
    await page.keyboard.type('A black square'); await page.waitForFunction(() => !document.querySelector('#notes').textContent); const a = await readFile((await save(page, '#pdf', 'd.pdf')).to); assert.ok(!a.includes('GPS made-up')); assert.match(a.toString('latin1'), /\/Alt \(A black square\)/)
    await page.setInputFiles('#logo-file', { name: 'l.png', mimeType: 'image/png', buffer: await readFile(path.join(here, 'plan.png')) }); await page.waitForSelector('#logo-off:not([hidden])'); assert.match((await readFile((await save(page, '#pdf', 'e.pdf')).to)).toString('latin1'), /\/Alt \(Logo\)/); await page.click('#logo-off'); await page.waitForTimeout(300); assert.doesNotMatch((await readFile((await save(page, '#pdf', 'f.pdf')).to)).toString('latin1'), /\/Alt \(Logo\)/); await c.close()
})
test('what is pressed right after typing has the last words; an empty page gives nothing; the send button says that this is a trial', async () => {
    const { page, c } = await visit(); await page.fill('#words', '# Last\n\nthe very last words'); assert.match(text((await save(page, '#pdf', 'g.pdf')).to), /the very last words/); await page.click('#send'); await page.waitForFunction(() => /nothing was sent/.test(document.querySelector('#said').textContent)); await page.fill('#words', ' '); await page.waitForFunction(() => document.querySelector('#pdf').disabled); assert.equal(await page.locator('#pages canvas').count(), 0); await c.close()
})
test('a letter: who writes, the date on the right, a small subject, and room to sign; no colour; the same in the web page', async () => {
    const { page, c } = await visit(); await page.click('[data-example=letter]'); await page.waitForFunction(() => document.querySelectorAll('#pages canvas').length === 1 && !document.querySelector('#pdf').disabled); const { to } = await save(page, '#pdf', 'l.pdf'), lines = text(to).split('\n').filter(l => l.trim()); assert.match(lines[0], /^\s*The one with the blue bicycle/); assert.match(lines[1], /Lamp Street 12/); assert.ok(lines[2].search(/Lamp Street, 1 January/) > 30, lines[2]); assert.match(lines[3], /The gate is too narrow/); assert.ok(await page.locator('.colour').isHidden())
    await page.fill('#words', '# Only a subject\n\nDear all,'); await page.waitForFunction(() => /above the title/.test(document.querySelector('#notes').textContent)); await c.close()
})
test('on a phone the first page is on top and small, all of them on a press, and the two presses are always in sight', async () => {
    const { page, c } = await visit('', { viewport: { width: 390, height: 844 } }), seen = () => page.locator('#pages canvas:visible').count(); assert.equal(await seen(), 1); assert.ok((await page.locator('#pages canvas').first().boundingBox()).y < 300); for (const y of [0, 900]) { await page.evaluate(y => scrollTo(0, y), y); const b = await page.locator('#send').boundingBox(); assert.ok(b.y > 700 && b.y + b.height <= 844) } await page.click('#all'); assert.ok(await seen() > 3); await page.waitForFunction(() => [...document.querySelectorAll('#looks canvas')].every(k => k.width > 100)); await c.close()
})
for (const [width, height] of [[320, 568], [390, 844], [1280, 900]]) for (const colorScheme of ['light', 'dark']) test(`${width} wide, ${colorScheme}: nothing goes over the side, and axe finds nothing`, async () => {
    for (const at of ['', '?lang=pt']) { const { page, c } = await visit(at, { viewport: { width, height }, colorScheme }); assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await page.click('#more summary'); await page.click('#how summary'); assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'opened'); if (process.env.AXE) { const r = await page.evaluate((await readFile(process.env.AXE, 'utf8')) + ';axe.run()'); assert.deepEqual(r.violations.map(v => v.id + ' ' + v.nodes[0].target), []) } await c.close() }
})
