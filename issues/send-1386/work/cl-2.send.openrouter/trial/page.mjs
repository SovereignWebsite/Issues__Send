// page.mjs: a table, and a chart of it. The chart comes without any model. A model may choose the steps when one says it in words; it gets the question and the names of the columns, and never a row.
import { table, csv, read, MOST as BIG, Fault } from './table.mjs'
import { read as steps, fits, guess, run, asking, MOST } from './steps.mjs'
import { plan, svg, png, numbers, digits, LIGHT, DARK } from './draw.mjs'
import { clean, unlike } from './names.mjs'
import { pretend } from './pretend.mjs'
import { W, lang } from './words.mjs'
import { look as secret } from '../../../../send-1160/work/cl-2.send.openrouter/api/look.mjs'

const $ = id => document.getElementById(id), el = (tag, text, more = {}) => { const e = document.createElement(tag); if (text !== undefined) e.textContent = text; for (const [k, v] of Object.entries(more)) k in e ? e[k] = v : e.setAttribute(k, v); return e }
document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en-GB'; document.title = W.title; for (const e of document.querySelectorAll('[data-w]')) e.textContent = W[e.dataset.w]
Object.assign($('other'), { href: lang === 'pt' ? '?' : '?lang=pt', hreflang: lang === 'pt' ? 'en' : 'pt', lang: lang === 'pt' ? 'en' : 'pt', textContent: W.other }); $('file').setAttribute('aria-label', W.open); $('chart').setAttribute('aria-label', W.chartSays); $('wrote').setAttribute('aria-label', W.wrote)
for (const [v, t] of Object.entries(W.bads)) $('bad').append(el('option', t, { value: v }))

let t = null, now = null, data = null, titled = false, readings = {}, commas = null, waiting = null, offered = null; const given = new Set(), dark = matchMedia('(prefers-color-scheme: dark)')
const named = i => t.columns[i].name, chart = () => now.at(-1), cell = v => v.trim() || W.blankName
const titleOf = c => W.chartTitle(named(c.along), c.up === null ? '' : named(c.up), c.each === null ? '' : named(c.each), c.how)
const inWords = s => s.do === 'keep' ? W.step.keep(named(s.column), s.is.join(W.or)) : s.do === 'order' ? s.by === 'size' ? W.step.order : W.step.orderTable : s.do === 'first' ? W.step.first(s.n) : W.step.chart(s.kind, named(s.along), s.up === null ? '' : named(s.up), s.each === null ? '' : named(s.each), s.how)
const note = (text, button, press) => { const p = el('div', text, { className: 'note' }); if (button) { const r = el('div', undefined, { className: 'row' }); for (const [name, go] of [].concat(button).map((b, i) => [b, [].concat(press)[i]])) r.append(el('button', name, { type: 'button', onclick: go })); p.append(r) } return p }

/** The table is read again, and the first chart is made without any model. keep: the same table, read in another way. */
function take(keep = false) {
    waiting?.abort(); closeOffer(); $('says').textContent = ''; $('saved').textContent = ''; const had = now; t = now = null; if (!keep) { readings = {}; commas = null; titled = false }
    try { t = table($('text').value, lang, readings, commas) } catch (e) { if (!(e instanceof Fault)) throw e; const way = at => () => { commas = at; take(true); $('chart').focus() }; $('read').replaceChildren(...e.code === 'ask' ? [note(W.ways, e.more.ways.map(w => w.row), e.more.ways.map(w => way(w.at)))] : e.code !== 'empty' ? [note(W.faults[e.code])] : []); $('right').hidden = $('talk').hidden = true; return }
    now = keep && had && fits(had, t.columns) ? had : guess(t.columns); report(); $('right').hidden = $('talk').hidden = false; gets(); show()
}
const TOTAL = /^(grand total|sub-?total|total( geral)?|sum|soma)$/i
function report() {
    const out = [el('p', W.read(t.rows.length, t.columns.length), { className: 'small' })]; if (commas) out.push(note('', W.again, () => { take(); $('read').querySelector('button')?.focus() })); if (t.bare && !commas) out.push(note(W.bare)); if (t.odd) out.push(note(W.odd(t.odd)))
    t.columns.forEach((c, i) => { if (!c.unsure) return; const say = new Intl.NumberFormat(lang === 'pt' ? 'pt-PT' : 'en-GB', { useGrouping: 'always', maximumFractionDigits: 3 }), digits = c.unsure.replace(/[^\d.,]/g, ''), whole = Number(digits.replace(/[.,]/, '')), part = Number(digits.replace(',', '.')), mark = digits.match(/[.,]/)[0], set = p => () => { readings[i] = p; take(true); $('chart').focus() }; out.push(note(`${c.name}: ${W.unsure(c.unsure)}`, [say.format(whole), say.format(part)], [set(mark === ',' ? '.' : ','), set(mark)])) })
    const total = t.rows.filter(r => r.some(c => TOTAL.test(c.trim()))); if (total.length) out.push(note(W.total(total[0].find(c => TOTAL.test(c.trim())).trim(), total.length), W.totalOut, () => { const keep = t.rows.map(r => !total.includes(r)); t.rows = t.rows.filter((_, i) => keep[i]); for (const c of t.columns) if (c.values) c.values = c.values.filter((_, i) => keep[i]); report(); show(); $('chart').focus() }))
    $('read').replaceChildren(...out)
}

