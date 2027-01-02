// page.mjs: several texts as one report. The pages are made here, without any model. A model may choose the steps; it gets the question and the titles, and nothing of what stands in the texts.
import { makePdf } from '../../../../send-1383/work/cl-2.send.tools/trial/make-pdf.mjs'
import { webPage } from '../../../../send-1383/work/cl-2.send.tools/trial/web-page.mjs'
import { look as secret } from '../../../../send-1160/work/cl-2.send.openrouter/api/look.mjs'
import { read as plain } from '../trial/table.mjs'
import { clean, unlike } from '../trial/names.mjs'
import { part, whole, MOST as BIG } from './join.mjs'
import { read, run, asking, MOST } from './steps.mjs'
import { pretend, THREE } from './pretend.mjs'
import { W, lang } from './words.mjs'

const $ = id => document.getElementById(id), el = (tag, text, more = {}) => { const e = document.createElement(tag); if (text !== undefined) e.textContent = text; for (const [k, v] of Object.entries(more)) k in e ? e[k] = v : e.setAttribute(k, v); return e }
document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en-GB'; document.title = W.page; for (const e of document.querySelectorAll('[data-w]')) e.textContent = W[e.dataset.w]; $('file').setAttribute('aria-label', W.open); $('wrote').setAttribute('aria-label', W.wrote)
Object.assign($('other'), { href: lang === 'pt' ? '?' : '?lang=pt', hreflang: lang === 'pt' ? 'en' : 'pt', lang: lang === 'pt' ? 'en' : 'pt', textContent: W.other }); for (const [v, t] of Object.entries(W.bads)) $('bad').append(el('option', t, { value: v })); for (const [v, t] of Object.entries(W.looks)) $('look').append(el('option', t, { value: v })); $('language').value = document.documentElement.lang; $('title').value = W.first; $('title').maxLength = BIG.title
const given = new Set(), SHOWN = 12, FONTS = new URL('../../../../send-1383/work/cl-2.send.tools/trial/fonts/', import.meta.url), CONTENTS = { 'pt-PT': 'Índice', 'es-ES': 'Índice', 'fr-FR': 'Sommaire', 'de-DE': 'Inhalt', 'it-IT': 'Indice' }
let parts = [], skipped = [], plainly = false, turn = 0, waiting = null, offered = null, made = null, drawn = 0, wait = 0, drawing = null, queue = Promise.resolve()
const note = (text, button, press) => { const p = el('div', text, { className: 'note' }); if (button) { const r = el('div', undefined, { className: 'row' }); r.append(el('button', button, { type: 'button', onclick: press })); p.append(r) } return p }

// The texts. What came stays when something else cannot be opened.
/** A text comes in, or the reason why not. Counted before it is read. */
function put(name, text) { if (!text.trim()) return 'empty'; if (parts.length >= BIG.texts) return 'many'; if (parts.reduce((n, p) => n + p.source.length, 0) + text.length > BIG.letters) return 'letters'; try { parts.push({ ...part(name, text, plainly), name, source: text }) } catch { return 'damaged' } return null }
/** One batch of files after the other, in the order in which they were chosen. */
function take(files) {
    const example = $('example')
    example.disabled = true
    const batch = queue = queue.then(async () => {
        skipped = []; for (const f of files) { let why; if (f.size > BIG.bytes) why = 'large'; else try { const t = plain(new Uint8Array(await f.arrayBuffer())); why = t === null ? 'file' : put(f.name, t) } catch { why = 'damaged' } if (why) skipped.push(`${f.name}: ${W.why[why]}`) } changed(); list()
    }).finally(() => { if (queue === batch) example.disabled = false })
    return batch
}
/** Another list or another title: what a model proposed belongs to the old ones. */
function changed(ms = 0) { turn++; waiting?.abort(); offer(null); $('says').textContent = ''; later(ms) }
function list(focus) {
    $('right').hidden = $('talk').hidden = !parts.length
    $('list').replaceChildren(...parts.map((p, i) => {
        const li = el('li'), row = el('div'), tools = el('span', undefined, { className: 'tools' }), move = to => { parts.splice(to, 0, ...parts.splice(i, 1)); changed(); list(to < i ? `up${to}` : `down${to}`) }, button = (id, text, name, press, off) => el('button', text, { type: 'button', id: `${id}${i}`, 'aria-label': name, 'aria-disabled': String(!!off), onclick: () => off || press() })
        const title = el('input', undefined, { value: p.title, maxLength: BIG.title, autocomplete: 'off', 'aria-label': W.called(i + 1), id: `t${i}` })
        title.addEventListener('input', () => {
            p.title = title.value.trim() || p.name
            for (const action of ['up', 'down', 'off']) $(action + i).setAttribute('aria-label', W[action](p.title))
            changed(300)
        })
        title.addEventListener('change', () => { title.value = p.title })
        tools.append(button('up', '↑', W.up(p.title), () => move(i - 1), i === 0), button('down', '↓', W.down(p.title), () => move(i + 1), i === parts.length - 1), button('off', '✕', W.off(p.title), () => { parts.splice(i, 1); changed(); list(parts.length ? `off${Math.min(i, parts.length - 1)}` : 'example') })); row.append(title); const under = el('p', undefined, { className: 'small' }); under.append(el('span', W.counts(p.words, p.heads)), tools); li.append(row, under); return li
    })); if (focus) $(focus).focus()
    const found = parts.filter(p => p.found).length, pictures = parts.reduce((n, p) => n + p.pictures, 0), again = to => () => { plainly = to; parts = parts.map(p => ({ ...p, ...part(p.name, p.source, plainly), title: p.title })); changed(); list(); $('read').querySelector('button')?.focus() }
    $('read').replaceChildren(...[skipped.length && note(`${W.skipped} ${skipped.slice(0, 5).join(' · ')}${skipped.length > 5 ? ` · +${skipped.length - 5}` : ''}`), parts.length === 1 && note(W.few), found && note(W.found(found), W.plainly, again(true)), plainly && parts.length && note('', W.again, again(false)), pictures && note(W.pictures(pictures))].filter(Boolean))
}

