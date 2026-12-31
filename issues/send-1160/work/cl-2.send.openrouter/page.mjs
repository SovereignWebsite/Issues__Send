/* page.mjs: a text and a logo become one infographic, or a deck with one look on every page.
 *
 * A deck is made in two presses: page 1 alone, and when the person likes it, the others, each with page 1 beside it. What goes along is the picture as the model gave it: without the logo, which never leaves this page.
 * One picture at a time, and never a second try by itself, because each one costs. The service is made up here: `pretend` stands in the place of fetch. */
import { SHAPES, PICTURES, picture } from './api/pictures.mjs'
import { look as secret } from './api/look.mjs'
import { SEVEN, LOOKS, CORNERS, MOST, split, page, telling } from './deck.mjs'
import { colours, finish } from './logo.mjs'
import { pdf } from './pdf.mjs'
import { pretend } from './pretend.mjs'
const KEY = 'made-up', LIMIT = 2, MARK = 'Made with AI', $ = id => document.getElementById(id)          // LIMIT: dollars that a key of the real page may spend
const el = (tag, set = {}, ...inside) => { const e = Object.assign(document.createElement(tag), set); e.append(...inside); return e }, p = (text, className = '') => el('p', { className, textContent: text }), button = (text, onclick, className = '') => el('button', { type: 'button', textContent: text, onclick, className })
const cents = usd => usd < 1 ? `${Math.max(1, Math.round(usd * 100))} cent${Math.round(usd * 100) > 1 ? 's' : ''}` : `$${usd.toFixed(2)}`, count = n => `${n} page${n === 1 ? '' : 's'}`
const MODES = [{ id: 'one', name: 'One infographic' }, { id: 'deck', name: 'A deck' }]
const EXAMPLES = [
    { name: 'One: how bread is made', mode: 'one', kind: 'process', text: 'How we bake a loaf\nMix flour, water, salt and starter\nLet the dough rest for four hours\nFold it, and shape a round loaf\nLeave it in the fridge overnight\nBake it for 45 minutes in a very hot pot' },
    { name: 'A deck: a garden club', mode: 'deck', kind: 'summary', kinds: ['summary', 'numbers', 'timeline', 'process', 'comparison'], text: '# The Ferncombe garden club\nA made-up club that grows food together\nWhat we did in 2026, and what comes next\n\n# Our year in numbers\n48 members, and 12 of them are new\n310 kilos of vegetables\n9 open days, with 640 visitors\n\n# How the year went\nMarch: the new greenhouse stands\nJune: the first open day\nSeptember: the harvest table\n\n# How to join\nCome to an open day\nChoose a bed\nGet a key to the gate\n\n# A bed alone, or a shared one\nAlone: you choose what grows, and you water it\nShared: less work, and you take turns with the water' },
]
const FAULTS = { refused: 'This page was refused. Often it is about what the words ask for. Change them, and make it again.', credit: 'There is not enough credit in the account.', rate: 'Too many pictures just now. Wait a little.', late: 'This page did not come in time. It may still cost something.', down: 'The model did not work just now.', network: 'The service could not be reached.', cut: 'The connection broke before the page was here. It may still cost something.', answer: 'What came back is no picture that we can show.', key: 'The key was not accepted.', request: 'The service could not take this. Try another model.' }
const HIDES = { key: 'a key', link: 'a link with a secret in it', words: 'the words of a backup', password: 'a password' }
let mode = MODES[0], kind = SEVEN[0], look = LOOKS[0], shape = SHAPES[0], model = PICTURES[0], corner = CORNERS[0], logo = null, logoAt = null, named = []          // logo: a bitmap. named: its colours, in words
let kinds = new Map(), job = null, busy = null, total = 0, unsure = false          // kinds: by the title of a page, if the person chose one. job: { mode, look, shape, model, colours, pages, first }; first is page 1 as the model gave it, the look for the others

