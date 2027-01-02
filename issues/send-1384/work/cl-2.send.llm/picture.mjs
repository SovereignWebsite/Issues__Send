/** The second trial page of #1384: a picture whose words are translated. The reader is made up (pretend-picture.mjs), and the page has no network. */
import { give, MOST as SENDS } from './give.mjs'
import { asFile } from './turn.mjs'
import { check, LANGUAGES } from './check.mjs'
import { open, places, ground, fits, paint, nameFor } from './paint.mjs'
import { poster, read, FACES } from './pretend-picture.mjs'

const $ = id => document.getElementById(id), el = (tag, set = {}, ...inside) => { const e = Object.assign(document.createElement(tag), set); e.append(...inside); return e }
const button = (textContent, onclick) => el('button', { type: 'button', textContent, onclick }), plural = (k, s) => `${k} ${s}${k === 1 ? '' : 's'}`
const SAYS = {
    blocked: 'Your browser did not let this page open Send. Allow it for this page and press again, or save it.', empty: 'There is nothing in it yet.', large: 'This picture is too large for Send, which takes up to 30 MB. Nothing was sent. Save it.',
    silent: 'Send has not asked for it yet. If its window shows a fault, close it and save the picture here.', taken: 'Send has it, and nothing is sent yet. In its window you choose who can open it.', sent: 'Send says that it was sent. This page does not learn to whom.',
    stopped: 'It was not sent. It is still here.', closed: 'The window of Send was closed. This page did not hear that it was sent. It is still here.',
}
const OPEN = { large: 'This file is too large: 10 MB fit.', kind: 'This is not a PNG, a JPEG or a WebP.', pixels: 'This picture has too many points: 16 million fit, such as 4000 by 4000.', broken: 'This picture does not open. The file may be damaged.', late: 'This picture takes too long to open.' }
const FAULT = { stopped: 'Stopped.', broken: 'The reader broke off.', refused: 'The reader refused.' }
/** has: { canvas, name, example }. now: { from, to, keep, rows: [{ place, was, result, look, fit, found, fine, row }] }. fresh: the new picture as a file, or null when it is not made or is old */
let has = null, now = null, fresh = null, stopper = null, going = null, turn = 0

const said = (a, b) => `${a ? `“${a}” is missing` : ''}${a && b ? ', and ' : ''}${b ? `“${b}” came` : ''}`
const why = f => ({
    empty: () => 'There is no translation. The old words stay in the picture.', number: () => `A number does not fit: ${said(f.was, f.is)}.`, day: () => `A day or a month does not fit: ${said(f.was, f.is)}.`, hour: () => `An hour changed: ${f.was} became ${f.is}. Is that the same time of day?`,
    clock: () => `Morning or afternoon? The ${LANGUAGES[now.from]} does not say it, and the reader may understand the other one.`, name: () => `“${f.was}” should stay as it is, and it is not there.`,
    long: () => 'This is too long for its place. The old words stay in the picture until it is shorter.', busy: () => 'The ground is not calm here. One will see the patch.',
})[f.kind]()
const marked = () => now.rows.filter(r => r.found.length && !r.fine), stays = r => !r.fit

async function bring(file, example = false) {
    const mine = ++turn, tell = t => { $('told').textContent = t }; stopper?.abort(); going?.stop(); has = now = fresh = null; for (const id of ['have', 'done', 'out', 'fresh']) $(id).hidden = true; $('old').replaceChildren(); $('new').replaceChildren(); tell('Opening it…')
    let got; try { got = await open(file) } catch (e) { if (mine === turn) tell(OPEN[e.message] ?? OPEN.broken); return } if (mine !== turn) return
    has = { canvas: got.canvas, name: file.name, example }; has.canvas.setAttribute('role', 'img'); has.canvas.setAttribute('aria-label', 'Your picture, with a frame around each text that was found')
    $('old').append(has.canvas); $('what').textContent = `${example ? 'The example' : file.name}, ${has.canvas.width} by ${has.canvas.height} points.${got.moving ? ' It moves: only its first picture is taken.' : ''}`; $('keep').value = example ? 'Marlow' : ''; $('have').hidden = false; tell(''); $('go').focus()
}

