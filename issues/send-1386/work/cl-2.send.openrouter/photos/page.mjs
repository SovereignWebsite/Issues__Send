// page.mjs: many photos at once, with new names and another size. Each new name is shown before anything is made. A model may choose the steps; it gets the question, and nothing about the photos.
import { open, make, head, LIMITS, TYPES, Trouble } from '../../../../send-1388/work/cl-2.send.tools/photo/picture.mjs'
import { zip } from '../../../../send-1388/work/cl-2.send.tools/photo/shop.mjs'
import { look as secret } from '../../../../send-1160/work/cl-2.send.openrouter/api/look.mjs'
import { clean, unlike } from '../trial/names.mjs'
import { read, fits, will, asking, MOST } from './steps.mjs'
import { taken } from './taken.mjs'
import { pretend, six } from './pretend.mjs'
import { W, lang } from './words.mjs'

const $ = id => document.getElementById(id), el = (tag, text, more = {}) => { const e = document.createElement(tag); if (text !== undefined) e.textContent = text; for (const [k, v] of Object.entries(more)) k in e ? e[k] = v : e.setAttribute(k, v); return e }
document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en-GB'; document.title = W.title; for (const e of document.querySelectorAll('[data-w]')) e.textContent = W[e.dataset.w]; $('file').setAttribute('aria-label', W.open); $('wrote').setAttribute('aria-label', W.wrote)
Object.assign($('other'), { href: lang === 'pt' ? '?' : '?lang=pt', hreflang: lang === 'pt' ? 'en' : 'pt', lang: lang === 'pt' ? 'en' : 'pt', textContent: W.other }); for (const [v, t] of Object.entries(W.bads)) $('bad').append(el('option', t, { value: v }))
const START = [{ do: 'name', parts: [{ part: 'old' }] }, { do: 'size', longest: 1600 }], given = new Set(), weight = n => `${new Intl.NumberFormat(lang === 'pt' ? 'pt-PT' : 'en-GB', { maximumFractionDigits: 1 }).format(n / (n < 1e6 ? 1e3 : 1e6))} ${n < 1e6 ? 'KB' : 'MB'}`
let photos = [], out = [], now = START, skipped = [], large = [], agreed = false, turn = 0, waiting = null, offered = null, ready = null, working = null
const note = (text, button, press) => { const p = el('div', text, { className: 'note' }); if (button) { const r = el('div', undefined, { className: 'row' }); r.append(el('button', button, { type: 'button', onclick: press })); p.append(r) } return p }

/** Counted first, by what each file says about itself. Nothing is opened as a picture before that. */
async function take(files = null) {
    const mine = ++turn; waiting?.abort(); forget(); working = null; offer(null); photos = []; out = []; skipped = []; large = []; agreed = false; now = START; $('says').textContent = ''; $('read').textContent = W.reading; let all = 0
    $('right').hidden = $('talk').hidden = true
    $('halt').hidden = true
    $('list').replaceChildren()
    // Reserve the example's turn at the click, before the six pictures are prepared.
    if (files === null) {
        try { files = await six() }
        catch { if (mine === turn) $('read').textContent = W.exampleFailed; return }
        if (mine !== turn) return
        $('ask').value = W.sampleAsk
    }
    for (const f of files) {
        const no = why => skipped.push(`${f.name}: ${W.why[why]}`); if (photos.length + large.length >= LIMITS.files) { no('many'); continue } if (f.size > LIMITS.bytes) { no('large'); continue } if (all + f.size > LIMITS.all) { no('all'); continue }
        let b, h; try { b = new Uint8Array(await f.arrayBuffer()); h = head(b) } catch (e) { if (mine !== turn) return; no(e instanceof Trouble ? e.code : 'damaged'); continue } if (mine !== turn) return
        if (h.moves) { no('moves'); continue } if (!(h.width > 0 && h.height > 0)) { no('damaged'); continue } const dots = h.width * h.height; if (dots > LIMITS.source || Math.max(h.width, h.height) > LIMITS.side) { no('dots'); continue } all += f.size
        const t = taken(b), side = t.side, p = { file: f, name: f.name, kind: h.kind, width: side ? h.height : h.width, height: side ? h.width : h.height, at: t.at, said: t.at, place: t.place, seen: el('canvas', undefined, { width: 1, height: 1, ariaHidden: 'true' }) }; (dots > LIMITS.easy ? large : photos).push(p)
    }
    if (mine !== turn) return; report(); show(); thumbs(mine)
}
/** Small pictures, one after the other, so that a phone never holds two large ones. */
async function thumbs(mine) { for (const p of photos) { if (mine !== turn) return; if (p.seen.width > 1) continue; try { const i = await createImageBitmap(p.file, { resizeWidth: Math.max(1, Math.round(128 * Math.min(1, p.width / p.height))), resizeQuality: 'medium' }); p.seen.width = i.width; p.seen.height = i.height; p.seen.getContext('2d').drawImage(i, 0, 0); i.close() } catch { /* making it will say why */ } } }
function report() {
    const say = [el('p', W.got(photos.length), { className: 'small' })], undated = photos.filter(p => !p.said), place = photos.filter(p => p.place).length; if (place) say.push(el('p', W.place(place), { className: 'small' }))
    if (undated.length) say.push(note(W.noDate(undated.length), undated.some(p => !p.at) && W.useFile, () => { const two = n => String(n).padStart(2, '0'); for (const p of undated) { const d = new Date(p.file.lastModified); p.at = `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())} ${two(d.getHours())}:${two(d.getMinutes())}:${two(d.getSeconds())}` } report(); show(); $('will').focus() }))
    if (large.length && !agreed) say.push(note(W.large(large.length), W.along, () => { agreed = true; photos.push(...large); report(); show(); thumbs(turn); $('will').focus() })); if (skipped.length) say.push(note(`${W.skipped} ${skipped.slice(0, 5).join(' · ')}${skipped.length > 5 ? ` · +${skipped.length - 5}` : ''}`)); $('read').replaceChildren(...say)
}

