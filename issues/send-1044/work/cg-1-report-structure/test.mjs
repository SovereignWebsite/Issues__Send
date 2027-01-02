// Node 24. Run with a path to a checkout containing the report trial.
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = resolve(process.argv[2] || '.', 'issues')
const report = file => pathToFileURL(resolve(root, 'send-1386/work/cl-2.send.openrouter/report', file))
const pdf = pathToFileURL(resolve(root, 'send-1383/work/cl-2.send.tools/trial/make-pdf.mjs'))
// Only textOf is needed. Leave PDFKit unloaded and fail if anyone tries to use it.
const hook = registerHooks({
  resolve(spec, context, next) {
    if (context.parentURL === pdf.href && spec === './vendor/pdfkit.standalone.js') {
      return { url: 'trial:pdfkit', shortCircuit: true }
    }
    return next(spec, context)
  },
  load(url, context, next) {
    if (url === 'trial:pdfkit') {
      return {format: 'module', source: 'export default class { constructor(){ throw Error("PDF outside test") } }', shortCircuit: true}
    }
    return next(url, context)
  }
})
const { part, whole } = await import(report('join.mjs'))
hook.deregister()
const { THREE } = await import(report('pretend.mjs'))
const orders = [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]]
const count = (p, type) => p.tokens.filter(t => t.type === type).length
let trials = 0
for (const lang of ['en', 'pt']) {
  const samples = THREE[lang]
  assert.equal(samples.length, 3)
  const original = structuredClone(samples)
  for (const order of orders) {
    for (const renamed of [false, true]) {
      const initial = order.map(i => part(...samples[i]))
      const titles = initial.map((p, i) => renamed ? 'Club ' + (order[i]+1) : p.title)
      assert.equal(new Set(titles).size, 3)
      const build = plain => {
        // Keep the current title on reparse, as in the trial's list control.
        const sections = order.map((k,i) => ({...part(...samples[k], plain), title: titles[i]}))
        const tokens = whole('A', sections)
        const headings = tokens.filter(t => t.type === 'heading' && t.depth === 2)
        assert.deepEqual(headings.map(t => t.text), titles)
        return {sections, tokens}
      }
      const start = build(false)
      const saved = structuredClone(start)
      const simple = build(true)
      const restored = build(false)
      assert.deepEqual(start, saved)
      assert.deepEqual(restored, saved)
      assert.deepEqual(samples, original)
      const cost = order.indexOf(0), harvest = order.indexOf(1)
      assert.equal(count(start.sections[cost], 'table'), 1)
      assert.equal(count(simple.sections[cost], 'table'), 0)
      assert.equal(count(start.sections[harvest], 'heading'), 3)
      assert.equal(count(start.sections[harvest], 'list'), 1)
      assert.deepEqual(simple.sections[harvest], start.sections[harvest])
      // Each numeric cell must still occur as a complete number in the plain section.
      const table = start.sections[cost].tokens.find(t => t.type === 'table')
      const cells = table.rows.flatMap(row => row.slice(1).map(c => c.text))
      assert.equal(cells.length, 8)
      const raw = simple.sections[cost].tokens.map(t => t.raw).join(' ')
      assert.deepEqual(raw.match(/\b\d+\b/g).filter(x => cells.includes(x)), cells)
      trials++
    }
  }
}
console.log(trials, 'report round trips passed')
