// node --test all.test.mjs. With AXE=<axe.min.js of 4.14.1> the pages are also looked at by axe-core.
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { readFile } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import { part, whole, MOST as BIG } from './join.mjs'
import { read, run, asking, MOST } from './steps.mjs'
import { BAD, THREE } from './pretend.mjs'
import { BOTH } from './words.mjs'
import { chapters, textOf } from '../../../../send-1383/work/cl-2.send.tools/trial/make-pdf.mjs'
import { serve } from './try.mjs'
const { chromium } = createRequire(import.meta.url)('playwright'), answer = (...s) => read(JSON.stringify({ steps: s }), 3), order = { do: 'order', as: [3, 1, 2] }, heads = t => chapters(t).map(c => `${c.depth} ${textOf(c.t.tokens)}`)

test('an answer that does not fit is dropped whole', () => {
    assert.ok(answer(order)); assert.ok(answer({ do: 'title', is: 'A' }, order, { do: 'name', text: 1, is: 'B' }, { do: 'name', text: 2, is: 'C' }, { do: 'contents', show: false }, { do: 'look', as: 'article' })); for (const [k, v] of Object.entries(BAD)) assert.equal(read(v, 3), null, k)
    for (const [why, ...s] of [['no step'], ['twice', order, order], ['a text named twice', { do: 'name', text: 1, is: 'B' }, { do: 'name', text: 1, is: 'C' }], ['a field more', { ...order, more: 1 }], ['one lost', { do: 'order', as: [1, 2] }], ['one twice', { do: 'order', as: [1, 1, 2] }], ['one too many', { do: 'order', as: [1, 2, 3, 4] }], ['as words', { do: 'order', as: ['1', '2', '3'] }], ['no text 0', { do: 'name', text: 0, is: 'x' }], ['no text 4', { do: 'name', text: 4, is: 'x' }], ['half', { do: 'name', text: 1.5, is: 'x' }], ['empty', { do: 'title', is: ' ' }], ['long', { do: 'title', is: 'x'.repeat(MOST.title + 1) }], ['two lines', { do: 'title', is: 'a\nb' }], ['turned letters', { do: 'title', is: 'a\u202Eb' }], ['as a word', { do: 'contents', show: 'true' }], ['another look', { do: 'look', as: 'letter' }], ['of nobody', { do: 'toString' }], ['nothing', null], ['a list', [order]], ['good and bad', order, { do: 'rewrite' }]]) assert.equal(answer(...s), null, why)
    for (const t of [undefined, '[]', '{"steps":[]}', `{"steps":[${JSON.stringify(order)}],"more":1}`, JSON.stringify({ steps: [order] }) + ' '.repeat(MOST.answer)]) assert.equal(read(t, 3), null)
})
test('the steps: names mean the old order, and nothing is changed in place', () => { const now = { title: 'T', parts: ['a', 'b', 'c'].map(title => ({ title, tokens: [title] })), contents: true, look: 'report' }, was = structuredClone(now), got = run(now, [order, { do: 'name', text: 1, is: ' New ' }]); assert.deepEqual(got.parts.map(p => p.title), ['c', 'New', 'b']); assert.deepEqual(got.parts.map(p => p.tokens[0]), ['c', 'a', 'b']); assert.deepEqual([got.title, got.contents, got.look], ['T', true, 'report']); assert.deepEqual(now, was); assert.deepEqual(run(now, [{ do: 'contents', show: false }]).contents, false) })
test('each text gives its title, and its headings move below it', () => {
    const [a, b, c] = THREE.en.map(([n, t]) => part(n, t)), all = whole('R & D <b>', [a, b, c]); assert.deepEqual([a.title, b.title, c.title], ['What the garden cost', 'What grew in 2026', 'Summary']); assert.deepEqual([a.found, b.found, c.found], [true, false, false]); for (const x of ['R & D <b>', 'A &amp; B']) assert.equal(textOf(whole(x, [a])[0].tokens), x); assert.deepEqual(heads(all), ['2 What the garden cost', '3 What we can save next year', '2 What grew in 2026', '3 The best beds', '3 What did not work', '2 Summary'])
    assert.deepEqual(heads(whole('R', [part('a.md', '#### deep\n\nx\n\n###### deeper\n\n#### b')])), ['2 deep', '3 deeper', '3 b'], 'a heading never jumps'); const no = part('My notes.md', 'Only *words* here.\n\n# Later'); assert.equal(no.title, 'My notes'); assert.ok(no.tokens.some(t => t.type === 'heading')); assert.equal(part('.md', 'x').title, '.md'); assert.equal(part('a.txt', '# ' + 'x'.repeat(500)).title.length, BIG.title)
})
test('not one word is lost or changed', () => {
    const words = ts => ts.flatMap(t => [...t.type === 'table' ? [...t.header, ...t.rows.flat()].map(c => textOf(c.tokens)) : t.items ? t.items.flatMap(i => words(i.tokens)) : t.type === 'blockquote' ? words(t.tokens) : t.type === 'code' ? [t.text] : t.tokens ? [textOf(t.tokens)] : []]).join(' ').match(/[\p{L}\p{N}]+/gu)
    for (const list of Object.values(THREE)) for (const [name, text] of list) { const p = part(name, text); assert.deepEqual(words(whole('T', [p])).slice(1), text.match(/[\p{L}\p{N}]+/gu).filter((w, i, a) => !(name.endsWith('.md') && /^[123]$/.test(w) && a[i + 1] && /^[A-ZÀ-Ý]/.test(a[i + 1]))), name) }
    const two = [part('a.md', '# A\n\n[x][1]\n\n[1]: https://a.example\n'), part('b.md', '# B\n\n[x][1]\n\n[1]: https://b.example\n\n> ## in a quote\n\n![a cat](cat.png)')], all = whole('T', two), links = JSON.stringify(all).match(/"href":"[^"]+"/g); assert.ok(links.includes('"href":"https://a.example"') && links.includes('"href":"https://b.example"'), 'two texts never mix their links'); assert.equal(two[1].pictures, 1); assert.equal(two[1].heads, 1); assert.equal(all.find(t => t.type === 'blockquote').tokens[0].depth, 3)
})
test('the model is asked with the titles alone', () => { const t = asking('q "x"', ['A "b"', 'C\nD']); assert.ok(t.endsWith('The question: "q \\"x\\""')); assert.ok(t.includes('["A \\"b\\"","C\\nD"]')) })
test('both languages have each word', () => { const keys = o => Object.entries(o).flatMap(([k, v]) => v && typeof v === 'object' ? keys(v).map(x => `${k}.${x}`) : [`${k}:${typeof v}${typeof v === 'function' ? v.length : ''}`]).sort(); assert.deepEqual(keys(BOTH.pt), keys(BOTH.en)); assert.deepEqual(THREE.pt.map(([, t]) => t.split('\n').length), THREE.en.map(([, t]) => t.split('\n').length)) })

