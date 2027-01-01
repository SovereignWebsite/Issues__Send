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
const SCREENS = path.resolve(process.env.SCREENS || path.join(os.homedir(), 'send-screens')), BASE = 'https://send.sgit.ai', WAIT = Number(process.env.WAIT) || 15000, DATA = process.env.DATA ? path.resolve(process.env.DATA) : path.join(import.meta.dirname, 'data')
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

class Stop extends Error {}
export async function walk({ id, title, needs, limits, also = [], google, state = 'works' }, go) {
    const ends = [], drive = google && await import(path.join(SEND, 'tests/pretend-google.mjs')), g = drive && await drive.pretend({ account: { displayName: 'Ana Made-up', emailAddress: 'ana@example.com' }, ...google }, { origin: BASE, cleanup: ends }), gAt = g && g.settings.drive.replace(/\/drive$/, '')
    const api = await startServer(), browser = await chromium.launch({ args: ['--proxy-server=http://127.0.0.1:9', '--proxy-bypass-list=127.0.0.1'] })          // a proxy that is not there: a second lock on the way out
    const steps = [], texts = {}, doubts = [], stopped = new Set(), faults = [], people = []; let fault = null, counted = 0
    const version = JSON.parse(readFileSync(path.join(SEND, 'website/data/versions.json'), 'utf8')).versions[0].version, commit = execFileSync('git', ['-C', SEND, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(), changed = !!execFileSync('git', ['-C', SEND, 'status', '--porcelain'], { encoding: 'utf8' }).trim()

    /** Somebody with a phone of their own, who was never here before. The phone can share files, as an iPhone and Android do: sharing ends at once and goes nowhere. */
    async function person(name) {
        const { defaultBrowserType, ...phone } = devices['iPhone 14'], c = await browser.newContext({ ...phone, locale: 'en-GB', timezoneId: 'Europe/London', acceptDownloads: true, permissions: ['clipboard-read', 'clipboard-write'] })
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
        const page = await c.newPage(); page.setDefaultTimeout(WAIT); page.on('pageerror', e => faults.push(`${name}: ${e.message}`)); people.push(c); return { name, page }
    }
    /** A screen. Whoever saves one of our pictures from a screen could open it, on the live site too: so a solid block lies over its code, and the title and the last line stay (cl-2.security). Every canvas and image with the shape of our pictures is covered, read or not. check-screens.mjs looks whether one still opens. */
    const shoot = async (page, name) => {
        const covered = await page.evaluate(() => {
            const bar = document.querySelector('header'), fixed = bar && /sticky|fixed/.test(getComputedStyle(bar).position) ? bar.getBoundingClientRect().bottom : 0, out = []
            for (const e of document.querySelectorAll('canvas, img')) {
                const b = e.getBoundingClientRect(), k = (e.naturalWidth ?? e.width) / (e.naturalHeight ?? e.height); if (b.width < 40 || !(k > .7 && k < .92) || !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue
                const top = Math.max(b.top + b.height * .15, fixed), bottom = Math.min(b.top + b.height * .86, innerHeight); if (bottom <= top) continue
                const d = document.createElement('div'); d.className = 'walk-cover'; d.style.cssText = `position:fixed;z-index:2147483647;left:${b.left}px;top:${top}px;width:${b.width}px;height:${bottom - top}px;background:#134454;color:#F6F1E8;display:grid;place-items:center;text-align:center;font:600 ${Math.min(14, b.width / 10)}px/1.3 sans-serif;padding:0 6px;box-sizing:border-box;overflow:hidden`
                d.textContent = bottom - top > 40 ? (document.documentElement.lang.startsWith('pt') ? 'Tapado neste ecrã' : 'Covered on this screen') : ''; document.documentElement.append(d); out.push({ x: Math.round(b.left), y: Math.round(top), width: Math.round(b.width), height: Math.round(bottom - top) })
            }
            return out
        })
        const shot = await page.screenshot({ path: path.join(SCREENS, name) }); await page.evaluate(() => document.querySelectorAll('.walk-cover').forEach(e => e.remove())); return { shot, covered }
    }
    const words = page => page.evaluate(() => document.body.innerText).then(flat)
    const visible = (page, t) => page.waitForFunction(t => document.body.innerText.replace(/\s+/g, ' ').includes(t), t).then(() => true, () => false)
    /** One step. see: words that have to be on the page. press: [role, name] of what one presses, as it is read out. before: what one does first, such as typing. then: what the press does, when it is more than a press. */
    async function step(who, { id: sid, title, text, see = [], press, at, before, then, part, show }) {
        const { page } = who, no = steps.length + 1, here = `${id}, step ${no}, ${who.name}: "${title}"`, stop = async why => { throw new Stop(`STOPPED at ${here}. ${why} The page is ${page.url().replace(BASE, '').split('#')[0]}`) }
        for (const t of see) if (!await visible(page, t)) await stop(`These words are not on the page: "${t}".`)
        await page.waitForLoadState('networkidle').catch(() => {}); await page.waitForTimeout(700); if (before) await before(page).catch(e => stop(`What one does first did not work: ${flat(e.message).slice(0, 160)}.`))
        if (before) await page.waitForTimeout(600)
        const target = press ? page.getByRole(press[0], { name: press[1], exact: true }).locator('visible=true').first() : at ? page.locator(at).locator('visible=true').first() : null; let box = null, scrolled = 0
        if (target) {
            if (!await target.waitFor({ timeout: WAIT }).then(() => true, () => false)) await stop(`There is nothing to press that is called "${press?.[1] ?? at}".`)
            const sight = () => target.evaluate(e => { const r = e.getBoundingClientRect(), bar = document.querySelector('header')?.getBoundingClientRect().bottom ?? 0; return { top: r.top, bottom: r.bottom, bar: Math.max(bar, 0), high: innerHeight } })
            const s = await sight(); if (s.bottom > s.high || s.top < s.bar) { const from = await page.evaluate(() => scrollY); await target.evaluate((e, bar) => scrollTo({ top: e.getBoundingClientRect().bottom + scrollY - innerHeight * .8, behavior: 'instant' }), s.bar); await page.waitForTimeout(500); scrolled = Math.round(await page.evaluate(() => scrollY) - from) }
            const b = await target.boundingBox(); box = { x: Math.round(b.x), y: Math.round(b.y), width: Math.round(b.width), height: Math.round(b.height) }
        }
        // show: words that the page has, and that one does not see without going down: a first screen as it is, and one with the words in sight
        let first = null; if (show && !await inSight(page, show)) { first = `${id}-${String(no).padStart(2, '0')}-${sid}-as-it-is.png`; await shoot(page, first); const from = await page.evaluate(() => scrollY); await page.getByText(show).locator('visible=true').first().evaluate(e => scrollTo({ top: e.getBoundingClientRect().bottom + scrollY - innerHeight * .9, behavior: 'instant' })); await page.waitForTimeout(500); scrolled = Math.round(await page.evaluate(() => scrollY) - from) }
        const corner = await page.evaluate(() => { const bar = document.querySelector('header'); return bar ? bar.innerText.split('\n').map(x => x.trim()).filter(x => x && !/^(Menu|EN|PT|SGit|Send|beta|☰|send\.sgit\.ai|v[\d.]+.*)$/.test(x)).join(' ') : '' })
        const name = `${id}-${String(no).padStart(2, '0')}-${sid}.png`, { shot, covered } = await shoot(page, name); texts[sid] = await words(page)
        steps.push({ no, id: sid, ...part ? { part } : {}, who: who.name, title, text, page: page.url().replace(BASE, '').split('#')[0], screen: { file: name, width: 390, height: page.viewportSize().height, scale: 3, sha256: createHash('sha256').update(shot).digest('hex'), ...covered.length ? { covered } : {}, ...first ? { asItIs: first, scrolled } : {} }, corner, ...press || at ? { press: { words: press?.[1] ?? await target.innerText().then(flat), box, scrolled } } : {}, see })
        console.log(`  ${no}. ${who.name}: ${title}${scrolled ? `  (scrolled ${scrolled})` : ''}`)
        if (then) return then(page, target).catch(e => stop(`The press did not do what it should: ${flat(e.message).slice(0, 200)}.`)); if (press) await target.click()
    }
    /** A step that is not on a page of Send: in the chat, in the window of Google, or done by an agent. It has no screen. */
    const outside = (who, { id: sid, title, text, where, says, part }) => { const no = steps.length + 1; texts[sid] = says ?? ''; steps.push({ no, id: sid, ...part ? { part } : {}, who: who.name ?? who, title, text, where, ...says ? { says } : {} }); console.log(`  ${no}. ${who.name ?? who}: ${title}  (${where})`) }
    /** A place where a person would stop, doubt, or be told two things. quotes: [step, words]: still there? sight: [step, words]: words that are there, and not in sight. Checked at each walk, so a repaired one shows. */
    const doubt = d => doubts.push(d)
    /** Is it on the screen now, without scrolling? */
    const inSight = (page, t) => page.evaluate(t => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); for (let n; (n = w.nextNode());) if (n.data.replace(/\s+/g, ' ').includes(t) && n.parentElement.checkVisibility()) { const r = document.createRange(); r.selectNodeContents(n); const b = r.getBoundingClientRect(); if (b.height && b.top >= 0 && b.bottom <= innerHeight) return true } return false }, t)
    console.log(`${id}, ${version}`)
    try { await go({ person, step, outside, doubt, inSight, BASE, api, words, browser, steps, google: g }) } catch (e) { fault = e instanceof Stop ? e.message : `STOPPED after step ${steps.length} of ${id}: ${flat(e.message).slice(0, 300)}` }
    for (const d of doubts) d.holds = (d.quotes ?? []).every(([s, t]) => texts[s]?.includes(t)) && d.measured !== false
    for (const f of new Set(faults)) console.log(`  an error in the page: ${f}`)
    for (const d of doubts) if (!d.holds) console.log(`  CHANGED: "${d.what}" is not as it was: look again`)
    const data = { workflow: id, title, state: fault ? 'broken' : state, ...fault ? { fault } : {}, version, commit, ...changed ? { changed: 'this build has changes that are not in the commit' } : {}, day: new Date().toISOString().slice(0, 10), tried: 'Chromium at the size of an iPhone 14, 390 wide. Not a real phone', needs, limits, also, steps, doubts: doubts.map((d, n) => ({ no: n + 1, ...d })), counted, stopped: [...stopped].sort(), errors: [...new Set(faults)] }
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
