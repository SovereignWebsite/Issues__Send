// node force.mjs <tree> <late ms of the persona> <blocker 0|1> <order: after|before> : agree at Google after or before the persona is there
import { createRequire } from 'node:module'; import path from 'node:path'
const [tree, late, blocker, order] = process.argv.slice(2), { chromium, devices } = createRequire(process.env.PLAYWRIGHT || '/opt/node22/lib/node_modules/')('playwright')
const { page: local } = await import(path.resolve(tree, 'tools/serve.mjs')), drive = await import(path.resolve(tree, 'tests/pretend-google.mjs')), BASE = 'https://send.sgit.ai', ends = []
const g = await drive.pretend({ account: { displayName: 'Ana Made-up', emailAddress: 'ana@example.com' } }, { origin: BASE, cleanup: ends }), gAt = g.settings.drive.replace(/\/drive$/, '')
const MAP = [['https://accounts.google.com/o/oauth2/v2/auth', '/auth'], ['https://oauth2.googleapis.com/revoke', '/revoke'], ['https://www.googleapis.com/upload/drive/v3', '/upload'], ['https://www.googleapis.com/drive/v3', '/drive']]
const b = await chromium.launch({ args: ['--proxy-server=http://127.0.0.1:9', '--proxy-bypass-list=127.0.0.1'], ...+blocker && { ignoreDefaultArgs: ['--disable-popup-blocking'] } })
const { defaultBrowserType, ...phone } = devices['iPhone 14'], c = await b.newContext({ ...phone, locale: 'en-GB' }); let asked = 0
await c.addInitScript(() => Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false }))
await c.route('**/*', async r => { const u = r.request().url(), cors = { 'access-control-allow-origin': '*' }; if (/^(data|blob):/.test(u)) return r.continue()
    if (u.startsWith(BASE + '/')) { if (u.includes('/persona-keys.mjs')) await new Promise(k => setTimeout(k, +late)); const got = await local(path.resolve(tree, 'www'), u.slice(BASE.length).split('#')[0], true); return r.fulfill(got ? { status: 200, contentType: got.type, body: got.body, headers: cors } : { status: 404, body: '' }) }
    const to = MAP.find(([a]) => u.startsWith(a)); if (!to) return r.request().url().includes('dev.send.sgraph.ai') ? r.fulfill({ status: 204, headers: cors }) : r.abort()
    if (to[1] === '/auth') asked++; const at = new URL(gAt + to[1] + u.slice(to[0].length)); if (at.searchParams.has('key')) at.searchParams.set('key', drive.KEY)
    const response = await r.fetch({ url: String(at), maxRedirects: 0 }), headers = response.headers(); if (headers.location) headers.location = headers.location.replace(gAt + '/upload', MAP[2][0]); return r.fulfill({ status: response.status(), headers, body: await response.body() }) })
const p = await c.newPage(); p.setDefaultTimeout(20000); await p.goto(BASE + '/'); await p.waitForTimeout(1200)
const [f] = await Promise.all([p.waitForEvent('filechooser'), p.click('#m-file')]); await f.setFiles({ name: 'trip.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4 made up') })
const [w] = await Promise.all([p.waitForEvent('popup'), p.getByRole('button', { name: 'Sign in with Google and send', exact: true }).click()]); const early = await p.evaluate(() => !!globalThis.sendFirst?.pending)
await w.waitForSelector('#yes'); if (order === 'after') await p.waitForFunction(() => globalThis.sendFirst?.pending); await w.click('#yes')
const done = await p.waitForSelector('#give-share', { timeout: 8000 }).then(() => true, () => false)
const says = await p.evaluate(() => [...document.querySelectorAll('[role=status], .error')].map(e => e.innerText.trim()).filter(Boolean).join(' | '))
const left = await p.evaluate(() => Object.keys(localStorage).filter(k => k.includes('google')).map(k => k.replace(/acct\.[^/]+/, 'acct.<id>')))
console.log(JSON.stringify({ tree, late: +late, blocker: +blocker, order, personaBeforePress: early, sent: done, windowsOfGoogle: asked, left, says: done ? '' : says.slice(0, 400) })); if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT }); await b.close(); for (const e of ends) e(); process.exit(0)
