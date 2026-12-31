#!/usr/bin/env node
/* check-api.mjs: says what in a repository does not follow the guide for APIs and modules (Issues__Send #1067). A draft by cl-1.send.tools@dinis. Apache 2.0.
 *
 *   node check-api.mjs [folder of the repository] [--live https://api.example.org --root site] [--published origin/dev] [--json]
 *
 * It looks for folders with the name of a version, v0.1.0, and reads. It changes nothing, and without --live it asks nothing of any address.
 * FAULT: against the guide, and the program ends with 1. NOT CLOSED: a version that is still being made, which is no fault. LOOK: a person has to look. NOT KNOWN: it could not be checked here, which is not the same as good.
 * With many parts, api/core/zip/v0/v0.1/v0.1.0/, it also looks at who loads whom: an area only what stands before it, never in a circle, each part named in the manifest with its version.
 * A version is out from its first commit on the published branch: --published, or else origin/dev, origin/main, and with neither of them the commits that are here. What you commit on a branch of your own is not out.
 * An API at an older layout, /v0.1.5/ or /api/v0.5.0/, stays where it is: that is said once and is no fault. A NEW API at one is a fault. */
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { readFileSync, readdirSync, existsSync, lstatSync } from 'node:fs'
import path from 'node:path'

export const VERSION = 'v0.2.1'          // of this program and of cut-api.mjs, which go together
export const SINCE = '2026-12-31T12:54:45Z'          // the word of Dinis on the layout
/** The areas of an API with many parts, and their order: a part loads from its own area and from those before it (Dinis, 31 December 2026, 13:20 UTC; the pattern of SGraph-AI__Tools). */
export const AREAS = ['core', 'components', 'tools', 'sites']
const FULL = /^v(\d+)\.(\d+)\.(\d+)$/, SKIP = new Set(['node_modules', '.git', '_site', '__pycache__']), CODE = /\.(mjs|js)$/, LISTS = ['manifest.json', 'files.json']
const sha = b => createHash('sha256').update(b).digest('hex'), numbers = v => FULL.exec(v).slice(1).map(Number), order = (a, b) => { const [x, y] = [numbers(a), numbers(b)]; return x[0] - y[0] || x[1] - y[1] || x[2] - y[2] }

/** Every file under a folder, as paths from it. A link is never followed and never read: it goes into `links`, if somebody asks for them. */
function walk(dir, base = dir, out = [], links = null) { for (const e of readdirSync(dir, { withFileTypes: true })) if (!SKIP.has(e.name)) { const p = path.join(dir, e.name); if (e.isDirectory()) walk(p, base, out, links); else if (e.isFile()) out.push(path.relative(base, p)); else links?.push(path.relative(base, p)) } return out }
const is = (p, what) => { try { return lstatSync(p)[what]() } catch { return false } }          // of the thing itself, and not of what a link leads to
/** Every folder with the name of a whole version. One inside another is a part of it, and not a version. */
function versionFolders(dir, base = dir, out = []) { for (const e of readdirSync(dir, { withFileTypes: true })) if (e.isDirectory() && !SKIP.has(e.name)) { const p = path.join(dir, e.name); if (FULL.test(e.name)) out.push(path.relative(base, p)); else versionFolders(p, base, out) } return out }

/** The layout of one version folder: { kind, home, name }. home: where the versions of the same thing stand.
 *  'whole' api/v0/v0.1/v0.1.0. 'part' api/<area>/[<family>/]<name>/v0/v0.1/v0.1.0, with { area, base }, and its name from the area on. 'chain': a whole area with one row of versions.
 *  'middle' api/v0/v0.1/<name>/v0.1.0, which Dinis did not want. 'named' <name>/v0/v0.1/v0.1.0 with no area. 'older' v0.1.0 alone. 'broken': the three do not fit. */
