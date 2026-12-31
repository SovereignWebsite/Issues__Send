#!/usr/bin/env node
/* cut-api.mjs: closes a version of an API: its manifest.json, and latest/ and releases.json beside it (Issues__Send #1067). A draft by cl-1.send.tools@dinis, after tools/release.mjs of cl-1.send.openrouter and tools/release.py of cl-1.send.dev. Apache 2.0.
 *
 *   node cut-api.mjs site/api v0.1.0                  a whole version, api/v0/v0.1/v0.1.0/
 *   node cut-api.mjs site/api core/zip v0.1.0         one part, api/core/zip/v0/v0.1/v0.1.0/. What it loads of other parts is written under "dependencies"
 *   node cut-api.mjs site/api [core/zip] v0.1.1 --begin              begins v0.1.1: a whole copy of the version before it, without its manifest
 *   node cut-api.mjs site/api [core/zip] v0.1.1 --tests-on v0.1.0    runs the tests of v0.1.1 on the code of v0.1.0. They have to be red there, or no test shows what was repaired.
 *                                                                    It runs the code of the repository, so with CI set it refuses, unless one adds --i-run-this-code
 *   ... [--published origin/dev]                      the branch from which people load. Else origin/dev, origin/main, or with neither the commits that are here
 *   ... [--base /api/]                                where the folder is served: / on a host that is only an API
 *
 * It needs check-api.mjs beside it. latest/ is made anew each time: of each part the newest version that is closed. A version that is on the published branch is closed for good: it is refused, and a change is the next version. Before that, cut it as often as you like, also after a commit on a branch of your own. Fetch before you cut: this clone knows the published branch as it was at the last fetch. */
