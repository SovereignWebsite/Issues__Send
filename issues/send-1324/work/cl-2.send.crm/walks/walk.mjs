/* walk.mjs: walks one workflow of Send as a person does, on a copy of a version on this machine, and takes a screen at each step (Issues__Send #1324).
 *
 * Closed: no request leaves this machine. The browser asks for https://send.sgit.ai, so that the address on the screens is right, and this program answers each request itself: a page from the copy,
 * a file from a pretend Send server in its memory, and a count with "204" and nothing kept. Everything else is stopped, and is listed in the data. The browser has a proxy that does not exist, as a second lock.
 * It presses what a person sees, by its words. When the words of a step are not there, it stops with one line that says where.
 * The screens go to a folder outside Git. The words, and the place of what one presses, go to data/<workflow>.json. */
import { createRequire } from 'node:module'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import path from 'node:path'
import os from 'node:os'

const need = (name, why) => { const d = process.env[name]; if (!d || !existsSync(d)) { console.error(`${name} is missing: ${why}`); process.exit(2) } return path.resolve(d) }
const SEND = need('SEND', 'the folder with the version of Send to walk, a checkout of SGit-AI__Website__Send'), API = need('SEND_API', 'a checkout of SGit-AI__Website__Send__API')
export const PT = process.env.IN === 'pt'          // the same walks in Portuguese: the browser speaks it, and the words come from steps/pt/
const SCREENS = path.resolve(process.env.SCREENS || path.join(os.homedir(), 'send-screens')), BASE = 'https://send.sgit.ai', WAIT = Number(process.env.WAIT) || 15000, DATA = process.env.DATA ? path.resolve(process.env.DATA) : path.join(import.meta.dirname, PT ? 'data/pt' : 'data')
mkdirSync(SCREENS, { recursive: true }); mkdirSync(DATA, { recursive: true })
try { execFileSync('git', ['-C', SCREENS, 'rev-parse', '--git-dir'], { stdio: 'ignore' }); console.error(`${SCREENS} is inside a Git repository. No screen goes into Git: give another folder in SCREENS`); process.exit(2) } catch (e) { if (e.status === undefined) throw e }
const { chromium, devices } = createRequire(process.env.PLAYWRIGHT || '/opt/node22/lib/node_modules/')('playwright')
const pin = JSON.parse(readFileSync(path.join(SEND, 'tools/api.json'), 'utf8')), { startServer } = await import(path.join(API, 'releases', pin.release, 'tests/server.mjs'))
export const lib = await import(path.join(API, 'releases', pin.release, 'send/send-api.js'))
const { page: local } = await import(path.join(SEND, 'tools/serve.mjs')), WWW = path.join(SEND, 'www')
/** The server that Send uses, and the one that counts visits. Here the one in memory answers for the first, and nobody for the second. */
const SERVER = lib.DEFAULT_ENDPOINT ?? 'https://send.sgraph.ai', COUNTS = 'https://dev.send.sgraph.ai'
/** Google, when a walk asks for it: the pretend one of the tests of Send. The browser asks for the real addresses, and this program answers from there: nothing reaches Google, and nobody signs in. */
const GOOGLE = [['https://accounts.google.com/o/oauth2/v2/auth', '/auth'], ['https://oauth2.googleapis.com/revoke', '/revoke'], ['https://www.googleapis.com/upload/drive/v3', '/upload'], ['https://www.googleapis.com/drive/v3', '/drive']]
const flat = t => t.replace(/\s+/g, ' ').trim()
/** What is random or new at each run, fixed, so that two runs of one version look and read the same: the made-up name (always the same one), the example of the home page, and the day. Keys, passwords and encryption stay truly random. REAL=1 leaves everything as it is. */
const DAY = '2027-01-01T12:00:00Z', FIXED = process.env.REAL !== '1', began = Date.now()
const fixed = ({ day, began }) => {
    const Real = Date, now = () => Real.now() - began + Real.parse(day); globalThis.Date = class extends Real { constructor(...a) { super(...a.length ? a : [now()]) } static now() { return now() } }
    let n = 7; Math.random = () => (n = (n * 16807) % 2147483647) / 2147483647
    const real = Crypto.prototype.getRandomValues; Crypto.prototype.getRandomValues = function (a) { if (a instanceof Uint32Array && a.length === 1 && new Error().stack.includes('made-up-name')) { a[0] = 9; return a } return real.call(this, a) }
}
/** The words of a page for a comparison: a key, a number to compare, a number of a version and a sum of bytes are each one sign, because they are new each time. */
const vaults = t => [...new Set([...t.matchAll(/\*:([a-z0-9]{8})\b/g)].map(m => m[1]))].reduce((t, id) => t.replaceAll(id, '*'), t)          // the number of a vault, wherever it stands on a page that shows its key
export const steady = t => vaults(t.replace(/sha256:[0-9a-f]{6,}/g, 'sha256:*').replace(/\bv\d+\.\d+\.\d+\b/g, 'v*').replace(/\b\d{5}(?: \d{5})+\b/g, '* *').replace(/\b[0-9a-f]{4}(?: [0-9a-f]{4}){3,}\b/g, '* *').replace(/obj-cas-imm-[0-9a-f]+/g, 'obj-cas-imm-*').replace(/[A-Za-z0-9_\-+/=.]{32,}/g, '*').replace(/\b[\d.,]+ (B|bytes|KB|MB)\b/g, '* $1'))