// The pages: made anew after each change, and saved only by a press.
const files = new Map(), fontFile = name => { if (!files.has(name)) files.set(name, fetch(new URL(name, FONTS)).then(async r => { if (!r.ok) throw new Error(name); return new Uint8Array(await r.arrayBuffer()) }).catch(e => { files.delete(name); throw e })); return files.get(name) }
const faces = new Map(), fileOf = font => { const [f, style, set] = font.split('/'); return f === 'signs' ? `page-signs-${style}.ttf` : `page-${f}-${set}-${({ '': '400-normal', b: '700-normal', i: '400-italic', bi: '700-italic' })[style]}.ttf` }
let releaseTimer = null
function later(ms) {
    made = null
    $('news').textContent = parts.length ? W.making : ''
    clearTimeout(wait)
    // Let a pending save follow the replacement drawing when this timer never runs.
    releaseTimer?.()
    const mine = ++drawn
    drawing = new Promise(ok => {
        releaseTimer = ok
        wait = setTimeout(() => {
            releaseTimer = null
            ok(draw(mine))
        }, ms)
    })
}
async function draw(mine) {
    if (!parts.length) return; const language = $('language').value, pt = language === 'pt-PT', o = { tokens: whole($('title').value.trim() || W.first, parts), lang: language, look: $('look').value, colour: '#0b7570', size: 'A4', logo: null, contents: $('contents').checked ? CONTENTS[language] ?? 'Contents' : null, picture: () => null, words: { picture: pt ? 'Imagem' : 'Picture', done: pt ? 'feito' : 'done', open: pt ? 'por fazer' : 'not done' } }
    try { const got = await makePdf({ ...o, fontFile }); await paper(got.pages.slice(0, SHOWN), got.pages.length, mine); if (mine !== drawn) return; made = { bytes: got.bytes, title: got.title, options: o }; $('news').textContent = W.made(got.pages.length); $('rest').textContent = got.pages.length > SHOWN ? W.rest(got.pages.length - SHOWN) : ''; $('notes').replaceChildren(...got.lost.length ? [note(W.lost(got.lost.slice(0, 20).join(' ')))] : []) }
    catch { if (mine === drawn) { $('news').textContent = W.wrong; $('pages').replaceChildren(); $('rest').textContent = ''; $('notes').replaceChildren() } }
}
/** The pages on the screen, drawn from what the maker of the PDF wrote down, with the same letters. After page.mjs of cl-2.send.tools. */
async function paper(pages, all, mine) {
    for (const font of new Set(pages.flatMap(p => p.ops.filter(o => o[0] === 'text').map(o => o[1])))) if (!faces.has(font)) { const family = `r${faces.size}`, face = new FontFace(family, await fontFile(fileOf(font))); faces.set(font, family); document.fonts.add(await face.load()) } if (mine !== drawn) return
    $('pages').replaceChildren(...pages.map((page, n) => {
        const k = 800 / page.width, c = el('canvas', undefined, { width: 800, height: Math.round(page.height * k), role: 'img', 'aria-label': W.sheet(n + 1, all) }), g = c.getContext('2d'); g.scale(k, k); g.fillStyle = '#fff'; g.fillRect(0, 0, page.width, page.height)
        for (const [what, ...a] of page.ops) { if (what === 'text') { const [font, size, colour, text, x, y] = a; g.font = `${size}px ${faces.get(font)}`; g.fillStyle = colour; g.fillText(text, x, y) } else if (what === 'box') { const [x, y, w, h, colour, round] = a; g.fillStyle = colour; g.beginPath(); g.roundRect(x, y, w, h, round); g.fill() } else if (what === 'line') { const [points, width, colour, closed] = a; g.beginPath(); points.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); if (closed) g.closePath(); g.lineWidth = width; g.strokeStyle = colour; g.stroke() } } return c
    }))
}
/** What is saved is what stands there now, also when somebody presses before the pages have caught up. */
const save = (end, type, data) => async () => { let d; do { d = drawing; await d } while (d !== drawing); if (!made) return; const name = unlike(clean(made.title, W.file), end, given), u = URL.createObjectURL(new Blob([data()], { type })); el('a', '', { href: u, download: name }).click(); setTimeout(() => URL.revokeObjectURL(u), 10000); $('news').textContent = W.saved(name) }
$('pdf').addEventListener('click', save('pdf', 'application/pdf', () => made.bytes)); $('web').addEventListener('click', save('html', 'text/html', () => webPage({ ...made.options, title: made.title })))
$('title').addEventListener('input', () => later(300)); for (const id of ['look', 'language', 'contents']) $(id).addEventListener('change', () => later(0))