function show() {
    forget(); $('right').hidden = $('talk').hidden = !photos.length; if (!photos.length) return; out = will(photos, now, W.word, W.undated)
    $('list').replaceChildren(...out.map(o => { const li = el('li'), d = el('div'); d.append(el('b', o.name), el('span', W.was(o.photo.name), { className: 'small' }), el('span', `${o.photo.width} × ${o.photo.height}${o.width === o.photo.width ? '' : ` → ${o.width} × ${o.height}`}`, { className: 'small' })); li.append(o.photo.seen, d); return li })); $('make').textContent = W.make(out.length); choices()
}
/** What was made belongs to the old choices, so it goes away with them. */
function forget() { working?.abort(); ready = null; $('save').hidden = true; $('make').hidden = false; $('news').textContent = '' }
const step = k => now.find(s => s.do === k), part = k => step('name')?.parts.find(p => p.part === k)
function choices() {
    const put = (k, s) => { const next = [...now.filter(x => x.do !== k), ...s ? [s] : []]; now = fits(next) ?? now; show() }, parts = more => { const all = { text: part('text'), date: part('date'), number: part('number'), old: part('old'), ...more }, known = (step('name')?.parts ?? []).map(p => p.part), list = [...new Set([...known, 'text', 'date', 'number', 'old'])].map(k => all[k]).filter(Boolean); put('name', { do: 'name', parts: list.length ? list : [{ part: 'old' }] }) }
    const field = (id, name, e) => { const d = el('div'); e.id = id; d.append(el('label', name, { htmlFor: id }), e); return d }, pick = (id, name, options, value, go) => { const e = el('select'); for (const [v, t] of options) e.append(el('option', t, { value: v })); e.value = String(value); e.addEventListener('change', () => { go(e.value); $(id).focus() }); return field(id, name, e) }, sizes = [...new Set([0, 1080, 1600, 2400, step('size')?.longest ?? 0])].sort((a, b) => a - b)
    const text = el('input', undefined, { value: part('text')?.is ?? '', maxLength: MOST.text, autocomplete: 'off' }); text.addEventListener('input', () => { const at = text.selectionStart; parts({ text: text.value.trim() ? { part: 'text', is: text.value } : null }); $('c-text').focus(); $('c-text').setSelectionRange(at, at) })
    $('choose').replaceChildren(field('c-text', W.text, text), pick('c-date', W.date, [['', W.none], ['day', W.day], ['month', W.month], ['year', W.year]], part('date')?.as ?? '', v => parts({ date: v ? { part: 'date', as: v } : null })), pick('c-number', W.number, [['', W.noNumber], ['all', W.all], ['day', W.each]], part('number')?.each ?? '', v => parts({ number: v ? { part: 'number', each: v } : null })), pick('c-old', W.old, [['', W.drop], ['y', W.keep]], part('old') || !step('name') ? 'y' : '', v => parts({ old: v ? { part: 'old' } : null })),
        pick('c-order', W.order, [['chosen', W.chosen], ['date', W.byDate], ['name', W.byName]], step('order')?.by ?? 'chosen', v => put('order', { do: 'order', by: v })), pick('c-size', W.size, sizes.map(n => [n, n ? W.mail(n) : W.same]), step('size')?.longest ?? 0, v => put('size', +v ? { do: 'size', longest: +v } : null)), pick('c-format', W.format, [['', W.asIs], ['jpeg', 'JPEG'], ['webp', 'WebP'], ['png', 'PNG']], step('format')?.as ?? '', v => put('format', v ? { do: 'format', as: v } : null)))
}

