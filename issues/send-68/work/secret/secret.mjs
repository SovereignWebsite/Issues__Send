/* secret.mjs: the page for one secret in a link (issue 68). A prototype for review: do not use a real secret.
 *
 * It sends nothing and stores nothing. What it holds is in `held`, and goes when the page is left.
 * Text from a secret is only ever put on the page with textContent. The page's policy refuses innerHTML altogether.
 */
import { seal, open, inspect, tidy, toText, toLink, fromText } from './label.mjs'
import { WORDS } from './send-api-v0.1.1/send/send-words.js'
import { modules } from './send-api-v0.1.1/send/send-qr.js'
import { TEMPLATES } from './templates.mjs'

const LIMIT = 240                                       // bytes of UTF-8. Measured with QR codes, see README.md
const WORD_COUNT = 6, DAY = 86400000
const PAGE = location.origin + location.pathname
const SENDER = ['make', 'send', 'say', 'done'], SCREENS = [...SENDER, 'ask', 'read', 'ended', 'unknown', 'paste']
const $ = id => document.getElementById(id)
const show = (el, on) => { el.hidden = !on }
const say = (id, text) => { $(id).textContent = text; if ($(id).classList.contains('msg')) show($(id), !!text) }

let held = {}                                           // sender: suggested, words, sealed. recipient: sealed, opens, endsAt, text
let round = 0                                           // goes up when the page is cleared, so a slow answer from before is dropped

// ---------- small helpers ----------
function randomBelow(n) {                               // rejection sampling: every value is equally likely
    const top = Math.floor(65536 / n) * n, two = new Uint16Array(1)
    do crypto.getRandomValues(two); while (two[0] >= top)
    return two[0] % n
}
const word = () => WORDS[randomBelow(WORDS.length)]
const size = text => new TextEncoder().encode(text).length
function when(date) {
    const f = o => new Intl.DateTimeFormat('en-GB', o).format(date)
    const year = date.getFullYear() === new Date().getFullYear() ? {} : { year: 'numeric' }
    return `${f({ weekday: 'long' })} ${f({ day: 'numeric', month: 'long', ...year })}, ${f({ hour: '2-digit', minute: '2-digit' })}`
}
/** The sealed text out of a link, or out of a block with our words around it. It starts at the last "s.". */
function find(input) {
    const s = input.trim().replace(/[.,;:!?)>\]"']+$/, '')
    return fromText(s.slice(Math.max(0, s.lastIndexOf('s.'))))
}
/** The words the way we suggest them: small letters, one space between. For a phone that adds a capital, or typed commas. */
const plain = typed => tidy(typed.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, ' '))
/** The browser asks before it leaves, as long as the only copy of the words is here. */
const warn = e => { e.preventDefault(); e.returnValue = '' }
async function copy(text, status, done, field) {
    try { await navigator.clipboard.writeText(text); say(status, done) }
    catch { getSelection().selectAllChildren(field); if (field.select) { field.focus(); field.select() } say(status, 'Your browser did not let us copy. It is selected now, so you can copy it yourself.') }
}

// ---------- screens ----------
function go(name, { focus = true } = {}) {
    for (const s of SCREENS) show($(s), s === name)
    say('trial', SENDER.includes(name) ? 'Trial: do not use a real secret' : 'Trial version')
    document.title = `${$(name).querySelector('h1').textContent}, send.sgit.ai`
    if (focus) { scrollTo(0, 0); $(name).querySelector('h1').focus() }
}
/** Empties everything that could hold a secret, a passphrase or a link. */
function clear() {
    held = {}; round++; removeEventListener('beforeunload', warn)
    for (const id of ['secret', 'words', 'link', 'block', 'phrase', 'pasted']) $(id).value = ''
    for (const id of ['qr', 'say-words', 'read-text', 'read-label', 'steps', 'send-status', 'block-status', 'read-status', 'done-kept', 'paste-damaged']) $(id).replaceChildren()
    for (const id of ['secret-error', 'words-error', 'words-note', 'make-error', 'ask-error', 'paste-error']) say(id, '')
    for (const id of ['secret', 'words', 'phrase', 'pasted']) $(id).removeAttribute('aria-invalid')
    for (const id of ['block-box', 'read-steps', 'paste-damaged']) show($(id), false)
    busy($('make-button'), false); busy($('ask-button'), false)
}
function wrong(field, message, text) { say(message, text); $(field).setAttribute('aria-invalid', 'true'); $(field).focus() }
function right(field, message) { say(message, ''); $(field).removeAttribute('aria-invalid') }
function busy(button, on, text) {
    if (on) { button.dataset.was = button.textContent; button.textContent = text }
    else if (button.dataset.was) { button.textContent = button.dataset.was; delete button.dataset.was }
    button.disabled = on
}

