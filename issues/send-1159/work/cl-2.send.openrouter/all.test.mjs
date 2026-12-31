// node --test all.test.mjs: the readings alone, and the page in Chromium. Everything is made up, and a test looks that the page asks nobody.
import test, { before, after } from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { HOST, PARTS, ofKey, ofAccount, ofModels, onlyReads } from './spent.mjs'
import { fetch as made, KEYS, asked, quick } from './pretend.mjs'
import { serve } from './try.mjs'
const { chromium } = createRequire(import.meta.url)('playwright'); quick()
let browser, server; before(async () => { server = await serve(); browser = await chromium.launch() }); after(async () => { await browser.close(); server.close() })
const NOW = Date.parse('2026-12-31T12:00:00Z'), GOOD = { is_management_key: true, organization_id: null, expires_at: '2027-01-07T00:00:00Z', data_policy: null, workspace_id: 'w1' }
// A key of our own making: what it says, and the number that each address answers with.
const key = (says = {}, codes = {}) => { const seen = [], fetch = async (u, o) => { const path = u.slice(HOST.length); seen.push([o.method, path, o]); if (path === '/key') return Response.json({ data: { ...GOOD, ...says } }); const c = codes[path] ?? (path === '/activity' ? 200 : 403); return c === 0 ? Promise.reject(new TypeError('Bearer secret')) : c === 200 ? Response.json({ data: [] }) : new Response('no', { status: c }) }; return { o: { key: 'k', fetch, now: NOW }, seen } }
const ALL = [...PARTS.map(x => x[0]), '/workspaces/w1/budgets']

test('a key that can only read is taken, and only after every part was tried, each only by reading', async () => {
    const k = key(); assert.equal(await onlyReads(k.o), null); assert.deepEqual(k.seen.map(s => s[1]), ['/key', ...ALL, '/activity']); for (const [method, , o] of k.seen) { assert.equal(method, 'GET'); assert.equal(o.body, undefined); assert.equal(o.redirect, 'error'); assert.equal(o.credentials, 'omit'); assert.equal(o.cache, 'no-store') }
})
test('no part is forgotten: the documentation names these where one person can change something', () => assert.deepEqual(PARTS.map(x => x[0]), ['/keys', '/api-key-tags', '/guardrails', '/workspaces', '/byok', '/observability/destinations', '/presets', '/skills']))
test('one part that it may read is enough to refuse it, whichever it is', async () => { for (const path of ALL) assert.equal((await onlyReads(key({}, { [path]: 200 }).o)).why, 'can', path) })
test('only a clear refusal counts as one: any other answer refuses the key', async () => { for (const path of ALL) for (const c of [0, 400, 401, 404, 429, 500]) assert.equal((await onlyReads(key({}, { [path]: c }).o)).why, 'unsure', `${path} ${c}`) })
test('what the key says of itself: each thing that is wrong, or missing, refuses it before a part is tried', async () => {
    for (const [says, why] of [[{ is_management_key: false }, 'ordinary'], [{ is_management_key: undefined }, 'unsure'], [{ organization_id: 'o' }, 'team'], [{ organization_id: undefined }, 'unsure'], [{ expires_at: null }, 'endless'], [{ expires_at: undefined }, 'unsure'], [{ expires_at: '2026-12-30T00:00:00Z' }, 'unsure'], [{ expires_at: '2027-02-02T00:00:00Z' }, 'long'], [{ data_policy: {} }, 'can'], [{ data_policy: undefined }, 'unsure'], [{ workspace_id: null }, 'unsure'], [{ workspace_id: '../keys' }, 'unsure']]) { const k = key(says); assert.equal((await onlyReads(k.o))?.why, why, JSON.stringify(says)); assert.equal(k.seen.length, 1) }
    assert.equal((await onlyReads(key({}, { '/activity': 403 }).o)).why, 'little')
})
test('the numbers of a key: what stops it first may be a budget of others, and what is not said is null, not nothing', async () => {
    const of = d => ofKey({ key: 'k', fetch: async () => Response.json({ data: d }) }), k = await of({ usage: 1, usage_daily: 0, limit: 5, limit_remaining: 4, limit_reset: 'monthly', expires_at: null, effective_budget: { scope: 'workspace', limit_usd: 50, remaining_usd: -.2, reset_interval: 'weekly' } })
    assert.deepEqual(k.stops, { whose: 'workspace', limit: 50, left: 0, resets: 'week' }); assert.equal(k.today, 0); assert.equal(k.week, null); assert.equal(k.resets, 'month'); assert.equal((await of({ effective_budget: null })).stops, null)
})
test('the account: left is reckoned, and gifts stand apart', async () => { const of = d => ofAccount({ key: 'k', fetch: async () => Response.json({ data: d }) }); assert.deepEqual(await of({ total_credits: 10, total_usage: 12 }), { bought: 10, used: 12, left: -2, gift: null }); assert.equal((await of({ total_credits: 1, total_usage: 0, grant_credits: 5, grant_usage: 2 })).gift, 3); await assert.rejects(of({ total_credits: 1 }), { code: 'answer' }) })
test('models and days: the sums agree, each of the 30 days is there, and a row that cannot be read gives no number at all', async () => {
    const row = (date, model, usage, more) => ({ date, model, usage, requests: 1, byok_usage_inference: 0, ...more }), of = d => ofModels({ key: 'k', now: NOW, fetch: async () => Response.json({ data: d }) })
    const m = await of([row('2026-12-30', 'a', 1), row('2026-12-30 00:00:00', 'b', 3), row('2026-12-01', 'a', .5, { byok_usage_inference: 7 }), row('2026-11-30', 'a', 99)]); assert.deepEqual(m.models.map(x => [x.id, x.usd, x.times]), [['b', 3, 1], ['a', 1.5, 2]]); assert.equal(m.all, 4.5); assert.equal(m.own, 7); assert.equal(m.days.length, 30); assert.deepEqual([m.from, m.to, m.days[0].usd, m.days[29].usd, m.days[5].usd], ['2026-12-01', '2026-12-30', .5, 4, 0])
    await assert.rejects(of([row('2026-12-30', 'a', '1')]), { code: 'answer' }); await assert.rejects(of({}), { code: 'answer' })
})
test('a fault holds neither the key nor the words of the server', async () => { for (const fetch of [async () => { throw new TypeError('Bearer secret') }, async () => new Response('secret', { status: 500 })]) await assert.rejects(ofKey({ key: 'secret', fetch }), e => !JSON.stringify([e.message, e.stack, e.cause ?? '']).includes('secret') || assert.fail(e.message)); let went = 0; await assert.rejects(ofKey({ key: 'a\nb', fetch: async () => went++ }), { code: 'key' }); assert.equal(went, 0) })
test('the made-up keys do what their names say', async () => { const want = { own: 'ordinary', spent: 'ordinary', team: 'ordinary', open: 'ordinary', good: null, none: null, reader: 'can', full: 'can', lists: 'can', endless: 'endless', office: 'team', ordinary: 'ordinary' }; for (const n of Object.keys(KEYS)) assert.equal((await onlyReads({ key: `made-up-${n}`, fetch: made }))?.why ?? null, want[n], n); assert.ok(asked.every(a => a.method === 'GET')) })

