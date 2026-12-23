/* offline.mjs: the twin in Chromium, with the real local storage, the client of the site, two tabs, and no internet.
 *   SEND_API=<a checkout of SGit-AI__Website__Send__API> node offline.mjs          (needs Playwright) */
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
const { chromium } = createRequire(import.meta.url)('playwright')
const RELEASE = path.join(process.env.SEND_API ?? '../../../../../SGit-AI__Website__Send__API', 'releases/v0.1.3'), HERE = 'https://twin.test'
const browser = await chromium.launch(), context = await browser.newContext(), others = []
try {
    await context.route('**/*', async r => {
        const { origin, pathname } = new URL(r.request().url())
        if (origin !== HERE) { others.push(origin); return r.abort() }
        if (pathname === '/') return r.fulfill({ contentType: 'text/html', body: '<!doctype html><title>twin</title>' })
        r.fulfill({ contentType: 'text/javascript', body: await readFile(pathname === '/send.mjs' ? new URL('./send.mjs', import.meta.url) : path.join(RELEASE, pathname)) })
    })
    const tab = async () => {
        const page = await context.newPage(); await page.goto(HERE)
        await page.evaluate(async () => {
            const { twin, TWIN_KEY } = await import('/send.mjs'), send = await import('/send/send-api.js')
            window.t = twin(); window.send = send; window.TWIN_KEY = TWIN_KEY
            const real = window.fetch, door = (url, init = {}) => { const { pathname, search, host } = new URL(url, location); if (host !== 'send.twin.invalid') return real(url, init); const { mode, cache, ...rest } = init; return t.request(pathname + search, rest) }
            window.fetch = door                                               // the vault library asks fetch by its name, until the site has a door
            await send.vault.ready()
        })
        return page
    }
    const a = await tab(), b = await tab(); await context.setOffline(true)
    const made = await a.evaluate(async () => {
        const c = new send.SendTransfers({ endpoint: 'https://send.twin.invalid', accessToken: TWIN_KEY }), bytes = new Uint8Array(1_500_000).map((_, i) => i % 251)
        const file = await c.send({ bytes, filename: 'made-up.bin', maxDownloads: 1 })
        const { vault, readKey } = await send.vault.createVault(send.vault.client({ endpoint: 'https://send.twin.invalid', accessToken: TWIN_KEY }), { name: 'Made up' })
        await send.vault.writeFiles(vault, [{ folder: '/', name: 'one.txt', data: 'in the vault' }]); await send.vault.publish(vault)
        const full = await c.send({ bytes: new Uint8Array(2_000_000), filename: 'too much.bin' }).catch(e => e.status)
        return { file, readKey, full }
    })
    const got = await b.evaluate(async ({ file, readKey }) => {
        const c = new send.SendTransfers({ endpoint: 'https://send.twin.invalid' }), f = await c.receive(file)
        const v = await send.vault.openReadOnly(send.vault.client({ endpoint: 'https://send.twin.invalid' }), readKey)
        return { name: f.filename, right: f.bytes.length === 1_500_000 && f.bytes.every((x, i) => x === i % 251), again: await c.receive(file).catch(e => e.code), text: await send.vault.readText(v, '/', 'one.txt') }
    }, made)
    assert.deepEqual(got, { name: 'made-up.bin', right: true, again: 'EGONE', text: 'in the vault' }); assert.equal(made.full, 507)
    await b.evaluate(() => t.reset()); await a.waitForFunction(() => !localStorage.length, null, { timeout: 5000 });      // the other tab hears of it a moment later
    assert.deepEqual(others, [])
    console.log(`passed in Chromium ${browser.version()}: a file of 1.5 MB and a vault, from one tab to another, with no internet`)
} finally { await browser.close() }
