// Run from an Issues checkout. Give two local site roots, each containing www.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const read = file => readFileSync(file, 'utf8')
const data = file => JSON.parse(read(new URL(file, import.meta.url)))
async function local(root) {
    const www = resolve(root, 'www')
    const panel = read(resolve(www, 'ask/panel.htm'))
    const dir = panel.match(/src="\/(r\/[0-9a-f]+\/assets\/ask\/)panel\.mjs"/)?.[1]
    assert.ok(dir, 'Expected a built Ask Send panel in ' + root)
    const load = file => import(pathToFileURL(resolve(www, dir, file)).href)
    const { find, clear } = await load('find.mjs')
    const { ANSWERS } = await load('answers.mjs')
    return { find, clear, ANSWERS }
}

const [from, to] = process.argv.slice(2)
assert.ok(from && to, 'node compare-answers.mjs BEFORE_SITE AFTER_SITE')
const before = await local(from), after = await local(to)
assert.deepEqual(after.ANSWERS, before.ANSWERS)
const visitors = data('../../../send-951/work/cl-2.send.conductor/questions/questions.json').questions
const pages = data('questions.json')
assert.deepEqual([before.ANSWERS.length, visitors.length, pages.length], [23, 30, 19])

function compare(name, rows, textOf, expected) {
    let cases = 0, changed = 0, automatic = 0
    for (const row of rows) for (const lang of ['pt', 'en']) {
        const text = textOf(row)[lang]
        assert.ok(text)
        assert.deepEqual(after.find(text, lang), before.find(text, lang), text)
        const prior = before.clear(text, lang), next = after.clear(text, lang)
        assert.equal(next, expected(row, lang, prior), text)
        if (prior !== next) {
            console.log(text, prior, '->', next)
            changed++
        }
        if (next) automatic++
        cases++
    }
    console.log(name, { cases, automatic, changed })
}
compare('Ready', before.ANSWERS, a => a.q, a => a.id)
compare('Visitors', visitors, x => x.question, (_, __, prior) => prior)
compare('Reading pages', pages, x => x, (row, lang, prior) => {
    if (row.page !== '/for/' || lang !== 'pt') return prior
    assert.equal(prior, 'why-google', 'Expected the starting revision to reproduce #987')
    return null
})
