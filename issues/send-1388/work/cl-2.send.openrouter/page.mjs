/* page.mjs: one place to make a card, a picture, an infographic, a deck or another version of a photo, and to send it.
 *
 * It begins with examples. A few choices make the words, and one press asks one or more models. One result is chosen: "Change it" goes on from it, and the bar at the bottom always sends it.
 * No model is asked a second time by itself, because each time costs. The service is made up: `pretend` stands in the place of fetch. */
import { SHAPES, PICTURES, picture, wording, changing, about } from '../../../send-1160/work/cl-2.send.openrouter/api/pictures.mjs'
import { look as secret } from '../../../send-1160/work/cl-2.send.openrouter/api/look.mjs'
import { SEVEN, LOOKS, CORNERS, MOST, split, page as onePage, telling } from '../../../send-1160/work/cl-2.send.openrouter/deck.mjs'
import { colours, finish } from '../../../send-1160/work/cl-2.send.openrouter/logo.mjs'
import { pdf } from '../../../send-1160/work/cl-2.send.openrouter/pdf.mjs'
import { EXAMPLES, WORKS, COMING, STYLES, BAKE_OFF, SAME, EDIT } from './examples.mjs'
import { read } from './file.mjs'
import { T, page as inLanguage, filling, lang } from './words.mjs'
import { write, letters, ROOM } from './name.mjs'
import { scene, TINTS } from '../cl-2.send.design/scenes.mjs'
import { pretend, sketch, garden } from './pretend.mjs'
const KEY = 'made-up', LIMIT = 2, MARK = 'Made with AI', SIDE = 2048, LARGE = 40 * 1024 * 1024, $ = id => document.getElementById(id)          // LIMIT: dollars that a key of the real page may spend. SIDE: of a photo, in pixels. LARGE: of a file, in bytes
/** Makes an element. Each text in it is given in the language that one reads. What a person wrote stands only inside other texts, so it stays as it is. */
const el = (tag, set = {}, ...inside) => { const { k, ...rest } = set; for (const n of ['textContent', 'ariaLabel', 'alt']) if (typeof rest[n] === 'string') rest[n] = T(rest[n]); const e = Object.assign(document.createElement(tag), rest); if (k) e.dataset.k = k; e.append(...inside.filter(x => x !== null && x !== undefined && x !== false).map(x => typeof x === 'string' ? T(x) : x)); return e }
const p = (text, className = '') => el('p', { className, textContent: text }), b = text => el('strong', { textContent: text }), button = (text, onclick, { main = false, k = text, label } = {}) => el('button', { type: 'button', textContent: text, onclick, className: main ? 'main' : '', k, ...label && { ariaLabel: label } }), away = (text, href, k) => el('a', { k, textContent: text, href, target: '_blank', rel: 'noopener noreferrer' })
const cents = usd => usd < 1 ? `${Math.max(1, Math.round(usd * 100))} cent${Math.round(usd * 100) > 1 ? 's' : ''}` : `$${usd.toFixed(2)}`, count = (n, one = 'page') => `${n} ${one}${n === 1 ? '' : 's'}`, and = l => l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} and ${l.at(-1)}`

const JOBS = [
    { id: 'card', name: 'A birthday picture', title: 'Birthday', ask: 'What do you want to see?', hint: 'The choices above write these words. The name is not among them: this page writes it.', shape: 'square' },
    { id: 'picture', name: 'A picture', title: 'Picture', ask: 'What do you want to see?', hint: 'Who or what, where, the light, the mood. Words that should stand on it go between "quotation marks".' },
    { id: 'infographic', name: 'An infographic from a text', title: 'Infographic', ask: 'Your text', hint: '' },
    { id: 'deck', name: 'A deck from notes', title: 'Deck', ask: 'Your notes', hint: 'Begin each page with a line like "# How to join".' },
    { id: 'photo', name: 'A photo, changed', title: 'Photo', ask: 'What should be different?', hint: 'Say only what changes. The rest should stay as it is.' },
]
const CALLED = { 'google/gemini-nano-banana-2.1': ['Quick', 'good for ideas, charts and slides'], 'google/gemini-nano-banana-3': ['Newest', 'from December 2026. Nobody has compared it yet'], 'openai/gpt-5.4-image-2': ['Careful', 'the best for a whole text and for exact words. With a photo it leaves the rest alone'] }
const called = m => CALLED[m.id][0], model = id => PICTURES.find(m => m.id === id), FIRST = PICTURES.filter(m => called(m) !== 'Newest'), LATER = PICTURES.filter(m => !FIRST.includes(m)), real = m => m.seconds ? `A real one takes about ${m.seconds} seconds.` : 'Nobody has measured how long a real one takes.', usual = () => [PICTURES[0]]          // the cheapest, for each job. What the careful one does better stands beside it
/* The choices that make the words. one: only one of the same name at a time. ours: only for the made-up photo. */
const CHOICES = { card: { ask: 'What do they love?', list: [{ id: 'garden', name: 'Gardens', say: 'gardens' }, { id: 'sea', name: 'The sea', say: 'the sea' }, { id: 'stars', name: 'The stars', say: 'the stars at night' }].map(c => ({ ...c, one: 'loves' })), words: on => `A cheerful birthday picture with a tall cake and candles, for somebody who loves ${on[0]?.say ?? 'a good cake'}. Warm light, painted in watercolour. No people.` },
    photo: { ask: 'What should change?', list: [{ id: 'autumn', name: 'Autumn', say: 'Make it autumn.', one: 'season' }, { id: 'winter', name: 'Winter', say: 'Make it winter, with snow.', one: 'season' }, { id: 'evening', name: 'Evening light', say: 'Evening light.' }, { id: 'plain', name: 'A plain background', say: 'A plain, light background.' }, { id: 'bag', name: 'The bag is gone', say: 'Take the red bag away.', ours: true }], words: on => on.map(c => c.say).join(' ') } }
const BEGIN = { card: ['garden'], photo: ['autumn', 'bag'] }, CHANGES = { card: ['More candles', 'At night'], picture: ['Evening light', 'Without people'], infographic: ['Brighter colours', 'Larger letters'], deck: ['Brighter colours', 'Larger letters'], photo: ['Evening light', 'A plain background'] }
const HAVE = { photo: 'A photo', text: 'A text', voice: 'A voice note', table: 'A table' }, FOUR = 4
const FAULTS = { refused: 'This was refused. Often it is about what the words ask for.', credit: 'There is not enough credit in the account.', rate: 'Too many pictures just now. Wait a little.', late: 'It did not come in time. It may still cost something.', down: 'The model did not work just now.', network: 'The service could not be reached.', cut: 'The connection broke. It may still cost something.', answer: 'What came back is no picture that we can show.', key: 'The key was not accepted.', request: 'The service could not take this.' }
const HIDES = { key: 'a key', link: 'a link with a secret in it', words: 'the words of a backup', password: 'a password' }

let have = null, unfolded = false, like_ = EXAMPLES[0], picked = new Set(), name = '', typed = false, many = 1, signed = false          // have: what one has already. unfolded: whether the jobs behind the press are open. like_: the example that one began with. picked: the choices. typed: has the person written a name, or said that the one of the example is right? many: how many by one model. signed: has the person said yes to the account?
let job = JOBS[0], kind = SEVEN[0], look = LOOKS[0], shape = SHAPES[0], corner = CORNERS[0], chosen = usual(job), photo = null, logo = null, logoAt = null, named = []          // photo: { blob, at, name, ours }. logo: a bitmap. named: its colours in words
const brought = { text: '' }          // the text that the person brings on the first page, as it was written. The photo is the one of the form
let ready = null, tint = 0, candles = 5; const who_ = () => typed ? name : 'Tilda', png = c => new Promise(ok => c.toBlob(ok, 'image/png'))          // ready: the version that is finished already. This page draws it, so the name, the background, the colour (tint) and the candles are free
let filled = '', rounds = [], now = null, pick = null, busy = null, total = 0, unsure = false, number = 0, clock; const tally = {}          // filled: words that the page wrote itself. now: the round that is shown. pick: the chosen version, which the bar sends
/* A round is one press: { job, words, plan, photo, from, said, tries }. from: the version that it changes, and said: the one line that says how. A try is one model: { model, began, v, fault }. A version, v, is what one sees and sends: { n, title, model, round, usd, pages }, and its first page has { text, raw, canvas, at, card, usd }. Only a deck has more than one page. */

/** Puts new parts in the place of old ones, and leaves the keyboard at the same button, or at the first one. */
function put(id, ...parts) { const at = $(id), had = at.contains(document.activeElement) ? document.activeElement.dataset.k ?? '' : null; at.replaceChildren(...parts.flat().filter(Boolean)); if (had !== null) ([...at.querySelectorAll('[data-k]')].find(e => e.dataset.k === had) ?? at.querySelector('button,a') ?? $('go')).focus({ preventScroll: true }) }
const tell = text => { $('news').replaceChildren(); $('bring-says').replaceChildren(...text && !$('start').hidden ? [p(text)] : []); $('says').replaceChildren(...text ? [p(text)] : []) }, news = text => { $('says').replaceChildren(); $('news').replaceChildren(...text ? [p(text)] : []) }
function radios(id, title, list, now_, on) { $(id).replaceChildren(el('legend', { textContent: title }), el('div', { className: 'chips' }, ...list.map(x => el('label', {}, el('input', { type: 'radio', name: id, value: x.id, checked: x === now_, onchange: () => on(x) }), el('span', { textContent: x.name }))))) }
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
const large = (at, alt) => { $('large-in').replaceChildren(el('img', { src: at, alt })); $('large').showModal() }

// What one sees first.
const shots = {}          // the drawings that stand for an example without a real picture: { id: [address, …] }
async function drawings() {
    ready = { n: 0, title: 'for a birthday', model: null, round: { job: JOBS[0], words: '', list: [], shape: SHAPES[0], photo: null, from: null, said: '', plan: null, tries: [], ready: true }, pages: [{ text: '', usd: 0 }] }; await redraw(); shots.birthday = [URL.createObjectURL(ready.pages[0].file)]
    for (const e of EXAMPLES.filter(e => !e.pictures.length && !shots[e.id])) shots[e.id] = await Promise.all(sketch(e.id).map(async c => URL.createObjectURL(await png(c))))
    for (const w of WORKS) shots[w.id] = [URL.createObjectURL(await png(sketch(w.id)[0]))]
}
const seenAs = e => shots[e.id] ?? e.pictures.map(name => `examples/${name}.webp`), madeBy = e => { const by = e.model && model(e.model); return by ? `${by.name} · about ${cents(e.usd)}${e.each ? ' a page' : ''}${e.seconds ? `, ${e.seconds} seconds` : ''}` : 'Drawn by this page. No model has made this one yet.' }
const price = e => e.job === 'card' ? 'Free' : `About ${cents(e.usd ?? usual(JOBS.find(j => j.id === e.job))[0].usd)}${e.each ? ' a page' : ''}`
const showing = (e, lazy) => { const list = seenAs(e); return el('div', { className: `show n${list.length}${e.kind === 'numbers' || e.id === 'birthday' ? ' whole' : ''}` }, ...list.map((src, i) => el('img', { src, alt: i ? '' : e.alt, ...lazy && { loading: 'lazy' } }))) }
const LEAD = ['photo', 'weekend', 'deck']          // what needs a model and is seen at once. The others are one press away
function start() {
    const fits = x => (!have || x.need === have), mine = { photo: photo && !photo.ours, text: brought.text.trim() }[have], none = EXAMPLES.filter(e => e.job === 'card' && fits(e)), works = WORKS.filter(w => fits(w) && !w.price), paid = WORKS.filter(w => fits(w) && w.price), here = EXAMPLES.filter(e => e.job !== 'card' && fits(e)), next = COMING.filter(c => have && fits(c))
    put('have', el('span', { textContent: 'Bring your own:' }), ...Object.entries(HAVE).map(([id, text]) => toggle(text, have === id, () => { textTurn++; photoTurn++; have = have === id ? null : id; tell(''); bring(); start() })))
    const card = e => el('article', { id: `like-${e.id}` }, showing(e, true), el('h3', {}, button(e.title, () => like(e))), el('p', {}, b(price(e))), !e.from && p('Drawn by this page', 'small'))
    const tool = w => el('article', { id: `tool-${w.id}` }, showing(w, true), el('h3', {}, away(w.title, lang === 'pt' ? `${w.href}?lang=pt` : w.href, `tool-${w.id}`)), el('p', {}, b(w.price ?? 'Free')), p(mine ? 'A page of its own. You choose it there once more.' : 'A page of its own', 'small')), group = (id, title, list, more = []) => list.length > 0 && el('section', { ariaLabel: title }, el('h2', { textContent: title }), el('div', { className: 'cards', id }, ...list), more.length > 0 && el('details', { id: 'rest', open: unfolded, ontoggle: e => { unfolded = e.target.open } }, el('summary', { k: 'more-examples', textContent: `${more.length} more examples` }), el('div', { className: 'cards' }, ...more)))
    const first = group('free', 'With no account, free', [...none.map(card), ...works.map(tool)]), lead = e => !!have || LEAD.includes(e.id), second = group('paid', 'With your own account at OpenRouter', [...here.filter(lead).map(card), ...paid.map(tool)], here.filter(e => !lead(e)).map(card))
    put('gallery', ...have === 'photo' && mine ? [group('with', 'With this photo', [...works.slice(0, 1).map(tool), ...here.map(card), ...works.slice(1).map(tool)])] : [first, second],
        none.length + works.length + here.length + paid.length === 0 && p('Nothing for that yet. This comes next:'))
    $('coming').hidden = !next.length; $('coming-in').replaceChildren(...next.map(c => el('li', {}, c.title)))
}
/** What one has already comes first: then one chooses what to make of it. */
function bring() {
    $('bring').hidden = !['photo', 'text'].includes(have); if ($('bring').hidden) return; const isPhoto = have === 'photo', own = photo && !photo.ours
    $('bring-title').textContent = T(isPhoto ? 'Your photo' : 'Your text'); $('bring-photo').hidden = !isPhoto; $('bring-text').hidden = isPhoto; $('bring-seen').replaceChildren(...own ? [el('img', { src: photo.at, alt: 'Your photo' })] : []); $('bring-choose').textContent = T(own ? 'Choose another photo' : 'Choose a photo')
    if (!isPhoto) $('bring-words').value = brought[have]; $('bring-hint').textContent = T('It stays in this page for now. Press below what you want to make of it.')
}
// A later file, edit, input choice or job takes precedence over an unfinished read.
let textTurn = 0, photoTurn = 0
async function openText(file) {
    if (!file || have !== 'text') return
    const turn = ++textTurn
    if (file.size > MOST_TEXT) return tell('This text is too long: at most 20,000 letters.')
    let bytes
    try { bytes = await file.arrayBuffer() }
    catch { if (turn === textTurn) tell('Could not open this file. Try again or paste the text.'); return }
    if (turn !== textTurn) return
    const text = read(new Uint8Array(bytes))
    if (text === null) return tell('This is no plain text. Copy the words out of it, and paste them here.')
    tell(''); brought.text = $('bring-words').value = text; start()
}
const MOST_TEXT = 200000, bringing = e => e.need === 'text' ? brought.text.trim() : ''          // MOST_TEXT: bytes of a file
function compared() {
    $('from-in').replaceChildren(...EXAMPLES.filter(e => e.from).map(e => el('li', { id: `from-${e.id}` }, b(e.title), `: by ${model(e.model).name}. `, away('Where it is from', e.from), ', ', licence()))); $('by').append(el('span', {}, 'The pictures that a model made are from the SGit newsroom, ', licence(), '. We only made them smaller.'))
    const seen = (name, alt, text) => el('figure', {}, el('button', { type: 'button', className: 'large', ariaLabel: `Show large: ${alt}`, onclick: () => large(`examples/${name}.webp`, alt) }, el('img', { src: `examples/${name}.webp`, alt, loading: 'lazy' })), el('figcaption', {}, ...text))
    $('styles-in').append(el('div', { className: 'two' }, ...STYLES.by.map(x => seen(x.picture, `Our weekend in Porto: ${x.name.toLowerCase()}`, [b(x.name)]))), el('p', { className: 'small' }, `Real pictures by ${model(STYLES.model).name}. The people are made up. `, away('From the SGit newsroom', STYLES.from), ', ', licence(), '. We only made them smaller.'))
    $('same').hidden = !BAKE_OFF; if (BAKE_OFF) $('same-in').append(p(`Asked: "${SAME.asked}"`), el('div', { className: 'two' }, ...SAME.by.map(x => { const m = model(x.model); return seen(x.picture, `The diagram by ${m.name}`, [b(called(m)), ` · ${m.name} · about ${cents(x.usd)}, ${x.seconds} seconds · ${x.score} of 10`]) })), el('h3', { textContent: 'And when something has to change?' }), p(`Asked: "${EDIT.asked}"`), el('div', { className: 'two' }, seen(EDIT.before, 'The diagram before the change', ['Before']), seen(EDIT.after, 'The diagram after the change', [b(called(model(EDIT.model))), ', after'])), p(EDIT.say),
        el('p', { className: 'small' }, `Real pictures of ${SAME.day}, from `, away('the comparison of the SGit newsroom', SAME.from), ', ', licence(), '. We only made them smaller. An AI agent gave the points without knowing the model. About half of all pictures there were not good enough, so look at each one.'))
}
const toggle = (text, on, onclick) => { const e = button(text, onclick); e.className = 'chip'; e.ariaPressed = String(on); return e }
const licence = () => away('CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0/')
const leave = () => { const own = $('words').value.trim(); return !own || own === filled || confirm(T('Your own words go away. Go on?')) }
const words = text => { $('words').value = text; filled = text.trim(); say() }
/** Each example has an address, ?job=birthday, so that one can send a friend straight to it. go: false when the browser went there by itself. */
const where = id => { const to = new URL(location); id ? to.searchParams.set('job', id) : to.searchParams.delete('job'); history.pushState(null, '', to) }
// Keep the free card's theme alongside its name, colour and candle count for this page.
const cardChoices = new Set(BEGIN.card)
function like(e, go = true) {
    if (!leave()) return false; textTurn++; if (go) where(e.id); like_ = e; now = pick = null; many = 1; kind = SEVEN.find(k => k.id === e.kind) ?? kind; look = LOOKS.find(l => l.id === e.look) ?? LOOKS[0]; const j = JOBS.find(j => j.id === e.job); shape = SHAPES.find(s => s.id === (e.shape ?? j.shape)) ?? SHAPES[0]; picked = j.id === 'card' ? cardChoices : new Set(BEGIN[j.id]); $('start').hidden = true; $('bench').hidden = $('bar').hidden = false; $('own').open = false; take(j, usual(j))
    if (job.id === 'photo') { if (!photo) garden().toBlob(blob => { if (!photo) usePhoto(blob, 'A made-up photo', true) }, 'image/png'); } CHOICES[job.id] ? choose() : words(bringing(e) || filling(e)); news(''); show(); tell(''); scrollTo(0, 0); $('main').focus({ preventScroll: true }); return true
}
function home(go = true) { photoTurn++; if (go) where(null); $('bench').hidden = $('bar').hidden = true; $('start').hidden = false; scrollTo(0, 0); $('main').focus({ preventScroll: true }) }
function goTo() { const e = EXAMPLES.find(e => e.id === new URL(location).searchParams.get('job')); if (!e || !like(e, false)) home(false) }
function take(j, by) { photoTurn++; const other = j !== job; job = j; if (by || other) chosen = by ?? usual(j); forms(); say() }
/** The choices write the words. Words of one's own are not thrown away without a question. */
function choose(c) {
    const way = CHOICES[job.id]; if (c) { if (!leave()) return choices(); const was = picked.has(c.id); if (c.one) for (const x of way.list) if (x.one === c.one) picked.delete(x.id); was && c.one !== 'loves' ? picked.delete(c.id) : picked.add(c.id) } choices(); words(T(way.words(offered().filter(x => picked.has(x.id))))); if (job.id === 'card') redraw()
}
const offered = () => (CHOICES[job.id]?.list ?? []).filter(c => !c.ours || photo?.ours !== false)
function choices() { const way = CHOICES[job.id]; $('choices').hidden = !way; if (!way) return; const list = offered(); put('choices', el('legend', { textContent: way.ask }), el('div', { className: 'chips' }, ...list.map(c => toggle(c.name, picked.has(c.id), () => choose(c))))) }

// The form.
function forms() {
    radios('looks', 'How it looks', LOOKS, look, x => { look = x; say() }); radios('shapes', 'Shape', SHAPES, shape, x => { shape = x; say() }); radios('corners', 'Where on the page?', CORNERS, corner, x => { corner = x; dressAll() }); choices(); radios('tints', 'Which colour?', TINTS.map((name, id) => ({ id, name })), null, x => { tint = x.id; redraw() }); for (const i of $('tints').querySelectorAll('input')) i.checked = i.value === String(tint)
    $('kind').replaceChildren(...SEVEN.map(k => el('option', { value: k.id, textContent: k.name, selected: k === kind })))
    const who = m => el('label', { className: 'who' }, el('input', { type: 'checkbox', value: m.id, checked: chosen.includes(m), onchange: e => { chosen = PICTURES.filter(x => x === m ? e.target.checked : chosen.includes(x)); say() } }), el('span', {}, b(called(m)), el('small', { textContent: `about ${cents(m.usd)}, ${m.seconds ? `${m.seconds} seconds` : 'time not known'}` }), el('small', { textContent: m.name })))
    $('models').replaceChildren(el('legend', { textContent: 'How well? Take both to compare.' }), el('div', { className: 'whos' }, ...FIRST.map(who)), ...job.id === 'photo' ? [p('Quick can change more of your photo than you asked for. Careful leaves the rest alone.', 'small')] : []); $('newest').replaceChildren(el('legend', { textContent: 'One more to compare' }), el('div', { className: 'whos' }, ...LATER.map(who)))
}
/** Notes that are points and have no headline: each one can begin a page. Points under a point stay with it, and what stands before the first one is a page of its own. */
const POINT = /^([ \t]*)(?:[-*•‣–]|\d{1,2}[.)])[ \t]+(?=\S)/, points = text => { if (/^#{1,2}[ \t]+\S/m.test(text) || /^[ \t]*-{3,}[ \t]*$/m.test(text)) return null; const lines = text.trim().split('\n'), deep = l => l.match(POINT)?.[1].length, least = Math.min(...lines.map(l => deep(l) ?? Infinity)), n = lines.filter(l => deep(l) === least).length; if (n < 2) return null; const own = deep(lines[0]) !== least; return { n: n + own, text: lines.map((l, i) => deep(l) === least ? `# ${l.replace(POINT, '')}` : own && !i ? `# ${l.trim()}` : l).join('\n') } }
const sum = list => list.reduce((n, m) => n + m.usd, 0), pagesOf = text => job.id === 'deck' ? split(text) : text.trim() ? [onePage(text)] : [], asking = () => chosen.length === 1 && many > 1 ? Array(many).fill(chosen[0]) : chosen
const NUMBER = ['', 'it', 'both', 'all three', 'all four']
function say() {
    const drawn = job.id === 'infographic' || job.id === 'deck', list = pagesOf($('words').value), deck = job.id === 'deck', by = asking(), text = !CHOICES[job.id], here = sendable()
    $('job').textContent = T(job.name); $('card-box').hidden = job.id !== 'card'; $('tints').hidden = $('candle-box').hidden = $('or').hidden = !here?.round.ready; $('photo-box').hidden = job.id !== 'photo'; $('kind-row').hidden = $('logo-box').hidden = $('looks').hidden = $('mark-row').hidden = !drawn; $('shapes').hidden = job.id === 'photo'; if (text) $('own').open = true; $('own').className = text ? 'plain' : ''; $('own').querySelector('summary').hidden = text
    const each = deck && points($('words').value); $('points').hidden = !each; if (each) { $('points').textContent = T(`Make each point a page: ${each.n} pages`); $('points').onclick = () => { $('words').value = each.text; say(); $('words').focus() } }
    $('words-label').textContent = T(job.ask); $('hint').textContent = T((job.id === 'infographic' ? kind.hint : job.hint) + (deck && list.length ? ` Now: ${count(list.length)}.` : '')); $('kind-row').querySelector('label').textContent = T(deck ? 'What are the pages?' : 'What is it?')
    $('chosen').textContent = T(`${drawn ? `${logo ? 'With your logo' : 'Add your logo'}. ` : ''}${job.id === 'photo' ? 'One more to compare' : `Shape: ${shape.name.toLowerCase()}`}`)
    $('photo').replaceChildren(...photo ? [el('img', { src: photo.at, alt: photo.name }), p(photo.name, 'small')] : [p('PNG, JPEG or WebP. It stays in this page until you press the button.', 'small')]); $('photo-choose').textContent = T(photo?.ours ? 'Take your own photo' : photo ? 'Choose another photo' : 'Choose a photo')
    $('logo').hidden = $('logo-off').hidden = $('corners').hidden = !logo; $('logo-sample').hidden = !!logo; $('logo-choose').textContent = T(logo ? 'Choose another' : 'Choose a logo')
    $('about').replaceChildren(...chosen.map(m => p(`${called(m)}: ${CALLED[m.id][1]}.`, 'small')))
    $('many').hidden = deck || chosen.length !== 1; if (!$('many').hidden) radios('many', 'How many?', [{ id: 1, name: 'One' }, { id: FOUR, name: `Four different ones, about ${cents(FOUR * chosen[0].usd)}` }], null, x => { many = x.id; say() }); for (const i of $('many').querySelectorAll('input')) i.checked = i.value === String(many)
    const go = $('go'), what = deck ? by.length > 1 ? `page 1 by ${by.length === 2 ? 'both' : 'all three'}` : 'page 1' : by.length === 1 && here ? here.round.ready ? 'a new one' : 'another' : NUMBER[by.length]; go.textContent = T(busy ? 'Stop' : by.length ? `Make ${what}, about ${cents(sum(by))}` : 'Choose who makes it'); go.classList.toggle('main', !busy && !here)
    $('price').textContent = T(`${deck && list.length > 1 && by.length ? `Your notes make ${count(list.length)}${by.length === 1 ? `: about ${cents(list.length * by[0].usd)} in all` : ''}. You see page 1 before you pay for the other ${list.length - 1}. ` : ''}${total || unsure ? `So far ${unsure ? 'at least ' : ''}${cents(total)}, made up. ` : ''}You may still spend about $${Math.max(0, LIMIT - total).toFixed(2)} of $${LIMIT.toFixed(2)}.`)
    const who = [...new Set(chosen.map(m => m.who))], gives = job.id === 'photo' ? 'photo and your words go' : 'words go'; $('who').textContent = T(who.length ? `On the real page your ${gives} to OpenRouter and to ${and(who)}. ${[...new Set(chosen.map(m => m.keeps))].join(' ')} So give nothing private.` : ''); const to = and(['OpenRouter', ...who]); $('goes').textContent = T(here?.round.ready ? `This picture stays in your browser.${who.length ? ` A new one: words go to ${to}.` : ''}` : who.length ? `${job.id === 'photo' ? 'Photo and words go' : 'Words go'} to ${to}.` : '')
}
/** A photo is drawn anew here, so that what a phone writes into it (the place, the day) is gone before it goes anywhere. */
async function takePhoto(file) {
    if (!file || busy) return
    const turn = ++photoTurn
    if (file.size > LARGE) return tell('This file is larger than 40 MB.')
    try {
        const header = new Uint8Array(await file.slice(0, 16).arrayBuffer())
        if (turn !== photoTurn) return
        if (!about(header)) return tell('This is no PNG, JPEG or WebP.')
        const seen = await createImageBitmap(file)
        if (turn !== photoTurn) { seen.close(); return }
        const less = Math.min(1, SIDE / Math.max(seen.width, seen.height))
        const c = el('canvas', { width: Math.max(1, Math.round(seen.width * less)), height: Math.max(1, Math.round(seen.height * less)) })
        try { c.getContext('2d').drawImage(seen, 0, 0, c.width, c.height) } finally { seen.close() }
        const blob = await new Promise(ok => c.toBlob(ok, file.type === 'image/png' ? 'image/png' : 'image/jpeg', 0.92))
        if (turn !== photoTurn) return
        if (!blob) throw new Error('empty')
        tell(''); usePhoto(blob, 'Your photo', false)
    } catch {
        if (turn === photoTurn) tell('This browser cannot open that photo. Save it as JPEG first.')
    }
}
function usePhoto(blob, name, ours) { const was = photo?.ours; photo = { blob, name, ours, at: URL.createObjectURL(blob) }; if (was && !ours && $('words').value.trim() === filled) { picked.delete('bag'); choose() } else choices(); say(); bring(); start(); if (!ours && !$('start').hidden) $('bring-title').scrollIntoView() }          // the address stays: an older round still shows it
async function takeLogo(file) {
    if (!file) return; if (file.size > LARGE / 4) return tell('This logo is larger than 10 MB.'); if (!about(new Uint8Array(await file.slice(0, 16).arrayBuffer()))) return tell('This is no PNG, JPEG or WebP. If your logo is an SVG, save it as a PNG first.')
    let seen; try { seen = await createImageBitmap(file) } catch { return tell('This browser cannot open that logo.') } await setLogo(seen, file)
}
async function setLogo(seen, blob) { if (logoAt) URL.revokeObjectURL(logoAt); logo = seen; named = seen ? colours(seen) : []; logoAt = blob && URL.createObjectURL(blob); $('logo').replaceChildren(...seen ? [el('img', { src: logoAt, alt: 'Your logo' })] : []); say(); await dressAll() }
async function sampleLogo() { const c = new OffscreenCanvas(600, 200), x = c.getContext('2d'); x.fillStyle = '#1f7a45'; x.beginPath(); x.ellipse(95, 100, 46, 82, 0.6, 0, 7); x.fill(); x.fillStyle = '#e07b1c'; x.beginPath(); x.arc(150, 58, 30, 0, 7); x.fill(); x.fillStyle = '#1f7a45'; x.font = 'bold 74px system-ui, sans-serif'; x.textBaseline = 'middle'; x.fillText('Ferncombe', 200, 108, 390); const blob = await c.convertToBlob(); await setLogo(await createImageBitmap(blob), blob); $('logo-off').focus() }

