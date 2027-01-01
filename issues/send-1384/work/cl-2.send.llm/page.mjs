/** The trial page of #1384. The translators are made up (pretend.mjs), and the page has no network. */
import { give, MOST } from './give.mjs'
import { asFile } from './turn.mjs'
import { cut, whole, beside } from './pair.mjs'
import { check, names, LANGUAGES } from './check.mjs'
import { translate, LETTER, REPORT, FACES } from './pretend.mjs'

const $ = id => document.getElementById(id), el = (tag, set = {}, ...inside) => { const e = Object.assign(document.createElement(tag), set); e.append(...inside); return e }
const button = (textContent, onclick) => el('button', { type: 'button', textContent, onclick }), chosen = name => document.querySelector(`input[name=${name}]:checked`).value
const MOST_TEXT = 60000, CENT = 0.0005
const SAYS = {
    blocked: 'Your browser did not let this page open Send. Allow it for this page and press again, or save it.', empty: 'There is nothing in it yet.', large: 'This is too long for Send, which takes up to 1 MB of text. Nothing was sent. Save it.',
    silent: 'Send has not asked for it yet. If its window shows a fault, close it and save the text here.', taken: 'Send has it, and nothing is sent yet. In its window you choose who can open it.', sent: 'Send says that it was sent. This page does not learn to whom.',
    stopped: 'It was not sent. It is still here.', closed: 'The window of Send was closed. This page did not hear that it was sent. It is still here.',
}
const FAULT = { stopped: 'Stopped.', broken: 'The translator broke off.', refused: 'The translator refused. Nothing was translated.' }
const EXAMPLES = [
    { title: 'A letter', was: 'Please bring the blue blanket.', is: 'Por favor, traga o cobertor azul.', text: LETTER, to: 'pt', keep: 'Tilda, Otto, Marlow, Sunny Robin' },
    { title: 'A report with headings', was: 'The bridge is open again.', is: 'Le pont est de nouveau ouvert.', text: REPORT, to: 'fr', keep: 'Marlow, Sunny Robin' },
]
/** What is on the page: the text in parts, the languages it was made in, and for each sentence { result, own, fine, row }. */
let now = null, stopper = null, going = null, keepIsOwn = false

const why = (f, { from }) => ({
    empty: () => 'This one has no translation.', number: () => `A number does not fit: ${f.was ? `“${f.was}” is missing` : ''}${f.was && f.is ? ', and ' : ''}${f.is ? `“${f.is}” came` : ''}.`, day: () => `A day or a month does not fit: ${f.was ? `“${f.was}” is missing` : ''}${f.was && f.is ? ', and ' : ''}${f.is ? `“${f.is}” came` : ''}.`,
    hour: () => `An hour changed: ${f.was} became ${f.is}. Is that the same time of day?`, clock: () => `Morning or afternoon? The ${LANGUAGES[from]} does not say it, and the reader may understand the other one.`, name: () => `“${f.was}” should stay as it is, and it is not there.`,
})[f.kind]()
const keeps = () => $('keep').value.split(',').map(w => w.trim()).filter(Boolean)
const open = () => now.lines.filter(l => l.found.length && !l.fine)

function look(i) {
    const l = now.lines[i]; l.found = check(now.doc.sentences[i], l.result, now); const at = l.row.querySelector('.mark'), on = l.found.length && !l.fine
    l.row.classList.toggle('marked', !!on); at.replaceChildren(...on ? [el('span', { textContent: l.found.map(f => why(f, now)).join(' ') }), ...l.result.trim() ? [button('It is right', () => { l.fine = true; look(i); sum(); l.row.querySelector('textarea').focus() })] : []] : []); at.hidden = !on
}
const output = () => { const r = now.lines.map(l => l.result); return chosen('what') === 'both' ? beside(now.doc, r) : whole(now.doc, r) }
function sum() {
    const n = open().length, none = now.lines.filter(l => !l.result.trim()).length, text = output(), plural = (k, s) => `${k} ${s}${k === 1 ? '' : 's'}`
    $('marks').textContent = (n ? `${plural(n, 'sentence')} to look at.` : 'No marks.') + ' This page finds only numbers, days and names. A sentence without a mark can be wrong too.'; $('next').hidden = !n
    $('all').textContent = text; $('along').replaceChildren(el('li', { textContent: `${chosen('what') === 'both' ? 'Both languages' : `The ${LANGUAGES[now.to]}`}, ${plural(now.lines.length, 'sentence')}, as a text file` }), ...none ? [el('li', { textContent: chosen('what') === 'both' ? `${plural(none, 'sentence')} without a translation` : `${plural(none, 'sentence')} without a translation: the original stands there` })] : [], ...n ? [el('li', { textContent: `${plural(n, 'sentence')} that you have not looked at` })] : [])
}
function price() {
    const text = $('text').value, way = chosen('way'); $('price').textContent = way === 'here' ? 'It costs nothing.' : text.trim() ? `It costs at most $${CENT * Math.max(1, Math.ceil(text.length / 4000))}, made up.` : 'The price stands here when there is a text.'
}