// ---------- the sender ----------
const template = () => TEMPLATES[Number(document.querySelector('input[name=template]:checked').value)]

TEMPLATES.forEach((t, i) => {
    const label = document.createElement('label'), input = document.createElement('input')
    Object.assign(input, { type: 'radio', name: 'template', value: String(i), checked: i === 0, autocomplete: 'off' })
    label.append(input, ` ${t.name}`)
    $('templates').append(label)
})
function drawTemplate() {
    say('secret-label', template().field); say('template-hint', template().hint); show($('template-hint'), !!template().hint)
}
function drawCount() {
    const n = size($('secret').value)
    say('count', `${n} of ${LIMIT}`)
    if (n <= LIMIT) right('secret', 'secret-error')
}
function drawLock() {
    const on = $('lock').checked
    say('lock-state', on ? 'ON' : 'OFF'); show($('lock-on'), on)
    $('lock-off').replaceChildren(); show($('lock-off'), !on)
    if (!on) { const b = document.createElement('strong'); b.textContent = 'Anyone who has the link can read this.'; $('lock-off').append(b, ' Use it only where the right people alone can see it.') }
}
function drawWords() {
    const own = tidy($('words').value), different = new Set(own.toLowerCase().split(' ')).size
    right('words', 'words-error')
    say('words-label', own === held.suggested ? 'Suggested passphrase' : 'Your own passphrase')
    say('words-note', !own || own === held.suggested ? ''
        : different >= 5 || (own.length >= 16 && new Set(own).size >= 10) ? 'Words that a person chooses are easier to guess than random ones.'
        : 'This is too easy to guess. Someone with the link can let a program try millions. Use the suggested words.')
}
function suggest() {
    held.suggested = Array.from({ length: WORD_COUNT }, word).join(' ')
    $('words').value = held.suggested; drawWords()
}
function start(options) {
    clear()
    for (const input of document.querySelectorAll('input[name=template]')) input.checked = input.value === '0'
    for (const input of document.querySelectorAll('input[name=days]')) input.checked = input.value === '7'
    $('lock').checked = true
    drawTemplate(); drawCount(); drawLock(); suggest(); go('make', options)
}

async function make(event) {
    event.preventDefault()
    if ($('make-button').disabled) return
    const text = $('secret').value, locked = $('lock').checked, words = tidy($('words').value), over = size(text) - LIMIT
    if (!text.trim()) return wrong('secret', 'secret-error', 'Type a secret first, or use a made-up one.')
    if (over > 0) return wrong('secret', 'secret-error', `This is too long, by ${over}. The longest is ${LIMIT}. Make it shorter, or share it in parts. Nothing was made.`)
    if (locked && !words) return wrong('words', 'words-error', 'Type a passphrase, or switch it off.')
    const mine = round, days = Number(document.querySelector('input[name=days]:checked').value)
    say('make-error', ''); busy($('make-button'), true, 'Making the link')
    try {
        const sealed = await seal({ text, template: template().id, opens: locked ? 'passphrase' : 'open', passphrase: locked ? words : undefined, endsAt: new Date(Date.now() + days * DAY) })
        if (mine !== round) return
        drawLink(sealed, locked)
        if (locked) { held.words = words; addEventListener('beforeunload', warn); $('secret').value = ''; $('words').value = '' }      // not needed any more
        go('send')
    } catch (e) { if (mine === round) say('make-error', e.code ? e.message : 'It did not work in this browser. Nothing was made.') }
    finally { if (mine === round) busy($('make-button'), false) }
}
function drawLink(sealed, locked) {
    const link = toLink(sealed, PAGE)
    $('link').value = link
    $('block').value = [
        'A sealed secret for you. This is a trial.',
        locked ? 'You also need a passphrase. Ask the sender for it.' : 'Anyone who has this text can read it.',
        `1. Go to ${PAGE}`, '2. Choose "I have a link or a block of text".', '3. Paste all of this text.', '', toText(sealed)].join('\n')
    $('qr').replaceChildren(drawQr(link))
    say('send-until', `Our page opens this link until ${when(inspect(sealed).endsAt)}, your time.`)
    say('send-title', locked ? 'Send this in any chat' : 'Send this link')
    say('send-status', ''); say('block-status', ''); show($('block-box'), false)
    show($('send-step'), locked); show($('next'), locked); show($('send-open'), !locked); show($('open-more'), !locked)
}
/** Always black on white, in both themes: some cameras do not read a light code on a dark ground. */
function drawQr(link) {
    const { size: n, dark } = modules(link), quiet = 4, ns = 'http://www.w3.org/2000/svg'
    let d = ''
    for (let r = 0; r < n; r++) for (let c = 0, from; c < n; c++) if (dark(r, c)) { from = c; while (c < n && dark(r, c)) c++; d += `M${from + quiet} ${r + quiet}h${c - from}v1h-${c - from}z` }
    const svg = document.createElementNS(ns, 'svg'), path = document.createElementNS(ns, 'path')
    for (const [k, v] of Object.entries({ viewBox: `0 0 ${n + 2 * quiet} ${n + 2 * quiet}`, role: 'img', 'aria-label': 'QR code of the link', 'shape-rendering': 'crispEdges' })) svg.setAttribute(k, v)
    path.setAttribute('d', d); svg.append(path)
    return svg
}

