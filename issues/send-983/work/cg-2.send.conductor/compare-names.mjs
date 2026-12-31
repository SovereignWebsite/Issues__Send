// From an Issues checkout, run node compare-names.mjs /path/to/site
// Only the built local search is used. The two lists are joined by page.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const read = path => readFileSync(path, 'utf8')
const data = path => JSON.parse(read(new URL(path, import.meta.url)))
const fresh = data('../cl-4.send.conductor/questions.json')
const earlier = data('questions.json')
const visitors = data('../../../send-951/work/cl-2.send.conductor/questions/questions.json').questions
const names = earlier.filter(x => x.trial)
assert.deepEqual([fresh.length, earlier.length, names.length, visitors.length], [19, 19, 8, 30])
const pages = rows => rows.map(x => x.page).sort()
assert.equal(new Set(pages(fresh)).size, 19)
assert.deepEqual(pages(fresh), pages(earlier))

const www = resolve(process.argv[2] || '.', 'www')
const dir = read(resolve(www, 'ask/panel.htm')).match(/src="\/(r\/[0-9a-f]+\/assets\/ask\/)panel\.mjs"/)?.[1]
assert.ok(dir, 'Expected a built Ask Send panel')
const load = file => import(pathToFileURL(resolve(www, dir, file)).href)
const { find, clear } = await load('find.mjs')
const { PAGES } = await load('tools.mjs')
const { ANSWERS } = await load('answers.mjs')
assert.equal(ANSWERS.length, 23)
const languages = ['pt', 'en']
const outcome = (text, lang) => {
    assert.ok(text)
    return { hits: find(text, lang).map(h => h.page ?? h.answer), auto: clear(text, lang) }
}
function run(label) {
    const rows = {}
    for (const [name, list] of [['independent', fresh], ['earlier', earlier]]) {
        for (const lang of languages) {
            const key = name + '-' + lang
            rows[key] = list.map(x => {
                const { hits, auto } = outcome(x[lang], lang)
                return { page: x.page, position: hits.indexOf(x.page) + 1, hits, auto }
            })
            const count = predicate => rows[key].filter(predicate).length
            console.log(label, key, {
                first: count(x => x.position === 1), topThree: count(x => x.position > 0),
                empty: count(x => !x.hits.length), automatic: count(x => x.auto)
            })
        }
    }
    for (const lang of languages) {
        for (const a of ANSWERS) {
            const { hits, auto } = outcome(a.q[lang], lang)
            assert.equal(hits[0], a.id)
            assert.equal(auto, a.id)
        }
        rows['visitors-' + lang] = visitors.map(x => ({ id: x.id, ...outcome(x.question[lang], lang) }))
    }
    for (const question of ['O que é o Send?', 'Para quem foi feito o Send?']) {
        assert.equal(clear(question, 'pt'), null, question)
    }
    console.log(label, 'All 46 ready questions lead to their own automatic answer.')
    return rows
}
const before = run('Current')
const originals = new Map(names.map(x => [x.page, PAGES[x.page].pt]))
try {
    for (const { page, trial } of names) PAGES[page].pt = trial
    const after = run('Trial')
    for (const [key, rows] of Object.entries(before)) {
        if (key.endsWith('-en')) assert.deepEqual(after[key], rows)
        rows.forEach((row, i) => {
            const next = after[key][i]
            if (JSON.stringify(row) !== JSON.stringify(next)) console.log(key, row, '=>', next)
        })
    }
    for (const [i, row] of after['independent-pt'].entries()) {
        if (row.auto) console.log('Review automatic reply:', fresh[i].pt, row.auto)
    }
} finally {
    for (const [page, original] of originals) PAGES[page].pt = original
}