/** Everything that hangs on the steps: the chart, what is said about it, the numbers, and the choices. */
function show() {
    const c = chart(); if (!titled) $('title').value = titleOf(c); data = run(t, now); data.names = data.names.map(cell)
    $('chips').replaceChildren(...now.filter(s => s.do === 'keep').map(s => { const b = el('button', `${W.filter(named(s.column), s.is.join(W.or))} `, { type: 'button', onclick: () => { now = now.filter(x => x !== s); show(); $('chart').focus() } }); b.append(el('b', W.undo)); return b }))
    const notes = [], lost = now.filter(s => s.do === 'keep'); if (!data.kept && lost.length) { const s = lost.find(s => !t.rows.some(r => s.is.some(v => v.trim().toLowerCase() === r[s.column].trim().toLowerCase()))) ?? lost[0], there = [...new Set(t.rows.map(r => cell(r[s.column])))]; notes.push(note(`${W.no(s.is.join(W.or))} ${W.there(`${there.slice(0, 8).join(', ')}${there.length > 8 ? '…' : ''}`)}`)) } else if (!data.names.length) notes.push(note(W.noRows))
    if (data.blank && data.names.length) notes.push(note(W.blank(data.blank, named(c.up)))); if (data.cut) notes.push(note(W.cut(data.names.length, data.all))); $('notes').replaceChildren(...notes)
    for (const id of ['picture', 'rows', 'numbers', 'image-hint']) $(id).hidden = !data.names.length; draw(); list(); choices()
}
const series = () => data.series.map(s => s.rest ? W.other2(s.rest) : s.name === null ? '' : cell(s.name)), ofUp = () => { const c = chart(); return c.how === 'count' ? W.rowsUp : W.of[c.how](named(c.up)) }
const drawing = (width, look) => plan(data, { width, title: $('title').value.trim() || titleOf(chart()), names: series(), look, lang, up: data.series.length > 1 || chart().how !== 'sum' ? ofUp() : '' })
let spots = null, at = -1, wide = 0
function draw() {
    at = -1; $('tip').replaceChildren(); wide = $('chart').clientWidth; if (!data.names.length || !wide) { spots = null; return $('chart').replaceChildren() }
    const p = drawing(wide, dark.matches ? DARK : LIGHT), s = svg(p), m = document.createElementNS('http://www.w3.org/2000/svg', 'rect'); m.id = 'mark'; m.setAttribute('fill', dark.matches ? '#ffffff' : '#000000'); m.setAttribute('fill-opacity', '0.07'); s.prepend(m); spots = p; $('chart').replaceChildren(s)
}
function point(i) {
    if (!spots || i === at || i < 0 || i >= data.names.length) return; at = i; const s = spots.spots[i], m = $('mark'); for (const [k, v] of Object.entries(s.line !== undefined ? { x: s.line - 0.5, y: s.y, width: 1, height: s.h } : { x: s.x, y: s.y, width: s.w, height: s.h })) m.setAttribute(k, v); m.setAttribute('fill-opacity', s.line !== undefined ? '0.5' : '0.07')
    const say = numbers(lang, false, digits(data)), names = series(); $('tip').replaceChildren(el('div', data.names[i]), ...data.series.flatMap((x, k) => { if (x.values[i] === null) return []; const e = el('span'); if (names[k]) e.append(el('i', '', { className: `s${x.slot}` })); e.append(el('b', say(x.values[i])), names[k] ? ` ${names[k]}` : ''); return [e] }))
}
const move = e => { if (!spots) return; const b = $('chart').getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; point(spots.spots.findIndex(s => spots.lying ? y >= s.y && y < s.y + s.h : x >= s.x && x < s.x + s.w)) }
$('chart').addEventListener('pointermove', move); $('chart').addEventListener('pointerdown', move)
$('chart').addEventListener('keydown', e => { const by = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!by || !spots) return; e.preventDefault(); point(Math.min(data.names.length - 1, Math.max(0, at + by))) })