/** Draws a part of the page anew and leaves the keyboard where it was: at the same words, or at the same button if it is still there. */
function anew(at, list) {
    const own = [...at.querySelectorAll('button,a,textarea,select,summary')], was = own.indexOf(document.activeElement), old = own[was], name = e => `${e.tagName}|${e.closest('article')?.dataset.n}|${e.ariaLabel || e.textContent}`, sel = old?.tagName === 'TEXTAREA' && [old.selectionStart, old.selectionEnd]
    at.replaceChildren(...list); if (was < 0) return; const now = [...at.querySelectorAll('button,a,textarea,select,summary')].find(e => name(e) === name(old)); if (now) { now.focus({ preventScroll: true }); if (sel) now.setSelectionRange(...sel) } else lost = at
}
let lost = null          // where the keyboard stood when its button went away
/** tell: beside the button that begins. news: beside the pages, for what happens to them. One of the two speaks at a time. */
const put = (at, other) => text => { $(other).replaceChildren(); $(at).replaceChildren(...text ? [p(text)] : []) }, tell = put('says', 'news'), news = put('news', 'says')
const pagesNow = () => mode.id === 'one' ? ($('words').value.trim() ? [page($('words').value)] : []) : split($('words').value), price = n => cents(n * model.usd)
function choices(at, title, list, chosen, on, draw = x => [x.name]) { $(at).replaceChildren(el('legend', { textContent: title }), el('div', { className: 'chips' }, ...list.map(x => el('label', {}, el('input', { type: 'radio', name: at, value: x.id, checked: x === chosen, onchange: () => on(x) }), el('span', {}, ...draw(x)))))) }
const pick = (at, x) => { for (const i of $(at).querySelectorAll('input')) i.checked = i.value === x.id }

function say() {
    const n = pagesNow().length, deck = mode.id === 'deck', go = $('go')
    $('hint').textContent = deck ? 'Begin each page with a line like "# How to join". Or put a line of three dashes between two pages.' : kind.hint
    $('chosen').textContent = `${look.name}, ${shape.name.toLowerCase()}, by ${model.name}. Change`
    $('who').textContent = `On the real page your words go to OpenRouter and to ${model.who}. ${model.keeps} So write nothing private.`
    go.textContent = busy ? 'Stop' : `${job ? 'Begin anew: make' : 'Make'} ${deck ? 'page 1' : 'it'}, about ${price(1)}`; go.classList.toggle('main', !busy && !job)
    const so = total || unsure ? ` So far ${unsure ? 'at least ' : ''}${cents(total)}, made up.` : ''
    $('price').textContent = (deck && n > 1 ? `The whole deck of ${count(n)}: about ${price(n)}, if each page is good at once. You see page 1 before you pay for the others.` : `One try, ${model.seen}. Not each try is a good one.`) + so
    $('kinds').querySelector('legend').textContent = deck ? 'What are most pages?' : 'What is it?'
    $('pages').replaceChildren(...!deck || !n ? [] : [p(n > MOST ? `${count(n)}: that is too many. A deck here has at most ${MOST}.` : `${count(n)}:`), el('ol', {}, ...pagesNow().slice(0, MOST).map((x, i) => el('li', {}, el('span', { textContent: i + 1 }), el('span', { textContent: x.title }),
        el('select', { ariaLabel: `What page ${i + 1} is`, onchange: e => { kinds.set(x.title, SEVEN.find(k => k.id === e.target.value)) } }, ...SEVEN.map(k => el('option', { value: k.id, textContent: k.name, selected: k === (kinds.get(x.title) ?? kind) }))))))])
    $('logo').hidden = $('no-logo').hidden = $('corners').hidden = !logo; $('sample').hidden = !!logo; $('choose').textContent = logo ? 'Choose another' : 'Choose a logo'; $('colours-row').hidden = !named.length; $('colours-say').textContent = `Ask for the colours of the logo: ${named.join(' and ')}`
    next()
}
/** What comes next for the deck: the one press that matters, with its price. */
function next() {
    const at = $('next'); if (!job || job.mode !== 'deck') { at.hidden = true; return } const made = job.pages.filter(x => x.raw).length, left = job.pages.length - made, first = !!job.pages[0].raw; at.hidden = !first; if (!first) return
    const cost = cents(left * job.model.usd), rest = made === 1 ? `the other ${left}` : `the missing ${left}`
    anew(at, busy ? [el('p', {}, el('strong', { textContent: `${made} of ${count(job.pages.length)} are here.` })), button('Stop', () => busy?.abort())]
        : left ? [el('p', {}, el('strong', { textContent: made === 1 ? 'Do you like the look of page 1?' : `${made} of ${count(job.pages.length)} are here.` }), made === 1 ? ' The other pages will follow it.' : ''), el('div', { className: 'row' }, button(`Make ${rest}, about ${cost}`, rest_, 'main'), ...made > 1 ? [button(`Save the ${made} as a PDF`, savePdf)] : []), p('Page 1 goes along with each, without your logo. That can cost a little more.', 'small')]
            : [el('p', {}, el('strong', { textContent: `Your deck is ready: ${count(made)}.` }), ' Look at each one before you send it.'), el('div', { className: 'row' }, button('Save the deck as a PDF', savePdf, 'main'))])
}
/** The page as the person gets it: with the logo and the line below. It costs nothing, so a new logo or a new corner changes all pages at once. */
async function dress(x) {
    if (!x.raw) return; const seen = await createImageBitmap(x.raw), done = finish(seen, { logo, corner: corner.id, mark: $('mark').checked ? MARK : '' }); seen.close(); x.card = done.card && !!logo; x.canvas = done.canvas
    const blob = await new Promise(ok => done.canvas.toBlob(ok, 'image/png')); if (x.at) URL.revokeObjectURL(x.at); x.at = URL.createObjectURL(blob); x.saved = false
}
async function dressAll() { if (!job) return; const mine = job; for (const x of mine.pages) { await dress(x); if (job !== mine) return } show() }

