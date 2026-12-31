/* test_site.mjs: the frame of the site: the bar and foot of Send, the menu, the policy, and that nothing is kept.   node --test tests/test_site.mjs */
import { describe, test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { ROOT } from '../tools/build.mjs'
import { REACH } from '../tools/check.mjs'
import { WAIT, start, end, visitor, look, go, origin } from './lib.mjs'

const site = JSON.parse(readFileSync(path.join(ROOT, 'site.json'), 'utf8')), PAGES = ['/', '/issues/', '/activity/', '/nothing-here/']
const quiet = async (options) => { const v = await visitor({ lost: true, ...options }); for (const at of Object.values(REACH).flat()) await v.context.route(at + '**', r => r.fulfill({ status: 500, headers: { 'access-control-allow-origin': '*' }, body: '' })); return v }

describe('The frame of Admin', { concurrency: 3 }, () => {
    before(start, { timeout: WAIT }); after(end)

    test('every page has the bar and the foot of Send, whose links lead to Send, and says that it is Admin', async () => {
        const v = await quiet(), { page } = v
        for (const at of PAGES) {
            await go(page, at); assert.equal(await page.locator('header.sf-sg-header').count(), 1); assert.equal(await page.locator('footer.sf-sg-footer').count(), 1); assert.match(await page.innerText(".sf-at-site"), /^Admin\s+How Send is made\s+admin\.send\.sgit\.ai\s*Back to Send$/)
            const to = await page.$$eval('header.sf-sg-header a, footer.sf-sg-footer a', a => a.map(x => x.href)); assert.ok(to.length > 40); assert.ok(to.every(x => x.startsWith('https://')), at); assert.match(await page.innerText('.own'), /counts nothing, keeps nothing in your browser, and has no login/)
        }
        assert.deepEqual(v.faults, []); await v.context.close()
    })
    test('the menu: each page is there once, the open one is marked, and a page that is still on Send leads there', async () => {
        const v = await quiet(), { page } = v, want = site.menu.flatMap(g => g.links.map(l => l.href)); assert.equal(new Set(want).size, want.length)
        for (const at of PAGES.slice(0, 3)) { await go(page, at); assert.deepEqual(await page.$$eval('.a-nav a', a => a.map(x => x.getAttribute('href'))), want); assert.deepEqual(await page.$$eval('.a-nav [aria-current]', a => a.map(x => x.getAttribute('href'))), [at]) }
        assert.equal(await page.locator('.a-nav a.a-out').count(), want.filter(h => h.startsWith('https://send.sgit.ai/')).length); await v.context.close()
    })
    test('on a phone both menus are behind their buttons, and open and shut, also with Escape', async () => {
        const v = await quiet({ viewport: { width: 390, height: 844 } }), { page } = v; await go(page, '/')
        const menu = page.getByRole('button', { name: 'Admin menu' }), list = page.locator('#a-list'); assert.ok(await list.isHidden()); await menu.click(); assert.ok(await list.isVisible()); await page.keyboard.press('Escape'); assert.ok(await list.isHidden())
        const bar = page.getByRole('button', { name: 'Menu', exact: true }), items = page.locator('.sf-nav-items'); assert.ok(await items.isHidden()); await bar.click(); assert.ok(await items.isVisible()); await v.context.close()
    })
    test('without scripts the menu is open, and a page that needs them says so with a link', async () => {
        const v = await quiet({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } }), { page } = v; await go(page, '/issues/'); assert.ok(await page.locator('#a-list').isVisible()); assert.equal(await page.locator('noscript a').count(), 1); await v.context.close()
    })
    test('an address that is not there gets the page that says so, with the way on', async () => {
        const v = await quiet(), { page } = v; const r = await page.goto(origin + '/nothing-here/'); assert.equal(r.status(), 404); await page.getByRole('link', { name: 'See all pages of Admin' }).click(); await page.waitForURL(origin + '/'); await v.context.close()
    })
    test('a page can ask only the addresses that REACH names: anything else, its own site too, is refused by its policy', async () => {
        for (const [at, f] of [['/', 'index.html'], ['/issues/', 'issues/index.html'], ['/activity/', 'activity/index.html']]) {
            const v = await quiet({ refuses: /./ }), { page } = v; await go(page, at)
            const ask = to => page.evaluate(to => fetch(to).then(() => 'went', () => 'refused'), to)
            for (const to of ['https://stranger.example/', 'https://dev.send.sgraph.ai/api/', 'https://send.sgit.ai/', origin + '/version.json', 'https://api.github.com/user', 'https://sovereignwebsite.github.io/other/', ...Object.entries(REACH).filter(([g]) => g !== f).flatMap(([, a]) => a).filter(a => !REACH[f].includes(a))]) assert.equal(await ask(to), 'refused', `${at} ${to}`)
            assert.ok(v.refused.length >= 6); for (const to of REACH[f]) assert.equal(await ask(to), 'went', `${at} ${to}`); await v.context.close()
        }
    })
    test('nothing is kept in the browser: no cookie, no storage, no database', async () => {
        const v = await quiet(), { page } = v
        for (const at of PAGES) { await go(page, at); await page.waitForLoadState('networkidle'); assert.deepEqual(await page.evaluate(async () => [document.cookie, localStorage.length, sessionStorage.length, (await indexedDB.databases()).length, (await caches.keys()).length]), ['', 0, 0, 0, 0], at) }
        assert.deepEqual(await v.context.cookies(), []); await v.context.close()
    })
    for (const colorScheme of ['light', 'dark']) test(`how it looks, ${colorScheme}: phone and computer, and nothing wider than the screen with double text`, async () => {
        for (const width of [320, 390, 1280]) for (const at of ['/', '/nothing-here/']) {
            const v = await quiet({ colorScheme, viewport: { width, height: 844 } }), { page } = v; await go(page, at); await look(page, `site${at === '/' ? '' : '-404'}-${colorScheme}-${width}`)
            for (const size of ['100%', '200%']) { await page.evaluate(s => { document.documentElement.style.fontSize = s }, size); const wide = await page.evaluate(() => document.documentElement.scrollWidth); assert.ok(wide <= width, `${at} ${width} ${size}: ${wide}`) } await v.context.close()
        }
    })
})
