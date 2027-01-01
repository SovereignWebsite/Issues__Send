/* page.mjs: one place to make a picture, an infographic, a deck or another version of a photo, and to send it.
 *
 * It begins with examples. One press asks one, two or three models the same thing, and the results stand beside each other. One of them is chosen, and the bar at the bottom always sends the chosen one.
 * No model is asked a second time by itself, because each time costs. The service is made up: `pretend` stands in the place of fetch. */
import { SHAPES, PICTURES, picture, wording, changing, about } from '../../../send-1160/work/cl-2.send.openrouter/api/pictures.mjs'
import { look as secret } from '../../../send-1160/work/cl-2.send.openrouter/api/look.mjs'
import { SEVEN, LOOKS, CORNERS, MOST, split, page as onePage, telling } from '../../../send-1160/work/cl-2.send.openrouter/deck.mjs'
import { colours, finish } from '../../../send-1160/work/cl-2.send.openrouter/logo.mjs'
import { pdf } from '../../../send-1160/work/cl-2.send.openrouter/pdf.mjs'
import { EXAMPLES, SAME, EDIT } from './examples.mjs'
import { pretend, sketch, garden } from './pretend.mjs'
const KEY = 'made-up', LIMIT = 2, MARK = 'Made with AI', SIDE = 2048, LARGE = 40 * 1024 * 1024, $ = id => document.getElementById(id)          // LIMIT: dollars that a key of the real page may spend. SIDE: of a photo, in pixels. LARGE: of a file, in bytes
const el = (tag, set = {}, ...inside) => { const { k, ...rest } = set, e = Object.assign(document.createElement(tag), rest); if (k) e.dataset.k = k; e.append(...inside.filter(x => x !== null && x !== undefined && x !== false)); return e }
const p = (text, className = '') => el('p', { className, textContent: text }), b = text => el('strong', { textContent: text }), button = (text, onclick, { main = false, k = text, label } = {}) => el('button', { type: 'button', textContent: text, onclick, className: main ? 'main' : '', k, ...label && { ariaLabel: label } }), away = (text, href) => el('a', { textContent: text, href, target: '_blank', rel: 'noopener noreferrer' })
const cents = usd => usd < 1 ? `${Math.max(1, Math.round(usd * 100))} cent${Math.round(usd * 100) > 1 ? 's' : ''}` : `$${usd.toFixed(2)}`, count = (n, one = 'page') => `${n} ${one}${n === 1 ? '' : 's'}`, and = l => l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} and ${l.at(-1)}`

const JOBS = [
    { id: 'picture', name: 'A picture', own: 'A picture', ask: 'What do you want to see?', hint: 'Who or what, where, the light, the mood. Words that should stand on it go between "quotation marks".' },
    { id: 'infographic', name: 'An infographic', own: 'An infographic', ask: 'Your text', hint: '' },
    { id: 'deck', name: 'A deck', own: 'A deck', ask: 'Your notes', hint: 'Begin each page with a line like "# How to join".' },
    { id: 'photo', name: 'A photo, changed', own: 'A photo that I have', ask: 'What should be different?', hint: 'Say only what changes. The rest should stay as it is.' },
]
const CALLED = { 'google/gemini-nano-banana-2.1': ['Quick', 'Good for ideas, charts and slides'], 'google/gemini-nano-banana-3': ['Newest', 'From December 2026. Nobody has compared it yet'], 'openai/gpt-5.4-image-2': ['Careful', 'The best for a whole text and for exact words. With a photo it leaves the rest alone'] }
const called = m => CALLED[m.id][0], model = id => PICTURES.find(m => m.id === id), real = m => m.seconds ? `A real one takes about ${m.seconds} seconds.` : 'Nobody has measured how long a real one takes.', usual = job => [job.id === 'photo' ? PICTURES[2] : PICTURES[0]]
const IDEAS = { photo: ['Make it autumn.', 'Take the red bag away.', 'Evening light.', 'A plain, light background.'] }
const FAULTS = { refused: 'This was refused. Often it is about what the words ask for.', credit: 'There is not enough credit in the account.', rate: 'Too many pictures just now. Wait a little.', late: 'It did not come in time. It may still cost something.', down: 'The model did not work just now.', network: 'The service could not be reached.', cut: 'The connection broke. It may still cost something.', answer: 'What came back is no picture that we can show.', key: 'The key was not accepted.', request: 'The service could not take this.' }
const HIDES = { key: 'a key', link: 'a link with a secret in it', words: 'the words of a backup', password: 'a password' }

let job = JOBS[0], kind = SEVEN[0], look = LOOKS[0], shape = SHAPES[0], corner = CORNERS[0], chosen = usual(job), photo = null, logo = null, logoAt = null, named = []          // photo: { blob, at, name, ours }. logo: a bitmap. named: its colours in words
let filled = '', rounds = [], now = null, pick = null, busy = null, total = 0, unsure = false, number = 0, clock          // filled: words that the page wrote itself. now: the round that is shown. pick: the chosen version, which the bar sends
/* A round is one press: { job, words, plan, photo, tries }. A try is one model: { model, began, v, fault }. A version, v, is what one sees and sends: { n, title, model, round, usd, pages }, and its first page has { text, raw, canvas, at, card, usd }. Only a deck has more than one page. */

/** Puts new parts in the place of old ones, and leaves the keyboard at the same button, or at the first one. */
function put(id, ...parts) { const at = $(id), had = at.contains(document.activeElement) ? document.activeElement.dataset.k ?? '' : null; at.replaceChildren(...parts.flat().filter(Boolean)); if (had !== null) ([...at.querySelectorAll('[data-k]')].find(e => e.dataset.k === had) ?? at.querySelector('button,a') ?? $('go')).focus({ preventScroll: true }) }
const tell = text => { $('news').replaceChildren(); $('says').replaceChildren(...text ? [p(text)] : []) }, news = text => { $('says').replaceChildren(); $('news').replaceChildren(...text ? [p(text)] : []) }
function radios(id, title, list, now_, on) { $(id).replaceChildren(el('legend', { textContent: title }), el('div', { className: 'chips' }, ...list.map(x => el('label', {}, el('input', { type: 'radio', name: id, value: x.id, checked: x === now_, onchange: () => on(x) }), el('span', { textContent: x.name }))))) }
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
const large = (at, alt) => { $('large-in').replaceChildren(el('img', { src: at, alt })); $('large').showModal() }

// What one sees first.
function start() {
    $('gallery').replaceChildren(...EXAMPLES.map(e => {
        const by = e.model && model(e.model), pictures = e.pictures.map((name, i) => el('img', { src: `examples/${name}.webp`, alt: i ? '' : e.alt, loading: 'lazy' })); const show = el('div', { className: `show n${Math.max(pictures.length, e.id === 'photo' ? 2 : 1)}${e.kind === 'numbers' ? ' whole' : ''}` }, ...pictures)
        if (!by) sketch(e.id).forEach((c, i) => { const img = el('img', { alt: i ? '' : e.alt }); show.append(img); c.toBlob(blob => { img.src = URL.createObjectURL(blob) }) })
        return el('article', { id: `like-${e.id}` }, show, el('h2', { textContent: e.title }), p(by ? `${by.name} · about ${cents(e.usd)}${e.each ? ' a page' : ''}${e.seconds ? `, ${e.seconds} seconds` : ''}` : 'Drawn by this page. No model has made this one yet.', 'small'), button('Make one like this', () => like(e), { main: true, label: `Make one like this: ${e.title}` }), by && el('p', { className: 'small' }, away('Where it is from', e.from)))
    }))
    $('own').append(...JOBS.map(j => button(j.own, () => { if (!leave()) return; open_(j); words('') })))
    const seen = (name, alt, text) => el('figure', {}, el('button', { type: 'button', className: 'large', ariaLabel: `Show large: ${alt}`, onclick: () => large(`examples/${name}.webp`, alt) }, el('img', { src: `examples/${name}.webp`, alt, loading: 'lazy' })), el('figcaption', {}, ...text))
    $('same-in').append(p(`Asked: "${SAME.asked}"`), el('div', { className: 'two' }, ...SAME.by.map(x => { const m = model(x.model); return seen(x.picture, `The diagram by ${m.name}`, [b(called(m)), ` · ${m.name} · about ${cents(x.usd)}, ${x.seconds} seconds · ${x.score} of 10`]) })), el('h3', { textContent: 'And when something has to change?' }), p(`Asked: "${EDIT.asked}"`), el('div', { className: 'two' }, seen(EDIT.before, 'The diagram before the change', ['Before']), seen(EDIT.after, 'The diagram after the change', [b(called(model(EDIT.model))), ', after'])), p(EDIT.say),
        el('p', { className: 'small' }, `Real pictures of ${SAME.day}, from `, away('the comparison of the SGit newsroom', SAME.from), '. An AI agent gave the points without knowing the model. About half of all pictures there were not good enough, so look at each one.'))
}
const leave = () => { const own = $('words').value.trim(); return !own || own === filled || confirm('Your own words go away. Go on?') }
const words = text => { $('words').value = text; filled = text.trim(); say() }
function like(e) {
    if (!leave()) return; kind = SEVEN.find(k => k.id === e.kind) ?? kind; look = LOOKS.find(l => l.id === e.look) ?? LOOKS[0]; shape = SHAPES.find(s => s.id === e.shape) ?? SHAPES[0]; open_(JOBS.find(j => j.id === e.job), e.model ? [model(e.model)] : null)
    if (job.id === 'photo' && !photo) { garden().toBlob(blob => { if (!photo) usePhoto(blob, 'A made-up photo', true) }, 'image/png') } words(e.words)
}
function open_(j, by) { $('start').hidden = true; $('bench').hidden = $('bar').hidden = false; take(j, by); tell(''); scrollTo(0, 0); $('words').focus({ preventScroll: true }) }
function take(j, by) { const other = j !== job; job = j; if (by || other) chosen = by ?? usual(j); forms(); say() }

// The form.
function forms() {
    radios('jobs', 'What do you make?', JOBS, job, j => take(j)); radios('looks', 'How it looks', LOOKS, look, x => { look = x; say() }); radios('shapes', 'Shape', SHAPES, shape, x => { shape = x; say() }); radios('corners', 'Where on the page?', CORNERS, corner, x => { corner = x; dressAll() })
    $('kind').replaceChildren(...SEVEN.map(k => el('option', { value: k.id, textContent: k.name, selected: k === kind })))
    $('models').replaceChildren(el('legend', { textContent: 'Who makes it? Take two or three to compare.' }), el('div', { className: 'whos' }, ...PICTURES.map(m => el('label', { className: 'who' }, el('input', { type: 'checkbox', value: m.id, checked: chosen.includes(m), onchange: e => { chosen = PICTURES.filter(x => x === m ? e.target.checked : chosen.includes(x)); say() } }), el('span', {}, b(called(m)), el('small', { textContent: `about ${cents(m.usd)}` }), el('small', { textContent: m.seconds ? `${m.seconds} seconds` : 'time not known' }))))))
}
const sum = list => list.reduce((n, m) => n + m.usd, 0), pagesOf = text => job.id === 'deck' ? split(text) : text.trim() ? [onePage(text)] : []
function say() {
    const drawn = job.id === 'infographic' || job.id === 'deck', list = pagesOf($('words').value), deck = job.id === 'deck', n = chosen.length
    $('photo-box').hidden = job.id !== 'photo'; $('kind-row').hidden = $('logo-box').hidden = $('looks').hidden = !drawn; $('shapes').hidden = job.id === 'photo'; $('more').hidden = job.id === 'photo'; $('mark-row').hidden = !drawn
    $('words-label').textContent = job.ask; $('hint').textContent = (job.id === 'infographic' ? kind.hint : job.hint) + (deck && list.length ? ` Now: ${count(list.length)}.` : ''); $('kind-row').querySelector('label').textContent = deck ? 'What are the pages?' : 'What is it?'
    $('chosen').textContent = drawn ? `${logo ? 'With your logo' : 'Add your logo'}. ${look.name}, ${shape.name.toLowerCase()}` : `Shape: ${shape.name.toLowerCase()}`
    put('ideas', ...(IDEAS[job.id] ?? []).map(text => button(text.replace(/\.$/, ''), () => { if (leave()) words(text); $('words').focus() })))
    $('photo').replaceChildren(...photo ? [el('img', { src: photo.at, alt: photo.name }), p(photo.name, 'small')] : [p('PNG, JPEG or WebP. It stays in this page until you press the button below.', 'small')]); $('photo-choose').textContent = photo ? 'Choose another photo' : 'Choose a photo'
    $('logo').hidden = $('logo-off').hidden = $('corners').hidden = !logo; $('logo-sample').hidden = !!logo; $('logo-choose').textContent = logo ? 'Choose another' : 'Choose a logo'
    $('about').replaceChildren(...chosen.map(m => p(`${called(m)}: ${m.name}, by ${m.who}. ${CALLED[m.id][1]}.`, 'small')))
    const go = $('go'), what = deck ? 'page 1' : job.id === 'photo' ? 'the change' : 'it'; go.textContent = busy ? 'Stop' : n ? `Make ${what}${n > 1 ? `, ${n} to compare` : ''}, about ${cents(sum(chosen))}` : 'Choose who makes it'; go.classList.toggle('main', !busy)
    $('price').textContent = `${deck && list.length > 1 && n ? `You see page 1 before you pay for the other ${list.length - 1}. ` : ''}${total || unsure ? `So far ${unsure ? 'at least ' : ''}${cents(total)}, made up. ` : ''}You may still spend about $${Math.max(0, LIMIT - total).toFixed(2)} of $${LIMIT.toFixed(2)}.`
    const who = [...new Set(chosen.map(m => m.who))]; $('who').textContent = who.length ? `On the real page your ${job.id === 'photo' ? 'photo and your words go' : 'words go'} to OpenRouter and to ${and(who)}. ${[...new Set(chosen.map(m => m.keeps))].join(' ')} So give nothing private.` : ''
}
/** A photo is drawn anew here, so that what a phone writes into it (the place, the day) is gone before it goes anywhere. */
async function takePhoto(file) {
    if (!file || busy) return; if (file.size > LARGE) return tell('This file is larger than 40 MB.'); if (!about(new Uint8Array(await file.slice(0, 16).arrayBuffer()))) return tell('This is no PNG, JPEG or WebP.')
    try { const seen = await createImageBitmap(file), less = Math.min(1, SIDE / Math.max(seen.width, seen.height)), c = el('canvas', { width: Math.max(1, Math.round(seen.width * less)), height: Math.max(1, Math.round(seen.height * less)) }); c.getContext('2d').drawImage(seen, 0, 0, c.width, c.height); seen.close(); const blob = await new Promise(ok => c.toBlob(ok, file.type === 'image/png' ? 'image/png' : 'image/jpeg', 0.92)); if (!blob) throw new Error('empty'); tell(''); usePhoto(blob, 'Your photo') } catch { tell('This browser cannot open that photo. Save it as JPEG first.') }
}
function usePhoto(blob, name) { photo = { blob, name, at: URL.createObjectURL(blob) }; say() }          // the address stays: an older round still shows it
async function takeLogo(file) {
    if (!file) return; if (file.size > LARGE / 4) return tell('This logo is larger than 10 MB.'); if (!about(new Uint8Array(await file.slice(0, 16).arrayBuffer()))) return tell('This is no PNG, JPEG or WebP. If your logo is an SVG, save it as a PNG first.')
    let seen; try { seen = await createImageBitmap(file) } catch { return tell('This browser cannot open that logo.') } await setLogo(seen, file)
}
async function setLogo(seen, blob) { if (logoAt) URL.revokeObjectURL(logoAt); logo = seen; named = seen ? colours(seen) : []; logoAt = blob && URL.createObjectURL(blob); $('logo').replaceChildren(...seen ? [el('img', { src: logoAt, alt: 'Your logo' })] : []); say(); await dressAll() }
async function sampleLogo() { const c = new OffscreenCanvas(600, 200), x = c.getContext('2d'); x.fillStyle = '#1f7a45'; x.beginPath(); x.ellipse(95, 100, 46, 82, 0.6, 0, 7); x.fill(); x.fillStyle = '#e07b1c'; x.beginPath(); x.arc(150, 58, 30, 0, 7); x.fill(); x.fillStyle = '#1f7a45'; x.font = 'bold 74px system-ui, sans-serif'; x.textBaseline = 'middle'; x.fillText('Ferncombe', 200, 108, 390); const blob = await c.convertToBlob(); await setLogo(await createImageBitmap(blob), blob); $('logo-off').focus() }

// Making.
/** The page as the person gets it. Logo and line are ours and cost nothing, so a new logo goes onto everything that is here. */
async function dress(x, drawn) {
    const seen = await createImageBitmap(x.raw), done = finish(seen, drawn ? { logo, corner: corner.id, mark: $('mark').checked ? MARK : '' } : {}); seen.close(); x.canvas = done.canvas; x.card = done.card && drawn && !!logo; const blob = await new Promise(ok => done.canvas.toBlob(ok, 'image/png')); if (x.at) URL.revokeObjectURL(x.at); x.at = URL.createObjectURL(blob); x.size = blob.size; x.file = blob
}
const all = () => rounds.flatMap(r => r.tries.map(t => t.v).filter(Boolean))
async function dressAll() { for (const v of all()) if (v.round.plan) for (const x of v.pages) if (x.raw) await dress(x, true); show() }
/** One question to one model. It gives the page, or throws a word for the person. */
async function ask(r, x, m, signal, first) {
    const { plan } = r, place = r.job.id === 'infographic' ? 'one' : first ? 'later' : 'first'
    const prompt = r.photo ? changing(r.words) : plan ? telling({ text: x.text, kind: plan.kind.id, look: plan.look.id, place, corner: plan.corner, colours: plan.colours }) : wording(x.text)
    let got; try { got = await picture({ key: KEY, model: m, prompt, ratio: r.photo ? undefined : r.shape.ratio, from: r.photo?.blob ?? first, signal, title: 'Make something (unofficial)', fetch: pretend }) } catch (e) { if (e?.cost) total += e.cost.usd; else if (['late', 'cut', 'answer'].includes(e?.code)) unsure = true; throw Object.assign(new Error(FAULTS[e?.code] ?? 'Something went wrong in this page.'), { ours: true, stops: !['refused', 'answer', 'late'].includes(e?.code) }) }
    if (got.stopped) { unsure = true; throw Object.assign(new Error('You stopped it. It may still cost something.'), { ours: true, stops: true }) }
    if (got.usd === null) unsure = true; else total += got.usd; Object.assign(x, { raw: got.blob, usd: got.usd, fault: '', waits: false }); await dress(x, !!plan)
}
const word = e => e?.ours ? e.message : 'Something went wrong in this page.'
/** Runs one press. A second press meanwhile only stops it. */
async function press(work) { if (busy) return; const mine = busy = new AbortController(); clock = setInterval(tick, 1000); say(); try { await work(mine.signal) } finally { clearInterval(clock); busy = null; say(); show() } }
const tick = () => { for (const e of document.querySelectorAll('[data-began]')) e.textContent = `${Math.round((Date.now() - e.dataset.began) / 1000)} seconds` }
/** Why this cannot be made, or ''. */
function wrong(list, by) {
    if (!by.length) return 'Choose who makes it: at least one.'; if (job.id === 'photo' && !photo) return 'Choose a photo first.'; if (!list.length) return job.id === 'photo' ? 'Say first what should be different.' : 'Write something first, or go back and choose an example.'
    if (list.length > MOST) return `That is ${count(list.length)}. A deck here has at most ${MOST}.`; if (list.some(x => x.text.length > 20000)) return 'This text is too long: at most 20,000 letters.'
    const hidden = secret($('words').value); if (hidden) return `This looks like ${HIDES[hidden] ?? 'a secret'}. Nothing was sent. Take it out, and press again.`; return dear(sum(by))
}
const dear = usd => total + usd > LIMIT ? `That costs about ${cents(usd)}, and only about ${cents(Math.max(0, LIMIT - total))} is left of your $${LIMIT}.` : ''
function begin() {
    const text = $('words').value, list = pagesOf(text), bad = wrong(list, chosen); if (bad) { tell(bad); return (chosen.length ? job.id === 'photo' && !photo ? $('photo-file') : $('words') : $('models').querySelector('input')).focus() }
    const drawn = job.id === 'infographic' || job.id === 'deck', r = { job, words: text.trim(), list, shape, photo: job.id === 'photo' ? photo : null, plan: drawn ? { kind, look, corner: logo && corner.id, colours: logo ? named : [] } : null, tries: [] }; rounds.unshift(r); now = r; run(r, chosen)
    $('news').scrollIntoView({ block: 'start', behavior: calm() })
}
function run(r, by) {
    const tries = by.map(m => ({ model: m, began: Date.now(), v: null, fault: '' })); r.tries.push(...tries); news(`${and(by.map(called))} ${by.length > 1 ? 'are' : 'is'} at work.`); show()
    return press(async signal => {
        await Promise.all(tries.map(async t => { const x = { ...r.list[0] }; try { await ask(r, x, t.model, signal); t.v = { n: ++number, title: r.photo ? r.words : r.list[0].title, model: t.model, round: r, pages: [x, ...r.list.slice(1).map(y => ({ ...y }))] }; if (!pick || pick.round !== r) pick = t.v } catch (e) { t.fault = word(e) } show() }))
        const here = tries.filter(t => t.v).length; news(!here ? 'Nothing came. Look at the reason below.' : r.tries.length > 1 ? 'Look at each one, and choose the one that you like.' : r.job.id === 'deck' && r.list.length > 1 ? 'Page 1 is here. Do you like it?' : 'Here it is.')
    })
}
const missing = v => v.pages.filter(x => !x.raw)
/** The other pages of a deck, one after the other, each with page 1 beside it. What goes along is the picture as the model gave it, without the logo. */
function rest(v) {
    const bad = dear(missing(v).length * v.model.usd); if (bad) return news(bad)
    return press(async signal => { for (const x of missing(v)) { if (signal.aborted) break; x.waits = true; x.began = Date.now(); news(`Page ${v.pages.indexOf(x) + 1} of ${v.pages.length} is being made.`); show(); try { await ask(v.round, x, v.model, signal, v.pages[0].raw) } catch (e) { x.waits = false; x.fault = word(e); if (!e?.ours || e.stops) break } } const n = missing(v).length; news(n ? `${count(n)} ${n === 1 ? 'is' : 'are'} missing. ${v.pages.find(x => x.fault)?.fault ?? ''}` : 'Your deck is ready. Look at each page.') })
}
function again(v, x) { const bad = dear(v.model.usd); if (bad) return news(bad); const i = v.pages.indexOf(x) + 1; return press(async signal => { const old = { ...x }; x.waits = true; x.began = Date.now(); news(`Page ${i} is being made again.`); show(); try { await ask(v.round, x, v.model, signal, v.pages[0].raw); news(`Page ${i} is new.`) } catch (e) { Object.assign(x, old, { waits: false, fault: word(e) }); news(x.fault) } }) }

// What was made.
const title = v => `${v.round.job.id === 'deck' ? `A deck of ${count(v.pages.filter(x => x.raw).length)}` : v.round.job.name}: ${v.title.replace(/\s+/g, ' ').slice(0, 70)}`, shapeOf = r => r.photo ? 'wide' : r.shape.id
const wait = (r, began) => [el('div', { className: `wait ${shapeOf(r)}`, ariaHidden: 'true' }), (() => { const e = p('0 seconds', 'small'); e.dataset.began = began; return e })()]
function show() {
    const r = now; if (!r) { put('round'); put('next'); return bar() }
    const more = !busy && PICTURES.filter(m => !r.tries.some(t => t.model === m)), many = r.tries.length + !!r.photo > 1, pages = started(pick) && pick.round === r          // the pages of a deck stand below, so page 1 alone is not shown twice
    put('round', !(pages && !many) && el('div', { className: `tries${many ? ' many' : ''}` }, r.photo && el('article', {}, el('h2', { textContent: 'Before' }), el('button', { type: 'button', className: 'large', ariaLabel: 'Show large: before', k: 'before', onclick: () => large(r.photo.at, 'Before') }, el('img', { src: r.photo.at, alt: r.photo.name }))), ...r.tries.map((t, i) => {
        const v = t.v, x = v?.pages[0], name = `${called(t.model)} · ${t.model.name}`; if (!v) return el('article', {}, el('h2', { textContent: name }), ...t.fault ? [el('div', { className: `none ${shapeOf(r)}`, textContent: t.fault }), !busy && button(`Try again, about ${cents(t.model.usd)}`, () => { const bad = dear(t.model.usd); if (bad) return news(bad); r.tries.splice(r.tries.indexOf(t), 1); run(r, [t.model]) }, { k: `again-${i}` })] : [...wait(r, t.began), p(real(t.model), 'small')])
        return el('article', { className: v === pick ? 'picked' : '' }, el('h2', { textContent: name }), el('button', { type: 'button', className: 'large', ariaLabel: `Show large: ${name}`, k: `large-${v.n}`, onclick: () => large(x.at, title(v)) }, el('img', { src: x.at, alt: `${title(v)}, by ${t.model.name}` })), p(`${x.usd === null ? 'Cost not known' : cents(x.usd)}, made up. ${real(t.model)}`, 'small'), x.card && p('The corner was not free, so your logo stands on a card. Look if it hides something.'),
            r.tries.filter(t => t.v).length > 1 && el('label', { className: 'check' }, el('input', { type: 'radio', name: 'pick', checked: v === pick, k: `pick-${v.n}`, onchange: () => { pick = v; show() } }), el('span', { textContent: 'This one' })))
    })), more.length > 0 && !pages && el('p', { className: 'row' }, el('span', { textContent: 'The same words, by:' }), ...more.map(m => button(`${called(m)}, about ${cents(m.usd)}`, () => { const bad = dear(m.usd); if (bad) return news(bad); run(r, [m]) }, { k: `more-${m.id}` }))))
    next(); strip(); bar()
}
const started = v => !!v && v.pages.slice(1).some(x => x.raw || x.waits || x.fault)
function next() {
    const v = pick; if (!v || v.round !== now) return put('next'); const deck = v.round.job.id === 'deck', left = missing(v).length, begun = started(v)
    put('next', begun && el('ol', { className: 'pages' }, ...v.pages.map((x, i) => el('li', {}, el('h3', { textContent: `Page ${i + 1}: ${x.title}` }), ...x.waits ? wait(v.round, x.began) : x.raw ? [el('button', { type: 'button', className: 'large', ariaLabel: `Show page ${i + 1} large`, k: `page-${i}`, onclick: () => large(x.at, x.title) }, el('img', { src: x.at, alt: `Page ${i + 1}: ${x.title}` })), x.fault && p(x.fault), x.card && p('Your logo stands on a card here.', 'small'), !busy && i > 0 && button(`Again, about ${cents(v.model.usd)}`, () => again(v, x), { k: `redo-${i}`, label: `Make page ${i + 1} again, about ${cents(v.model.usd)}` })] : [el('div', { className: `none ${v.round.shape.id}`, textContent: x.fault || 'Not made yet' })]))),
        !busy && el('div', { className: 'box' }, ...deck && left ? [el('p', {}, b(begun ? `${count(left)} ${left === 1 ? 'is' : 'are'} missing.` : 'Do you like this page 1?'), begun ? '' : ' The others will look like it.'), button(`Make ${left === 1 ? 'the last one' : begun ? `the missing ${left}` : `the other ${left}`}, about ${cents(left * v.model.usd)}`, () => rest(v), { main: true, k: 'rest' }), p(`By ${v.model.name}. Page 1 goes along with each, without your logo.`, 'small')] : [el('p', {}, b('What now?'), ' Send it with the button at the bottom, or go on:'),
            el('div', { className: 'row' }, !deck && button(v.round.photo ? 'Change it further' : 'Change something in it', () => { usePhoto(v.pages[0].raw, `From before: ${v.title.slice(0, 50)}`); take(JOBS[3]); words(''); $('words').focus(); $('form').scrollIntoView({ behavior: calm() }) }), v.round.job.id === 'infographic' && button('Make a deck from these words', () => turn(JOBS[2], v)), deck && button('Make one page from these words', () => turn(JOBS[1], v)))]))
}
function turn(j, v) { take(j); if ($('words').value.trim() !== v.round.words && !leave()) return; words(v.round.words); tell('The same words are filled in. Look at the price, and press.'); $('form').scrollIntoView({ behavior: calm() }); $('words').focus({ preventScroll: true }) }
function strip() { const list = all(); $('versions').hidden = list.length < 2; put('strip', ...list.map(v => el('button', { type: 'button', className: `thumb${v === pick ? ' picked' : ''}`, k: `thumb-${v.n}`, ariaPressed: String(v === pick), ariaLabel: `${title(v)}, by ${called(v.model)}`, onclick: () => { pick = v; now = v.round; show(); $('news').scrollIntoView({ block: 'start', behavior: calm() }) } }, el('img', { src: v.pages[0].at, alt: '' }), el('span', { textContent: `${v.round.job.id === 'deck' ? 'Deck' : v.round.job.id === 'photo' ? 'Photo' : v.round.job.id === 'picture' ? 'Picture' : 'Infographic'}, ${called(v.model)}` })))) }

// Keeping and sending: always the same place.
const stamp = () => new Date().toISOString().slice(0, 16).replace(/[-:]/g, '').replace('T', '-')
async function file(v) {
    const made = v.pages.filter(x => x.raw); if (v.round.job.id !== 'deck') return { blob: made[0].file, name: `${v.round.photo ? 'photo' : v.round.job.id}-${stamp()}.png`, is: 'This picture' }
    const pages = []; for (const x of made) { const j = await new Promise(ok => x.canvas.toBlob(ok, 'image/jpeg', 0.92)); pages.push({ jpeg: new Uint8Array(await j.arrayBuffer()), width: x.canvas.width, height: x.canvas.height, title: x.title }) } return { blob: new Blob([pdf(pages, v.title)], { type: 'application/pdf' }), name: `deck-${stamp()}.pdf`, is: `${count(made.length)} as one PDF` }
}
async function save(v) { const f = await file(v), at = URL.createObjectURL(f.blob), a = el('a', { href: at, download: f.name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(at), 60e3); v.saved = true }
function bar() {
    if (!pick) return put('bar', p('When something is here, you send it from this place.', 'small')); const v = pick
    put('bar', el('img', { src: v.pages[0].at, alt: '' }), el('span', { className: 'name', textContent: title(v) }), button('Save', () => save(v)), button('Send it to somebody', () => send(v), { main: true }))
}
async function send(v) {
    const f = await file(v), close = () => $('send').close(), left = missing(v).length
    $('send-in').replaceChildren(el('img', { src: v.pages[0].at, alt: title(v) }), el('ul', {}, el('li', {}, b('What goes along: '), `${f.is}, ${Math.max(1, Math.round(f.blob.size / 1024))} KB. Nothing else.`), el('li', {}, b('What stays here: '), 'your words, the other versions, which model it was, and what it cost.'), el('li', {}, b('Who can open it: '), 'nobody yet. In SGit Send you choose a person, or make a link.')), left ? p(`${count(left)} of this deck ${left === 1 ? 'is' : 'are'} not made yet, and would be missing.`) : '',
        el('div', { className: 'row' }, button('Take it to Send', () => { $('send-in').replaceChildren(p('On the real page a window of SGit Send opens now, with this in its box. It is encrypted there, and nothing is sent before you press there.'), p('This is a trial, so nothing was opened and nothing went anywhere.'), button('Good', close, { main: true })); $('send-in').querySelector('button').focus() }, { main: true }), button('Not now', close)))
    $('send').showModal()
}

if (window.top !== window) document.body.replaceChildren(el('main', {}, p('This page works only in a tab of its own.')))
else {
    start(); forms(); say(); bar(); const chose = (id, on) => { $(id).onchange = async e => { const f = e.target.files[0]; e.target.value = ''; await on(f) } }; chose('photo-file', takePhoto); chose('logo-file', takeLogo)
    $('go').onclick = () => busy ? busy.abort() : begin(); $('words').oninput = say; $('kind').onchange = e => { kind = SEVEN.find(k => k.id === e.target.value); say() }; $('mark').onchange = dressAll; $('logo-sample').onclick = sampleLogo; $('logo-off').onclick = async () => { await setLogo(null, null); $('logo-file').focus() }
    $('back').onclick = () => { $('bench').hidden = $('bar').hidden = true; $('start').hidden = false; scrollTo(0, 0); $('gallery').querySelector('button').focus({ preventScroll: true }) }; $('large-close').onclick = () => $('large').close(); for (const id of ['large', 'send']) $(id).onclick = e => { if (e.target === $(id)) $(id).close() }
    addEventListener('beforeunload', e => { if (all().some(v => !v.saved)) e.preventDefault() })
}
