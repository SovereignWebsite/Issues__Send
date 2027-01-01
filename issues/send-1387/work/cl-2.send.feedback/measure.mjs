/* measure.mjs: how long ten pictures take on an emulated phone, from the site itself and from a public vault (Issues__Send #1387).
 * It runs in tests/ of SGit-AI__Website__Send, with its server in memory. Made-up pictures only, and nothing leaves the machine.
 *   python3 made-up-pictures.py <folder>, then copy the pictures into www/made/ too, after tools/build.py
 *   MADE=<folder> SEND_API=<clone of SGit-AI__Website__Send__API> node --test tests/measure.mjs
 * No request is answered by the test itself: what Playwright answers in a route is not slowed, and a route turns the cache of the browser off. */
import { test, before, after } from 'node:test'
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ROOT, origin, start, end, api, send, browser } from './browser.mjs'
const DIR = process.env.MADE, files = {}; let key
for (const n of [...Array(10).keys()].flatMap(i => ['s' + i, 'm' + i]).concat('l0')) files[n] = await readFile(path.join(DIR, n + '.webp'))
const sums = Object.fromEntries(Object.entries(files).map(([k, b]) => ['/' + k + '.webp', createHash('sha256').update(b).digest('hex')]))
before(async () => { await start(); const pin = JSON.parse(await readFile(path.join(ROOT, 'tools/api.json'), 'utf8')).release; (await import(path.join(path.resolve(process.env.SEND_API), 'releases', pin, 'tests/_lib.mjs'))).loadVaultLibrary(); await send.vault.ready()
    const made = await send.vault.createVault(send.vault.client({ endpoint: api.base, accessToken: api.token }), { name: 'made up' }); key = made.readKey; for (const [id, b] of Object.entries(files)) await send.vault.writeFile(made.vault, '/', id + '.webp', new Uint8Array(b)); await send.vault.publish(made.vault) })
after(end)
const NETS = { slow: { latency: 150, downloadThroughput: 1.6e6 / 8 * .9, uploadThroughput: 750e3 / 8 * .9 }, good: { latency: 60, downloadThroughput: 9e6 / 8, uploadThroughput: 1.5e6 / 8 } }
const sets = { 's x10': [...Array(10).keys()].map(i => `s${i}.webp`), 'm x10': [...Array(10).keys()].map(i => `m${i}.webp`), 'l x1': ['l0.webp'] }
test('measure', { timeout: 1200000 }, async () => {
    for (const [net, cond] of Object.entries(NETS)) for (const [set, names] of Object.entries(sets)) for (const way of ['page', 'vault', 'vault, code there', 'vault, 2nd visit']) { const runs = []
        for (let k = 0; k < 3; k++) { const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }), page = await context.newPage()
            await context.addInitScript(b => localStorage.setItem('send.sgit.ai.endpoint', b), api.base)
            const cdp = await context.newCDPSession(page); await cdp.send('Network.enable'); await cdp.send('Network.setBlockedURLs', { urls: ['*github*', '*static.sgraph.ai*', '*send.sgraph.ai*', '*send.sgit.ai*'] }); let bytes = 0, n = 0, cached = 0
            cdp.on('Network.loadingFinished', e => { bytes += e.encodedDataLength; n++ }); cdp.on('Network.requestServedFromCache', () => cached++)
            const once = async () => { await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 }); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 }); await page.goto(origin + '/examples/'); await page.waitForLoadState('networkidle')
                if (way === 'vault, code there') await page.evaluate(async () => { const { loadApi } = await import('/assets/app/api.js'); await (await loadApi()).vault.ready() })
                await cdp.send('Network.emulateNetworkConditions', { offline: false, ...cond }); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 }); bytes = n = cached = 0
                return page.evaluate(async ({ way, names, key, sums }) => { const t0 = performance.now(), done = []; const show = async src => { const i = new Image(); i.src = src; await i.decode(); document.body.append(i); done.push(Math.round(performance.now() - t0)) }
                    if (way === 'page') await Promise.all(names.map(n => show('/made/' + n)))
                    else { const box = document.createElement('div'); Object.assign(box.dataset, { key, sums: JSON.stringify(sums) }); const { vaultFiles } = await import('/assets/app/vault-files.js'), file = vaultFiles(box); await Promise.all(names.map(async n => show(URL.createObjectURL(await file('/' + n))))) }
                    return [Math.min(...done), Math.max(...done)] }, { way, names, key, sums }) }
            let r = await once(); if (way.includes('2nd')) r = await once(); await page.waitForTimeout(200); runs.push([...r, n, cached, Math.round(bytes / 1000)]); await context.close() }
        runs.sort((a, b) => a[1] - b[1]); const m = runs[1]; console.log(['RES', net, set, way, 'first', m[0], 'all', m[1], 'requests', m[2], 'cached', m[3], 'kB', m[4], 'runs', runs.map(x => x[1]).join('/')].join(' | ')) }
})