const grid = (forFile = false) => { const names = series(), head = [named(chart().along), ...names.map(n => !n ? ofUp() : forFile ? `${n} (${ofUp()})` : n)]; return [head, ...data.names.map((n, i) => [n, ...data.series.map(s => s.values[i])])] }
function list() {
    const [head, ...rows] = data.names.length ? grid() : [[]], say = numbers(lang, false, digits(data)), T = el('table'), h = el('tr'); head.forEach((n, i) => h.append(el('th', n, { scope: 'col', className: i ? 'n' : '' }))); const top = el('thead'); top.append(h); const body = el('tbody')
    const visible = rows.slice(0, 200)
    $('numbers').querySelector('summary').textContent = rows.length ? W.checkRows(visible.length, rows.length) : W.numbers
    for (const r of visible) { const tr = el('tr'); r.forEach((v, i) => tr.append(i ? el('td', v === null ? '' : say(v), { className: 'n' }) : el('th', v, { scope: 'row' }))); body.append(tr) } T.append(top, body); $('table').replaceChildren(T, ...rows.length > visible.length ? [el('p', W.more(rows.length - visible.length))] : [])
}

function choices() {
    const c = chart(), order = now.find(s => s.do === 'order')?.by ?? 'table', first = now.find(s => s.do === 'first')?.n ?? 0, every = t.columns.map((x, i) => [i, x.name]), counted = [[-1, W.rowsUp], ...every.filter(([i]) => t.columns[i].kind === 'number' && i !== c.along)], ns = [...new Set([0, 5, 10, 20, first])].sort((a, b) => a - b)
    const set = (more, steps = {}) => { const o = { order, first, ...steps }, d = { ...c, ...more }; if (d.up === d.along) d.up = null; if (d.each === d.along) d.each = null; if (d.up === null) d.how = 'count'; else if (d.how === 'count') d.how = 'sum'; const next = [...now.filter(s => s.do === 'keep'), ...o.order === 'size' ? [{ do: 'order', by: 'size' }] : [], ...o.first ? [{ do: 'first', n: o.first }] : [], d]; if (fits(next, t.columns)) now = next; show() }
    const pick = (id, name, options, value, go) => { const d = el('div'), s = el('select', undefined, { id }); for (const [v, n] of options) s.append(el('option', n, { value: v })); s.value = String(value); s.addEventListener('change', () => { go(s.value); $(id)?.focus() }); d.append(el('label', name, { htmlFor: id }), s); return d }
    $('choose').replaceChildren(pick('c-kind', W.kind, [['bars', W.bars], ['line', W.line]], c.kind, v => set({ kind: v })), pick('c-along', W.along, every, c.along, v => set({ along: +v })), pick('c-up', W.up, counted, c.up ?? -1, v => set({ up: +v < 0 ? null : +v })), ...c.up === null ? [] : [pick('c-how', W.how, [['sum', W.sum], ['average', W.average]], c.how, v => set({ how: v }))],
        pick('c-each', W.each, [[-1, W.none], ...every.filter(([i]) => i !== c.along)], c.each ?? -1, v => set({ each: +v < 0 ? null : +v })), pick('c-order', W.order, [['table', t.columns[c.along].kind === 'date' ? W.dates : W.table], ['size', W.size]], order, v => set({}, { order: v })), pick('c-first', W.first, ns.map(n => [n, n ? W.only(n) : W.all]), first, v => set({}, { first: +v })))
}