// Making.
/** The page as the person gets it. Logo and line are ours and cost nothing, so a new logo goes onto everything that is here. */
async function dress(x, r) {
    const drawn = !!r.plan
    const seen = await createImageBitmap(x.raw), done = finish(seen, drawn ? { logo, corner: corner.id, mark: $('mark').checked ? T(MARK) : '' } : {}); seen.close(); if (r.job.id === 'card') write(done.canvas, who_(), T('Happy birthday')); x.canvas = done.canvas; x.card = done.card && drawn && !!logo; const blob = await new Promise(ok => done.canvas.toBlob(ok, 'image/png')); if (x.at) URL.revokeObjectURL(x.at); x.at = URL.createObjectURL(blob); x.size = blob.size; x.file = blob
}
const all = () => rounds.flatMap(r => r.tries.map(t => t.v).filter(Boolean))
let dressing = Promise.resolve()
let cardTimer, needsScene = false
function flushCard() {
    clearTimeout(cardTimer)
    const paint = needsScene ? redraw : dressAll
    needsScene = false
    return paint()
}
function queueCard(sceneChanged) {
    needsScene ||= sceneChanged
    clearTimeout(cardTimer)
    cardTimer = setTimeout(flushCard, 60)
}
/** One after the other, so that the last name or corner wins. A ready picture gets its new address in place, so that nothing blinks while one writes. */
const redraw = () => { dressing = dressing.then(async () => { if (ready) ready.pages[0].raw = await png(scene(CHOICES.card.list.find(c => picked.has(c.id))?.id, tint, { candles })) }); return dressAll() }
const dressAll = () => dressing = dressing.then(async () => { for (const v of [ready, ...all()].filter(Boolean)) if (v.round.plan || v.round.job.id === 'card') for (const x of v.pages) if (x.raw) await dress(x, v.round); const v = sendable(), i = $('round').querySelector('[data-ready]'); if (v?.round.ready && i) { i.src = v.pages[0].at; i.alt = T(told()); for (const o of $('out').querySelectorAll('img')) o.src = i.src } else show() })
/** One question to one model. It gives the page, or throws a word for the person. */
async function ask(r, x, m, signal, first) {
    const { plan } = r, given = r.from && !first ? r.from.pages[0].raw : r.photo?.blob ?? first, place = r.job.id === 'infographic' ? 'one' : first ? 'later' : 'first'
    const prompt = r.said && !first ? changing(r.said) : r.photo ? changing(r.words) : plan ? telling({ text: x.text, kind: plan.kind.id, look: plan.look.id, place, corner: plan.corner, colours: plan.colours }) : wording(r.job.id === 'card' ? `${x.text}\n\n${ROOM}` : x.text)
    let got; try { got = await picture({ key: KEY, model: m, prompt, ratio: r.photo || (r.said && !first) ? undefined : r.shape.ratio, from: given, signal, title: 'Make something (unofficial)', fetch: pretend }) } catch (e) { if (e?.cost) total += e.cost.usd; else if (['late', 'cut', 'answer'].includes(e?.code)) unsure = true; throw Object.assign(new Error(FAULTS[e?.code] ?? 'Something went wrong in this page.'), { ours: true, stops: !['refused', 'answer', 'late'].includes(e?.code) }) }
    if (got.stopped) { unsure = true; throw Object.assign(new Error('You stopped it. It may still cost something.'), { ours: true, stops: true }) }
    if (got.usd === null) unsure = true; else total += got.usd; Object.assign(x, { raw: got.blob, usd: got.usd, fault: '', waits: false }); await dress(x, r)
}
const word = e => e?.ours ? e.message : 'Something went wrong in this page.'
/** Runs one press. A second press meanwhile only stops it. */
async function press(work) { if (busy) return; const mine = busy = new AbortController(); clock = setInterval(tick, 1000); say(); try { await work(mine.signal) } finally { clearInterval(clock); busy = null; say(); show() } }
const tick = () => { for (const e of document.querySelectorAll('[data-began]')) e.textContent = T(`${Math.round((Date.now() - e.dataset.began) / 1000)} seconds`) }
/** Why this cannot be made, or ''. */
function wrong(list, by) {
    if (!by.length) return 'Choose who makes it: at least one.'; if (job.id === 'photo' && !photo) return 'Choose a photo first.'; if (!list.length) return job.id === 'photo' ? 'Say first what should be different.' : 'Write something first, or go back and choose an example.'
    if (list.length > MOST) return `That is ${count(list.length)}. A deck here has at most ${MOST}.`; if (list.some(x => x.text.length > 20000)) return 'This text is too long: at most 20,000 letters.'
    const hidden = secret($('words').value); if (hidden) return `This looks like ${HIDES[hidden] ?? 'a secret'}. Nothing was sent. Take it out, and press again.`; return dear(sum(by))
}
const dear = usd => total + usd > LIMIT ? `That costs about ${cents(usd)}, and only about ${cents(Math.max(0, LIMIT - total))} is left of your $${LIMIT}.` : ''
function begin() {
    const text = $('words').value, list = pagesOf(text), by = asking(), bad = wrong(list, by); if (bad) { tell(bad); if (job.id !== 'photo' || photo) $('own').open ||= !!by.length; return (by.length ? job.id === 'photo' && !photo ? $('photo-file') : $('words') : $('models').querySelector('input')).focus() }
    const go = () => { tell(''); const drawn = job.id === 'infographic' || job.id === 'deck', r = { job, words: text.trim(), list, shape, photo: job.id === 'photo' ? photo : null, from: null, said: '', plan: drawn ? { kind, look, corner: logo && corner.id, colours: logo ? named : [] } : null, tries: [] }; rounds.unshift(r); now = r; run(r, by); up() }; signed ? go() : sign(go, sum(by))
}
const up = () => $('news').scrollIntoView({ block: 'start', behavior: calm() })
/** The first time: what the account means, before OpenRouter asks. */
function sign(go, usd) {
    const close = () => $('sign').close(); $('sign-in').replaceChildren(el('ul', {}, ...['You pay from your own credit at OpenRouter, never to us.', `We ask for at most ${LIMIT} dollars, for one day.`, 'OpenRouter is for people of 18 or older.'].map(t => el('li', { textContent: t }))), p('In this trial nobody asks you, and nothing is paid.', 'small'), el('div', { className: 'row' }, button(`Sign in and make it, about ${cents(usd)}`, () => { signed = true; close(); go() }, { main: true }), button('Not now', close))); $('sign').showModal()
}
function run(r, by) {
    const tries = by.map(m => ({ model: m, nth: tally[r.job.id] = (tally[r.job.id] ?? 0) + 1, began: Date.now(), v: null, fault: '' })); r.tries.push(...tries); news(`${and([...new Set(by.map(called))])} ${new Set(by).size > 1 ? 'are' : 'is'} at work.`); show()
    return press(async signal => {
        await Promise.all(tries.map(async t => { const x = { ...r.list[0] }; try { await ask(r, x, t.model, signal); t.v = { n: ++number, nth: t.nth, title: r.photo ? r.words : r.job.id === 'card' ? 'for a birthday' : r.list[0].title, model: t.model, round: r, pages: [x, ...r.list.slice(1).map(y => ({ ...y }))] }; if (!pick || pick.round !== r) pick = t.v } catch (e) { t.fault = word(e) } show() }))
        const here = tries.filter(t => t.v).length; news(!here ? 'Nothing came. Look at the reason below.' : r.tries.length > 1 ? 'Look at each one, and choose the one that you like.' : r.job.id === 'deck' && r.list.length > 1 ? 'Page 1 is here. Do you like it?' : r.said ? 'It is changed. The one before is still there.' : 'Here it is.')
    })
}
/** One line makes the next version from this one, by the same model. The picture goes along as the model gave it: without the logo, and without the name. */
function change(v, said) {
    const text = said.trim(), hidden = secret(text), bad = !text ? 'Write first what should be different.' : hidden ? `This looks like ${HIDES[hidden] ?? 'a secret'}. Nothing was sent.` : dear(v.model.usd); if (bad) { news(bad); return $('change').focus() }
    const r = { ...v.round, from: v, said: text, tries: [] }; rounds.unshift(r); now = r; run(r, [v.model]); up()
}
const missing = v => v.pages.filter(x => !x.raw)
/** The other pages of a deck, one after the other, each with page 1 beside it. What goes along is the picture as the model gave it, without the logo. */
function rest(v) {
    const bad = dear(missing(v).length * v.model.usd); if (bad) return news(bad)
    return press(async signal => { for (const x of missing(v)) { if (signal.aborted) break; x.waits = true; x.began = Date.now(); news(`Page ${v.pages.indexOf(x) + 1} of ${v.pages.length} is being made.`); show(); try { await ask(v.round, x, v.model, signal, v.pages[0].raw) } catch (e) { x.waits = false; x.fault = word(e); if (!e?.ours || e.stops) break } } const n = missing(v).length; news(n ? `${count(n)} ${n === 1 ? 'is' : 'are'} missing. ${v.pages.find(x => x.fault)?.fault ?? ''}` : 'Your deck is ready. Look at each page.') })
}
function again(v, x) { const bad = dear(v.model.usd); if (bad) return news(bad); const i = v.pages.indexOf(x) + 1; return press(async signal => { const old = { ...x }; x.waits = true; x.began = Date.now(); news(`Page ${i} is being made again.`); show(); try { await ask(v.round, x, v.model, signal, v.pages[0].raw); news(`Page ${i} is new.`) } catch (e) { Object.assign(x, old, { waits: false, fault: word(e) }); news(x.fault) } }) }

