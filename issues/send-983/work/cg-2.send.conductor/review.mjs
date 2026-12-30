// Usage: node review.mjs /path/to/built-site-repo [path/to/earlier/questions.json]
// Reads the same built local search as tests/test_ask.mjs. No browser or model.
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
const read = p => readFileSync(p, 'utf8')
const www = resolve(process.argv[2] || '.', 'www')
const panel = read(resolve(www, 'ask/panel.htm'))
const dir = panel.match(/src="\/(r\/[0-9a-f]+\/assets\/ask\/)panel\.mjs"/)?.[1]
if (!dir) throw Error('Expected a built copy of the site with Ask Send')
const take = file => import(pathToFileURL(resolve(www, dir, file)).href)
const { find, clear } = await take('find.mjs')
const { PAGES } = await take('tools.mjs')
const { ANSWERS } = await take('answers.mjs')
const questions = JSON.parse(read(new URL('questions.json', import.meta.url)))
const prior = process.argv[3] ? JSON.parse(read(process.argv[3])).questions : []
function outcome(q, lang) {
    const rank = find(q, lang).map(x => x.page || x.answer)
    return { rank, automatic: clear(q, lang) }
}
function review(lang, trial) {
    const rows = questions.map(({ page, [lang]: q }, i) => {
        const { rank, automatic } = outcome(q, lang)
        return { n: i+1, name: PAGES[page][lang], q, position: rank.indexOf(page)+1, rank: rank.join(' '), automatic }
    })
    const ready = ANSWERS.filter(a => find(a.q[lang], lang)[0]?.answer === a.id).length
    console.log(lang, trial ? 'proposed names' : 'as built', {
        first: rows.filter(r => r.position === 1).length,
        topThree: rows.filter(r => r.position).length,
        empty: rows.filter(r => !r.rank).length,
        automatic: rows.filter(r => r.automatic).length,
        readyFirst: ready
    })
    for (const r of rows) console.log(r.n, r.name, '|', r.q, '|', r.rank || '-', '|', r.automatic || '-')
}
const earlier = () => prior.map(x => outcome(x.question.pt, 'pt'))
const before = earlier()
review('pt', false)
review('en', false)
const saved = new Map()
try {
    for (const { page, trial } of questions) if (trial) {
        saved.set(page, PAGES[page].pt)
        PAGES[page].pt = trial
    }
    review('pt', true)
    earlier().forEach((after, i) => {
        if (JSON.stringify(before[i]) !== JSON.stringify(after)) console.log('Earlier set changed', prior[i].id, before[i], after)
    })
} finally {
    for (const [page, name] of saved) PAGES[page].pt = name
}
