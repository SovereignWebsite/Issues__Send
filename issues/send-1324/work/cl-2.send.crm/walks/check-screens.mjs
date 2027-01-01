/* check-screens.mjs: does one of our pictures on a screen still open, can a square code be read, and is there anything in the files but the picture? (Issues__Send #1324, the conditions of cl-2.security.)
 * Each screen is given to the reader of Send itself, whole and in the parts where a picture can lie, in the same closed browser. SEND and SCREENS as for walk.mjs. Exit 1 when something opens. */
import { createRequire } from 'node:module'
import { readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
const { SEND, SCREENS } = process.env, { chromium } = createRequire(process.env.PLAYWRIGHT || '/opt/node22/lib/node_modules/')('playwright'), { page: local } = await import(path.join(SEND, 'tools/serve.mjs'))
const files = readdirSync(SCREENS).filter(f => f.endsWith('.png')), bad = [], LANES = 4, browser = await chromium.launch({ args: ['--proxy-server=http://127.0.0.1:9'] }); let next = 0
/** The parts of a PNG that are no picture: text, time, camera. */
const extra = b => { const out = []; for (let at = 8; at < b.length;) { const n = b.readUInt32BE(at), t = b.toString('latin1', at + 4, at + 8); if (!/^(IHDR|PLTE|IDAT|IEND|sRGB|sBIT|pHYs)$/.test(t)) out.push(t); at += n + 12 } return [...new Set(out)] }
await Promise.all(Array.from({ length: LANES }, async () => {
    const c = await browser.newContext(), page = await c.newPage(); await c.route('**/*', async r => { const u = r.request().url(); if (/^(data|blob):/.test(u)) return r.continue(); if (!u.startsWith('https://send.sgit.ai/')) return r.abort(); const g = await local(path.join(SEND, 'www'), u.slice(20), true); return r.fulfill(g ? { contentType: g.type, body: g.body } : { status: 404, body: '' }) })
    await page.goto('https://send.sgit.ai/open/')
    while (next < files.length) {
        const f = files[next++], b = readFileSync(path.join(SCREENS, f)), more = extra(b); if (more.length) bad.push(`${f}: has ${more.join(', ')}`)
        const kind = await page.evaluate(async b64 => {
            const { look } = await import('/assets/app/picture.js'), img = await createImageBitmap(new Blob([Uint8Array.from(atob(b64), c => c.charCodeAt(0))], { type: 'image/png' }))
            for (const [y, h] of [[0, img.height], [0, img.height / 2], [img.height / 4, img.height / 2], [img.height / 2, img.height / 2]]) { const k = document.createElement('canvas'); k.width = img.width; k.height = h; k.getContext('2d').drawImage(img, 0, -y); const l = await look(new File([await new Promise(d => k.toBlob(d, 'image/png'))], 'a.png', { type: 'image/png' })); if (l.ours) return `opens, ${l.kind}` }
            await import('/assets/secret/vendor/jsqr/1.4.0/jsQR.js'); for (const scale of [1, .5]) { const k = document.createElement('canvas'); k.width = img.width * scale; k.height = img.height * scale; const g = k.getContext('2d'); g.drawImage(img, 0, 0, k.width, k.height); if (self.jsQR(g.getImageData(0, 0, k.width, k.height).data, k.width, k.height)?.data) return 'has a square code that can be read' }
            return ''
        }, b.toString('base64')); if (kind) bad.push(`${f}: ${kind}`)
    }
}))
await browser.close(); for (const x of bad.sort()) console.log(x); console.log(bad.length ? `${bad.length} of ${files.length} screens are not ready` : `${files.length} screens: none opens, none has a square code that can be read, and no file holds more than its picture`); process.exitCode = bad.length ? 1 : 0