async function run() {
    const text = $('text').value, from = $('from').value, to = $('to').value, tell = t => { $('told').textContent = t }
    if (!text.trim()) return tell('There is no text yet.'); if (from === to) return tell('Both languages are the same.'); if (text.length > MOST_TEXT) return tell(`This is too long for one go: ${text.length} characters, and ${MOST_TEXT} fit.`)
    const doc = cut(text, from); if (!doc.sentences.length) return tell('There are no words in it.')
    // what the person wrote stays, when the sentence and the languages are the same
    const own = new Map(now && now.from === from && now.to === to ? now.lines.flatMap((l, i) => l.own ? [[now.doc.sentences[i], l.result]] : []) : [])
    now = { doc, from, to, keep: keeps(), lines: doc.sentences.map(s => ({ result: own.get(s) ?? '', own: own.has(s), fine: false, found: [] })) }; const mine = now
    $('rows').replaceChildren(...doc.sentences.map((s, i) => {
        const l = now.lines[i], area = el('textarea', { lang: to, rows: 2, value: l.result, ariaLabel: `${LANGUAGES[to]}, sentence ${i + 1}`, oninput: () => { l.result = area.value; l.own = true; l.fine = false; look(i); sum() } })
        return l.row = el('li', {}, el('p', { lang: from, textContent: s }), area, el('div', { className: 'mark', hidden: true }))
    }))
    tell('It begins…'); stopper = new AbortController(); $('go').disabled = true; $('stop').hidden = false; $('done').hidden = true; const way = chosen('way'); let n = 0, end, cost
    const rest = doc.sentences.map((s, i) => i).filter(i => !now.lines[i].own)
    try {
        ({ cost } = await translate({ sentences: rest.map(i => doc.sentences[i]), from, to, way, stop: stopper.signal, face: $('face').value }, (k, t) => { const l = mine.lines[rest[k]]; if (!l || typeof t !== 'string') return; l.result = t.replace(/\s+/g, ' ').trim(); l.row.querySelector('textarea').value = l.result; tell(`${++n} of ${rest.length} sentences…`) })); end = 'Here it is.'
    } catch (e) { cost = 'cost' in e ? e.cost : null; end = FAULT[e.message] ?? 'Something broke.'; if (n) end += ` ${n} of ${rest.length} sentences are there.` }
    $('go').disabled = false; $('stop').hidden = true; tell(`${end} ${way === 'here' ? 'It cost nothing.' : cost === null ? 'What it cost is not known: look at your account.' : `It cost $${cost}, made up.`}`)
    if (!n && !own.size) return
    now.lines.forEach((_, i) => look(i)); $('done').hidden = false; sum(); $('sent').textContent = ''; $('h-done').focus()
}

function begin(e) { $('text').value = e.text; $('from').value = 'en'; $('to').value = e.to; $('keep').value = e.keep; keepIsOwn = true; price(); $('go').focus(); $('go').scrollIntoView({ block: 'center' }) }
$('examples').append(...EXAMPLES.map(e => el('li', {}, el('strong', { textContent: e.title }), el('p', { textContent: e.was }), el('p', { className: 'to', lang: e.to, textContent: e.is }), button('Make one like this', () => begin(e)))))
for (const [v, n] of Object.entries(LANGUAGES)) for (const id of ['from', 'to']) $(id).append(new Option(n, v)); $('to').value = 'pt'
for (const [v, n] of Object.entries(FACES)) $('face').append(new Option(n, v))
const propose = () => { if (!keepIsOwn) $('keep').value = names(cut($('text').value.slice(0, MOST_TEXT), $('from').value).sentences, $('from').value).slice(0, 20).join(', '); price() }
$('text').addEventListener('change', propose); $('text').addEventListener('input', price); $('keep').addEventListener('input', () => { keepIsOwn = true })
for (const r of document.querySelectorAll('input[name=way]')) r.addEventListener('change', price)
$('file').addEventListener('change', async () => {
    const f = $('file').files[0]; if (!f) return; if (f.size > 4 * MOST_TEXT) { $('told').textContent = 'This file is too long for one go.'; return }
    try { $('text').value = new TextDecoder('utf-8', { fatal: true }).decode(await f.arrayBuffer()); $('told').textContent = ''; propose() } catch { $('told').textContent = 'This is not a text file. Word and PDF do not open here yet.' }
})
$('go').addEventListener('click', run); $('stop').addEventListener('click', () => stopper?.abort())
$('keep').addEventListener('change', () => { if (now && !$('done').hidden) { now.keep = keeps(); now.lines.forEach((_, i) => look(i)); sum() } })
$('next').addEventListener('click', () => { const l = open()[0]; l?.row.scrollIntoView({ block: 'center' }); l?.row.querySelector('textarea').focus() })
for (const r of document.querySelectorAll('input[name=what]')) r.addEventListener('change', sum)
$('send').addEventListener('click', () => { going?.stop(); $('sent').textContent = 'Send opens in a window of its own…'; going = give(asFile(output()), word => { $('sent').textContent = SAYS[word] }, { most: MOST.text }) })
$('save').addEventListener('click', () => { const href = URL.createObjectURL(asFile(output())); el('a', { href, download: 'translation.md' }).click(); setTimeout(() => URL.revokeObjectURL(href), 10000); $('sent').textContent = 'Saved on this device.' })
$('print').addEventListener('click', () => { $('paper').textContent = output(); $('paper').lang = now.to; print() })
price()