const inWords = s => s.do === 'order' ? W.step.order[s.by] : s.do === 'name' ? W.step.name(s.parts.map(p => p.part === 'text' ? p.is : p.part === 'date' ? `[${W.parts[p.as]}]` : `[${W.parts[p.part]}]`).join(' - ')) : s.do === 'size' ? W.step.size(s.longest) : W.step.format(s.as.toUpperCase())
function offer(s) { offered = s; $('proposal').hidden = !s; if (s) $('steps').replaceChildren(...s.map(x => el('li', inWords(x)))) }
$('form').addEventListener('submit', async e => {
    e.preventDefault(); if (waiting || !photos.length) return; offer(null); const q = $('ask').value.trim(), bad = !q ? W.empty : q.length > MOST.question ? W.long : secret(q) ? W.secret : ''; if (bad) { $('says').textContent = bad; return $('ask').focus() }
    const mine = turn, text = asking(q), stop = waiting = new AbortController(); $('wrote').textContent = text; $('says').textContent = W.asking; $('press').hidden = true; $('stop').hidden = false; $('stop').focus(); let back = $('press')
    try { const s = read(await pretend(text, { bad: $('bad').value, signal: stop.signal })); if (mine !== turn) return; $('says').textContent = s ? '' : W.dropped; if (s) { offer(s); back = $('proposes') } } catch { if (mine === turn) $('says').textContent = stop.signal.aborted ? W.stopped : W.failed } finally { waiting = null; $('press').hidden = false; $('stop').hidden = true; if (mine === turn) back.focus() }
})
$('stop').addEventListener('click', () => waiting?.abort()); $('leave').addEventListener('click', () => { offer(null); $('ask').focus() })
$('go').addEventListener('click', () => { now = [...now.filter(s => !offered.some(o => o.do === s.do)), ...offered]; offer(null); show(); $('says').textContent = W.used; $('will').focus() })

// One photo after the other, and nothing is saved before the second press.
$('make').addEventListener('click', async () => {
    const stop = working = new AbortController(), list = out, done = [], lost = []; $('make').hidden = true; $('halt').hidden = false; $('halt').focus()
    for (const [i, o] of list.entries()) { $('news').textContent = W.making(i + 1, list.length); let pic; try { pic = await open(o.photo.file, undefined, agreed); const got = await make(pic, { width: o.width, height: o.height }, { type: TYPES[o.kind], quality: 0.85 }); done.push({ name: o.name, bytes: new Uint8Array(await got.blob.arrayBuffer()), type: got.blob.type }) } catch (e) { lost.push(`${o.photo.name}: ${W.why[e.code] ?? W.why.damaged}`) } finally { pic?.close() } if (stop.signal.aborted) break }
    if (working !== stop) return
    $('halt').hidden = true; if (stop.signal.aborted) { if (working === stop) { working = null; $('make').hidden = false; $('news').textContent = W.stopped; $('make').focus() } return } working = null
    $('news').textContent = `${done.length ? W.done(done.length, weight(done.reduce((n, d) => n + d.bytes.length, 0))) : ''}${lost.length ? ` ${W.still(lost.length)} ${lost.slice(0, 5).join(' · ')}` : ''}`; if (!done.length) { $('make').hidden = false; return } ready = done; $('save').textContent = W.save(done.length); $('save').hidden = false; $('save').focus()
})
$('halt').addEventListener('click', () => working?.abort())
$('save').addEventListener('click', () => { const one = ready.length === 1, blob = one ? new Blob([ready[0].bytes], { type: ready[0].type }) : zip(ready), name = one ? ready[0].name : unlike(clean(part('text')?.is ?? '', W.zip), 'zip', given), u = URL.createObjectURL(blob); el('a', '', { href: u, download: name }).click(); setTimeout(() => URL.revokeObjectURL(u), 10000); $('news').textContent = W.saved(name) })
$('file').addEventListener('change', () => { const f = [...$('file').files]; $('file').value = ''; if (f.length) take(f) }); $('example').addEventListener('click', () => take())
addEventListener('dragover', e => { e.preventDefault(); document.querySelector('main').classList.add('over') }); addEventListener('dragleave', e => { if (!e.relatedTarget) document.querySelector('main').classList.remove('over') }); addEventListener('drop', e => { e.preventDefault(); document.querySelector('main').classList.remove('over'); const f = [...e.dataTransfer?.files ?? []]; if (f.length) take(f) })