// In words: what the model gets is said before the press, and what it proposes is shown before anything is done.
const gets = () => { $('gets').textContent = $('names').checked ? W.gets(t.columns.map(c => c.name).join(', ')) : W.gets0 }; $('names').addEventListener('change', gets)
function closeOffer() { offered = null; $('proposal').hidden = true }
const busy = on => { $('press').hidden = on; $('stop').hidden = !on }
$('form').addEventListener('submit', async e => {
    e.preventDefault(); if (waiting || !t) return; closeOffer(); const q = $('ask').value.trim(), names = $('names').checked, bad = !q ? W.empty : q.length > MOST.question ? W.long : secret(q) ? W.secret : names && t.columns.some(c => secret(c.name)) ? W.secretName : ''; if (bad) { $('says').textContent = bad; return $('ask').focus() }
    const mine = t, text = asking(q, t.columns, names), stop = waiting = new AbortController(); $('wrote').textContent = text; $('says').textContent = W.asking; busy(true); $('stop').focus(); let back = $('press')
    try {
        const answer = await pretend(text, { bad: $('bad').value, signal: stop.signal }); if (mine !== t) return; const s = steps(answer, t.columns); if (!s) { $('says').textContent = W.dropped; return }
        offered = s; $('steps').replaceChildren(...s.map(x => el('li', inWords(x)))); $('says').textContent = ''; $('proposal').hidden = false; back = $('proposes')
    } catch { if (mine === t) $('says').textContent = stop.signal.aborted ? W.stopped : W.failed } finally { if (waiting === stop) waiting = null; busy(false); if (mine === t) back.focus() }
})
$('stop').addEventListener('click', () => waiting?.abort())
$('go').addEventListener('click', () => { now = offered; titled = false; closeOffer(); show(); $('says').textContent = W.done; $('chart').focus(); $('chart').scrollIntoView({ block: 'nearest' }) })
$('leave').addEventListener('click', () => { closeOffer(); $('ask').focus() })

const save = (blob, name) => { const u = URL.createObjectURL(blob), a = el('a', '', { href: u, download: name }); a.click(); setTimeout(() => URL.revokeObjectURL(u), 10000); $('saved').textContent = W.saved(name) }, fileName = end => unlike(clean($('title').value, lang === 'pt' ? 'grafico' : 'chart'), end, given)
$('picture').addEventListener('click', async () => save(await png(drawing(Math.max(720, Math.min(wide, 960)), LIGHT)), fileName('png'))); $('rows').addEventListener('click', () => save(new Blob([csv(grid(true), lang)], { type: 'text/csv' }), fileName('csv')))
$('title').addEventListener('input', () => { titled = !!$('title').value.trim(); draw() })
// A file counts only when it can be read as a table, and when nothing newer came while it opened. Else what one had stays (after cg-2.send.conductor).
let pause, newest = 0; const newer = () => { clearTimeout(pause); $('file-says').textContent = ''; return ++newest }
$('text').addEventListener('input', () => { newer(); pause = setTimeout(take, 250) }); $('example').addEventListener('click', () => { newer(); $('text').value = W.sample; $('ask').value = W.sampleAsk; take() })
$('file').addEventListener('change', async () => {
    const f = $('file').files[0]; $('file').value = ''; if (!f) return; const mine = newer(), no = code => { if (mine === newest) $('file-says').replaceChildren(note(`${f.name}: ${W.faults[code]}${$('text').value.trim() ? ` ${W.kept}` : ''}`)) }; if (f.size > BIG.bytes) return no('bytes')
    let text; try { text = read(new Uint8Array(await f.arrayBuffer())) } catch { text = null } if (mine !== newest) return; if (text === null) return no('file'); try { table(text, lang) } catch (e) { if (!(e instanceof Fault)) throw e; if (e.code !== 'ask') return no(e.code) } $('text').value = text; take()
})
new ResizeObserver(() => { if (data && $('chart').clientWidth !== wide) draw() }).observe($('chart')); dark.addEventListener('change', () => data && draw())
