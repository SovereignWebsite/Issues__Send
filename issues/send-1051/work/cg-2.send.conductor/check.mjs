// Offline measurements for #1051. Run with Node 24 and a trusted built Send checkout.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const www = resolve(process.argv[2], 'www')
const panel = readFileSync(resolve(www, 'ask/panel.htm'), 'utf8')
const dir = panel.match(/src="\/(r\/[0-9a-f]+\/assets\/ask\/)panel\.mjs"/)?.[1]
assert.ok(dir)
const load = name => import(pathToFileURL(resolve(www, dir, name)).href)
const { mayAsk, PAGES } = await load('tools.mjs')
const { offered, said } = await load('answers.mjs')
const { clear } = await load('find.mjs')
const size = x => Buffer.byteLength(JSON.stringify(x))
const pages = Object.keys(PAGES).filter(mayAsk)
const distribution = () => [0, 0, 0, 0]
const offeredHere = distribution(), retainedHere = distribution()
const totals = { pages: pages.length, withoutOwn: 0, withFallback: 0, reduced: 0 }
const limits = { choices: 0, excerpt: 0, lines: 0 }
for (const page of pages) {
    const all = offered(page)
    assert.equal(all.length, 3)
    assert.equal(new Set(all.map(a => a.id)).size, 3)
    const eligible = all.filter(a => mayAsk(a.page))
    const direct = a => a.on.includes(page)
    offeredHere[all.filter(direct).length]++
    retainedHere[eligible.filter(direct).length]++
    if (!eligible.some(direct)) totals.withoutOwn++
    if (eligible.some(a => !direct(a))) totals.withFallback++
    if (eligible.length < all.length) totals.reduced++
    for (const lang of ['en', 'pt']) {
        const items = eligible.map(a => ({ id: a.id, q: a.q[lang], local: direct(a) }))
        limits.choices = Math.max(limits.choices, size({ items }))
        for (const a of eligible) {
            assert.ok(a.q[lang])
            assert.equal(clear(a.q[lang], lang), a.id)
            const lines = said(a, lang)
            assert.ok(lines.length && lines.every(x => x.trim()))
            limits.lines = Math.max(limits.lines, lines.length)
            limits.excerpt = Math.max(limits.excerpt, size({ id: a.id, source: a.page, lines }))
        }
    }
}
console.log({ offeredHere, retainedHere, totals, limits, summaryBytes: size(totals) })
assert.ok(limits.choices <= 512 && limits.excerpt <= 1024 && limits.lines <= 6 && size(totals) <= 128)
