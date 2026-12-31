/* lib.mjs: what the tests share. www/ is built into a folder of its own and served on this machine, with the policy that it is published with. No test reaches another machine:
 * what a test does not answer by itself is refused, and makes its file red. AXE=<folder of axe-core> (else node_modules/axe-core). SHOTS=<folder> keeps pictures. */
import assert from 'node:assert/strict'
import http from 'node:http'
import { execSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { ROOT, build } from '../tools/build.mjs'

const stop = text => { console.error(text); process.exit(1) }
const { chromium } = await import('playwright').catch(() => import(path.join(execSync('npm root -g').toString().trim(), 'playwright/index.mjs'))).catch(() => stop('playwright is not installed'))
const at = path.join(process.env.AXE ? path.resolve(process.env.AXE) : path.join(ROOT, 'node_modules/axe-core'), 'axe.min.js'); if (!existsSync(at)) stop('axe-core is not there: npm ci, or AXE=<its folder>')
const axe = readFileSync(at, 'utf8'), TYPES = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', svg: 'image/svg+xml', json: 'application/json', txt: 'text/plain' }
export const WAIT = 60000
export let origin; let browser, server, www; const wrong = new Set(), looking = new WeakSet()

export async function start() {
    www = mkdtempSync(path.join(tmpdir(), 'admin-www-')); build(www)
    server = http.createServer((q, r) => {
        let f = path.join(www, decodeURIComponent(new URL(q.url, 'http://x').pathname)), code = 200; if (!f.startsWith(www)) return r.writeHead(400).end()
        if (existsSync(f) && statSync(f).isDirectory()) f = path.join(f, 'index.html'); if (!existsSync(f)) { f = path.join(www, '404.html'); code = 404 }          // as GitHub Pages does
        r.writeHead(code, { 'content-type': TYPES[f.split('.').pop()] ?? 'application/octet-stream' }).end(readFileSync(f))
    }); await new Promise(ok => server.listen(0, '127.0.0.1', ok)); origin = `http://127.0.0.1:${server.address().port}`
    browser = await chromium.launch().catch(() => chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' })).catch(() => stop('chromium does not start'))
}
export async function end() { await browser?.close(); server?.closeAllConnections(); server?.close(); if (www) rmSync(www, { recursive: true, force: true }); assert.deepEqual([...wrong], [], 'refused by the policy of a page, or asked of a machine that no test answers for') }
/** A browser of its own. faults: its errors. lost: requests fail on purpose, and what the console says of them is no fault. refuses: what the policy has to refuse here. */
export async function visitor({ server: _, lost = false, refuses = null, ...options } = {}) {
    const context = await browser.newContext({ locale: 'en-GB', timezoneId: 'Europe/London', viewport: { width: 1280, height: 900 }, ...options }), v = { context, faults: [], refused: [] }
    await context.route(u => u.origin !== origin, r => { wrong.add(`${r.request().method()} ${r.request().url()}`); return r.abort() })
    context.on('page', p => {
        p.on('pageerror', e => v.faults.push(String(e)))
        p.on('console', m => { const t = m.text(); if (/Content Security Policy/.test(t)) { if (looking.has(p) && /Applying inline style/.test(t)) return; if (refuses?.test(t)) v.refused.push(t); else wrong.add(t.slice(0, 300)) } else if (m.type() === 'error' && !(lost && /Failed to load resource/.test(t))) v.faults.push(t) })
    })
    v.page = await context.newPage(); return v
}
export const go = async (page, to) => { await page.goto('about:blank'); await page.goto(origin + to) }
/** The page does not scroll sideways, and the accessibility check finds nothing. */
export async function look(page, name) {
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), name + ' scrolls sideways')
    if (process.env.SHOTS) await page.screenshot({ path: path.join(process.env.SHOTS, name + '.png'), fullPage: true })
    looking.add(page)
    try { await page.evaluate(axe); const r = await page.evaluate("axe.run({ resultTypes: ['violations'] })"); assert.deepEqual(r.violations.map(x => `${name}: ${x.id} ${x.nodes.map(n => n.target + ' ' + n.any.map(a => a.message)).join(' | ')}`), []) } finally { looking.delete(page) }
}