// What was made.
const sendable = () => pick ?? (job.id === 'card' && !now ? ready : null), told = () => `A cake with candles, and above it: Happy birthday${who_().trim() ? `, ${who_().trim()}` : ''}`
const title = v => `${v.round.job.id === 'deck' ? `A deck of ${count(v.pages.filter(x => x.raw).length)}` : { card: 'A picture', picture: 'A picture', infographic: 'An infographic', photo: 'A photo' }[v.round.job.id]}${v.round.job.id === 'card' ? ' ' : ': '}${v.title.replace(/\s+/g, ' ').slice(0, 70)}${v.round.said ? `, changed: ${v.round.said.slice(0, 50)}` : ''}`, shapeOf = r => r.photo ? 'wide' : r.shape.id
const wait = (r, began) => [el('div', { className: `wait ${shapeOf(r)}`, ariaHidden: 'true' }), (() => { const e = p('0 seconds', 'small'); e.dataset.began = began; return e })()]
function show() {
    const r = now, free_ = sendable(); if (!r && free_) { const x = free_.pages[0], i = el('img', { src: x.at, alt: told(), width: x.canvas.width, height: x.canvas.height }); i.dataset.ready = ''; put('round', el('article', { className: 'sample' }, el('h2', { textContent: 'Ready, and free' }), el('button', { type: 'button', className: 'large', ariaLabel: 'Show large: the ready picture', k: 'ready', onclick: () => large(x.at, told()) }, i), p('Drawn by this page, by no model.', 'small'))); put('next'); strip(); return bar() }
    if (!r) { put('round', el('article', { className: 'sample' }, el('h2', { textContent: 'An example, already made' }), showing(like_), p(madeBy(like_), 'small'))); put('next'); strip(); return bar() }
    const others = busy ? [] : PICTURES.filter(m => !r.tries.some(t => t.model === m)), was = r.from ? { at: r.from.pages[0].at, name: title(r.from) } : r.photo, several = r.tries.length + !!was > 1, pages = started(pick) && pick.round === r          // the pages of a deck stand below, so page 1 alone is not shown twice
    const before = was && el('article', {}, el('h2', { textContent: 'Before' }), el('button', { type: 'button', className: 'large', ariaLabel: 'Show large: before', k: 'before', onclick: () => large(was.at, 'Before') }, el('img', { src: was.at, alt: was.name })))
    const made = r.tries.map((t, i) => {
        const v = t.v, x = v?.pages[0], same = r.tries.filter(x => x.model === t.model), name = `${called(t.model)}${same.length > 1 ? ` ${same.indexOf(t) + 1} of ${same.length}` : ` · ${t.model.name}`}`; if (!v) return el('article', {}, el('h2', { textContent: name }), ...t.fault ? [el('div', { className: `none ${shapeOf(r)}`, textContent: t.fault }), !busy && button(`Try again, about ${cents(t.model.usd)}`, () => { const bad = dear(t.model.usd); if (bad) return news(bad); r.tries.splice(r.tries.indexOf(t), 1); run(r, [t.model]) }, { k: `again-${i}` })] : [...wait(r, t.began), p(real(t.model), 'small')])
        return el('article', { className: v === pick ? 'picked' : '' }, el('h2', { textContent: name }), el('button', { type: 'button', className: 'large', ariaLabel: `Show large: ${name}`, k: `large-${v.n}`, onclick: () => large(x.at, title(v)) }, el('img', { src: x.at, alt: `${title(v)}, by ${t.model.name}`, width: x.canvas.width, height: x.canvas.height })), p(`${x.usd === null ? 'Cost not known' : cents(x.usd)}, made up. ${real(t.model)}`, 'small'), x.card && p('The corner was not free, so your logo stands on a card. Look if it hides something.'),
            r.tries.filter(t => t.v).length > 1 && el('label', { className: 'check' }, el('input', { type: 'radio', name: 'pick', checked: v === pick, k: `pick-${v.n}`, onchange: () => { pick = v; show() } }), el('span', { textContent: 'This one' })))
    }); put('round', !(pages && !several) && el('div', { className: `tries${several ? ' many' : ''}` }, ...phone.matches ? made : [before, ...made]))
    next([phone.matches && before && el('div', { className: 'tries' }, before), others.length > 0 && !pages && el('p', { className: 'row' }, el('span', { textContent: r.said ? 'The same change, by:' : 'The same words, by:' }), ...others.map(m => button(`${called(m)}, about ${cents(m.usd)}`, () => { const bad = dear(m.usd); if (bad) return news(bad); run(r, [m]) }, { k: `more-${m.id}` })))]); strip(); bar()
}
const started = v => !!v && v.pages.slice(1).some(x => x.raw || x.waits || x.fault)
/** What one does with the chosen one: first the line that changes it, then the rest. after: what show() wants to stand below that line. */
function next(after) {
    const v = pick; if (!v || v.round !== now) return put('next', ...after); const deck = v.round.job.id === 'deck', left = missing(v).length, begun = started(v)
    put('next', !busy && !begun && changing_(v), ...after, begun && el('ol', { className: 'pages' }, ...v.pages.map((x, i) => el('li', {}, el('h3', { textContent: `Page ${i + 1}: ${x.title}` }), ...x.waits ? wait(v.round, x.began) : x.raw ? [el('button', { type: 'button', className: 'large', ariaLabel: `Show page ${i + 1} large`, k: `page-${i}`, onclick: () => large(x.at, x.title) }, el('img', { src: x.at, alt: `Page ${i + 1}: ${x.title}` })), x.fault && p(x.fault), x.card && p('Your logo stands on a card here.', 'small'), !busy && i > 0 && button(`Again, about ${cents(v.model.usd)}`, () => again(v, x), { k: `redo-${i}`, label: `Make page ${i + 1} again, about ${cents(v.model.usd)}` })] : [el('div', { className: `none ${v.round.shape.id}`, textContent: x.fault || 'Not made yet' })]))),
        !busy && (deck || v.round.job.id === 'infographic') && el('div', { className: 'box' }, ...deck && left ? [el('p', {}, b(begun ? `${count(left)} ${left === 1 ? 'is' : 'are'} missing.` : 'Do you like this page 1?'), begun ? '' : ' The others will look like it.'), button(`Make ${left === 1 ? begun ? `page ${v.pages.findIndex(x => !x.raw) + 1}` : 'the last one' : begun ? `the missing ${left}` : `the other ${left}`}, about ${cents(left * v.model.usd)}`, () => rest(v), { main: true, k: 'rest' }), p(`By ${v.model.name}. Page 1 goes along with each, without your logo.`, 'small')] : [el('p', {}, b('What now?'), ' Send it with the button at the bottom, or go on:'),
            el('div', { className: 'row' }, v.round.job.id === 'infographic' && button('Make a deck from these words', () => turn(JOBS.find(j => j.id === 'deck'), v)), deck && button('Make one page from these words', () => turn(JOBS.find(j => j.id === 'infographic'), v)))]))
}
function changing_(v) {
    const line = el('input', { id: 'change', maxLength: 300, autocomplete: 'off', k: 'change' }); return el('form', { className: 'box change', onsubmit: e => { e.preventDefault(); change(v, line.value) } }, el('label', { htmlFor: 'change', textContent: 'What should be different?' }), el('div', { className: 'chips' }, ...CHANGES[v.round.job.id].map(t => button(t, () => { line.value = T(t); line.focus() }))), line, el('button', { type: 'submit', k: 'change-go', textContent: `Change it, about ${cents(v.model.usd)}` }), p(`${called(v.model)} gets this picture${v.round.job.id === 'card' ? ', without the name,' : v.round.plan && logo ? ', without your logo,' : ''} and your one line.`, 'small'))
}
function turn(j, v) { take(j); if ($('words').value.trim() !== v.round.words && !leave()) return; words(v.round.words); tell('The same words are filled in. Look at the price, and press.'); $('form').scrollIntoView({ behavior: calm() }); $('words').focus({ preventScroll: true }) }
function strip() { const list = all(); $('versions').hidden = list.length < (now ? 2 : 1); put('strip', ...list.map(v => el('button', { type: 'button', className: `thumb${v === pick ? ' picked' : ''}`, k: `thumb-${v.n}`, ariaPressed: String(v === pick), ariaLabel: `${label(v)}: ${title(v)}`, onclick: () => { pick = v; now = v.round; show(); $('news').scrollIntoView({ block: 'start', behavior: calm() }) } }, el('img', { src: v.pages[0].at, alt: '' }), el('span', { textContent: label(v) })))) }

