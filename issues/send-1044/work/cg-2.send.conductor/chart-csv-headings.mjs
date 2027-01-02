// node chart-csv-headings.mjs ORIGINAL_DIRECTORY PATCHED_DIRECTORY
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { runInNewContext } from 'node:vm'

const folders = process.argv.slice(2)
assert.equal(folders.length, 2)
async function open(dir) {
    const load = name => import(pathToFileURL(resolve(dir, name)).href)
    const { table, csv } = await load('table.mjs')
    const { run } = await load('steps.mjs')
    const { BOTH } = await load('words.mjs')
    const lines = readFileSync(resolve(dir, 'page.mjs'), 'utf8').split('\n')
    const code = ['const named =', 'const series =', 'const grid =', "$('picture').addEventListener"].map(start => {
        const line = lines.find(s => s.startsWith(start))
        assert.ok(line, start)
        return line
    }).join('\n')
    return async (lang, how, each, input) => {
        const t = table(input, lang)
        const now = [{ do: 'chart', kind: 'bars', along: 0, up: how === 'count' ? null : 2, each, how }]
        const data = run(t, now)
        const handlers = {}
        let saved
        const env = { t, now, data, W: BOTH[lang], csv, lang, Blob,
            $: id => ({ addEventListener(event, fn) { if (event === 'click') handlers[id] = fn } }),
            fileName: ext => 'fair.' + ext, save(blob, name) { assert.equal(name, 'fair.csv'); saved = blob } }
        const screen = runInNewContext(code + '\nJSON.stringify(grid())', env)
        handlers.rows()
        assert.equal(saved.type, 'text/csv')
        const [header, ...rows] = Buffer.from(await saved.arrayBuffer()).toString().split('\r\n')
        return { header, rows, screen }
    }
}
const [old, trial] = await Promise.all(folders.map(open))
for (const lang of ['en','pt']) {
    const pt = lang === 'pt', sep = pt ? ';' : ','
    const measure = pt ? 'Vendas' : 'Sales'
    const labels = pt ? ['Soma de Vendas','Média de Vendas','O número de linhas'] : ['Sum of Sales','Average of Sales','The number of rows']
    const group = pt ? 'Feira' : 'Fair'
    const input = [group + '\tShop\t' + measure,'May\tA\t2','May\tA\t5','May\tB\t0','June\tB\t9'].join('\n')
    for (const [i, how] of ['sum','average','count'].entries()) {
        const args = [lang, how, 1, input]
        const a = await old(...args), b = await trial(...args)
        assert.equal(a.header, '\uFEFF' + [group,'A','B'].join(sep))
        assert.equal(b.header, '\uFEFF' + [group,'A (' + labels[i] + ')','B (' + labels[i] + ')'].join(sep))
        assert.equal(b.screen, a.screen)
        assert.deepEqual(b.rows, a.rows)
        assert.deepEqual(b.rows, [
            ['May', [7,pt ? '3,5' : '3.5',2][i], i === 2 ? 1 : 0].join(sep),
            ['June','', i === 2 ? 1 : 9].join(sep), ''
        ])
        const single = [lang, how, null, input]
        assert.deepEqual(await trial(...single), await old(...single))
        const quoted = [lang, how, 1, input.replaceAll('\tA\t', '\tA' + sep + 'West\t')]
        const result = await trial(...quoted)
        assert.ok(result.header.includes('"A' + sep + 'West (' + labels[i] + ')"'))
        assert.deepEqual(result.rows, b.rows)
        console.log(lang, how, b.header)
    }
}
