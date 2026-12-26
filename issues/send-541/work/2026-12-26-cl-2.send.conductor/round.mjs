/* round.mjs: every picture of the outreach kit, handed to the live site in every way (Issues__Send #541). Nothing is sent to anybody and nothing is uploaded: it only opens.
 *   node round.mjs <folder with the pictures> [slow]          One line for each try, as JSON */
import { createRequire } from 'node:module'
import { readFile } from 'node:fs/promises'
const { chromium } = createRequire('/opt/node22/lib/node_modules/')('playwright'), H = 'https://send.sgit.ai', from = process.argv[2], slow = process.argv[3] === 'slow'
const b = await chromium.launch({ proxy: { server: process.env.HTTPS_PROXY } })
const PICS = { message: /./, film: /./, keycard: /./, forone: /./ }, opened = { message: 'We meet at the lighthouse at six', film: 'evening-at-the-harbour.mp4', keycard: 'Answer with my key', forone: 'for one person' }
const PLACES = { heading: 'h1', box: { '/': '#send-form', '/open/': '#manual' }, foot: 'footer', empty: 'body' }
async function one({ pic, kind, page: at, way }) {
    const c = await b.newContext({ viewport: { width: 1280, height: 900 }, locale: 'en-GB', permissions: ['clipboard-read', 'clipboard-write'] }), p = await c.newPage(), faults = []; p.on('pageerror', e => faults.push(String(e).slice(0, 160)))
    await c.addInitScript(() => { try { localStorage.setItem('sg.obs.off', '1') } catch {} })
    if (slow) await c.route('https://api.send.sgit.ai/**', async r => { await new Promise(ok => setTimeout(ok, 8000)); await r.continue().catch(() => {}) })
    const file = `${from}/${pic}${kind === 'chat' ? '-chat.jpg' : '.png'}`, type = kind === 'chat' ? 'image/jpeg' : 'image/png', data = (await readFile(file)).toString('base64'), name = kind === 'chat' ? 'IMG-20261226-WA0004.jpg' : 'picture.png'
    const out = { pic, kind, page: at, way }
    try {
        await p.goto(H + at, { waitUntil: slow ? 'commit' : 'load', timeout: 60000 }); if (slow) await p.waitForSelector('footer', { timeout: 60000 }); else await p.waitForLoadState('networkidle').catch(() => {})
        const words = () => p.evaluate(() => document.querySelector('main, body').innerText.replace(/\s+/g, ' ')).catch(() => ''), was = await words(), t0 = Date.now()
        if (way.startsWith('choose')) await p.setInputFiles(way === 'choose-start' ? '#file' : at === '/' ? '#got-file' : '#open-picture', { name, mimeType: type, buffer: Buffer.from(data, 'base64') })
        else out.taken = await p.evaluate(async ([data, name, type, way, sel]) => {
            const f = new File([Uint8Array.from(atob(data), c => c.charCodeAt(0))], name, { type }), d = new DataTransfer(), to = document.querySelector(sel) ?? document.body
            if (way === 'dragged') d.setData('text/html', '<img src="https://conductor.agents.sovereignweb.site/some/picture.png" alt="x">'); else d.items.add(f)
            if (way === 'paste') return !document.body.dispatchEvent(new ClipboardEvent('paste', { bubbles: true, cancelable: true, clipboardData: d }))
            to.dispatchEvent(new DragEvent('dragenter', { bubbles: true, cancelable: true, dataTransfer: d })); const over = !to.dispatchEvent(new DragEvent('dragover', { bubbles: true, cancelable: true, dataTransfer: d })); await new Promise(ok => setTimeout(ok, 250))
            return !to.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: d })) && over
        }, [data, name, type, way, way === 'dragged' || way === 'paste' ? 'body' : typeof PLACES[way] === 'string' ? PLACES[way] : PLACES[way][at]])
        const end = Date.now() + (slow ? 60000 : 25000); let now = was
        while (Date.now() < end) {
            now = await words(); if (now && now !== was && out.moves === undefined) out.moves = Date.now() - t0
            const seen = now + ' ' + await p.evaluate(() => [...document.querySelectorAll('textarea, input, #read-text')].map(x => x.value ?? x.textContent).join(' ')).catch(() => '')
            if (seen.includes(opened[pic]) && !(pic === 'forone' && was.includes(opened[pic]))) { out.opened = Date.now() - t0; break }
            if (pic === 'forone' && /one person/i.test(now) && !/one person/i.test(was)) { out.opened = Date.now() - t0; break }
            await p.waitForTimeout(100)
        }
        out.url = p.url().replace(H, ''); if (out.opened === undefined) { const lines = await p.evaluate(() => [...document.querySelectorAll('[role=status], [role=alert], .error, #got-picture, #link-title')].filter(x => x.checkVisibility() && x.innerText.trim()).map(x => x.innerText.trim().replace(/\s+/g, ' '))).catch(() => []); out.says = [...new Set(lines)].join(' | ').slice(0, 330) }
        if (process.env.SHOTS) await p.screenshot({ path: `${process.env.SHOTS}/${pic}-${kind}-${at.replaceAll('/', '')}-${way}.png` })
    } catch (e) { out.threw = String(e).slice(0, 200) }
    if (faults.length) out.faults = faults; await c.close(); console.log(JSON.stringify(out))
}
const all = []
for (const page of ['/', '/open/']) for (const pic of Object.keys(PICS)) for (const kind of ['as-it-is', 'chat']) for (const way of process.argv[4] ? process.argv[4].split(',') : slow ? ['empty', 'choose'] : ['heading', 'box', 'empty', 'foot', 'paste', 'choose']) if ((!slow || kind === 'as-it-is') && !(page === '/open/' && way === 'choose-start')) all.push({ page, pic, kind, way })
await Promise.all(Array.from({ length: 4 }, async () => { while (all.length) await one(all.shift()) })); await b.close()