// ---------- the recipient ----------
const UNKNOWN = {
    ENOTYET: 'It was made for one person\'s key. Nothing was opened.',
    ESERVER: 'It has a limit on how often it opens, and this page cannot count. Nothing was opened.',
    ECONTENT: 'It holds something that this page cannot show.',
}
function drawPaste(damaged, again) {
    say('paste-title', damaged ? 'This link is not complete' : 'Open a secret'); 
    say('paste-damaged', !damaged ? '' : again ? 'This is still not the whole link. Nothing was opened.' : 'A part of it was lost on the way. Nothing was opened.')
    say('paste-help', damaged ? 'You did nothing wrong. Ask the person who sent it to send the whole link again. Then paste it here.' : 'Paste the link or the block of text that you got. It stays in your browser.')
    go('paste')
}
function refuse(e) {
    const again = !$('paste').hidden && !$('paste-damaged').hidden
    clear()
    if (e.code === 'EENDED') { say('ended-on', when(e.endsAt)); return go('ended') }
    if (e.code === 'EDAMAGED' || e.code === 'EMARK') return drawPaste(true, again)
    say('unknown-why', UNKNOWN[e.code] ?? 'It was made with another version of Send. Nothing was opened.')
    go('unknown')
}
/** Reads the label and asks for what it needs. Nothing is opened here. */
function receive(input) {
    let sealed, label
    try {
        sealed = find(input); label = inspect(sealed)
        if (label.ended) throw { code: 'EENDED', endsAt: label.endsAt }
        if (label.opens === 'person') throw { code: 'ENOTYET' }
    } catch (e) { return refuse(e) }
    clear()
    held = { sealed, opens: label.opens, endsAt: label.endsAt }
    const locked = label.opens === 'passphrase'
    say('ask-until', label.endsAt ? `Our page opens this link until ${when(label.endsAt)}, your time.` : '')
    show($('ask-words'), locked); show($('ask-open'), !locked)
    say('ask-button', locked ? 'Open' : 'Show the secret')
    go('ask')
}
async function openIt(event) {
    event.preventDefault()
    if ($('ask-button').disabled) return
    const locked = held.opens === 'passphrase', mine = round
    if (locked && !tidy($('phrase').value)) return wrong('phrase', 'ask-error', 'Type the passphrase. The sender has it.')
    right('phrase', 'ask-error'); busy($('ask-button'), true, 'Opening')
    // Exactly as typed first, so that a passphrase the sender made up keeps its full strength. We never say which one worked.
    const sealed = held.sealed, typed = $('phrase').value, tries = locked ? [...new Set([tidy(typed), plain(typed)])].filter(Boolean) : [undefined]
    let got, error
    for (const passphrase of tries) {
        error = undefined
        try { got = await open(sealed, { passphrase }) } catch (e) { error = e }
        if (mine !== round) return
        if (error?.code !== 'EOPEN') break
    }
    busy($('ask-button'), false)
    if (error?.code === 'EOPEN') {
        if (!locked) return say('ask-error', 'It did not open. The link was changed on the way. Ask for a new one.')
        say('ask-button', 'Try again')
        return wrong('phrase', 'ask-error', 'It did not open. Check each word, and the order, with the sender. If the sender made up their own passphrase, capitals and signs count too. If all of it is right, ask for a new link.')
    }
    if (error) return refuse(error)
    $('phrase').value = ''
    held = { text: got.text }
    drawSecret(got, locked)
}
function drawSecret({ template: id, endsAt }, locked) {
    const t = TEMPLATES.find(x => x.id === id) ?? TEMPLATES[0]
    say('read-label', t.opened); reveal(true); say('read-status', '')
    $('steps').replaceChildren(...t.steps.map(parts => {
        const li = document.createElement('li')
        li.append(...parts.map(p => { if (typeof p === 'string') return p; const a = document.createElement('a'); Object.assign(a, { href: p.href, textContent: p.text, target: '_blank', rel: 'noopener noreferrer' }); return a }))
        return li
    }))
    show($('read-steps'), t.steps.length > 0)
    say('read-until', `Save it where you keep passwords. Our page opens this link${endsAt ? ` until ${when(endsAt)},` : ''} for anyone who ${locked ? 'also has the passphrase' : 'has it'}.`)
    go('read')
}
function reveal(on) { say('read-text', on ? held.text : 'Hidden'); say('hide', on ? 'Hide' : 'Show') ; held.shown = on }