/** What one presses: a CSS selector, or { role: name }. On the page, or in a frame of ours that shows on it; the first that is there. */
export async function find(page, what) {
    const places = () => [page.mainFrame(), ...page.frames().filter(f => f !== page.mainFrame())], on = f => (typeof what === 'string' ? f.locator(what) : f.getByRole(Object.keys(what)[0], { name: Object.values(what)[0], exact: true })).locator('visible=true').first()
    for (const end = Date.now() + WAIT; Date.now() < end; await page.waitForTimeout(100)) for (const f of places()) if (await on(f).count().catch(() => 0) && await on(f).isVisible().catch(() => false)) return on(f)
    return on(page.mainFrame())
}
class Stop extends Error {}
export async function walk({ id, title, needs, limits, also = [], google, state = 'works' }, go) {
    const ends = [], drive = google && await import(path.join(SEND, 'tests/pretend-google.mjs')), g = drive && await drive.pretend({ account: { displayName: 'Ana Made-up', emailAddress: 'ana@example.com' }, ...google }, { origin: BASE, cleanup: ends }), gAt = g && g.settings.drive.replace(/\/drive$/, '')
    const api = await startServer(), browser = await chromium.launch({ args: ['--proxy-server=http://127.0.0.1:9', '--proxy-bypass-list=127.0.0.1'] })          // a proxy that is not there: a second lock on the way out
    const steps = [], texts = {}, doubts = [], stopped = new Set(), faults = [], people = []; let fault = null, counted = 0
    const version = JSON.parse(readFileSync(path.join(SEND, 'website/data/versions.json'), 'utf8')).versions[0].version, commit = execFileSync('git', ['-C', SEND, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(), changed = !!execFileSync('git', ['-C', SEND, 'status', '--porcelain'], { encoding: 'utf8' }).trim()

    /** Somebody with a phone of their own, who was never here before. The phone can share files, as an iPhone and Android do: sharing ends at once and goes nowhere. */
    async function person(name) {
        const { defaultBrowserType, ...phone } = devices['iPhone 14'], c = await browser.newContext({ ...phone, locale: PT ? 'pt-PT' : 'en-GB', timezoneId: PT ? 'Europe/Lisbon' : 'Europe/London', acceptDownloads: true, permissions: ['clipboard-read', 'clipboard-write'] })
        await c.addInitScript(() => { Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false }); navigator.canShare = () => true; navigator.share = async d => { window.walkShared = { text: d.text ?? '', url: d.url ?? '', files: [...d.files ?? []] } } })
        await c.route('**/*', async r => {
            const q = r.request(), u = q.url(), cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' }; if (/^(data|blob):/.test(u)) return r.continue()
            if (u.startsWith(BASE + '/')) { const got = await local(WWW, u.slice(BASE.length).split('#')[0], true); return r.fulfill(got ? { status: 200, contentType: got.type, body: got.body, headers: cors } : { status: 404, body: 'not found' }) }
            if (u.startsWith(SERVER + '/api/')) { const response = await r.fetch({ url: u.replace(SERVER, api.base) }); return r.fulfill({ response }) }
            if (u.startsWith(COUNTS + '/')) { counted++; return r.fulfill({ status: 204, headers: cors }) }
            const to = g && GOOGLE.find(([a]) => u.startsWith(a)); if (to) {
                const at = new URL(gAt + to[1] + u.slice(to[0].length)); if (at.searchParams.has('key')) at.searchParams.set('key', drive.KEY)
                const response = await r.fetch({ url: String(at), maxRedirects: 0 }), headers = response.headers(); if (headers.location) headers.location = headers.location.replace(gAt + '/upload', GOOGLE[2][0]); return r.fulfill({ status: response.status(), headers, body: await response.body() })
            }
            stopped.add(`${q.method()} ${new URL(u).origin}`); return r.abort()
        })
        // the page, and each frame of ours that shows on it (the page for secrets lies in one, on /open/): { doc, x, y }, with its place on the page
        await c.addInitScript(() => { window.walkDocs = () => [{ doc: document, x: 0, y: 0 }, ...[...document.querySelectorAll('iframe')].filter(f => f.checkVisibility() && f.getBoundingClientRect().height > 20).flatMap(f => { const b = f.getBoundingClientRect(); try { return f.contentDocument?.body ? [{ doc: f.contentDocument, x: b.left + f.clientLeft, y: b.top + f.clientTop }] : [] } catch { return [] } })]; window.walkText = () => walkDocs().map(d => d.doc.body.innerText).join('\n') })
        if (FIXED) await c.addInitScript(fixed, { day: DAY, began })
        const page = await c.newPage(); page.setDefaultTimeout(WAIT); page.on('pageerror', e => faults.push(`${name}: ${e.message}`)); people.push(c); return { name, page }
    }
    /** A screen. Whoever saves one of our pictures from a screen could open it, on the live site too: so a solid block lies over its code, and the title and the last line stay (cl-2.security). Every canvas and image with the shape of our pictures is covered, read or not. check-screens.mjs looks whether one still opens.
     * The same for what opens something: an access key, a vault key, a read key, a link with a key in it, also typed in a field or shown as dots, and a square code. A public key and its number are no secret, and stay (cl-2.security, 1 January 2027). */
    const shoot = async (page, name) => {
        const covered = await page.evaluate(() => {
            const pt = document.documentElement.lang.startsWith('pt'), cover = (left, top, width, height) => {
                const d = document.createElement('div'); d.className = 'walk-cover'; d.style.cssText = `position:fixed;z-index:2147483647;left:${left}px;top:${top}px;width:${width}px;height:${height}px;background:#134454;color:#F6F1E8;display:grid;place-items:center;text-align:center;font:600 ${Math.min(14, width / 10, Math.max(9, height * .6))}px/1.3 sans-serif;padding:0 6px;box-sizing:border-box;overflow:hidden`
                d.textContent = height > 40 ? (pt ? 'Tapado neste ecrã' : 'Covered on this screen') : height > 14 && width > 70 ? (pt ? 'Tapado' : 'Covered') : ''; document.documentElement.append(d); out.push({ x: Math.round(left), y: Math.round(top), width: Math.round(width), height: Math.round(height) })
            }
            const bar = document.querySelector('header'), fixed = bar && /sticky|fixed/.test(getComputedStyle(bar).position) ? bar.getBoundingClientRect().bottom : 0, out = []
            for (const [e, dx, dy] of walkDocs().flatMap(d => [...d.doc.querySelectorAll('canvas, img')].map(e => [e, d.x, d.y]))) {
                const o = e.getBoundingClientRect(), b = new DOMRect(o.x + dx, o.y + dy, o.width, o.height), k = (e.naturalWidth ?? e.width) / (e.naturalHeight ?? e.height); if (b.width < 40 || !(k > .7 && k < .92) || !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue
                const top = Math.max(b.top + b.height * .15, fixed), bottom = Math.min(b.top + b.height * .86, innerHeight); if (bottom <= top) continue
                cover(b.left, top, b.width, bottom - top)
            }
            // a word with a key in it: long, with letters and numbers, or with the id of a vault after it
            const SECRET = /\S*[\w-]{24,}\S*|\S{8,}:[a-z0-9]{8}(?![\w-])/g, secret = t => /\d/.test(t) && /[a-z]/i.test(t) && !/^\W*sha256:[0-9a-f]+\W*$/.test(t) && !/^(ecdsa|AAAA|obj-cas-imm-)/.test(t), isIn = (b, dx, dy) => { const top = Math.max(b.top + dy - 2, fixed), bottom = Math.min(b.bottom + dy + 2, innerHeight); if (b.width && bottom > top) cover(b.left + dx - 2, top, b.width + 4, bottom - top) }
            for (const { doc, x, y } of walkDocs()) {
                for (const e of doc.querySelectorAll('.qr')) if (e.checkVisibility()) isIn((e.querySelector('svg, canvas, img') ?? e).getBoundingClientRect(), x, y)
                for (const e of doc.querySelectorAll('input, textarea')) if (e.checkVisibility() && e.value && (e.type === 'password' || !/PUBLIC KEY/.test(e.value) && (e.value.match(SECRET) ?? []).some(secret))) { const b = e.getBoundingClientRect(); isIn(new DOMRect(b.x + 6, b.y + 6, b.width - 12, b.height - 12), x, y) }
                const w = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT); for (let n; (n = w.nextNode());) if (!/^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/.test(n.parentElement.tagName) && n.parentElement.checkVisibility()) for (const m of n.data.matchAll(SECRET)) if (secret(m[0])) { const r = doc.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); isIn(r.getBoundingClientRect(), x, y) }
            }
            return out
        })
        const shot = await page.screenshot({ path: path.join(SCREENS, name) }); await page.evaluate(() => document.querySelectorAll('.walk-cover').forEach(e => e.remove())); return { shot, covered }
    }
    const words = page => page.evaluate(() => walkText()).then(flat), unseen = {}, lines = {}          // lines: for a comparison, one line for each line of the page
    const visible = (page, t) => page.waitForFunction(t => walkText().replace(/\s+/g, ' ').includes(t), t).then(() => true, () => false)
    /** Until the page is still: nothing is loading, and its words are the same for more than a second. At most ten seconds. */
    // A page that is making a persona shows it in the corner when it is there (found by cl-2.send.dev-ops). The page's own rule says if it makes one: /open/ has the same code, and never does.
    const ready = async page => { const makes = await page.evaluate(async () => { const has = n => performance.getEntriesByType('resource').find(e => e.name.includes(n))?.name, code = has('/first-persona.mjs'); return !!code && !!has('/persona-keys.mjs') && (await import(code)).mayOffer() }).catch(() => false); if (makes) await page.waitForFunction(() => globalThis.sendFirst || Object.keys(localStorage).some(k => k.endsWith('.acct.here')), null, { timeout: 15000 }).catch(() => {}) }
    const still = async page => { await page.waitForLoadState('networkidle', { timeout: 3000 }).catch(() => {}); await ready(page); let was = null; for (let n = 0, same = 0; n < 25 && same < 3; n++) { const now = await words(page); same = now === was ? same + 1 : 0; was = now; await page.waitForTimeout(400) } }
    /** One step. see: words that have to be on the page. press: [role, name] of what one presses, as it is read out. before: what one does first, such as typing. then: what the press does, when it is more than a press. */
    async function step(who, { id: sid, title, text, see = [], press, at, before, then, part, show, look = [] }) {
        const { page } = who, no = steps.length + 1, here = `${id}, step ${no}, ${who.name}: "${title}"`, stop = async why => { throw new Stop(`STOPPED at ${here}. ${why} The page is ${page.url().replace(BASE, '').split('#')[0]}`) }
        for (const t of see) if (!await visible(page, t)) await stop(`These words are not on the page: "${t}".`)
        await still(page); if (before) await before(page).catch(e => stop(`What one does first did not work: ${flat(e.message).slice(0, 160)}.`))
        if (before) await still(page)
        for (const t of look) unseen[`${sid}\n${t}`] = !await inSight(page, t)          // is it in sight, before one goes down?
        const target = press || at ? await find(page, press ? { [press[0]]: press[1] } : at) : null; let box = null, scrolled = 0
        if (target) {
            if (!await target.waitFor({ timeout: WAIT }).then(() => true, () => false)) await stop(`There is nothing to press that is called "${press?.[1] ?? at}".`)
            const b0 = await target.boundingBox(), v = await page.evaluate(() => ({ bar: Math.max(document.querySelector('header')?.getBoundingClientRect().bottom ?? 0, 0), high: innerHeight, from: scrollY }))
            if (b0.y + b0.height > v.high || b0.y < v.bar) { await page.evaluate(top => scrollTo({ top, behavior: 'instant' }), b0.y + b0.height + v.from - v.high * .8); await page.waitForTimeout(500); scrolled = Math.round(await page.evaluate(() => scrollY) - v.from) }
            const b = await target.boundingBox(); box = { x: Math.round(b.x), y: Math.round(b.y), width: Math.round(b.width), height: Math.round(b.height) }
        }
        // show: words that the page has, and that one does not see without going down: a first screen as it is, and one with the words in sight
        lines[sid] = await page.evaluate(() => walkText()).then(t => steady(t).split('\n').map(flat).filter(Boolean))
        let first = null; if (show && !await inSight(page, show)) { first = `${PT ? 'pt-' : ''}${id}-${String(no).padStart(2, '0')}-${sid}-as-it-is.png`; await shoot(page, first); const from = await page.evaluate(() => scrollY); await page.getByText(show).locator('visible=true').first().evaluate(e => scrollTo({ top: e.getBoundingClientRect().bottom + scrollY - innerHeight * .9, behavior: 'instant' })); await page.waitForTimeout(500); scrolled = Math.round(await page.evaluate(() => scrollY) - from) }
        const corner = await page.evaluate(() => { const bar = document.querySelector('header'); return bar ? bar.innerText.split('\n').map(x => x.trim()).filter(x => x && !/^(Menu|EN|PT|SGit|Send|beta|☰|send\.sgit\.ai|v[\d.]+.*)$/.test(x)).join(' ') : '' })
        const name = `${PT ? 'pt-' : ''}${id}-${String(no).padStart(2, '0')}-${sid}.png`, { shot, covered } = await shoot(page, name); if (box && covered.some(c => c.x < box.x + box.width && box.x < c.x + c.width && c.y < box.y + box.height && box.y < c.y + c.height)) await stop('A cover lies over what one presses.'); texts[sid] = await words(page)
        steps.push({ no, id: sid, ...part ? { part } : {}, who: who.name, title, text, page: page.url().replace(BASE, '').split('#')[0], screen: { file: name, width: 390, height: page.viewportSize().height, scale: 3, sha256: createHash('sha256').update(shot).digest('hex'), ...covered.length ? { covered } : {}, ...first ? { asItIs: first, scrolled } : {} }, corner, ...press || at ? { press: { words: press?.[1] ?? await target.innerText().then(flat), box, scrolled } } : {}, see, words: lines[sid] })
        console.log(`  ${no}. ${who.name}: ${title}${scrolled ? `  (scrolled ${scrolled})` : ''}`)
        if (then) return then(page, target).catch(e => stop(`The press did not do what it should: ${flat(e.message).slice(0, 200)}.`)); if (press) await target.click()
    }
    /** A step that is not on a page of Send: in the chat, in the window of Google, or done by an agent. It has no screen. */
    const outside = (who, { id: sid, title, text, where, says, part }) => { const no = steps.length + 1; texts[sid] = says ?? ''; steps.push({ no, id: sid, ...part ? { part } : {}, who: who.name ?? who, title, text, where, ...says ? { says } : {} }); console.log(`  ${no}. ${who.name ?? who}: ${title}  (${where})`) }
    /** A place where a person would stop, doubt, or be told two things. quotes: [step, words]: still there? sight: [step, words]: words that are there, and not in sight. Checked at each walk, so a repaired one shows. */
    const doubt = d => doubts.push(d)
    /** Is it on the screen now, without scrolling? */
    const inSight = (page, t) => page.evaluate(t => walkDocs().some(({ doc, y }) => { const w = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT); for (let n; (n = w.nextNode());) if (n.data.replace(/\s+/g, ' ').includes(t) && n.parentElement.checkVisibility()) { const r = doc.createRange(); r.selectNodeContents(n); const b = r.getBoundingClientRect(); if (b.height && b.top + y >= 0 && b.bottom + y <= innerHeight) return true } return false }), t)
    console.log(`${id}, ${version}`)
    try { await go({ still, person, step, outside, doubt, inSight, BASE, api, words, browser, steps, google: g }) } catch (e) { fault = e instanceof Stop ? e.message : `STOPPED after step ${steps.length} of ${id}: ${flat(e.message).slice(0, 300)}` }
    for (const d of doubts) d.holds = (d.quotes ?? []).every(([s, t]) => texts[s]?.includes(t)) && d.measured !== false && (d.unseen ?? []).every(([s, t]) => unseen[`${s}\n${t}`]) && !(new Set(steps.map(x => x.corner)).size < d.corners)
    for (const f of new Set(faults)) console.log(`  an error in the page: ${f}`)
    for (const d of doubts) if (!d.holds) console.log(`  CHANGED: "${d.what}" is not as it was: look again`)
    const data = { workflow: id, ...PT ? { language: 'pt-PT' } : {}, title, state: fault ? 'broken' : state, ...fault ? { fault } : {}, version, commit, ...changed ? { changed: 'this build has changes that are not in the commit' } : {}, day: new Date().toISOString().slice(0, 10), tried: 'Chromium at the size of an iPhone 14, 390 wide. Not a real phone', needs, limits, also, steps, doubts: doubts.map((d, n) => ({ no: n + 1, ...d })), counted, stopped: [...stopped].sort(), errors: [...new Set(faults)] }
    writeFileSync(path.join(DATA, `${id}.json`), JSON.stringify(data, null, 1) + '\n')
    for (const c of people) await c.close(); await browser.close(); await api.close(); for (const f of ends) f()
    console.log(fault ?? `  it works: ${steps.length} steps, ${doubts.length} places to doubt`); if (fault) process.exitCode = 1
}
/** What a press saves, as a file to give to somebody. */
export async function saved(page, press) { const [d] = await Promise.all([page.waitForEvent('download', { timeout: WAIT }), press()]); return { name: d.suggestedFilename(), mimeType: 'image/png', buffer: readFileSync(await d.path()) } }
/** What a press hands to the phone to share. */
export async function shared(page, press) { await page.evaluate(() => { window.walkShared = null }); await press(); await page.waitForFunction(() => window.walkShared); const s = await page.evaluate(async () => ({ ...walkShared, files: await Promise.all(walkShared.files.map(async f => ({ name: f.name, mimeType: f.type, all: [...new Uint8Array(await f.arrayBuffer())] }))) })); return { ...s, files: s.files.map(f => ({ name: f.name, mimeType: f.mimeType, buffer: Buffer.from(f.all) })) } }
/** The same picture as a chat makes it when it is sent as a photo: smaller, and a JPEG. */
export async function asPhoto(browser, file, most = 1280) { const c = await browser.newContext(), p = await c.newPage(); const b = await p.evaluate(async ([src, most]) => { const i = new Image(); i.src = src; await i.decode(); const k = Math.min(1, most / Math.max(i.width, i.height)), a = document.createElement('canvas'); a.width = i.width * k; a.height = i.height * k; a.getContext('2d').drawImage(i, 0, 0, a.width, a.height); return a.toDataURL('image/jpeg', .75).split(',')[1] }, [`data:image/png;base64,${file.buffer.toString('base64')}`, most]); await c.close(); return { name: 'photo.jpg', mimeType: 'image/jpeg', buffer: Buffer.from(b, 'base64') } }
/** Made-up files. */
const drawn = async (browser, html, how) => { const c = await browser.newContext({ viewport: { width: 1200, height: 900 } }), p = await c.newPage(); await p.setContent(html); const b = await how(p); await c.close(); return Buffer.from(b) }
export const plan = async browser => ({ name: 'trip-to-lisbon.pdf', mimeType: 'application/pdf', buffer: await drawn(browser, '<body style="font:20px sans-serif;padding:60px"><h1>Three days in Lisbon</h1><p>A made-up plan.</p><ol><li>Friday: tram 28, and the castle</li><li>Saturday: the boat to the other side</li><li>Sunday: pastries, and home</li></ol>', p => p.pdf({ format: 'A4' })) })
export const photo = async browser => ({ name: 'boat-at-noon.jpg', mimeType: 'image/jpeg', buffer: await drawn(browser, '<body style="margin:0"><svg width="1200" height="900"><rect width="1200" height="520" fill="#9fd3ea"/><circle cx="930" cy="160" r="70" fill="#ffe08a"/><rect y="520" width="1200" height="380" fill="#2d7f95"/><path d="M420 560h360l-60 90H480z" fill="#7b2d2d"/><path d="M590 250v300H430z" fill="#fff"/><path d="M606 290v260h130z" fill="#f4e3c1"/></svg>', p => p.screenshot({ type: 'jpeg', quality: 85 })) })
/** Gives a file to what opens the chooser of the phone. */
export const choose = file => async (page, target) => { const [c] = await Promise.all([page.waitForEvent('filechooser'), target.click()]); await c.setFiles(file) }