// Keeping and sending: always the same place.
/** The same number stands on the page and in the name of the file, so that one sees which version goes out. */
const fileName = (v, end) => `${T({ card: 'birthday' }[v.round.job.id] ?? v.round.job.id)}${v.nth ? `-V${v.nth}` : ''}.${end}`, label = v => `${v.round.job.title} V${v.nth}, ${v.round.said ? 'changed' : called(v.model)}`
async function file(v) {
    const made = v.pages.filter(x => x.raw); if (v.round.job.id !== 'deck') return { blob: made[0].file, name: fileName(v, 'png'), is: 'this picture' }
    const pages = []; for (const x of made) { const j = await new Promise(ok => x.canvas.toBlob(ok, 'image/jpeg', 0.92)); pages.push({ jpeg: new Uint8Array(await j.arrayBuffer()), width: x.canvas.width, height: x.canvas.height, title: x.title }) } return { blob: new Blob([pdf(pages, v.title)], { type: 'application/pdf' }), name: fileName(v, 'pdf'), is: `${count(made.length)} as one PDF` }
}
/** A name that nobody has written is asked for, so that nobody gets the birthday of somebody else. And the last letter that one wrote is in the picture before it goes. */
const named_ = async (v, go) => { if (v.round.job.id !== 'card') return go(); await flushCard(); if (typed) return go(); const shut = () => $('send').close(); $('send-in').replaceChildren(p('The picture still says Tilda. Whose birthday is it?'), el('div', { className: 'row' }, button('Write the name', () => { shut(); $('name').focus() }, { main: true }), button('Tilda is right', () => { shut(); typed = true; name = $('name').value = 'Tilda'; go() }))); $('send').showModal() }
async function save(v) { const f = await file(v), at = URL.createObjectURL(f.blob), a = el('a', { href: at, download: f.name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(at), 60e3); v.saved = true }
function bar() {
    const v = sendable(), go = button('', () => v ? named_(v, () => send(v)) : first(), { main: !!v, k: 'send', label: 'Send it to somebody' }); go.append(T('Send it'), el('span', { className: 'long', textContent: ' to somebody' }))
    put('out', v ? el('img', { src: v.pages[0].at, alt: '' }) : null, el('span', { className: 'name', textContent: v ? title(v) : 'Nothing made yet' }), v && button('Save', () => named_(v, () => save(v))), go)
}
function first() { $('send-in').replaceChildren(p('What you see is still the example. Make yours first, and then send it from this same place.'), button('Good', () => $('send').close(), { main: true })); $('send').showModal() }
/** On a phone the result is on top, and what was before stands below it. */
const phone = matchMedia('(max-width: 40rem)')
async function send(v) {
    const f = await file(v), close = () => $('send').close(), left = missing(v).length
    const back = v.round.ready && v.round.job.id === 'card'
        ? button('Back to the card', () => { close(); $('name').focus() })
        : button('Not now', close)
    const others = all().filter(x => x !== v && !x.round.ready), kb = l => Math.max(1, Math.round(l.reduce((n, x) => n + x.blob.size, 0) / 1024)), goes = el('span', { id: 'along' }), stays = el('span', { id: 'stays' })
    const along = async on => { const more = on ? await Promise.all(others.map(file)) : []; goes.textContent = T(on ? `${more.length + 1} files, ${kb([f, ...more])} KB. Nothing else.` : `${f.is}, as ${f.name}, ${kb([f])} KB. Nothing else.`); stays.textContent = T(v.round.ready ? 'everything else. No model was asked, and it cost nothing.' : on ? 'your words, which model it was, and what it cost.' : 'your words, the other versions, which model it was, and what it cost.') }; await along(false)
    $('send-in').replaceChildren(el('img', { src: v.pages[0].at, alt: title(v) }), el('ul', {}, el('li', {}, b('What goes along: '), goes, v.round.job.id === 'card' && who_().trim() ? ' Whoever opens it can read the name.' : ''), el('li', {}, b('What stays here: '), stays), el('li', {}, b('Who can open it: '), 'nobody yet. In SGit Send you choose a person, or make a link.')), left ? p(`${count(left)} of this deck ${left === 1 ? 'is' : 'are'} not made yet, and would be missing.`) : '', others.length && !v.round.ready ? el('label', { className: 'check' }, el('input', { type: 'checkbox', id: 'all-go', onchange: e => along(e.target.checked) }), el('span', { textContent: others.length === 1 ? 'The other version goes too' : `The other ${others.length} versions go too` })) : '',
        el('div', { className: 'row' }, button('Take it to Send', () => { $('send-in').replaceChildren(p('On the real page a window of SGit Send opens now, with this in its box. It is encrypted there, and nothing is sent before you press there.'), p('This is a trial, so nothing was opened and nothing went anywhere.'), button('Good', close, { main: true })); $('send-in').querySelector('button').focus() }, { main: true }), back))
    $('send').showModal()
}

if (window.top !== window) document.body.replaceChildren(el('main', {}, p('This page works only in a tab of its own.')))
else {
    inLanguage(); const there = new URL(location); there.searchParams.set('lang', lang === 'pt' ? 'en' : 'pt'); Object.assign($('other'), { href: there, hidden: false, textContent: lang === 'pt' ? 'English' : 'Português', lang: lang === 'pt' ? 'en' : 'pt' }); start(); compared(); phone.onchange = () => { if (!$('bench').hidden) show() }; const chose = (id, on) => { $(id).onchange = async e => { const f = e.target.files[0]; e.target.value = ''; await on(f) } }; chose('photo-file', takePhoto); chose('logo-file', takeLogo); chose('bring-file', takePhoto); chose('bring-open', openText); $('bring-words').oninput = e => { textTurn++; const was = !!brought[have].trim(); brought[have] = e.target.value; if (was !== !!e.target.value.trim()) start() }
    $('go').onclick = () => busy ? busy.abort() : begin(); $('words').oninput = say; $('kind').onchange = e => { kind = SEVEN.find(k => k.id === e.target.value); say() }; $('mark').onchange = dressAll; $('logo-sample').onclick = sampleLogo; $('logo-off').onclick = async () => { await setLogo(null, null); $('logo-file').focus() }
    $('name').oninput = e => { name = e.target.value; typed = !!name.trim(); queueCard(false) }; $('candles').oninput = e => { const n = Math.round(Number(e.target.value)); if (n >= 1 && n <= 24) { candles = n; queueCard(true) } }; $('back').onclick = () => home(); $('large-close').onclick = () => $('large').close(); for (const id of ['large', 'send', 'sign']) $(id).onclick = e => { if (e.target === $(id)) $(id).close() }
    addEventListener('popstate', goTo); addEventListener('beforeunload', e => { if (all().some(v => !v.saved)) e.preventDefault() }); if (new URL(location).searchParams.has('job')) goTo()
    await letters(); await drawings(); start(); if (!$('bench').hidden && !now) { await redraw(); show(); say() }
}