function look(r) {
    const ctx = has.canvas.getContext('2d'); r.fit = r.result.trim() ? fits(ctx, r.place, r.result) : null
    r.found = [...check(r.was, r.result, now), ...r.result.trim() && !r.fit ? [{ kind: 'long' }] : [], ...r.look.busy && !stays(r) ? [{ kind: 'busy' }] : []]
    const at = r.row.querySelector('.mark'), on = r.found.length && !r.fine; r.row.classList.toggle('marked', !!on); at.hidden = !on
    at.replaceChildren(...on ? [el('span', { textContent: r.found.map(why).join(' ') }), ...stays(r) ? [] : [button('It is right', () => { r.fine = true; look(r); sum(); r.row.querySelector('.is').focus() })]] : [])
}
function sum() {
    const n = marked().length; $('marks').textContent = (n ? `${plural(n, 'text')} to look at.` : 'No marks.') + ' This page finds only numbers, days, names and words that do not fit. A text without a mark can be wrong too.'; $('next').hidden = !n; along()
}
function along() {
    if (!fresh) return; const same = now.rows.filter(stays).length, n = marked().length
    $('along').replaceChildren(el('li', { textContent: `The new picture, ${Math.max(1, Math.round(fresh.size / 1024))} KB, as a PNG. Not the old one` }), ...same ? [el('li', { textContent: `${plural(same, 'text')} with the old words` })] : [], ...n ? [el('li', { textContent: `${plural(n, 'text')} that you have not looked at` })] : [])
}
/** Something changed: the new picture that stands there is old. */
function old() { if (!fresh) return; fresh = null; going?.stop(); $('out').hidden = $('fresh').hidden = true; $('new').replaceChildren(); $('made').textContent = 'Something changed. Make the new picture again.' }

async function run() {
    const mine = has, from = $('from').value, to = $('to').value, tell = t => { $('told').textContent = t }; if (!mine) return; if (from === to) return tell('Both languages are the same.')
    old(); $('made').textContent = ''; $('done').hidden = true; now = null; const signal = stopper = new AbortController(); $('go').disabled = true; $('stop').hidden = false; tell('Looking for words…'); let got, end
    try { got = await read({ example: mine.example, stop: signal.signal, face: $('face').value }) } catch (e) { end = FAULT[e.message] ?? 'Something broke.' }
    $('go').disabled = false; $('stop').hidden = true; if (mine !== has) return; if (end) return tell(`${end} There are no words. It cost nothing.`)
    // a place keeps the number it had in the answer, so that its translation is its own
    const { width: W, height: H } = mine.canvas, numbered = (Array.isArray(got.found) ? got.found : []).map((f, i) => ({ f, i })), safe = numbered.map(({ f, i }) => ({ i, p: places([f], W, H).list[0] })).filter(s => s.p), few = safe.slice(0, 200), left = numbered.length - few.length, results = Array.isArray(got.results?.[to]) ? got.results[to] : []
    if (!few.length) return tell('No words were found in it. It cost nothing.')
    const ctx = mine.canvas.getContext('2d'); now = { from, to, keep: $('keep').value.split(',').map(w => w.trim()).filter(Boolean) }
    now.rows = few.map(({ p, i }, n) => {
        const r = { place: p, was: p.text, result: typeof results[i] === 'string' ? results[i].replace(/\s+/g, ' ').trim().slice(0, 1000) : '', look: ground(ctx, p), fine: false, found: [] }, touch = () => { r.fine = false; old(); look(r); sum() }
        const was = el('textarea', { rows: 1, lang: from, value: r.was, ariaLabel: `Text ${n + 1}, as it was read`, oninput: () => { r.was = was.value; touch() } }), is = el('textarea', { className: 'is', rows: 1, lang: to, value: r.result, ariaLabel: `Text ${n + 1}, in ${LANGUAGES[to]}`, oninput: () => { r.result = is.value; touch() } })
        r.row = el('li', {}, el('div', {}, el('span', { className: 'n', textContent: n + 1 }), was), el('div', {}, el('span', { className: 'n', textContent: LANGUAGES[to] }), is), el('div', { className: 'mark', hidden: true })); return r
    })
    $('rows').replaceChildren(...now.rows.map(r => r.row)); $('old').replaceChildren(mine.canvas, ...now.rows.map(({ place: p }, n) => { const f = el('span', { className: 'frame' }, el('b', { textContent: n + 1 })); f.setAttribute('aria-hidden', 'true'); Object.assign(f.style, { left: `${p.x / W * 100}%`, top: `${p.y / H * 100}%`, width: `${p.w / W * 100}%`, height: `${p.h / H * 100}%` }); return f }))
    now.rows.forEach(look); sum(); tell(`${plural(few.length, 'text')} found.${left ? ` ${plural(left, 'text')} could not be used.` : ''} It cost nothing.`); $('done').hidden = false; $('h-done').focus()
}