import { createHash } from 'node:crypto'
import { spawnSync } from 'node:child_process'
import { readFileSync, readdirSync, writeFileSync, mkdirSync, rmSync, cpSync, mkdtempSync, existsSync, lstatSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { AREAS, VERSION, loads, publishedAt, isOut } from './check-api.mjs'

const sha = b => createHash('sha256').update(b).digest('hex'), json = x => JSON.stringify(x, null, 2) + '\n'
export const at = v => { const [a, b] = v.split('.'); return `${a}/${a}.${b}/${v}` }
const inside = (dir, r) => readdirSync(dir, { withFileTypes: true }).filter(e => e.isDirectory() && r.test(e.name)).map(e => e.name)
/** The whole versions, the newest first. */
export const versions = api => inside(api, /^v\d+$/).flatMap(a => inside(path.join(api, a), /^v\d+\.\d+$/).flatMap(b => inside(path.join(api, a, b), /^v\d+\.\d+\.\d+$/))).sort((x, y) => { const [a, b] = [x, y].map(v => v.slice(1).split('.').map(Number)); return b[0] - a[0] || b[1] - a[1] || b[2] - a[2] })
const files = (dir, all = false) => readdirSync(dir, { recursive: true, withFileTypes: true }).filter(e => { if (!e.isFile() && !e.isDirectory()) throw new Error(`${path.join(e.parentPath, e.name)} is a link, and a version may not have one`); return e.isFile() }).filter(e => all || e.name !== 'manifest.json').map(e => path.relative(dir, path.join(e.parentPath, e.name)).split(path.sep).join('/')).sort()

/** The parts of an API with many of them: ['core/zip', 'components/image/viewer']. */
export function parts(api) { const out = [], go = (dir, name) => { for (const e of readdirSync(dir, { withFileTypes: true })) if (e.isDirectory()) { if (/^v\d+$/.test(e.name)) { if (name.includes('/')) out.push(name); return } go(path.join(dir, e.name), `${name}/${e.name}`) } }; for (const a of AREAS) if (existsSync(path.join(api, a))) go(path.join(api, a), a); return out.sort() }
const closed = (home, also) => versions(home).filter(v => { if (v === also) return true; try { return JSON.parse(readFileSync(path.join(home, at(v), 'manifest.json'), 'utf8')).release === v } catch { return false } })          // a version that nobody has closed yet is in no list
const served = f => /\.m?js$/.test(f) && !/(^|\/)(tests?|vendor)\//.test(f) && !/\.test\./.test(f)

/** What latest/ and releases.json must be: { files: { path: text }, list }. It reads, and writes nothing. now: { part, v }, the one that is being closed. */
export function merged(api, base, now = {}) {
    const files_ = {}, list = {}, hand = (home, name, all) => { const n = all[0], dir = path.join(home, at(n)); for (const f of files(dir).filter(served)) { const t = readFileSync(path.join(dir, f), 'utf8'); if (/^\s*export\s+default\b|\bas\s+default\b/m.test(t)) throw new Error(`${name}${f} has a default export, and latest cannot hand that on. Give it a name`); files_[`${name}${f}`] = `/* ${name}${f}, the newest version: now ${n}. A page that touches a key takes the address of one version. */\nexport * from '${base}${name}${at(n)}/${f}'\n` } }
    const whole = closed(api, now.part ? null : now.v); if (whole.length) { hand(api, '', whole); Object.assign(list, { current: whole[0], releases: whole.map(v => ({ release: v, base: `${base}${at(v)}/` })) }) }
    for (const p of parts(api)) { const all = closed(path.join(api, p), now.part === p ? now.v : null); if (all.length) { hand(path.join(api, p), p + '/', all); (list.parts ??= {})[p] = { current: all[0], base: `${base}${p}/${at(all[0])}/`, releases: all } } }
    return { files: files_, list }
}

export function cut(api, v, { part = '', base = '/api/', published = null, date = new Date().toISOString().slice(0, 10) } = {}) {
    const home = path.join(api, part), dir = path.join(home, at(v)); if (!/^v\d+\.\d+\.\d+$/.test(v) || part && !parts(api).includes(part) || !existsSync(dir)) throw new Error(`there is no ${dir}`)
    if (/(^|\/)latest$/.test(path.resolve(api)) || lstatSync(path.join(api, 'latest'), { throwIfNoEntry: false })?.isSymbolicLink()) throw new Error('latest has to be a folder of this API, and no link')
    const branch = publishedAt(dir, published); if (files(dir, true).some(f => isOut(dir, f, branch))) throw new Error(`${part ? part + ' ' : ''}${v} is out (${branch === 'HEAD' ? 'it is committed, and no published branch is known here' : `on ${branch}`}), so it is closed. A change is the next version`)
    const entries = {}, dependencies = {}; for (const f of files(dir)) { const b = readFileSync(path.join(dir, f)); entries[f] = { bytes: b.length, sha256: sha(b) } }
    if (part) for (const f of files(dir).filter(served)) for (const a of loads(readFileSync(path.join(dir, f), 'utf8'))) {
        const full = a.startsWith('.') ? path.posix.join('/', part, at(v), path.posix.dirname(f), a) : a.startsWith(base) ? '/' + a.slice(base.length) : ''; if (!full || full.startsWith(`/${part}/${at(v)}/`)) continue
        const p = parts(api).filter(p => full.startsWith(`/${p}/`)).sort((x, y) => y.length - x.length)[0], w = /\/(v\d+\.\d+\.\d+)\//.exec(full)?.[1]; if (!p || !w || p === part) throw new Error(`${f} loads ${a}, which is no fixed version of another part`)
        if (!existsSync(path.join(api, p, at(w), 'manifest.json'))) throw new Error(`${f} loads ${p} ${w}, which is not closed. Close that one first`); if (dependencies[p] && dependencies[p] !== w) throw new Error(`${p} is loaded in two versions, ${dependencies[p]} and ${w}`); dependencies[p] = w
    }
    const all = merged(api, base, { part, v }), list = path.join(dir, 'manifest.json')          // latest is made in memory first: with a fault in a module nothing is written
    writeFileSync(list, json({ ...part && { name: part }, release: v, date, note: 'Never changed after it is published: a change is the next version.', ...part && { dependencies }, entries }))
    const latest = path.join(api, 'latest'); rmSync(latest, { recursive: true, force: true }); for (const [f, t] of Object.entries(all.files)) { mkdirSync(path.dirname(path.join(latest, f)), { recursive: true }); writeFileSync(path.join(latest, f), t) }
    writeFileSync(path.join(api, 'releases.json'), json(all.list)); return { files: Object.keys(entries).length, weight: Object.keys(entries).filter(served).reduce((n, f) => n + entries[f].bytes, 0), dependencies, manifest: sha(readFileSync(list)), newest: part ? all.list.parts[part].current : all.list.current }
}

const folder = (api, part, v) => { const dir = path.join(api, part, at(v)); if (!/^v\d+\.\d+\.\d+$/.test(v) || part && !parts(api).includes(part) || !existsSync(dir)) throw new Error(`there is no ${dir}`); return dir }

/** Begins the next version: a whole copy of the version before it, without its manifest. Gives the version that it was copied from. */
export function begin(api, v, { part = '' } = {}) {
    if (!/^v\d+\.\d+\.\d+$/.test(v) || part && !parts(api).includes(part)) throw new Error(`there is no ${path.join(api, part)}, or ${v} is no version`); const to = path.join(api, part, at(v)); if (existsSync(to)) throw new Error(`${to} is there already`)
    const n = x => x.slice(1).split('.').reduce((s, k) => s * 1e5 + +k, 0), from = closed(path.join(api, part)).find(x => n(x) < n(v)); if (!from) throw new Error(`there is no closed version before ${v}`)
    const dir = folder(api, part, from); for (const f of files(dir)) { mkdirSync(path.dirname(path.join(to, f)), { recursive: true }); cpSync(path.join(dir, f), path.join(to, f)) } return from
}

/** Runs the tests of v on the code of an older version, in a copy that is thrown away. { own, old }: did they pass on v, and on the older one. */
export function testsOn(api, v, old, { part = '', show = () => {} } = {}) {
    const now = folder(api, part, v), then = folder(api, part, old), isTest = f => /(^|\/)tests?\//.test(f) || /\.test\.m?js$/.test(f), run = f => /\.test\.m?js$/.test(f), list = files(now).filter(run); if (!list.length) throw new Error(`${v} has no test: a file with a name such as size.test.mjs`); files(then)
    const link = readdirSync(api, { recursive: true, withFileTypes: true }).find(e => !e.isFile() && !e.isDirectory()); if (link) throw new Error(`${path.join(link.parentPath, link.name)} is a link. With one in the API nothing is copied and nothing is run`)
    const env = { ...process.env }; delete env.NODE_TEST_CONTEXT; const go = dir => { const r = spawnSync(process.execPath, ['--test', ...list], { cwd: dir, env, encoding: 'utf8' }); show(r.stdout + r.stderr); return r.status === 0 }
    const own = go(now), copy = mkdtempSync(path.join(tmpdir(), 'cut-api-')); try {
        cpSync(api, path.join(copy, 'api'), { recursive: true }); const dir = path.join(copy, 'api', part, at(old)); for (const f of files(dir).filter(isTest)) rmSync(path.join(dir, f)); for (const f of files(now).filter(isTest)) { mkdirSync(path.dirname(path.join(dir, f)), { recursive: true }); cpSync(path.join(now, f), path.join(dir, f)) } return { own, old: go(dir) }
    } finally { rmSync(copy, { recursive: true, force: true }) }
}

if (process.argv[1] && path.resolve(process.argv[1]) === new URL(import.meta.url).pathname) {
    const args = process.argv.slice(2), take = n => { const i = args.indexOf(n); return i < 0 ? null : args.splice(i, 2)[1] ?? '' }, flag = n => { const i = args.indexOf(n); return i >= 0 && !!args.splice(i, 1) }
    if (flag('--version')) { console.log(`cut-api.mjs ${VERSION}`); process.exit(0) }
    const base = take('--base') ?? '/api/', published = take('--published'), on = take('--tests-on'), start = flag('--begin'), sure = flag('--i-run-this-code'), [api, x, y] = args, part = y ? x : '', v = y ?? x
    if (!api || !v || !/^\/([\w.-]+\/)*$/.test(base ?? '')) { console.error('node cut-api.mjs site/api [core/zip] v0.1.0 [--begin | --tests-on v0.0.9] [--published origin/dev] [--base /api/]'); process.exitCode = 2 } else try {
        if (start) { const from = begin(api, v, { part }); console.log(`${v} is begun, as a copy of ${from}. Now: a test that is red, the change, the README. Then --tests-on ${from}, and cut-api.mjs without a flag`); process.exit(0) }
        if (on !== null && process.env.CI && !sure) { console.error('--tests-on runs the code of this repository, and CI is set, so it does not start. If you know whose code it is: --i-run-this-code'); process.exit(2) }
        if (on !== null) { const r = testsOn(api, v, on, { part, show: t => console.log(t) }); console.log(`The tests of ${v}: ${r.own ? 'green' : 'RED'} on ${v}, ${r.old ? `GREEN on ${on} too, so no test shows what was repaired` : `red on ${on}, as they should be`}.`); process.exit(r.own && !r.old ? 0 : 1) }
        const r = cut(api, v, { part, base, published }); console.log(`${part ? part + ' ' : ''}${v}: ${r.files} files. Its modules weigh ${(r.weight / 1024).toFixed(1)} KB, for the README.${Object.entries(r.dependencies).map(([p, w]) => ` It loads ${p} ${w}.`).join('')} manifest.json ${r.manifest}. latest is ${r.newest}`) } catch (e) { console.error(e.message); process.exitCode = 1 }
}
