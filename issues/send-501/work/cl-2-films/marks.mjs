// The places and colours of the marks in the three real cards of idea 3, read with the reader of the site. node marks.mjs <a checkout of the site>, beside the cards as PNG from make-cards.mjs  ->  hidden.js
import { createRequire } from 'node:module'; import { readFile, writeFile } from 'node:fs/promises'; const { chromium } = createRequire(import.meta.url)('playwright'), A = process.argv[2] + '/website', b = await chromium.launch(), p = await b.newPage()
await p.route('**/*', async r => { const f = new URL(r.request().url()).pathname; r.fulfill(f === '/' ? { contentType: 'text/html', body: '<!doctype html>' } : f.endsWith('.png') ? { contentType: 'image/png', body: await readFile('.' + f) } : { contentType: 'text/javascript', body: await readFile(A + f) }) }); await p.goto('https://x.test/')
const out = {}
for (const name of ['planet', 'butterfly', 'lake', 'agents']) out[name] = await p.evaluate(async name => {
  const E = await import('/assets/secret/drawn/engine.mjs'), M = await import('/assets/secret/drawn/marks.mjs'), C = await import('/assets/secret/drawn/coded.mjs'), { ALL } = await import('/assets/secret/drawn/index.mjs')
  const i = new Image(); i.src = `/card-${name}.png`; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d'); x.drawImage(i, 0, 0)
  const r = E.readCards(x.getImageData(0, 0, c.width, c.height)), { drawing, size, mood = 0 } = r.details[0], d = ALL.find(d => d.id === drawing), rows = M.rowsOf(d.patches, size), n = M.howMany(rows) >> 2, data = C.pack(r.found[0], n), marks = []
  let k = 0; for (const row of rows) for (let j = 0; j < row.n; j++, k++) { const v = (k >> 2) < data.length ? data[k >> 2] >> (6 - 2 * (k % 4)) & 3 : k & 3, [a, b] = row.at(j + .5, .5); if (v) marks.push([Math.round(a * .12), Math.round(b * .12), v]) }
  if (name === 'agents') return { first: rows.flatMap(r => Array(r.n).fill(0)).slice(0, 112).map((_, k) => data[k >> 2] >> (6 - 2 * (k % 4)) & 3).join('') }
  return { id: drawing, size: +(size * .12).toFixed(2), all: k, colours: d.moods[mood].colours, night: d.moods[mood].night, detail: Object.keys(r.details[0]).join(), marks }
}, name)
console.log('agents, the first 112:', out.agents.first); await writeFile('log.txt', out.agents.first); delete out.agents
for (const [n, o] of Object.entries(out)) console.log(n, o.id, o.size, o.all, o.marks.length, o.colours, o.night, o.detail)
await writeFile('hidden.js', '// The marks of the three real cards: [x, y, colour] in a card of 192 x 240. Made by marks.mjs\nexport const HIDDEN = ' + JSON.stringify(Object.fromEntries(Object.entries(out).map(([n, { size, colours, night, marks }]) => [n, { size, colours, night, marks }]))) + '\n'); await b.close()
