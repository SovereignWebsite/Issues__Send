/* run.mjs: plays one walk from its file of steps, steps/<id>.json, with walk.mjs (Issues__Send #1324). `node run.mjs send-a-password`. The form of the file is in steps/README.md.
 * It knows no words of Send and no address of an element: those stand in the files. It stops at the first step that does not hold, names the step and the words, and ends with 1. */
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { walk, lib, plan, photo, saved, shared, asPhoto, choose, find, PT } from './walk.mjs'

const id = process.argv[2], file = path.join(import.meta.dirname, 'steps', `${id}.json`), { steps, things = {}, doubts = [], ...about } = JSON.parse(readFileSync(file, 'utf8'))
/** In Portuguese (IN=pt) each word of a page comes from steps/pt/<id>.json, and the titles and texts too. A word that is not there stops the walk. The doubts are about the English words, and stay out. */
if (PT) {
    const pt = JSON.parse(readFileSync(path.join(import.meta.dirname, 'steps/pt', `${id}.json`), 'utf8')), T = t => /^\$\{[\w -]+\}$/.test(t) ? t : pt.words[t] ?? (() => { throw new Error(`steps/pt/${id}.json has no Portuguese for "${t}"`) })()
    const at = t => t === 'it' ? t : typeof t === 'string' ? t.replace(/(has-text\("|text=)([^")]+)/g, (_, a, w) => a + T(w)) : Object.fromEntries(Object.entries(t).map(([role, name]) => [role, T(name)]))
    const act = a => { const [[w, x]] = Object.entries(a); if (w === 'wait') return { wait: T(x) }; if (['click', 'popup', 'wait for', 'not there'].includes(w)) return { [w]: at(x) }; if (w === 'fill') return { fill: [x[0], pt.words[x[1]] ?? x[1]] }; if (['choose', 'save', 'share'].includes(w)) return { [w]: [at(x[0]), ...x.slice(1)] }; return a }
    for (const s of steps) { Object.assign(s, pt.steps[s.id]); if (s.part) s.part = pt.parts[s.part]; if (s.see) s.see = s.see.map(T); if (s.show) s.show = T(s.show); if (s.press) s.press = at(s.press); for (const k of ['setup', 'type', 'then', 'check']) if (s[k]) s[k] = s[k].map(act) }
    Object.assign(things, pt.things); doubts.length = 0; for (const k of ['title', 'needs', 'limits', 'also']) if (pt[k]) about[k] = pt[k]
}
const known = (what, o, names) => { for (const k of Object.keys(o)) if (!names.includes(k)) throw new Error(`${what} of ${id}.json has "${k}", which run.mjs does not know`) }
if (about.id !== id) throw new Error(`${file} is named ${about.id} inside`)
for (const s of steps) known(`step ${s.id}`, s, ['id', 'who', 'part', 'tab', 'title', 'text', 'fresh', 'go', 'setup', 'see', 'show', 'type', 'press', 'then', 'check', 'where', 'says', 'quiet'])

