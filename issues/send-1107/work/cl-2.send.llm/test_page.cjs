/** The page in a real browser, with a server of its own on this machine and nothing else. AXE: the path of axe.min.js, if there is one. */
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert/strict')
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.mjs': 'text/javascript' }
;(async () => {
    const server = http.createServer((q, r) => { const f = path.join(__dirname, path.basename(q.url === '/' ? 'index.html' : q.url)); fs.readFile(f, (e, d) => e ? (r.writeHead(404), r.end()) : (r.writeHead(200, { 'content-type': TYPES[path.extname(f)] ?? 'text/plain' }), r.end(d))) })
    await new Promise(r => server.listen(0, '127.0.0.1', r)); const home = `http://127.0.0.1:${server.address().port}/`, browser = await chromium.launch(); let n = 0
    const ok = (what, f) => Promise.resolve(f()).then(() => { n++; console.log('ok', what) })
    try {
        for (const [colorScheme, width] of [['light', 360], ['dark', 1200]]) {
            const page = await browser.newPage({ colorScheme, viewport: { width, height: 800 } }), out = [], faults = []
            page.on('request', q => { if (!q.url().startsWith(home)) out.push(q.url()) }); page.on('console', m => m.type() === 'error' && !/favicon|404/.test(m.text()) && faults.push(m.text())); page.on('pageerror', e => faults.push(String(e)))
            await page.goto(home); const held = () => page.$$eval('#holds li', l => l.map(x => x.dataset.held).join(' ')), said = id => page.locator(id).textContent()
            for (const [face, want, giant] of [['all', 'service service service page nobody', /refused/], ['key', 'service service page page nobody', /answered/], ['none', 'page page page page nobody', /answered/], ['wider', 'page page page page nobody', /answered/]])
                await ok(`${colorScheme} ${face}`, async () => {
                    await page.selectOption('#face', face); assert.equal(await held(), want)
                    await page.click('#here [data-model="made-up/giant"]'); assert.match(await said('#said'), /Not asked, nothing spent/)
                    await page.click('#away [data-model="made-up/giant"]'); assert.match(await said('#told'), giant)
                    await page.selectOption('#face', 'all'); await page.selectOption('#face', face)
                    for (let i = 0; i < 3; i++) { await page.click('#here [data-model="made-up/painter"]'); assert.match(await said('#said'), /It cost \$0\.30/) }
                    await page.click('#here [data-model="made-up/painter"]'); assert.match(await said('#said'), /not enough money/); assert.match(await said('#spent'), /used \$0\.90 of \$1\.00/)
                })
            await ok(`${colorScheme} nothing leaves, no fault, nothing too wide`, async () => { assert.deepEqual(out, []); assert.deepEqual(faults, []); assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)) })
            if (process.env.AXE) await ok(`${colorScheme} axe`, async () => { const s = await page.context().newCDPSession(page); await s.send('Runtime.evaluate', { expression: fs.readFileSync(process.env.AXE, 'utf8') }); const v = await page.evaluate(async () => (await axe.run()).violations.map(x => `${x.id}: ${x.nodes[0].html}`)); assert.deepEqual(v, []) })
            if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}-${colorScheme}.png`, fullPage: true })
            await page.close()
        }
        console.log(`${n} passed`)
    } finally { await browser.close(); server.close() }
})().catch(e => { console.error(e); process.exitCode = 1 })
