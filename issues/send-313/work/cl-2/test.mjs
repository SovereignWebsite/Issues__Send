/* The program that reads the code. node --test test.mjs           SITE=<a checkout of SGit-AI__Website__Send> also tries it on the real one */
import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { spawnSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { readCode, standsOut, light, whole } from './read-code.mjs'

const A = 'website/assets/', page = (scripts, more = '') => `<!doctype html><script src="/assets/all.js"></script>${scripts.map(s => `<script type="module" src="${s}"></script>`).join('')}<script src="https://elsewhere.example/x.js"></script>${more}`
const SITE = {
    'tools/version.json': '{"version":"v9.9.9"}',
    'www/index.html': page([]), 'www/make/index.html': page(['/assets/make.js']), 'www/tools/one/index.html': page(['/assets/start.js'], '<div data-tool="one"></div>'), 'www/tools/two/index.html': page(['/assets/start.js'], '<div data-tool="two"></div>'), 'www/lonely/index.html': page(['/assets/lonely.js']),
    'website/pages/index.md': '# Home', 'website/pages/make/index.html': '<!-- part: box level=2 -->\n<p>not a part: box</p>', 'website/parts/box.html': '<div></div>', 'website/parts/old.md': 'old',
    [A + 'all.js']: 'document.title += ""',
    [A + 'help.js']: `export function first(a) { return a ? 1 : 2 }
export const second = b => { for (const x of b) if (x && x.y) return first(x); return null }
export function alone() { return alone }
export function forTests() {}
export function chosen() {}
export class Box { constructor() { this.n = 0 } open() { return second([]) } }
export function maker() { const inner = () => first(1); return { go() { return inner() }, never() {} } }`,
    [A + 'make.js']: `import { second as other, Box, maker } from './help.js'
import * as all from './help.js'
const m = maker()
function press() { return other([1]) }
document.addEventListener('click', () => { if (m) press(); m.go() })
export async function later() { const { deep: d } = await import('./deep.js'); d(); all[document.title === 'chosen' ? 'chosen' : 'x']; new Box().open(); all.first() }
later()`,
    [A + 'deep.js']: 'export function deep() {}', [A + 'lonely.js']: '', [A + 'start.js']: 'import(`./tool-${document.body.dataset.tool}.js`)', [A + 'tool-one.js']: '', [A + 'tool-two.js']: '', [A + 'gone.js']: 'import(document.title)', [A + 'vendor/big.js']: 'function big() {}',
    'tests/share.mjs': 'export const origin = String(1)\nexport const go = async (page, to) => { await page.goto(origin + to) }\nexport const toMake = page => go(page, "/make/")',
    'tests/test_a.mjs': `import test from 'node:test'
import { go, toMake, origin } from './share.mjs'
import { forTests } from '../website/assets/help.js'
const base = \`\${origin}/\`
test('home', async () => { await go({}, base); forTests() })
test('make it', async () => { await toMake({}) })
for (const name of ['one']) test(\`tool \${name}\`, async () => { await go({}, \`/tools/\${name}/#x\`) })
test('some tool', async t => { await go({}, '/tools/' + t.name + '/'); await go({}, t.name) })`,
}
async function site(files = SITE) { const dir = await mkdtemp(path.join(tmpdir(), 'read-code-')); for (const [f, body] of Object.entries(files)) { await mkdir(path.dirname(path.join(dir, f)), { recursive: true }); await writeFile(path.join(dir, f), body) } return dir }
const dir = await site(), map = readCode(dir), f = map.functions, H = A + 'help.js#', M = A + 'make.js#', T = 'tests/test_a.mjs#'
test.after(() => rm(dir, { recursive: true }))

test('pages: where they come from, their parts, and what they load, also by an attribute', () => {
    assert.deepEqual(map.pages['/make/'], { file: 'website/pages/make/index.html', parts: ['box'], modules: [A + 'all.js', A + 'make.js'] })
    assert.deepEqual(map.pages['/tools/one/'].modules, [A + 'all.js', A + 'start.js', A + 'tool-one.js']); assert.equal(map.pages['/lonely/'].file, null)
    assert.deepEqual(Object.keys(map.pages), ['/', '/lonely/', '/make/', '/tools/one/', '/tools/two/']); assert.ok(!Object.keys(map.modules).some(m => m.includes('vendor')))
})
test('modules: what they import, now and later', () => {
    assert.deepEqual(map.modules[A + 'make.js'], { kind: 'site', lines: 7, imports: [A + 'help.js'], later: [A + 'deep.js'] })
    assert.deepEqual(map.modules['tests/test_a.mjs'].imports, ['tests/share.mjs', A + 'help.js'])
})
test('functions: who uses whom, under another name, in an object, in a class and in a module that comes later', () => {
    assert.deepEqual(f[M + 'press'].uses, [H + 'second']); assert.deepEqual(f[H + 'second'].uses, [H + 'first']); assert.deepEqual(f[H + 'maker.inner'].uses, [H + 'first']); assert.deepEqual(f[H + 'maker.go'].uses, [H + 'maker.inner'])
    assert.deepEqual(f[M].uses, [H + 'maker', H + 'maker.go', M + 'later', M + 'press']); assert.deepEqual(f[M + 'later'].uses, [A + 'deep.js#deep', H + 'Box.open', H + 'first'])
    assert.equal(f[H + 'maker.never'], undefined, 'a function in an object that nobody calls by name belongs to the function around it')
})
test('how long, and how many ways through', () => {
    assert.equal(f[H + 'first'].ways, 2); assert.equal(f[H + 'second'].ways, 4); assert.equal(f[M].ways, 2); assert.equal(f[M + 'press'].ways, 1); assert.equal(f[M + 'press'].lines, 1); assert.equal(f[H + 'Box.open'].at, 6)
})
test('tests: the pages that each one opens, for sure or maybe', () => {
    assert.deepEqual(f[T + 'home'], { at: 5, lines: 1, ways: 1, kind: 'case', uses: ['tests/share.mjs#go', H + 'forTests'], opens: ['/'] })
    assert.deepEqual(f['tests/share.mjs#toMake'].opens, ['/make/']); assert.equal(f[T + 'make it'].opens, undefined)
    assert.deepEqual(f[T + 'tool …'].opens, ['/tools/one/']); assert.deepEqual(f[T + 'some tool'].mayOpen, ['/tools/one/', '/tools/two/'])
    assert.deepEqual(map.notFollowed, ['tests/test_a.mjs:8 opens an address that is not in the code', A + 'gone.js:1 imports a module whose name is not in the code'])
})
test('what stands out', () => {
    const s = standsOut(map), ids = list => list.map(x => x.id)
    assert.deepEqual(ids(s.nobody), [H + 'alone']); assert.deepEqual(s.byName.map(x => [x.id, x.namedAt]), [[H + 'chosen', A + 'make.js:6']]); assert.deepEqual(ids(s.onlyTests), [H + 'forTests'])
    assert.deepEqual(s.notLoaded, [A + 'gone.js']); assert.deepEqual(s.noPage, ['old']); assert.deepEqual(s.notOpened, ['/lonely/']); assert.equal(s.ways[0].id, H + 'second')
})
test('the same code gives the same files, the light one holds everything, and an old one is noticed', async () => {
    assert.deepEqual(readCode(dir), map); assert.deepEqual(whole(light(map)), map)
    const run = (...more) => spawnSync(process.execPath, [fileURLToPath(new URL('./read-code.mjs', import.meta.url)), dir, path.join(dir, 'out'), ...more], { encoding: 'utf8' })
    assert.equal(run().status, 0); assert.equal(run('--check').status, 0); assert.deepEqual(whole(JSON.parse(await readFile(path.join(dir, 'out/code.json'), 'utf8'))), map)
    await writeFile(path.join(dir, A + 'deep.js'), 'export function deep() { return 1 && 2 }'); assert.equal(run('--check').status, 1)
})
test('the real site: every import that a plain search finds is in the map, every use leads somewhere, and the file is light', { skip: !process.env.SITE }, async () => {
    const real = readCode(process.env.SITE), m = real.modules
    for (const [file, { kind, imports, later = [] }] of Object.entries(m)) {
        if (kind !== 'site') continue
        const body = (await readFile(path.join(process.env.SITE, file), 'utf8')).replace(/\/\*[^]*?\*\//g, ''), found = [...body.matchAll(/(?:\bfrom\s*|\bimport\s*\(?\s*)'(\.[^']+)'/g)].map(x => path.posix.join(path.posix.dirname(file), x[1])).filter(x => m[x])
        assert.deepEqual([...new Set(found)].sort(), [...new Set([...imports, ...later])].sort(), file)
    }
    for (const [id, x] of Object.entries(real.functions)) for (const u of x.uses ?? []) assert.ok(real.functions[u], `${id} uses ${u}`)
    for (const p of Object.values(real.pages)) for (const x of p.modules) assert.ok(m[x], x)
    assert.ok(JSON.stringify(light(real)).length < 300_000); assert.ok(Object.keys(real.functions).length > 1000)
})
