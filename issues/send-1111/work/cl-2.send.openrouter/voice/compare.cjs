/* The same made-up sentences for each voice, one after the other, on one thread, in Chromium. Writes sounds and compare.json.
 *   NODE_PATH=<where playwright stands> node compare.cjs <folder> [voices, with commas] */
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path')
const KIND = { '.html': 'text/html', '.css': 'text/css', '.mjs': 'text/javascript', '.js': 'text/javascript', '.wasm': 'application/wasm' }, out = process.argv[2], who = (process.argv[3] ?? 'bf_emma,Imogen,bm_george,Hugh').split(',')
const TEXT = ['Happy birthday, Tilda! I hope the harbour is quiet this morning, and that somebody has made you a cake.', 'Your three boxes come on Thursday, 14 January, at 9:30. They cost £12.50.', 'Could you water the plants while I am away? The key is under the blue pot, and the cat has already been fed.']
const server = http.createServer((q, r) => { const p = new URL(q.url, 'http://x').pathname, f = path.join(__dirname, p === '/' ? 'index.html' : p); if (!f.startsWith(__dirname) || !fs.existsSync(f)) return r.writeHead(404).end(); r.writeHead(200, { 'content-type': KIND[path.extname(f)] ?? 'application/octet-stream', 'content-length': fs.statSync(f).size }); fs.createReadStream(f).pipe(r) })
;(async () => {
    await new Promise(y => server.listen(0, '127.0.0.1', y)); const b = await chromium.launch(), all = []
    for (const voice of who) {
        const c = await b.newContext(), p = await c.newPage(); let bytes = 0; const jobs = []; c.on('response', r => { if (/\/files\//.test(r.url())) bytes += Number(r.headers()['content-length'] ?? 0) }); await p.goto(`http://127.0.0.1:${server.address().port}/`); await p.selectOption('#voice', voice)
        for (const [i, text] of TEXT.entries()) for (let k = 0; k < 2; k++) {
            await p.fill('#words', text); const t = Date.now(); await p.click('#go'); await p.waitForFunction(() => !document.querySelector('#go').disabled, null, { timeout: 90000 }); const press = Date.now() - t; if (!/ready/.test(await p.innerText('#say'))) throw new Error(`${voice}: ${await p.innerText('#say')}`)
            const [d] = await Promise.all([p.waitForEvent('download'), p.click('#save')]), f = fs.readFileSync(await d.path()); if (!k) fs.writeFileSync(path.join(out, `${voice}-${i + 1}.wav`), f); jobs.push({ sentence: i + 1, sound: (f.length - 44) / 2 / f.readUInt32LE(24), made: Number(await p.evaluate(() => document.documentElement.dataset.ms)) / 1000, press: press / 1000 })
        }
        const sum = k => jobs.reduce((n, j) => n + j[k], 0); all.push({ voice, megabytes: +(bytes / 1e6).toFixed(1), first_press: jobs[0].press, sound: +sum('sound').toFixed(1), made: +sum('made').toFixed(1), seconds_for_one_second: +(sum('made') / sum('sound')).toFixed(2), jobs }); console.log(JSON.stringify({ ...all.at(-1), jobs: undefined })); await c.close()
    }
    fs.writeFileSync(path.join(out, 'compare.json'), JSON.stringify(all, null, 1)); await b.close(); server.close()
})().catch(e => { console.error(e); process.exit(1) })