export function layout(folder) {
    const p = folder.split('/'), v = p.at(-1), [a, b] = numbers(v), one = `v${a}`, two = `v${a}.${b}`, up = p.at(-2), high = p.at(-3), at = n => p.slice(0, n).join('/')
    if (up === two && high === one) {
        const before = p.slice(0, -3), k = before.findLastIndex(x => AREAS.includes(x)); if (k >= 0) return { kind: k === before.length - 1 ? 'chain' : 'part', home: at(-3), name: before.slice(k).join('/'), area: before[k], base: before.slice(0, k).join('/') }
        const last = before.at(-1); return last === undefined || /^(api|site|www|website|releases|public|docs)$/.test(last) ? { kind: 'whole', home: at(-3), name: at(-3) || '.' } : { kind: 'named', home: at(-3), name: last }
    }
    if (high === two && p.at(-4) === one) return { kind: 'middle', home: at(-1), name: up }
    if (/^v\d+(\.\d+)?$/.test(up ?? '')) return { kind: 'broken', home: at(-1), name: folder }
    return { kind: 'older', home: at(-1), name: at(-1) || '.' }
}
/** The published branch, as this clone knows it: the one that is given, origin/dev or origin/main, or HEAD when there is none of them. null: no git here, or no commit. */
export function publishedAt(dir, given = null) {
    if (given && !/^\w[\w./-]*$/.test(given)) throw new Error('--published takes the name of a branch, such as origin/dev')
    const there = r => { try { execFileSync('git', ['-C', dir, 'rev-parse', '--verify', '--quiet', `${r}^{commit}`], { stdio: 'ignore' }); return true } catch { return false } }
    if (given) { if (!there(given)) throw new Error(`there is no branch ${given} here`); return given } return ['origin/dev', 'origin/main', 'HEAD'].find(there) ?? null
}
/** Is this file on the published branch? */
export const isOut = (dir, file, branch) => { if (!branch) return false; try { execFileSync('git', ['-C', dir, 'cat-file', '-e', `${branch}:./${file}`], { stdio: 'ignore' }); return true } catch { return false } }