// ---------- what the buttons do ----------
$('make-form').addEventListener('submit', make)
$('ask-form').addEventListener('submit', openIt)
$('paste-form').addEventListener('submit', e => {
    e.preventDefault()
    if (!$('pasted').value.trim()) return wrong('pasted', 'paste-error', 'Paste the link or the block of text first.')
    receive($('pasted').value)
})
$('templates').addEventListener('change', drawTemplate)
$('secret').addEventListener('input', drawCount)
$('words').addEventListener('input', drawWords)
$('lock').addEventListener('change', drawLock)
const on = (id, f) => $(id).addEventListener('click', f)
on('made-up', () => { $('secret').value = `${word()}-${word()}-${10 + randomBelow(90)}`; drawCount() })
on('other-words', suggest)
on('have-one', () => { clear(); drawPaste(false) })
on('copy-link', () => copy($('link').value, 'send-status', held.words ? 'Link copied. They also need the passphrase.' : 'Link copied.', $('link')))
on('copy-block', () => { show($('block-box'), true); copy($('block').value, 'block-status', 'Block of text copied.', $('block')) })
on('to-say', () => { say('say-words', held.words); go('say') })
on('back-link', () => { say('say-words', ''); go('send') })
on('lock-it', () => { $('link').value = $('block').value = ''; $('qr').replaceChildren(); $('lock').checked = true; drawLock(); go('make') })
for (const [id, kept] of [
    ['told', 'This page kept nothing, and the words are gone from it. If you copied the link, it may still be on this device. Without the words it does not open.'],
    ['open-done', 'This page kept nothing. If you copied the link, it may still be on this device, and it opens with no passphrase. On a shared computer, copy some other text now, and sign out of your chat.'],
]) on(id, () => { clear(); say('done-kept', kept); go('done') })
for (const id of ['again', 'to-make']) on(id, () => start())
on('copy-secret', () => { if (!held.shown) reveal(true); copy(held.text, 'read-status', 'Copied. It stays on your clipboard until you copy something else.', $('read-text')) })
on('hide', () => reveal(!held.shown))

// ---------- arriving and leaving ----------
/** Reads the part after #, and takes it out of the address bar before anything else happens. */
function arrive(options) {
    const hash = location.hash
    if (hash) history.replaceState(null, '', location.pathname + location.search)
    if (hash.length > 1) receive(hash); else if (options) start(options)
}
say('limit', `Up to ${LIMIT} letters, so that the QR code stays easy to read. An accent counts as 2, an emoji as 4 or more.`)
if (window.top !== window.self) show($('framed'), true)
else {
    arrive({ focus: false })
    addEventListener('hashchange', () => arrive())      // a second link, opened in the same tab
    addEventListener('pagehide', clear)
    addEventListener('pageshow', e => { if (e.persisted) start({ focus: false }) })
}