async function open() {
    const context = await browser.newContext({ viewport: { width: 390, height: 900 } }), faults = [], out = [], here = `http://127.0.0.1:${server.address().port}`; await context.route('**/*', r => r.request().url().startsWith(here) ? r.continue() : (out.push(r.request().url()), r.abort()))
    const page = await context.newPage(); page.on('pageerror', e => faults.push(String(e))); page.on('console', m => { if (m.type() === 'error') faults.push(m.text()) }); await page.goto(here); await page.locator('#key .source, #key p').first().waitFor()
    const bring = async k => { await page.selectOption('#bring', k); await page.click('#go') }, has = async (id, t) => { try { await page.locator(id).filter({ hasText: t }).waitFor({ timeout: 4000 }) } catch { assert.fail(`${t} not in: ${await page.locator(id).innerText()}`) } }
    return { page, bring, has, end: async () => { assert.doesNotMatch(await page.locator('main').innerText(), /\bnull\b|undefined|NaN|made-up-/); assert.deepEqual(faults, []); assert.deepEqual(out, [], 'the page asked nobody'); await context.close() } }
}
test('the page: the numbers stand there without a second key, each with who says it', async () => { const v = await open(); await v.has('#key', '$0.69 left of $2.00'); await v.has('#key', 'OpenRouter says this, at'); await v.has('#account', '$15.59'); await v.has('#account', '"Left" is reckoned by this page'); assert.equal(await v.page.locator('input,textarea').count(), 0, 'no field for a key'); assert.equal(await v.page.locator('#days').count(), 0); await v.end() })
test('the page: a budget of a team, a key without a limit, a key that is used up, and a fault', async () => {
    const v = await open(), as = k => v.page.selectOption('#who', k); await as('team'); await v.has('#key', 'Others may use it too'); await v.has('#key', '$0.38 left of $50.00 each month'); await v.has('#account', 'does not show this to your key'); await as('open'); await v.has('#key', 'Nothing stops this key'); await as('spent'); await v.has('#key', 'This key is used up'); await as('down'); await v.has('#key', 'has a fault just now'); assert.equal(await v.page.locator('#key dd').count(), 0, 'no number when none came')
    await as('team'); await as('own'); await v.has('#key', '$0.69 left'); await v.page.waitForTimeout(900); await v.has('#key', '$0.69 left'); await v.has('#account', '$15.59'); await v.end()
})
test('the page: a key that can do more shows no number, and the page says what to do', async () => { const v = await open(); for (const [k, t] of [['full', 'can do too much'], ['reader', 'can do too much'], ['lists', 'it can also read your keys'], ['endless', 'never ends'], ['office', 'belongs to an organisation'], ['ordinary', 'a key for asking models'], ['nonsense', 'does not know this key']]) { await v.bring(k); await v.has('#says', t); await v.has('#says', 'has forgotten it'); assert.equal(await v.page.locator('#days').count(), 0); assert.ok(await v.page.locator('#go').isEnabled()) } await v.end() })
test('the page: a key that can only read shows models and days, and the table agrees with the bars', async () => {
    const v = await open(); await v.bring('good'); await v.has('#says', 'used it once, and has forgotten it'); await v.has('#models', 'Today is not in it yet'); assert.equal(await v.page.locator('#days span').count(), 30); assert.equal(await v.page.evaluate(() => document.activeElement.id), 't-models'); await v.page.locator('#models summary').click(); assert.equal(await v.page.locator('#models details tbody tr').count(), 30)
    const wide = await v.page.locator('.bar').evaluateAll(x => x.map(e => e.getBoundingClientRect().width)); assert.deepEqual([...wide].sort((a, b) => b - a), wide); await v.page.locator('#days span').nth(3).hover(); assert.match(await v.page.locator('#read').innerText(), /^\d+ \w+: \$\d+\.\d\d, asked \d+ times?$/)
    await v.page.getByRole('button', { name: 'Look again' }).click(); await v.bring('none'); await v.has('#models', 'Nothing was spent in these days'); await v.end()
})