/** The hashes that a manifest names, in each of the three forms that are in use: { file: sha256 }. null: a form that is not known. */
export function named(list) {
    if (list?.entries && !Array.isArray(list.entries)) return Object.fromEntries(Object.entries(list.entries).map(([f, e]) => [f, e?.sha256]))
    if (Array.isArray(list?.files)) return Object.fromEntries(list.files.map(e => [e?.path, e?.sha256]))
    return list?.sha256 && typeof list.sha256 === 'object' ? { ...list.sha256 } : null
}
/** What a module loads: the addresses in import and export ... from, import() and new URL(..., import.meta.url). Comments are left out first; it reads text and does not run it, so an address that is put together from parts is not found. */
export function loads(code) {
    const text = code.replace(/\/\*[^]*?\*\//g, '').replace(/(^|\s)\/\/[^\n]*/g, '$1'), out = []
    for (const r of [/(?:^|[;}\n])\s*(?:import|export)\b[^'"`;()<>]*?\bfrom\s*['"]([^'"\s<>]+)['"]/g, /(?:^|[;}\n])\s*import\s*['"]([^'"\s<>]+)['"]/g, /\bimport\s*\(\s*['"`]([^'"`\s<>]+)['"`]/g, /\bnew URL\(\s*['"`]([^'"`\s<>]+)['"`]\s*,\s*import\.meta\.url/g]) for (const m of text.matchAll(r)) out.push(m[1])
    return [...new Set(out)]
}

export function check(root, { since = SINCE, published = null } = {}) {
    root = path.resolve(root); const said = [], say = (kind, where, what) => said.push({ kind, where, what }), git = (...a) => execFileSync('git', ['-C', root, ...a], { stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 28 }).toString().trim()
    let history = null; try { git('rev-parse', 'HEAD'); history = git('rev-parse', '--is-shallow-repository') === 'true' ? 'cut' : 'whole' } catch { /* no git here, or no commit */ }
    const branch = publishedAt(root, published)
    if (history !== 'whole') say('NOT KNOWN', '.', history ? 'the history of git is cut short here, so nobody can say if a version has changed. In CI: fetch the whole history (fetch-depth: 0)' : 'no history of git here, so nobody can say if a version has changed')
    const folders = versionFolders(root), groups = new Map(), older = new Set()
    if (!folders.length) say('NOT KNOWN', '.', 'no folder with the name of a version, such as v0.1.0, so nothing was checked')
    // the version folder that an address leads to: from the module that loads it, or from the root of the site, wherever that is in the repository
    const leads = (folder, f, a) => { if (a.startsWith('.')) { const full = path.posix.join(folder, path.posix.dirname(f), a); const d = folders.find(d => full.startsWith(d + '/')); return d && { d, file: full.slice(d.length + 1) } }
        let best = null; for (const d of folders) for (let q = d.split('/'); q.length > 3; q.shift()) if (a.startsWith(`/${q.join('/')}/`) && (!best || q.length > best.n)) best = { d, n: q.length, file: a.slice(q.join('/').length + 2) }; return best }
    // a version that is still being made has no manifest of its own: it is not the newest one for latest and for the others
    const listOf = d => LISTS.find(f => is(path.join(root, d, f), 'isFile')), ownList = d => { try { const m = JSON.parse(readFileSync(path.join(root, d, listOf(d)), 'utf8')), v = m.release ?? m.version; return !FULL.test(v ?? '') || v === path.basename(d) } catch { return !!listOf(d) } }
    const newestOf = home => { const all = folders.filter(d => layout(d).home === home), closed = all.filter(ownList); return (closed.length ? closed : all).map(d => path.basename(d)).sort(order).at(-1) }, edges = new Map()
    for (const folder of folders) {
        const l = layout(folder), v = path.basename(folder), dir = path.join(root, folder), links = [], files = walk(dir, dir, [], links), list = LISTS.find(f => files.includes(f)); if (l.kind !== 'broken') groups.set(l.home, [...groups.get(l.home) ?? [], v])
        // when it first came into the history: the first commit that has its list, or else any file of it
        let first = null, born = null; const added = (at, p) => git('log', at, '--diff-filter=A', '--reverse', '--format=%H %cI', '--', p).split('\n')[0].split(' ')
        const out = files.some(f => isOut(dir, f, branch)) || !files.length; if (history === 'whole') { born = added('HEAD', folder)[1] ?? null; if (out) first = (list && added(branch, `${folder}/${list}`)[0]) || added(branch, folder)[0] || null }
        if (l.kind === 'broken') say('FAULT', folder, 'the folders do not fit each other: v0, then v0.1, then v0.1.0')
        if (l.kind === 'older') older.add(l.home)

        for (const f of links) say('FAULT', `${folder}/${f}`, 'a link: not allowed in a version. It was not read')

        // the list and its hashes
        const old = born && Date.parse(born) <= Date.parse(since), fresh = history === 'whole' ? 'FAULT' : 'NOT KNOWN', tail = history === 'whole' ? '' : ' (if this is new: the history does not say)'; let raw = null
        // on no published branch: it is still being made
        const open = !out && branch !== null; if (!list && open) say('NOT CLOSED', folder, 'it is still being made: it has no manifest.json yet, and latest does not know it. When it is right: cut-api.mjs')
        else if (!list) say(l.kind === 'older' || old ? 'LOOK' : fresh, folder, `no manifest.json with the SHA-256 of each file${tail}`)
        else {
            let m = null; try { m = named(raw = JSON.parse(readFileSync(path.join(dir, list), 'utf8'))) } catch { /* said below */ }
            if (!m) say('FAULT', `${folder}/${list}`, 'it does not read as a list of hashes')
            else {
                const rv = raw.release ?? raw.version, wrong = FULL.test(rv ?? '') && rv !== v, have = files.filter(f => f !== list), stale = wrong || have.some(f => !Object.hasOwn(m, f) || sha(readFileSync(path.join(dir, f))) !== m[f]) || Object.keys(m).some(f => !have.includes(f))
                if (open && stale) say('NOT CLOSED', folder, wrong ? `its ${list} is the one of ${rv}. When it is right: cut-api.mjs, which makes a new one` : `it changed after its ${list} was made. Run cut-api.mjs again`)
                else { if (wrong) say('FAULT', `${folder}/${list}`, `it is the list of ${rv}`); for (const f of have) if (!Object.hasOwn(m, f)) say('FAULT', `${folder}/${f}`, `it is not in ${list}`); else if (sha(readFileSync(path.join(dir, f))) !== m[f]) say('FAULT', `${folder}/${f}`, `its hash is not the one in ${list}`)
                for (const f of Object.keys(m)) if (!have.includes(f)) say('FAULT', `${folder}/${f}`, `${list} names it, and it is not there`) }
            }
        }
        if (!old && l.kind === 'middle') say(fresh, folder, `the name stands inside the numbers. With many parts it is the area, the name, and then the versions: api/core/<name>/v0/v0.1/v0.1.0/${tail}`)
        if (!old && l.kind === 'named') say(fresh, folder, `no area before the name. The areas: ${AREAS.join(', ')}${tail}`)
        if (!old && l.kind === 'chain') say(fresh, folder, `one row of versions for all of ${l.area}. Each part has its own: ${l.area}/<name>/v0/v0.1/v0.1.0/${tail}`)
        if (first) { const now = git('diff', '--name-only', first, '--', folder).split('\n').filter(Boolean); for (const f of now) say('FAULT', f, `it changed after the first commit of this version on ${branch === 'HEAD' ? 'this branch' : branch} (${first.slice(0, 8)}). A change is the next version`) }
        if (!files.some(f => f === 'README.md' || f === 'SKILL.md')) say('LOOK', folder, 'no README.md or SKILL.md: what goes in, what comes out, what can go wrong, what was not tried')

        // what the code loads, and what it does with words
        const uses = {}          // the parts that this one loads: { 'core/zip': 'v0.1.2' }
        for (const f of files.filter(f => CODE.test(f) && !/(^|\/)(tests?|vendor)\//.test(f) && !/\.test\./.test(f))) {
            const code = readFileSync(path.join(dir, f), 'utf8'), where = `${folder}/${f}`
            for (const a of loads(code)) {
                const to = /^\.{0,2}\//.test(a) && !/\/latest\//.test(a) ? leads(folder, f, a) : null; if (to?.d === folder) continue
                if (l.kind === 'part' && to) {
                    const t = layout(to.d), tv = path.basename(to.d); if (!is(path.join(root, to.d, to.file), 'isFile')) say('FAULT', where, `it loads ${a}, and there is no such file`)
                    if (t.home === l.home) { say('FAULT', where, `it loads ${tv} of itself. Each version is a whole copy`); continue }
                    if (t.kind !== 'part') { say('LOOK', where, `it loads ${a}, which is no part`); continue }
                    if (AREAS.indexOf(t.area) > AREAS.indexOf(l.area)) say('FAULT', where, `${l.area} may not load ${t.area}: it loads ${t.name}`)
                    if (uses[t.name] && uses[t.name] !== tv) say('FAULT', where, `it loads ${t.name} in two versions, ${uses[t.name]} and ${tv}`); uses[t.name] = tv; edges.set(folder, new Set([...edges.get(folder) ?? [], to.d]))
                    if (v === newestOf(l.home) && tv !== newestOf(t.home)) say('LOOK', where, `it loads ${t.name} ${tv}, and the newest is ${newestOf(t.home)}. A page that has both runs two copies, each with a state of its own`)
                    continue
                }
                if (/^\.\.?\//.test(a)) { if (path.relative(dir, path.resolve(dir, path.dirname(f), a)).startsWith('..')) say(old && l.kind !== 'whole' && l.kind !== 'part' ? 'LOOK' : 'FAULT', where, `it loads ${a}, which is outside this version`) }
                else if (/^node:/.test(a)) say('LOOK', where, `it loads ${a}, so it does not run in a browser`)
                else if (/^(https?:)?\/\//.test(a) || a.startsWith('/')) say(/\/latest\//.test(a) ? 'FAULT' : 'LOOK', where, /\/latest\//.test(a) ? `it loads ${a}: a version may not follow latest, because then it changes` : `it loads ${a}, which is outside this version. Is that a fixed version, and does the browser hold it to a hash?`)
                else say('FAULT', where, `it loads "${a}", a name that no browser finds by itself`)
            }
            const text = code.replace(/\/\*[^]*?\*\//g, '').replace(/(^|\s)\/\/[^\n]*/g, '$1'), risky = [[/\.(inner|outer)HTML\s*[+]?=(?!=)|insertAdjacentHTML\s*\(|document\.write\s*\(/, 'it writes markup from text. Words of a file, a person or a model go on the page with textContent'], [/\beval\s*\(|\bnew Function\s*\(/, 'it runs text as code']]
            for (const [r, what] of risky) if (r.test(text)) say('LOOK', where, what)
        }
        if (l.kind === 'part' && raw && !(open && !ownList(folder))) { const says = raw.dependencies ?? {}; for (const [n, tv] of Object.entries(uses)) if (says[n] !== tv) say('FAULT', `${folder}/${list}`, says[n] ? `it names ${n} ${says[n]}, and the code loads ${tv}` : `the code loads ${n} ${tv}, and it is not under "dependencies"`); for (const n of Object.keys(says)) if (!uses[n]) say('LOOK', `${folder}/${list}`, `it names ${n}, and no module here loads it`) }
    }
    for (const home of older) {
        const all = groups.get(home); let born = null; if (history === 'whole') born = git('log', '--diff-filter=A', '--reverse', '--format=%cI', '--', home || '.').split('\n')[0]
        if (born && Date.parse(born) > Date.parse(since)) say('FAULT', home || '.', 'a new API at an older layout. New ones stand at api/v0/v0.1/v0.1.0/'); else say('LOOK', home || '.', `an older layout, from before 31 December 2026 (${all.length} version${all.length > 1 ? 's' : ''}). What is out stays there. Nothing to do`)
    }

    // a circle: a part that loads itself in the end
    const done = new Set(), walkOn = (d, way) => { if (way.includes(d)) { say('FAULT', d, `a circle: ${[...way.slice(way.indexOf(d)), d].map(x => `${layout(x).name} ${path.basename(x)}`).join(', ')}`); return } if (done.has(d)) return; for (const t of edges.get(d) ?? []) walkOn(t, [...way, d]); done.add(d) }; for (const d of edges.keys()) walkOn(d, [])

    // the parts: latest and releases.json, and files that are in no version
    const parts = folders.map(layout).filter(l => l.kind === 'part'), inArea = f => AREAS.includes(f.split('/')[0])
    for (const base of new Set(parts.map(l => l.base))) {
        const mine = [...new Map(parts.filter(l => l.base === base).map(l => [l.name, l.home]))], here = path.join(root, base), latest = path.join(here, 'latest')
        if (is(latest, 'isDirectory')) for (const f of walk(latest).filter(f => CODE.test(f) && inArea(f))) {
            const [name, home] = mine.filter(([n]) => f.startsWith(n + '/')).sort((x, y) => y[0].length - x[0].length)[0] ?? []; if (!name) { say('FAULT', path.join(base, 'latest', f), 'it belongs to no part'); continue }
            const to = loads(readFileSync(path.join(latest, f), 'utf8')), n = newestOf(home); if (!to.length) say('FAULT', path.join(base, 'latest', f), 'a copy. In latest each file hands on the module of the newest version, in one line'); else if (!to.every(a => a.includes(`/${name}/`) && a.includes(`/${n}/`))) say('FAULT', path.join(base, 'latest', f), `it does not hand on ${name} ${n}, the newest version`)
        }
        const rel = path.join(here, 'releases.json'); if (is(rel, 'isFile')) { let q = null; try { q = JSON.parse(readFileSync(rel, 'utf8')).parts } catch { /* said below */ } for (const [n, home] of mine) if (q?.[n]?.current !== newestOf(home)) say('FAULT', path.join(base, 'releases.json'), `${n}: it says ${q?.[n]?.current ?? 'nothing'}, and the newest is ${newestOf(home)}`) }
        if (path.basename(base) === 'api') for (const f of walk(here)) if (inArea(f) && !folders.some(d => (base ? `${base}/${f}` : f).startsWith(d + '/'))) say('FAULT', path.join(base, f), 'a file that is in no version')
    }

    // beside the versions: latest, releases.json, and files that are in no version
    for (const [home, all] of groups) {
        const kind = layout(`${home ? home + '/' : ''}${kindOf(home, all[0])}`).kind; if (kind !== 'whole') continue
        const newest = newestOf(home), base = path.join(root, home), at = v => { const [a, b] = numbers(v); return `v${a}/v${a}.${b}/${v}` }
        const beside = f => /^(latest\/|(releases\.json|index\.html|README\.md)$)/.test(f), isApi = path.basename(home) === 'api'
        if (isApi) for (const f of walk(base)) if (!beside(f) && !inArea(f) && !f.startsWith('tests/') && !all.some(v => f.startsWith(at(v) + '/')) && !folders.some(d => path.join(home, f).startsWith(d + '/'))) say('FAULT', path.join(home, f), 'a file under api/ that is in no version')
        const latest = path.join(base, 'latest'); if (is(latest, 'isDirectory')) for (const f of walk(latest).filter(f => CODE.test(f) && !inArea(f))) {
            const to = loads(readFileSync(path.join(latest, f), 'utf8')); if (!to.length) say('FAULT', path.join(home, 'latest', f), 'a copy. In latest each file hands on the module of the newest version, in one line'); else if (!to.every(a => a.includes(`/${newest}/`))) say('FAULT', path.join(home, 'latest', f), `it does not hand on ${newest}, the newest version`)
        }
        const rel = path.join(base, 'releases.json'); if (is(rel, 'isFile')) { let r = null; try { r = JSON.parse(readFileSync(rel, 'utf8')) } catch { /* said below */ } const cur = r?.current ?? r?.newest; if (!cur) say('FAULT', path.join(home, 'releases.json'), 'it does not name the current version'); else if (cur !== newest) say('FAULT', path.join(home, 'releases.json'), `it says ${cur}, and the newest is ${newest}`) }
    }
    return { root, versions: folders, said }
}
/** The path from a home of whole versions to one of them. */
function kindOf(home, v) { const [a, b] = numbers(v); return `v${a}/v${a}.${b}/${v}` }

/** After a release: each file of the newest version of each API at its live address, and its hash. root: the folder that is served as /. */
export async function live(repo, host, served, get = fetch) {
    const said = [], homes = new Map(); for (const f of versionFolders(path.join(repo, served))) { const l = layout(f), v = path.basename(f), old = homes.get(l.home); if (!old || order(path.basename(old), v) < 0) homes.set(l.home, f) }
    let count = 0
    for (const folder of homes.values()) for (const f of walk(path.join(repo, served, folder))) {
        const address = `${host.replace(/\/$/, '')}/${folder}/${f}`; count++
        try { const r = await get(address, { cache: 'no-store' }); if (!r.ok) { said.push({ kind: 'FAULT', where: address, what: `the answer is ${r.status}` }); continue } if (sha(Buffer.from(await r.arrayBuffer())) !== sha(readFileSync(path.join(repo, served, folder, f)))) said.push({ kind: 'FAULT', where: address, what: 'another file than here' }); if (r.headers.get('access-control-allow-origin') !== '*' && CODE.test(f)) said.push({ kind: 'LOOK', where: address, what: 'no access-control-allow-origin: *, so a page of another site cannot load it' }) } catch { said.push({ kind: 'NOT KNOWN', where: address, what: 'no answer' }) }
    }
    return { count, said }
}

if (process.argv[1] && path.resolve(process.argv[1]) === new URL(import.meta.url).pathname) {
    const args = process.argv.slice(2), take = n => { const i = args.indexOf(n); return i < 0 ? null : args.splice(i, 2)[1] }, host = take('--live'), served = take('--root') ?? 'site', published = take('--published'), json = args.includes('--json'), repo = args.find(a => !a.startsWith('--')) ?? '.'
    if (args.includes('--version')) { console.log(`check-api.mjs ${VERSION}`); process.exit(0) }
    let r; try { r = check(repo, { published }) } catch (e) { console.error(e.message); process.exit(2) } if (host) { const l = await live(repo, host, served); r.live = l.count; r.said.push(...l.said) }
    if (json) console.log(JSON.stringify(r, null, 1)); else { for (const kind of ['FAULT', 'NOT KNOWN', 'NOT CLOSED', 'LOOK']) for (const s of r.said.filter(s => s.kind === kind)) console.log(`${kind}  ${s.where}: ${s.what}`); const n = k => r.said.filter(s => s.kind === k).length; console.log(`${r.versions.length} versions${host ? `, ${r.live} files asked at ${host}` : ''}. Faults: ${n('FAULT')}. Not known: ${n('NOT KNOWN')}.${n('NOT CLOSED') ? ` Not closed yet: ${n('NOT CLOSED')}.` : ''} To look at: ${n('LOOK')}.`) }
    process.exitCode = r.said.some(s => s.kind === 'FAULT') ? 1 : 0
}
