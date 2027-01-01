/* pages.mjs: which pages can be different in a new version, also where no walk passes (Issues__Send #1324; the idea is of cl-2.send.dev-ops@dinis). By cl-2.send.qa@dinis.
 * node pages.mjs <www of the version before> <www of the new one> [data of the walks]
 * It reads the two builds and opens no browser. A page is named when its own text is different, or when a file is different that the page itself asks for (script, style, modulepreload).
 * A file that a program fetches only later (import() inside it, or a list of words) is named on its own, with what fetches it.
 * It ends with 2 when there is nothing to compare, with 3 when a person has to look, with 0 when nothing is different. It cannot say WHAT is different for a person: for that somebody looks. */
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs'
import path from 'node:path'
const [before, after, data] = process.argv.slice(2), stop = t => { console.error(t); process.exit(2) }
if (!before || !after) stop('node pages.mjs <www before> <www after> [data of the walks]')
const all = (d, at = '') => readdirSync(path.join(d, at), { withFileTypes: true }).flatMap(e => e.isDirectory() ? all(d, path.join(at, e.name)) : [path.join(at, e.name)])
const open = www => {
    if (!existsSync(path.join(www, 'files.json'))) stop(`${www} is no build of Send: it has no files.json`)
    const { version, build } = JSON.parse(readFileSync(path.join(www, 'files.json'), 'utf8')), base = path.join(www, 'r', build, 'assets')
    const plain = t => t.replaceAll(build, 'BUILD').replaceAll(version, 'VERSION'), text = new Map(all(base).map(f => [f, plain(readFileSync(path.join(base, f), 'utf8'))]))
    const pages = new Map(readdirSync(www).filter(f => f !== 'r').flatMap(f => statSync(path.join(www, f)).isDirectory() ? all(www, f) : [f]).filter(f => f.endsWith('.html')).map(f => [`/${f.replace(/index\.html$/, '')}`, plain(readFileSync(path.join(www, f), 'utf8')).replace(/'sha256-[\w+/=]+'/g, 'SUM')]))          // the sum of a script in the page moves with each build; the script itself stands in the page
    return { version, build, text, pages }
}
const A = open(before), B = open(after); if (A.build === B.build) stop(`Nothing to compare: both are ${A.version}, build ${A.build}`)
const changed = [...new Set([...A.text.keys(), ...B.text.keys()])].filter(f => A.text.get(f) !== B.text.get(f)).sort(), files = [], sentences = new Map(), lists = f => /^lang\/[\w-]+\/.+\.mjs$/.test(f)
/** A list of words of a page (lang/pt/...): which sentences are different. The same ones stand in many lists, so they are counted once. A list that cannot be read so is a file like the others. */
const flat = (o, at = '') => Object.entries(o).flatMap(([k, v]) => v && typeof v === 'object' ? flat(v, `${at}${k} > `) : [[at + k, String(v)]]), words = t => { const m = t?.match(/^speak\((\{.*\})\)/ms); return m ? new Map(flat(JSON.parse(`[${m[1]}]`))) : t === undefined ? new Map() : null }
for (const f of changed) {
    let a = null, b = null; if (lists(f)) try { a = words(A.text.get(f)); b = words(B.text.get(f)) } catch { a = null }
    const l = a && b ? [...new Set([...a.keys(), ...b.keys()])].filter(k => a.get(k) !== b.get(k)) : []; if (!l.length) { files.push(f); continue }
    for (const k of l) { const t = `${k.split(' > ').pop()} = ${b.get(k) ?? '(gone)'}`; sentences.set(t, [...sentences.get(t) ?? [], f]) }
}
/** What a page asks for itself, and what a program names inside quotes. */
const ofPage = html => new Set([...html.matchAll(/\/r\/BUILD\/assets\/([^"'\s)?#]+)/g)].map(m => m[1]))
const ofFile = (f, t) => new Set([...t.matchAll(/["'`]((?:\.\.?\/|\/assets\/|\/r\/BUILD\/assets\/)[^"'`\s]+\.\w+)["'`]/g)].map(m => m[1].startsWith('.') ? path.join(path.dirname(f), m[1]) : m[1].replace(/^.*?\/assets\//, '')))
const names = [...new Set([...A.pages.keys(), ...B.pages.keys()])].sort(), walked = new Set()
if (data) for (const f of readdirSync(data).filter(f => f.endsWith('.json'))) for (const s of JSON.parse(readFileSync(path.join(data, f), 'utf8')).steps ?? []) if (s.page) walked.add(new URL(s.page, 'https://send.sgit.ai').pathname)
const rows = [], asked = new Set(); let same = 0
for (const p of names) {
    const a = A.pages.get(p), b = B.pages.get(p), mine = files.filter(f => [a, b].some(h => h && ofPage(h).has(f))); for (const f of mine) asked.add(f)
    const own = !a ? 'new page' : !b ? 'page is gone' : a !== b ? 'its own text' : ''; if (own || mine.length) rows.push({ p, own, mine }); else same++
}
/** Pages with the same difference stand together, so that one change on every page is one line and not two hundred. */

const groups = new Map(); for (const r of rows) { const k = [r.own, ...r.mine].filter(Boolean).join(', '); groups.set(k, [...groups.get(k) ?? [], r.p]) }
console.log(`From ${A.version} (${A.build}) to ${B.version} (${B.build}): ${files.length} programs or styles and ${sentences.size} translated sentences are different, ${rows.length} of ${names.length} pages can be different, ${same} cannot by what they ask for themselves`)
const mark = p => data ? walked.has(p) ? `${p} (a walk passes here, but not each place of it)` : `${p} (NO WALK)` : p
console.log('\n## Pages to look at by hand'); for (const [k, l] of [...groups].sort((x, y) => x[1].length - y[1].length)) console.log(`- ${k}\n${l.length > 12 ? `    ${l.length} pages${data ? `, ${l.filter(p => !walked.has(p)).length} of them without a walk` : ''}: ${l.slice(0, 5).join(' ')} ...` : l.map(p => `    ${mark(p)}`).join('\n')}`)
const later = files.filter(f => !asked.has(f)); console.log(`\n## Different, and fetched only later or by no page: ${later.length}`)
for (const f of later) { const by = [...B.text].filter(([g, t]) => g !== f && /\.m?js$/.test(g) && ofFile(g, t).has(f)).map(([g]) => g); console.log(`- ${f}${by.length ? `, fetched by ${by.slice(0, 6).join(', ')}${by.length > 6 ? ` and ${by.length - 6} more` : ''}` : ''}`) }
console.log(`\n## Translated sentences that are new, gone or different: ${sentences.size}`); for (const [t, l] of sentences) console.log(`- ${t}\n    in the words of ${l.length > 3 ? `${l.length} pages` : l.join(', ')}`)
process.exitCode = files.length || rows.length || sentences.size ? 3 : 0