async function make() {
    const mine = has, rows = now.rows.filter(r => !stays(r)), tell = t => { $('made').textContent = t }; if (!rows.length) return tell('No text has a translation that fits. There is nothing to make.'); const made = now, state = JSON.stringify(now.rows.map(r => r.result))
    const canvas = el('canvas', { width: mine.canvas.width, height: mine.canvas.height }), ctx = canvas.getContext('2d'); if (!ctx) return tell('This browser has no room for a second picture of this size.')
    ctx.drawImage(mine.canvas, 0, 0); paint(ctx, rows.map(r => ({ place: r.place, look: r.look, fit: r.fit }))); const blob = await new Promise(r => canvas.toBlob(r, 'image/png')); if (!blob) return tell('The new picture could not be made.')
    if (now !== made || JSON.stringify(now.rows.map(r => r.result)) !== state) return
    going?.stop(); fresh = new File([blob], nameFor(mine.example ? 'party' : mine.name, now.to), { type: 'image/png' }); canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', `The new picture, with the words in ${LANGUAGES[now.to]}`); $('new').replaceChildren(canvas); $('fresh').hidden = $('out').hidden = false; $('sent').textContent = ''
    along()
    tell('This is a new picture, made from yours. The old one is not changed.'); $('h-new').focus(); $('h-new').scrollIntoView({ block: 'start' })
}
const save = (file, say) => { const href = URL.createObjectURL(file); el('a', { href, download: file.name }).click(); setTimeout(() => URL.revokeObjectURL(href), 10000); $('sent').textContent = say }

for (const [v, n] of Object.entries(LANGUAGES)) for (const id of ['from', 'to']) $(id).append(new Option(n, v)); $('to').value = 'pt'; for (const [v, n] of Object.entries(FACES)) $('face').append(new Option(n, v))
$('example').addEventListener('click', () => poster().toBlob(b => bring(new File([b], 'party.png'), true))); $('file').addEventListener('change', () => { const f = $('file').files[0]; if (f) bring(f) })
$('go').addEventListener('click', run); $('stop').addEventListener('click', () => stopper?.abort()); $('make').addEventListener('click', make)
$('keep').addEventListener('change', () => { if (now) { now.keep = $('keep').value.split(',').map(w => w.trim()).filter(Boolean); now.rows.forEach(look); sum(); old() } })
$('next').addEventListener('click', () => { const r = marked()[0]; r?.row.scrollIntoView({ block: 'center' }); r?.row.querySelector('.is').focus() })
$('send').addEventListener('click', () => { going?.stop(); $('sent').textContent = 'Send opens in a window of its own…'; going = give(fresh, word => { $('sent').textContent = SAYS[word] }, { most: SENDS.picture }) })
$('save').addEventListener('click', () => save(fresh, 'Saved on this device.')); $('words').addEventListener('click', () => save(asFile(now.rows.map(r => `${r.was.trim()}\n${r.result.trim() || '(not translated)'}`).join('\n\n')), 'The words are saved on this device.'))
