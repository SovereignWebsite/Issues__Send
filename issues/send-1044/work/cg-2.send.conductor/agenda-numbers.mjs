// node agenda-numbers.mjs path/to/trial   (Issues__Send #1418, Node 24)
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { createHash } from 'node:crypto'

function read(name, hash) {
    const bytes = readFileSync(join(process.argv[2], name))
    assert.equal(createHash('sha256').update(bytes).digest('hex'), hash, 'Check revision of ' + name)
    return bytes.toString('utf8')
}
const source = read('plain-text.mjs', '07a631e73fc8d4f24bae79b41d741dabc5fcea2e77da1d1fb43b610d091b62a3')
const pdf = read('make-pdf.mjs', '438e3403deac2a9c9525784123e21716aff6ea9d401fe9cd794a5849eea0d08d')
const web = read('web-page.mjs', '53b16a98c2bf45f80da2800911527ac4db3db4df1999cbdf2ed9f200e10bb903')
const bundled = read('vendor/marked.esm.js', 'bf0068ef0cdeb934b4326fb2aa4fa76ef590537d967b24b9a9dd3bac38420371')
const moduleOf = code => import('data:text/javascript;charset=utf-8,' + encodeURIComponent(code))
const { marked } = await moduleOf(bundled)

// Trial only. Preserve the converter's own breaks between adjacent ordered lists.
const trial = source.replace('    return out.map((b, i) => {', [
    "    let marker = ')'",
    '    return out.map((b, i) => {',
    "        marker = b.kind === 'numbers' && b.lines.length > 1 && marker !== '.' ? '.' : ')'"
].join('\n')).replace('${NUMBER.exec(l)[1]}. ', '${NUMBER.exec(l)[1]}${marker} ')
const trialPdf = pdf.replace('Number(t.start) || 1', 'Number(t.start ?? 1)')

// Exercise the pinned list handlers. Capture the start attribute and the PDF
// label runs before layout. No browser, fonts, PDF bytes or files needed.
const webList = new Function('t', 'h', 'block', 'return (' +
    web.split('list: () => ')[1].split(',\n')[0] + ')')
function htmlNumbers(t) {
    const ol = webList(t, (tag, attrs, children) => ({ tag, attrs, children }), () => null)
    assert.equal(ol.tag, 'ol')
    return ol.children.map((li, i) => {
        assert.equal(li.tag, 'li')
        return (ol.attrs.start ?? 1) + i
    })
}
function pdfNumbers(code) {
    const body = code.split('list(t, parent, x, w, o = {}) {')[1].split('}, blockquote(')[0]
    const list = new Function('t', 'labels', [
        'const parent = {}, x = 0, w = 500, o = {}, gap = 1, ink = 0, L = {size:12, lead:1}',
        'let y = 0',
        'const doc = {font: () => doc, fontSize: () => doc, widthOfString: () => 10}',
        'const at = () => ({end() {}}), room = () => false, each = () => {}',
        'const lay = runs => runs, drawLine = (_, run) => labels.push(run.text)',
        body
    ].join('\n'))
    return t => {
        const labels = []
        list(t, labels)
        return labels.map(s => { assert.match(s, /^\d+\.$/); return parseInt(s, 10) })
    }
}
const before = (await moduleOf(source)).withSigns
const after = (await moduleOf(trial)).withSigns
const originalPdf = pdfNumbers(pdf), changedPdf = pdfNumbers(trialPdf)
const cases = [[1,2,4,5], [1,2,1,2], [3,4,8,9,2,3], [1,2,3,4], [7,8,9], [0,1,2]]
let count = 0, htmlMiss = 0, pdfMiss = 0
for (const labels of ['Pier Ice Light Boat Path Map', 'Cais Gelo Farol Barco Rua Mapa'])
for (const dot of ['.', ')'])
for (const newline of ['\n', '\r\n'])
for (const numbers of cases) {
    const names = labels.split(' ').slice(0, numbers.length)
    const input = numbers.map((n, i) => n + dot + ' ' + names[i]).join(newline)
    function inspect(convert, draw) {
        const lists = marked.lexer(convert(input)).filter(t => t.type === 'list')
        assert.deepEqual(lists.flatMap(t => t.items.map(i => i.text.trimEnd())), names)
        return { html: lists.flatMap(htmlNumbers), pdf: lists.flatMap(draw) }
    }
    const was = inspect(before, originalPdf)
    htmlMiss += Number(String(was.html) !== String(numbers))
    pdfMiss += Number(String(was.pdf) !== String(numbers))
    assert.deepEqual(inspect(after, changedPdf), { html: numbers, pdf: numbers })
    if (numbers.every((n,i) => !i || n === numbers[i-1]+1)) assert.equal(after(input), before(input))
    if (++count <= cases.length) console.log({ input: numbers, was })
}
assert.deepEqual([count, htmlMiss, pdfMiss], [48, 24, 32])
for (const input of ['# Agenda\n1. Ice\n2. Boat', '1. One', '• Ice\n• Boat', '1. Ice\n2. Boat\n\nStop.\n\n4. Path\n5. Map'])
    assert.equal(after(input), before(input))
console.log({ count, htmlMiss, pdfMiss, trialMiss: 0 })