await walk({ also: [], ...about, steps: undefined }, async ({ person, step, outside, doubt, browser, api, google, still, BASE }) => {
    const people = {}, kept = { 'access-key': api.token }, dir = mkdtempSync(path.join(os.tmpdir(), 'walk-')); let popup
    /** The page of a person. fresh: a new browser. tab: another tab of the same browser, which stays open under its name. */
    const who = async (name, fresh, tab) => { const w = fresh || !people[name] ? people[name] = { ...await person(name), tabs: {} } : people[name]; return tab ? w.tabs[tab] ??= { name, page: await w.page.context().newPage() } : w }
    /** A thing by its name, made when it is first asked for. */
    async function thing(name) {
        if (name in kept) return kept[name]
        const t = things[name]; if (t === undefined) throw new Error(`there is no thing called "${name}"`); if (typeof t === 'string') return kept[name] = t
        known(`thing ${name}`, t, ['make', 'photo of', 'link to', 'address in'])
        if (t.make) return kept[name] = await { pdf: plan, photo }[t.make](browser)
        if (t['photo of']) return kept[name] = await asPhoto(browser, one(await thing(t['photo of'])))
        if (t['address in']) { const a = (await thing(t['address in'])).match(/https:\/\/send\.sgit\.ai\/\S+/)?.[0]; if (!a) throw new Error('there is no address of Send in it'); return kept[name] = a }
        const f = await thing(t['link to']), locked = await lib.lockFile({ bytes: new Uint8Array(f.buffer), filename: f.name }), { transferId } = await new lib.SendTransfers({ endpoint: api.base, accessToken: api.token }).store({ payload: locked.payload, fileSizeBytes: f.buffer.length })
        return kept[name] = `${transferId}/${locked.keyString}`
    }
    const one = t => t.files ? t.files[0] : t, text = async t => { let out = t; for (const [all, n] of t.matchAll(/\$\{([\w -]+)\}/g)) out = out.replace(all, await thing(n)); return out }
    const go = async (p, x) => { const t = await text(x); return p.goto(t.startsWith('https://') ? t : BASE + t) }, clip = async p => { await p.waitForTimeout(400); return p.evaluate(() => navigator.clipboard.readText()) }
    const at = find, hidden = (p, t) => typeof t === 'string' ? p.locator(t).first() : find(p, t)
    /** One thing that a person does, or that we look at. p: the page. target: what the step presses, if it has one. */
    async function act(p, a, target) {
        const [[what, x]] = Object.entries(a), on = async t => t === 'it' ? target : at(p, t)
        switch (what) {
            case 'go': return go(p, x)
            case 'fill': return p.fill(x[0], await text(x[1]))
            case 'click': return (await on(x)).click()
            case 'choose': return choose(one(await thing(x[1])))(p, await on(x[0]))
            case 'put': return p.setInputFiles(x[0], await Promise.all(x.slice(1).map(async n => one(await thing(n)))))          // more than one file at once
            case 'save': { const f = await saved(p, async () => (await on(x[0])).click()); kept[x[1]] = f; if (x[2] && !new RegExp(x[2]).test(f.name)) throw new Error(`it was saved as ${f.name}`); return }
            case 'share': { const s = await shared(p, async () => (await on(x[0])).click()); kept[x[1]] = s; kept[`${x[1]} text`] = s.text; if (s.files.length !== 1) throw new Error('no picture was handed to the phone'); if (x[2] && !s.text.includes(x[2])) throw new Error(`the message that goes with it does not have ${x[2]}`); return }
            case 'take': { await p.waitForFunction(s => document.querySelector(s)?.value, x[0]); kept[x[1]] = await p.inputValue(x[0]); return }
            case 'wait': return p.waitForFunction(t => walkText().replace(/\s+/g, ' ').includes(t), await text(x)).catch(() => { throw new Error(`these words did not come: "${x}"`) })
            case 'still': return still(p)          // until the page is at rest: what it keeps is kept
            case 'wait for': return (await hidden(p, x)).waitFor()
            case 'same': { const [m, n] = [one(await thing(x[0])), one(await thing(x[1]))]; if (m.name !== n.name && !x[2] || !m.buffer.equals(n.buffer)) throw new Error('what came out is not what went in'); return }
            case 'copied': { if (await clip(p) !== await text(x)) throw new Error('what was copied is not what it should be'); return }
            case 'key': {          // the number of the key, as /keys/ shows it under "About this key". The first time it is remembered, and after that it has to be the same. The page stays on /keys/
                await p.goto(BASE + '/keys/'); await p.waitForSelector('#save-card'); const k = await p.evaluate(() => document.querySelector('main').textContent.match(/sha256:[0-9a-f]{16}/)?.[0]); if (!k) throw new Error('/keys/ shows no number of a key')
                if (kept[x] && kept[x] !== k) throw new Error('the key is not the same as before'); kept[x] = k; return }
            case 'keep copied': { const t = await clip(p); if (!t.includes(x[1])) throw new Error(`what was copied does not have "${x[1]}"`); kept[x[0]] = t; return }
            case 'one of': { const m = one(await thing(x[0])), all = await Promise.all(x.slice(1).map(async n => one(await thing(n)))); if (!all.some(n => n.buffer.equals(m.buffer))) throw new Error('what came out is not what went in'); return }
            case 'not there': if (await p.locator(x).locator('visible=true').count()) throw new Error(`${x} is still there`); return
            case 'popup': { const t = await on(x); [popup] = await Promise.all([p.waitForEvent('popup'), t.click()]); return }
            case 'google says yes': return popup.click('#yes')
            case 'google has it in the bin': { const f = [...google.files.values()]; if (!f.length || f.some(f => !f.trashed || f.permissions.some(p => p.type === 'anyone'))) throw new Error('the file is still shared, or not in the bin'); return }
            case 'agent': {          // the program of Send for agents, as our page tells an agent to run it. '<name' gives it a thing as a file, '>name' is a picture that it makes
                let out; const args = []; for (const a of x) { const f = path.join(dir, a.slice(1)); if (a[0] === '<') { const t = await thing(a.slice(1)); writeFileSync(f, typeof t === 'string' ? t : one(t).buffer); args.push(f) } else if (a[0] === '>') { out = a.slice(1); args.push(f) } else args.push(a) }
                const said = execFileSync(process.execPath, ['send.mjs', ...args], { cwd: path.join(process.env.SEND, 'website/static/test-agents'), encoding: 'utf8', env: { PATH: process.env.PATH, HOME: dir } })
                kept['agent said'] = said.replaceAll(dir + '/', '').replace(/sha256:[0-9a-f]+/g, 'sha256:…'); kept['agent line'] = kept['agent said'].split('\n')[0]; if (out) kept[out] = { name: `${out}.png`, mimeType: 'image/png', buffer: readFileSync(path.join(dir, out)) }; return }
            case 'agent says': if (!kept['agent said'].includes(await text(x))) throw new Error(`the program for agents does not say "${x}"`); return
            // facts that a doubt rests on ("has", "has not", "below")
            case 'count': kept[x[1]] = await p.locator(x[0]).count() ? 'yes' : ''; return
            case 'contrast': kept[x[1]] = await p.evaluate(s => { const e = document.querySelector(s); let b = e; while (getComputedStyle(b).backgroundColor === 'rgba(0, 0, 0, 0)') b = b.parentElement; const l = c => { const [r, g, u] = c.match(/\d+/g).map(v => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4 }); return .2126 * r + .7152 * g + .0722 * u }, [m, n] = [l(getComputedStyle(e).color), l(getComputedStyle(b).backgroundColor)].sort((p, q) => q - p); return (m + .05) / (n + .05) }, x[0]); return
            case 'nothing kept': { const left = await p.evaluate(async () => [...Object.keys(localStorage), ...Object.keys(sessionStorage), ...(await indexedDB.databases()).map(d => d.name)]); if (left.length) throw new Error(`this browser still keeps: ${left.join(', ')}`); return }
            default: throw new Error(`run.mjs does not know "${what}"`)
        }
    }
    const all = async (p, list = [], target) => { for (const a of list) await act(p, a, target) }
    try { for (const s of steps) {
        const before = e => { throw new Error(`before "${s.title ?? s.id}": ${e.message}`) }
        if (s.where) { await all(null, s.setup).catch(before); outside(s.who, { id: s.id, title: s.title, text: s.text, where: s.where, says: s.says && await text(s.says), part: s.part }); continue }
        const w = await who(s.who, s.fresh, s.tab), p = w.page; try { if (s.go) await go(p, s.go); await all(p, s.setup) } catch (e) { before(e) }
        if (s.quiet) continue          // something that has to be there, and is no step of this walk
        const press = s.press && typeof s.press !== 'string' ? Object.entries(s.press)[0] : undefined, look = doubts.flatMap(d => d.unseen ?? []).filter(([n]) => n === s.id).map(([, t]) => t)
        await step(w, { id: s.id, part: s.part, title: s.title, text: s.text, see: await Promise.all((s.see ?? []).map(text)), show: s.show && await text(s.show), look, ...press ? { press } : {}, ...typeof s.press === 'string' ? { at: s.press } : {},
            ...s.type ? { before: q => all(q, s.type) } : {}, ...s.press || s.then || s.check ? { then: async (q, t) => { if (s.then) await all(q, s.then, t); else if (t) await t.click(); await all(q, s.check, t) } } : {} })
    }
    } finally { rmSync(dir, { recursive: true, force: true }) }
    for (const { has, 'has not': hasNot, below, ...d } of doubts) doubt({ ...d, ...has || hasNot || below ? { measured: has ? !!kept[has] : hasNot ? !kept[hasNot] : kept[below[0]] < below[1] } : {} })
})
