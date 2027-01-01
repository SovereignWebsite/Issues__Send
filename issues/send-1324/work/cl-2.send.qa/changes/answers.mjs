/* answers.mjs: what a version changed, beside what its pull requests said (Issues__Send #1324). By cl-2.send.qa@dinis.
 * node answers.mjs <data of the version before> <data of the new one> <changes file>...
 * The two folders are what the walks write (DATA, see ../../cl-2.send.crm/README.md). The form of a changes file is in README.md here.
 * It ends with 1 when a walk of the short list is broken or missing, with 2 when there is nothing to compare or a changes file is not in the form, with 3 when a person has to look, with 0 when everything was expected and is there.
 * --same: two runs of one version, to see what differs by chance. Without it, two runs of one version are nothing to compare. */
import { readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
const SHORT = ['file-in-a-picture', 'send-a-password', 'open-what-you-got', 'keep-your-persona', 'take-it-and-delete-it']
const KEYS = { top: ['schema', 'pull_request', 'issue', 'for', 'by', 'says', 'changes', 'by_hand'], change: ['walk', 'step', 'gone', 'new', 'moves', 'address', 'press', 'step_is', 'why'], hand: ['page', 'says', 'why'] }
const same = process.argv.includes('--same'), [before, after, ...said] = process.argv.slice(2).filter(a => a !== '--same'), bad = [], show = l => console.log(l)
if (!before || !after) { console.error('node answers.mjs [--same] <data before> <data after> <changes file>...'); process.exit(2) }
const read = d => new Map(readdirSync(d).filter(f => f.endsWith('.json')).map(f => JSON.parse(readFileSync(path.join(d, f), 'utf8'))).filter(w => w.steps).map(w => [w.workflow, w]))
const A = read(before), B = read(after), expected = new Map(), hand = []
/** A run of nothing is never good (found by cl-2.send.dev-ops). */
const nothing = t => { console.error(`Nothing to compare: ${t}`); process.exit(2) }, builds = m => [...new Set([...m.values()].map(w => `${w.version} ${w.commit}${w.changed ? ' with changes' : ''}`))].sort().join(', ')
if (!A.size) nothing(`there is no walk in ${before}`); if (!B.size) nothing(`there is no walk in ${after}`); if (![...A.keys()].some(id => B.has(id))) nothing('no walk is in both folders')
if (!same && builds(A) === builds(B)) nothing(`both folders are of ${builds(A)}. Two runs of one version on purpose: --same`)
show(`From ${builds(A)}\nto ${builds(B)}`)
const key = (...p) => JSON.stringify(p), isText = t => typeof t === 'string' && t.trim().length > 0
/** Each thing that changed gets a key: walk, step, what, and the line where it is words. Twice the same line counts twice. */
const put = (map, k, v) => map.set(k, [...map.get(k) ?? [], v])
for (const f of said) {
    let c; try { c = JSON.parse(readFileSync(f, 'utf8')) } catch (e) { bad.push(`${f}: ${e.message}`); continue }
    const no = t => bad.push(`${f}: ${t}`), only = (o, names, where) => { for (const k of Object.keys(o)) if (!names.includes(k)) no(`${where} has "${k}", which the form does not know`) }
    only(c, KEYS.top, 'the file'); if (c.schema !== 'send.changes/1') no('"schema" is not "send.changes/1"')
    for (const k of ['pull_request', 'issue']) if (!Number.isInteger(c[k])) no(`"${k}" is not a number`)
    for (const k of ['for', 'by', 'says']) if (!isText(c[k])) no(`"${k}" is missing`)
    for (const k of ['changes', 'by_hand']) if (!Array.isArray(c[k])) no(`"${k}" is not a list. Nothing to say there: []`)
    const from = `#${c.pull_request}`
    for (const x of Array.isArray(c.changes) ? c.changes : []) {
        only(x, KEYS.change, `a change of ${x.walk}`); if (!isText(x.why)) no(`the change of ${x.walk}, ${x.step} has no "why"`)
        if (!A.has(x.walk) && !B.has(x.walk)) { no(`there is no walk "${x.walk}"`); continue }
        if (![A, B].some(m => m.get(x.walk)?.steps.some(s => s.id === x.step))) { no(`${x.walk} has no step "${x.step}"`); continue }
        if (x.step_is !== undefined && !['new', 'gone', 'moved'].includes(x.step_is)) no(`"step_is" is "new", "gone" or "moved"`)
        for (const k of ['address', 'press']) if (x[k] !== undefined && !isText(x[k])) no(`"${k}" is the new one, as text`)
        if (x.moves !== undefined && !['down', 'up'].includes(x.moves)) no(`"moves" is "down" or "up"`)
        const all = [...(x.gone ?? []).map(l => ['gone', l]), ...(x.new ?? []).map(l => ['new', l]), ...x.moves ? [['moves', x.moves]] : [], ...x.address ? [['address', x.address]] : [], ...x.press ? [['press', x.press]] : [], ...x.step_is ? [['step', x.step_is]] : []]
        if (!all.length) no(`the change of ${x.walk}, ${x.step} says nothing: give "gone", "new", "moves", "address", "press" or "step_is"`)
        for (const [what, l] of all) put(expected, key(x.walk, x.step, what, l), from)
    }
    for (const x of Array.isArray(c.by_hand) ? c.by_hand : []) { only(x, KEYS.hand, 'a line of "by_hand"'); if (!isText(x.page) || !isText(x.says)) no('a line of "by_hand" needs "page" and "says"'); hand.push(`${from} ${x.page}: ${x.says}`) }
}
if (bad.length) { for (const l of bad) console.error(l); process.exit(2) }

const less = (a, b) => { const n = new Map(); for (const l of b) n.set(l, (n.get(l) ?? 0) + 1); return a.filter(l => { const k = n.get(l) ?? 0; if (k) n.set(l, k - 1); return !k }) }
const found = [], broken = []
for (const id of SHORT) if (!B.has(id)) broken.push(`${id}: it was not walked`)
for (const [id, b] of B) if (b.state !== 'works') (SHORT.includes(id) ? broken : found).push(SHORT.includes(id) ? `${id}: ${b.fault ?? b.state}` : [id, '', 'broken', b.fault ?? b.state])
for (const id of A.keys()) if (!B.has(id) && !SHORT.includes(id)) found.push([id, '', 'broken', 'it was not walked'])
for (const [id, b] of B) {
    const a = A.get(id); if (!a || b.state !== 'works') continue          // a new walk has nothing beside it; a broken one is named above
    for (const t of less(b.stopped ?? [], a.stopped ?? [])) found.unshift([id, '', 'outside', t])          // no changes file can say that this is expected
    for (const t of less(b.errors ?? [], a.errors ?? [])) found.push([id, '', 'error', t])
    const both = (m, n) => m.steps.map(s => s.id).filter(i => n.steps.some(s => s.id === i)), order = [both(a, b), both(b, a)], at = order[1].find((i, k) => i !== order[0][k]); if (at) found.push([id, at, 'step', 'moved'])
    for (const x of a.steps) {
        const y = b.steps.find(s => s.id === x.id); if (!y) { found.push([id, x.id, 'step', 'gone']); continue }
        if (!x.words !== !y.words) found.push([id, x.id, 'none', `no words were written in the ${x.words ? 'new' : 'old'} data`])
        else { for (const l of less(x.words ?? [], y.words ?? [])) found.push([id, x.id, 'gone', l]); for (const l of less(y.words ?? [], x.words ?? [])) found.push([id, x.id, 'new', l]) }
        if (x.page !== y.page) found.push([id, x.id, 'address', y.page ?? 'none'])
        if (x.press?.words !== y.press?.words) found.push([id, x.id, 'press', y.press?.words ?? 'nothing'])
        const far = (y.press?.scrolled ?? 0) - (x.press?.scrolled ?? 0); if (Math.abs(far) > 40) found.push([id, x.id, 'moves', far > 0 ? 'down' : 'up'])
    }
    for (const y of b.steps) if (!a.steps.some(s => s.id === y.id)) found.push([id, y.id, 'step', 'new'])
}
const there = [], surprise = [], line = ([w, s, what, l]) => `${w}${s ? `, ${s}` : ''}: ${{ gone: 'gone', new: 'new', moves: 'what one presses moved', step: 'the step is', broken: 'BROKEN', address: 'the address is now', press: 'what one presses is now', outside: 'A REQUEST TO THE OUTSIDE that was not there before:', error: 'an error in the page that was not there before:', none: '' }[what]} ${['gone', 'new', 'press'].includes(what) ? `"${l}"` : l}`
for (const f of found) { const k = key(...f), e = expected.get(k); if (e?.length) { there.push(`${line(f)} (${e.shift()})`) } else surprise.push(line(f)) }
const missing = [...expected].flatMap(([k, from]) => from.map(n => `${line(JSON.parse(k))} (${n})`))
const part = (title, list) => { show(`\n## ${title}: ${list.length}`); for (const l of list) show(`- ${l}`) }
part('On the short list and broken', broken); part('There and not expected', surprise); part('Expected and missing', missing); part('Expected and there', there); part('To look at by hand', hand)
show('\nThis says what is different ON THE WAY OF THE WALKS. Zero lines do not say that nothing changed: pages.mjs names the pages and programs that can be different, and a person looks at those.')
process.exitCode = broken.length ? 1 : surprise.length || missing.length || hand.length ? 3 : 0