/** Makes one page. true when it is here. */
async function make(x, mine) {
    const later = job.mode === 'deck' && x !== job.pages[0], from = later ? job.first : undefined, prompt = telling({ text: x.text, kind: x.kind.id, look: job.look.id, place: job.mode === 'one' ? 'one' : later ? 'later' : 'first', corner: logo && corner.id, colours: job.colours })
    x.waits = true; x.fault = ''; show()
    try {
        const got = await picture({ key: KEY, model: job.model, prompt, ratio: job.shape.ratio, from, signal: mine.signal, title: 'Make an infographic (unofficial)', fetch: pretend })
        if (got.stopped) { unsure = true; x.fault = 'You stopped this one. It may still cost something.'; return false }
        if (got.usd === null) unsure = true; else total += got.usd; if (x.raw) x.before = { raw: x.raw, ending: x.ending, usd: x.usd, prompt: x.prompt }; Object.assign(x, { raw: got.blob, ending: got.ending, usd: got.usd, prompt }); await dress(x); return true
    } catch (e) { if (e?.cost) total += e.cost.usd; else if (['late', 'cut', 'answer'].includes(e?.code)) unsure = true; x.fault = FAULTS[e?.code] ?? 'Something went wrong in this page.'; x.stops = !['refused', 'answer', 'late'].includes(e?.code); return false } finally { x.waits = false }
}
/** Runs one press: `work` gets the signal. A second press meanwhile does nothing. */
async function press(work) { if (busy) return; const mine = busy = new AbortController(); say(); try { await work(mine) } finally { busy = null; show(); say(); if (lost && document.activeElement === document.body) ($('next').hidden ? $('made') : $('next')).querySelector('button:not(:disabled)')?.focus({ preventScroll: true }); lost = null } }
/** Says what looks like a secret in these pages, and where. */
function hides(pages) { for (const [i, x] of pages.entries()) { const h = secret(x.text); if (h) return `Page ${i + 1} has something that looks like ${HIDES[h] ?? 'a secret'}. Nothing was sent. Take it out, and press again.` } return '' }

function begin() {
    const list = pagesNow(), box = $('words'), no = text => { tell(text); box.focus() }; if (busy) return; if (!list.length) return no('Write or paste your text first.')
    if (list.length > MOST) return no(`This text has ${list.length} pages. A deck here has at most ${MOST}.`); if (list.some(x => x.text.length > 20000)) return no('A page is too long: at most 20,000 letters.'); const h = hides(list); if (h) return no(mode.id === 'one' ? h.replace('Page 1 has', 'Your text has') : h)
    if (list.length * model.usd > LIMIT) return tell(`The whole deck costs about ${price(list.length)}. A key of the real page may spend $${LIMIT}. Take fewer pages, or a cheaper model.`)
    if (job?.pages.some(x => x.raw && !x.saved) && !confirm('What you made is not saved. Begin anew?')) return
    for (const x of job?.pages ?? []) if (x.at) URL.revokeObjectURL(x.at); job = { mode: mode.id, look, shape, model, colours: logo && $('colours').checked ? named : [], pages: list.map(x => ({ ...x, kind: mode.id === 'deck' ? kinds.get(x.title) ?? kind : kind })), first: null }
    $('empty').hidden = true; news(mode.id === 'deck' ? 'Page 1 is being made.' : 'Your infographic is being made.'); press(async mine => { const x = job.pages[0], good = await make(x, mine); if (good) job.first = x.raw; news(good ? job.mode === 'deck' && job.pages.length > 1 ? 'Page 1 is here. Do you like its look?' : 'Your infographic is here.' : x.fault) }); $('news').scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
}
const rest_ = () => { const h = hides(job.pages); if (h) return news(h); return press(async mine => { let n = 0, bad = 0; for (const x of job.pages) { if (x.raw) continue; if (mine.signal.aborted) break; news(`Page ${job.pages.indexOf(x) + 1} of ${job.pages.length} is being made.`); if (await make(x, mine)) n++; else { bad++; if (x.stops || mine.signal.aborted) break } } const left = job.pages.filter(x => !x.raw).length; news(!left ? 'All pages are here.' : `${n ? `${count(n)} came` : 'No page came'}, ${left} ${left === 1 ? 'is' : 'are'} missing.${mine.signal.aborted ? ' You stopped it.' : bad ? ` ${job.pages.find(x => x.fault)?.fault ?? ''}` : ''}`) }) }
/** One page again. While page 1 stands alone, its new picture is the look for the others. Later the look stays the first one, so that the others still fit. */
const again = x => { const i = job.pages.indexOf(x), h = secret(x.text); if (h) return news(`Page ${i + 1} has something that looks like ${HIDES[h] ?? 'a secret'}. Nothing was sent.`); return press(async mine => { news(`Page ${i + 1} is being made again.`); const good = await make(x, mine); if (good && !i && !job.pages.some((y, k) => k && y.raw)) job.first = x.raw; news(good ? `Page ${i + 1} is new.` : x.fault) }) }

