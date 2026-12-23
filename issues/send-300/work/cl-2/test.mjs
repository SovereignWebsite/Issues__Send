/* test.mjs: draws cards with random bytes, makes them smaller as a JPEG of quality 70, and reads them back. node test.mjs  (needs Playwright). A number is how many
 * bytes had to be repaired. NO: not read. */
import { createRequire } from 'node:module'; import { readFile } from 'node:fs/promises'
const { chromium } = createRequire(import.meta.url)('playwright'), D = import.meta.dirname + '/'
const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => console.log(e))
await p.route('**/*', async r => { const { pathname } = new URL(r.request().url()); if (pathname === '/') return r.fulfill({ contentType: 'text/html', body: '<!doctype html>' }); r.fulfill({ contentType: 'text/javascript', body: await readFile(D + pathname.slice(1)) }) })
await p.goto('https://x.test/')
console.log(await p.evaluate(async () => (await import('/ring.mjs')).holds))
const res = await p.evaluate(async sizes => {
    const { drawRing, readRing } = await import('/ring.mjs'), out = [], px = c => c.getContext('2d').getImageData(0, 0, c.width, c.height), same = (a, b) => a?.bytes.length === b.length && b.every((v, i) => v === a.bytes[i])
    const words = { title: 'An encrypted message', who: 'For Lamp, a test agent. Everybody can open it.', alarm: true, how: 'Choose this picture at send.sgit.ai/open/', note: 'Locked for the key sha256:f83654de98b396f7', until: 'Our page opens it until 29 December 2026. Beta.' }
    for (const n of sizes) {
        const bytes = Uint8Array.from({ length: n }, () => Math.random() * 256), c = document.createElement('canvas'), info = drawRing(c, { bytes, words }), row = { n, ...info }
        let t = performance.now(), r = readRing(px(c)); row.png = same(r, bytes) ? r.fixed : 'NO'; row.ms = Math.round(performance.now() - t)
        for (const [longest, q] of [[2000, .7], [1600, .7], [1280, .7], [1024, .7], [800, .7], [640, .7]]) {
            const k = longest / 2000, s = document.createElement('canvas'); s.width = Math.round(1600 * k); s.height = longest; const x = s.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, s.width, s.height)
            const i = new Image(); i.src = s.toDataURL('image/jpeg', q); await i.decode(); x.drawImage(i, 0, 0); r = readRing(px(s)); row['j' + longest] = same(r, bytes) ? r.fixed : 'NO'
        }
        out.push(row)
    }
    return out
}, [40, 200, 620, 900, 1300, 1900, 2500])
console.table(res)
if (res.some(r => Object.values(r).includes('NO'))) process.exitCode = 1
await b.close()