let browser, server; before(async () => { server = await serve(); browser = await chromium.launch() }); after(async () => { await browser.close(); server.close() })
async function open({ width = 1280, scheme = 'light', q = '' } = {}) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: scheme, acceptDownloads: true }), page = await context.newPage(), faults = [], out = [], here = new URL(server.at).origin; page.on('pageerror', e => faults.push(String(e))); page.on('console', m => m.type() === 'error' && faults.push(m.text())); page.on('request', r => { if (r.method() !== 'GET' || !r.url().startsWith(here) && !r.url().startsWith('blob:')) out.push(r.url()) }); await page.goto(server.at + q)
    const made = () => page.waitForFunction(() => /^\d+ (page|página)/.test(document.querySelector('#news').textContent)), get = async id => { const [d] = await Promise.all([page.waitForEvent('download'), page.click(id)]); return { name: d.suggestedFilename(), at: await d.path() } }
    return { page, faults, made, get, example: async () => { await page.click('#example'); await made() }, titles: () => page.locator('#list input').evaluateAll(l => l.map(e => e.value)), ask: async q => { await page.fill('#ask', q); await page.click('#press') }, offer: () => page.locator('#proposal:not([hidden])').waitFor(), asked: () => page.evaluate(async () => (await import('./pretend.mjs')).asked), give: l => page.setInputFiles('#file', l.map(([name, body]) => ({ name, mimeType: 'text/plain', buffer: Buffer.from(body) }))), pdf: async () => { const f = await get('#pdf'); return { ...f, text: execFileSync('pdftotext', ['-layout', f.at, '-'], { encoding: 'utf8' }) } }, end: async () => { assert.deepEqual(faults, []); assert.deepEqual(out, [], 'nothing leaves'); await context.close() } }
}
const SAID = 'Put the summary first, and call it "Our garden in 2026"'
test('a model proposes, one looks, and only then the report changes; the PDF has its contents', async () => {
    const v = await open(), { page } = v; await v.example(); assert.deepEqual(await v.titles(), ['What the garden cost', 'What grew in 2026', 'Summary']); assert.ok(await page.locator('#pages canvas').count() >= 2); await v.ask(SAID); await v.offer(); assert.deepEqual(await page.locator('#steps li').allInnerTexts(), ['Call the report “Our garden in 2026”', 'Put them in this order: Summary · What the garden cost · What grew in 2026']); assert.equal((await v.titles())[0], 'What the garden cost', 'not before the press'); assert.equal(await page.evaluate(() => document.activeElement.id), 'proposes'); await page.click('#leave'); assert.ok(await page.locator('#proposal').isHidden()); assert.equal(await page.evaluate(() => document.activeElement.id), 'ask'); await v.ask(SAID); await v.offer()
    const [t] = await v.asked(); for (const w of ['neighbours', '412', 'Water', 'The best beds', 'costs.txt']) assert.ok(!t.includes(w), w); await page.click('#go'); assert.deepEqual(await v.titles(), ['Summary', 'What the garden cost', 'What grew in 2026']); await v.made(); const f = await v.pdf(); assert.equal(f.name, 'our-garden-in-2026.pdf'); assert.match(f.text, /Our garden in 2026[^]*Contents[^]*Summary +1[^]*What the garden cost +1[^]*The best beds +\d[^]*Thirty-one neighbours[^]*Water +240 +310[^]*412 kilos/); assert.match(execFileSync('pdfinfo', [f.at], { encoding: 'utf8' }), /Title: +Our garden in 2026[^]*Tagged: +yes/)
    const w = await v.get('#web'); assert.equal(w.name, 'our-garden-in-2026.html'); assert.match(await readFile(w.at, 'utf8'), /<h1>Our garden in 2026<\/h1><nav[^]*Summary[^]*<h2[^>]*>Summary/); await page.uncheck('#contents'); assert.ok(!/Contents/.test((await v.pdf()).text), 'saved is what stands there now, also before the pages have caught up'); await v.end()
})
test('a bad answer, a stop, a secret, a change meanwhile: nothing changes', async () => {
    const v = await open(), { page } = v; await v.example(); const was = await v.titles(); await page.click('main > details summary'); for (const k of Object.keys(BAD)) { await page.selectOption('#bad', k); await v.ask('shorter'); await page.waitForFunction(() => /right form/.test(document.querySelector('#says').textContent)); assert.ok(await page.locator('#proposal').isHidden()); assert.deepEqual(await v.titles(), was) } await page.selectOption('#bad', ''); await page.click('#press'); await page.click('#stop'); await page.waitForFunction(() => /Stopped/.test(document.querySelector('#says').textContent))
    const n = (await v.asked()).length, key = 'sk-' + 'or-v1-abcdefghijklmnop1234'; for (const q of ['', 'x'.repeat(501), `use ${key}`]) await v.ask(q); assert.match(await page.innerText('#says'), /looks like a key/); await page.fill('#t1', `My ${key}`); await v.ask('contents'); assert.match(await page.innerText('#says'), /in a title/); assert.equal((await v.asked()).length, n); await page.fill('#t1', 'Two'); await v.ask(SAID); await v.offer(); await page.click('#down0'); assert.ok(await page.locator('#proposal').isHidden(), 'it belonged to the old order'); await v.ask(SAID); await page.click('#off0'); await page.waitForTimeout(900); assert.ok(await page.locator('#proposal').isHidden()); assert.ok(await page.locator('#press').isVisible()); await v.end()
})
test('by hand: order, titles, taking one out, and the focus stays', async () => {
    const v = await open(), { page } = v, at = () => page.evaluate(() => document.activeElement.id); await v.example(); await page.click('#down0'); assert.deepEqual(await v.titles(), ['What grew in 2026', 'What the garden cost', 'Summary']); assert.equal(await at(), 'down1'); await page.keyboard.press('Enter'); assert.equal(await at(), 'down2'); await page.keyboard.press('Enter'); assert.deepEqual(await v.titles(), ['What grew in 2026', 'Summary', 'What the garden cost'], 'the last one goes no further'); await page.click('#up2'); assert.equal(await at(), 'up1')
    await page.locator('#t0').fill('<img src=x> & more'); assert.equal(await at(), 't0'); await page.fill('#title', '../../=Ours'); const f = await v.pdf(); assert.equal(f.name, 'ours.pdf'); assert.match(f.text, /<img src=x> & more/); assert.equal(await page.locator('main img').count(), 0); assert.equal((await v.pdf()).name, 'ours-2.pdf'); await page.fill('#t0', ''); await page.keyboard.press('Tab'); assert.equal((await v.titles())[0], 'harvest.md', 'never without a title'); await page.click('#off2'); assert.equal(await at(), 'off1'); await page.click('#off1'); assert.match(await page.innerText('#read'), /Add another/); await page.click('#off0'); assert.ok(await page.locator('#right').isHidden()); assert.equal(await at(), 'example'); await v.end()
})
test('files: what cannot be taken is named, and what one had stays', async () => {
    const v = await open(), { page } = v, n = k => page.waitForFunction(k => document.querySelectorAll('#list li').length === k, k); await v.give([['b.md', '# B\n\nb ![a cat](c.png) 漢'], ['a.md', '# A\n\na'], ['x.docx', Buffer.from([80, 75, 3, 4, 0])], ['empty.txt', ' \n'], ['large.txt', 'x'.repeat(BIG.bytes + 1)]]); await n(2); assert.deepEqual(await v.titles(), ['B', 'A'], 'in the order in which they were chosen'); const say = await page.innerText('#read'); for (const r of [/x\.docx: this is no plain text/, /empty\.txt: there is nothing/, /large\.txt: more than 1 MB/, /1 picture is not in the report/]) assert.match(say, r); await v.made(); assert.match(await page.innerText('#notes'), /come out as \?: 漢/)
    await v.give([['long.txt', 'word '.repeat(59999)]]); await page.waitForFunction(() => /300,000 letters/.test(document.querySelector('#read').textContent)); assert.deepEqual(await v.titles(), ['B', 'A']); await v.give(Array.from({ length: 19 }, (_, i) => [`n${i}.md`, `# N${i}`])); await n(20); assert.match(await page.innerText('#read'), /n18\.md: more than 20 texts/); await v.end()
})
test('switching off detection keeps just the edited section title in PDF and HTML', async () => {
    for (const lang of ['en', 'pt']) {
        const v = await open({ q: lang === 'pt' ? '?lang=pt' : '' }), { page } = v
        try {
            await v.example()
            await page.uncheck('#contents')
            await page.fill('#t0', 'Garden 7')
            await page.click('#read button')
            await v.made()
            const pdf = (await v.pdf()).text
            const html = await readFile((await v.get('#web')).at, 'utf8')
            for (const output of [pdf, html.replace(/<[^>]*>/g, ' ')]) {
                assert.equal(output.split('Garden 7').length, 2)
                assert.equal(output.split(lang === 'pt' ? 'Resumo' : 'Summary').length, 2)
                assert.ok(!output.includes(THREE[lang][0][1].split('\\n')[0]))
                for (const n of [240, 310, 120, 95, 200, 118, 560, 523]) assert.ok(output.includes(String(n)))
            }
            assert.doesNotMatch(html, /<table>/)
            await page.click('#read button')
            await v.made()
            assert.match(await readFile((await v.get('#web')).at, 'utf8'), /<table>/)
        } finally { await v.end() }
    }
})
test('a pasted text, and only paragraphs', async () => {
    const v = await open(), { page } = v; await page.click('#by-hand summary'); await page.click('#add'); assert.match(await page.innerText('#read'), /Paste a text first/); await page.fill('#paste', THREE.en[0][1]); await page.click('#add'); assert.equal(await page.inputValue('#paste'), ''); assert.deepEqual(await v.titles(), ['What the garden cost']); await page.fill('#t0', 'Mine'); await page.click('#read button'); assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Restore automatic formatting for the whole report'); assert.deepEqual(await v.titles(), ['Mine'], 'a title that one wrote stays'); await v.made(); const { text } = await v.pdf(); assert.ok(!/Contents/.test(text)); assert.match(text, /Mine/); assert.doesNotMatch(text, /What the garden cost/); assert.match(text, /We spent less/); await page.click('#read button >> nth=-1'); assert.match(await page.innerText('#read'), /no signs/); await v.end()
})
test('the page can connect to nobody but itself', async () => { const v = await open(); assert.equal(await v.page.evaluate(() => fetch('https://example.org/').then(() => 'came', () => 'refused')), 'refused'); v.faults.length = 0; await v.end() })
test('a phone, the dark, Portuguese, and axe', async () => {
    const axe = process.env.AXE && await readFile(process.env.AXE, 'utf8'); for (const o of [{}, { scheme: 'dark' }, { width: 320 }, { width: 390, q: '?lang=pt' }]) {
        const v = await open(o), { page } = v; await v.example(); await page.click('#press'); await v.offer(); await page.click('main > details summary'); await page.click('#by-hand summary'); assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), JSON.stringify(o)); if (o.q) { const t = await page.evaluate(() => document.body.innerText.replace(document.querySelector('#wrote').innerText, '')); for (const [k, w] of Object.entries(BOTH.en)) if (typeof w === 'string' && w.length > 5 && k !== 'other' && !String(BOTH.pt[k]).startsWith(w)) assert.ok(!t.includes(w), `${k}: ${w}`); assert.match(t, /Resumo · Quanto custou a horta/); await page.click('#go'); const f = await v.pdf(); assert.equal(f.name, 'a-nossa-horta-em-2026.pdf'); assert.match(f.text, /Índice/) }
        if (axe) { const s = await page.context().newCDPSession(page); await s.send('Runtime.evaluate', { expression: axe }); const r = await s.send('Runtime.evaluate', { expression: 'axe.run().then(r=>JSON.stringify(r.violations.map(v=>[v.id,v.nodes.map(n=>n.target.join())])))', awaitPromise: true, returnByValue: true }); assert.deepEqual(JSON.parse(r.result.value), [], JSON.stringify(o)) } await v.end()
    }
})
test('who types on while a save waits still gets the file, with the last title; and the buttons name what one wrote', { timeout: 20000 }, async () => {
    const v = await open(), { page } = v; await v.example()
    const [d] = await Promise.all([page.waitForEvent('download', { timeout: 6000 }), page.evaluate(() => { const t = document.querySelector('#t0'), type = s => { t.value = s; t.dispatchEvent(new Event('input', { bubbles: true })) }; type('Porto'); document.querySelector('#web').click(); setTimeout(() => type('Maré'), 100) })])
    assert.match(await readFile(await d.path(), 'utf8'), /Maré/); assert.match(await page.getAttribute('#off0', 'aria-label'), /Maré/); await v.end()
})
test('the example asks before it takes the place of somebody’s own text', { timeout: 20000 }, async () => {
    const v = await open(), { page } = v, asked = []; let say = false; page.on('dialog', d => { asked.push(d.message()); return say ? d.accept() : d.dismiss() })
    await v.give([['mine.md', '# Garden minutes\n\nWe met.\n']]); await v.made(); await page.click('#example'); await page.waitForTimeout(500); assert.deepEqual(await v.titles(), ['Garden minutes']); assert.equal(asked.length, 1)
    say = true; await page.click('#example'); await page.waitForFunction(() => document.querySelectorAll('#list input').length === 3); await v.end()
})