const stamp = () => new Date().toISOString().slice(0, 16).replace(/[-:]/g, '').replace('T', '-')
function save(blob, name) { const at = URL.createObjectURL(blob), a = el('a', { href: at, download: name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(at), 60e3) }
async function savePdf() {
    const made = job.pages.filter(x => x.raw), pages = []; for (const x of made) { const b = await new Promise(ok => x.canvas.toBlob(ok, 'image/jpeg', 0.92)); pages.push({ jpeg: new Uint8Array(await b.arrayBuffer()), width: x.canvas.width, height: x.canvas.height, title: x.title }) }
    save(new Blob([pdf(pages, job.pages[0].title)], { type: 'application/pdf' }), `deck-${stamp()}.pdf`); for (const x of made) x.saved = true; news(`The PDF has ${count(made.length)}.`)
}
function show() {
    if (!job) return; $('made').classList.toggle('one', job.pages.length === 1);
    anew($('made'), job.pages.map((x, i) => {
        if (job.mode === 'deck' && i && !job.pages[0].raw) return null; const name = job.mode === 'deck' ? `Page ${i + 1}: ${x.title}` : x.title, ask = `about ${cents(job.model.usd)}`, more = (title, ...inside) => el('details', { open: !!x.open, ontoggle: e => { if (e.target.isConnected) x.open = e.target.open } }, el('summary', { textContent: title }), ...inside)
        const words = el('textarea', { value: x.text, oninput: e => { x.text = e.target.value } })
        const card = el('article', {}, el('h3', { textContent: name }), x.waits ? el('div', { className: `wait ${job.shape.id}`, ariaHidden: 'true' }) : x.raw ? el('button', { type: 'button', className: 'large', ariaLabel: `Show page ${i + 1} large`, onclick: () => { $('large-picture').replaceChildren(el('img', { src: x.at, alt: name })); $('large').showModal() } }, el('img', { src: x.at, alt: name })) : el('div', { className: `none ${job.shape.id}`, textContent: x.fault || 'Not made yet' }),
            ...x.waits ? [p('The model is at work.', 'small')] : [...x.raw ? [p(`${job.model.name} · ${x.usd === null ? 'cost not known' : `cost ${cents(x.usd)}`}, made up`, 'small'), ...x.fault ? [p(x.fault)] : [], ...x.card ? [p('The corner was not free, so your logo stands on a card. Look if it hides something.')] : [],
                el('div', { className: 'row' }, el('a', { href: x.at, download: `${job.mode === 'deck' ? `page-${i + 1}` : 'infographic'}-${stamp()}.png`, className: `button${job.mode === 'one' ? ' main' : ''}`, textContent: 'Save', onclick: () => { x.saved = true } }), button(`Again, ${ask}`, () => again(x)), ...x.before ? [button('Take the earlier one', async () => { if (busy) return; const now = { raw: x.raw, ending: x.ending, usd: x.usd, prompt: x.prompt }; Object.assign(x, x.before); x.before = now; if (!i && !job.pages.some((y, k) => k && y.raw)) job.first = x.raw; await dress(x); show(); say() })] : [])] : x.fault && job.first ? [button(`Make this page, ${ask}`, () => again(x))] : x.fault ? [button(`Try again, ${ask}`, () => again(x))] : [],
                more('Its words, and more', el('label', {}, 'The words of this page', words), p('Change them here, and then press "Again".', 'small'), ...x.raw ? [el('h4', { textContent: 'What the model was told' }), p(x.prompt, 'text small'), el('h4', { textContent: 'As the model gave it' }), p('Without your logo and without the line below. A real model can write into its file that AI made it. Our page loses that mark when it puts the logo on, so this file is here too.', 'small'), button('Save it as it came', () => save(x.raw, `page-${i + 1}-as-it-came.${x.ending}`))] : [])]); card.dataset.n = i; return card
    }).filter(Boolean))
    for (const b of $('made').querySelectorAll('button:not(.large)')) { if (busy && b === document.activeElement) lost = $('made'); b.disabled = !!busy } next()
}
async function takeLogo(file) {
    if (!file) return; if (file.size > 10 * 1024 * 1024) return tell('This logo is larger than 10 MB.'); const b = new Uint8Array(await file.slice(0, 12).arrayBuffer()), s = String.fromCharCode(...b)
    if (!(s.startsWith('\x89PNG') || s.startsWith('\xff\xd8\xff') || (s.startsWith('RIFF') && s.endsWith('WEBP')))) return tell('This is no PNG, JPEG or WebP. If your logo is an SVG, save it as a PNG first.')
    let seen; try { seen = await createImageBitmap(file) } catch { return tell('This browser cannot open that logo.') } setLogo(seen, file)
}
async function setLogo(seen, blob) {
    logo?.close?.(); if (logoAt) URL.revokeObjectURL(logoAt); logo = seen; named = seen ? colours(seen) : []; logoAt = blob && URL.createObjectURL(blob); $('logo').replaceChildren(...seen ? [el('img', { src: logoAt, alt: 'Your logo' })] : [])
    if (seen) { const c = new OffscreenCanvas(1, 1), x = c.getContext('2d'); x.drawImage(seen, 0, 0, 1, 1); const [r, g, b, a] = x.getImageData(0, 0, 1, 1).data; $('logo').classList.toggle('on-dark', a > 0 && r + g + b > 600) }
    tell(seen && job?.pages.some(x => x.raw) ? 'The logo is on every page now. That cost nothing.' : ''); say(); await dressAll()
}
async function sample() {
    const c = new OffscreenCanvas(600, 200), x = c.getContext('2d'); x.fillStyle = '#1f7a45'; x.beginPath(); x.ellipse(95, 100, 46, 82, 0.6, 0, 7); x.fill(); x.fillStyle = '#e07b1c'; x.beginPath(); x.arc(150, 58, 30, 0, 7); x.fill(); x.fillStyle = '#1f7a45'; x.font = 'bold 74px system-ui, sans-serif'; x.textBaseline = 'middle'; x.fillText('Ferncombe', 200, 108, 390); const blob = await c.convertToBlob(); await setLogo(await createImageBitmap(blob), blob); $('choose').scrollIntoView({ block: 'nearest' })
}

if (window.top !== window) document.body.replaceChildren(el('main', {}, p('This page works only in a tab of its own.')))
else {
    $('form').hidden = false
    choices('modes', 'What do you want?', MODES, mode, x => { mode = x; say() }); choices('kinds', 'What is it?', SEVEN, kind, x => { kind = x; kinds = new Map(); say() }); choices('looks', 'How it looks', LOOKS, look, x => { look = x; say() }); choices('shapes', 'Shape', SHAPES, shape, x => { shape = x; say() }); choices('corners', 'Where on the page?', CORNERS, corner, x => { corner = x; dressAll() })
    choices('models', 'Who makes it?', PICTURES, model, x => { model = x; say() }, m => [el('strong', { textContent: m.name }), ` about ${cents(m.usd)} a page`, el('small', { textContent: m.why })])
    $('examples').append(el('span', { className: 'small', textContent: 'Try:' }), ...EXAMPLES.map(x => button(x.name, () => { $('words').value = x.text; mode = MODES.find(m => m.id === x.mode); kind = SEVEN.find(k => k.id === x.kind); kinds = new Map((x.kinds ?? []).map((id, i) => [split(x.text)[i].title, SEVEN.find(k => k.id === id)])); pick('modes', mode); pick('kinds', kind); say(); tell('An example with made-up words. Change it as you like.') })))
    $('words').oninput = say; $('mark').onchange = dressAll; $('go').onclick = () => busy ? busy.abort() : begin(); $('file').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; await takeLogo(f) }; $('sample').onclick = sample; $('no-logo').onclick = () => { setLogo(null, null); $('file').focus() }
    $('close').onclick = () => $('large').close(); $('large').onclick = e => { if (e.target === $('large')) $('large').close() }; addEventListener('beforeunload', e => { if (job?.pages.some(x => x.raw && !x.saved)) e.preventDefault() }); say()
}