// The question to a model.
const inWords = s => s.do === 'title' ? W.step.title(s.is) : s.do === 'order' ? W.step.order(s.as.map(n => parts[n - 1].title)) : s.do === 'name' ? W.step.name(parts[s.text - 1].title, s.is) : s.do === 'contents' ? W.step.contents(s.show) : W.step.look[s.as]
function offer(s) { offered = s; $('proposal').hidden = !s; if (s) $('steps').replaceChildren(...s.map(x => el('li', inWords(x)))) }
$('form').addEventListener('submit', async e => {
    e.preventDefault(); if (waiting || !parts.length) return; offer(null); const q = $('ask').value.trim(), titles = parts.map(p => p.title), bad = !q ? W.empty : q.length > MOST.question ? W.long : [q, ...titles].some(t => secret(t)) ? W.secret : ''; if (bad) { $('says').textContent = bad; return $('ask').focus() }
    const mine = turn, text = asking(q, titles), stop = waiting = new AbortController(); $('wrote').textContent = text; $('says').textContent = W.asking; $('press').hidden = true; $('stop').hidden = false; $('stop').focus(); let back = $('press')
    try { const s = read(await pretend(text, { bad: $('bad').value, signal: stop.signal }), titles.length); if (mine !== turn) return; $('says').textContent = s ? '' : W.dropped; if (s) { offer(s); back = $('proposes') } } catch { if (mine === turn) $('says').textContent = stop.signal.aborted ? W.stopped : W.failed } finally { waiting = null; $('press').hidden = false; $('stop').hidden = true; if (mine === turn) back.focus() }
})
$('stop').addEventListener('click', () => waiting?.abort()); $('leave').addEventListener('click', () => { offer(null); $('ask').focus() })
$('go').addEventListener('click', () => { const next = run({ title: $('title').value, parts, contents: $('contents').checked, look: $('look').value }, offered); parts = next.parts; $('title').value = next.title; $('contents').checked = next.contents; $('look').value = next.look; changed(); list(); $('says').textContent = W.used; $('report').focus() })

$('file').addEventListener('change', () => { const f = [...$('file').files]; $('file').value = ''; if (f.length) take(f) })
$('example').addEventListener('click', () => {
    if ($('example').disabled) return
    if ((parts.length || $('ask').value.trim()) && !confirm(W.replace)) return
    parts = []; skipped = []
    for (const [name, text] of THREE[lang]) put(name, text)
    $('ask').value = W.sampleAsk; changed(); list()
})
$('add').addEventListener('click', () => { const t = $('paste').value, why = put(W.pasted(parts.length + 1), t); skipped = why ? [why === 'empty' ? W.nothing2 : `${W.pasted(parts.length + 1)}: ${W.why[why]}`] : []; if (!why) { $('paste').value = ''; changed() } list(); $('paste').focus() })
addEventListener('dragover', e => { e.preventDefault(); document.querySelector('main').classList.add('over') }); addEventListener('dragleave', e => { if (!e.relatedTarget) document.querySelector('main').classList.remove('over') }); addEventListener('drop', e => { e.preventDefault(); document.querySelector('main').classList.remove('over'); const f = [...e.dataTransfer?.files ?? []]; if (f.length) take(f) })
