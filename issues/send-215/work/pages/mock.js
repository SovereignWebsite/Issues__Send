/* mock.js: makes the mock-ups clickable. Made-up data only. It reads no file, encrypts nothing and sends nothing.
 * Each step is a part of the page, and its name is after the # in the address, so the Back button works. */
const $ = id => document.getElementById(id), one = (selector, from = document) => from.querySelector(selector)
const outcome = () => one('input[name=outcome]:checked')?.value ?? 'ours'
const wait = () => new Promise(done => setTimeout(done, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 500))
const firstTitle = document.title
let locked = true

function show(focus = true) {
    const screen = $('s-' + (location.hash.slice(1) || 'start')) ?? (location.hash === '#main' ? null : $('s-start'))
    if (!screen) return
    for (const s of document.querySelectorAll('.send-screen')) s.hidden = s !== screen
    const title = one('h1', screen)
    if ($('outcome')) $('outcome').hidden = screen.id !== 's-start'
    document.title = screen.id === 's-start' ? firstTitle : title.textContent + ', send.sgit.ai'
    if (focus) { scrollTo(0, 0); title.focus({ preventScroll: true }) }
}
const go = name => { location.hash = name }
addEventListener('hashchange', () => show())
show(false)

function say(button, text) { const p = one('.said', button.closest('.send-result, #message-box')); p.hidden = false; p.textContent = text }
function wrong(id, text) { const e = $(id + '-error'); e.hidden = !text; e.textContent = text; if (text) { $(id).setAttribute('aria-invalid', 'true'); $(id).focus() } else $(id).removeAttribute('aria-invalid'); return !!text }

/* ---- a picture or a file comes in: chosen, pasted or dropped ---- */
async function picture() {
    go('start')
    const button = one('[data-do=choose]')
    $('not-ours').hidden = $('damaged').hidden = true
    button.setAttribute('aria-disabled', 'true'); button.textContent = 'Looking at the picture'
    await wait()
    button.removeAttribute('aria-disabled'); button.textContent = 'Choose the picture'
    const kind = outcome()
    if (kind === 'ours') return go('ask')
    if (kind === 'open') return go('read')
    if (kind === 'ended') return go('ended')
    $(kind === 'foreign' ? 'not-ours' : 'damaged').hidden = false
    button.textContent = kind === 'foreign' ? 'Choose another' : 'Choose it again'
}
function file(name = 'holiday-list.pdf, 1.2 MB') { for (const e of document.querySelectorAll('[data-file-name]')) e.textContent = name; go('options') }
function came(list) {
    if (!$('s-ask') || !list.length) return
    const f = list[0]
    if (f.type.startsWith('image/') && location.hash !== '#file') picture(); else file(f.name)
}
let over = 0
const lead = one('.send-take__words > p'), usual = lead?.textContent
const mark = on => { if (lead) lead.textContent = on ? 'Let go, and we look at it here.' : usual; for (const e of document.querySelectorAll('.send-take, .send-take--plain')) e.classList.toggle('is-over', on) }
addEventListener('dragenter', () => { over++; mark(true) })
addEventListener('dragleave', () => { if (--over <= 0) mark(false) })
addEventListener('dragover', event => event.preventDefault())
addEventListener('drop', event => { event.preventDefault(); over = 0; mark(false); came(event.dataTransfer.files) })
addEventListener('paste', event => { if (event.clipboardData.files.length) came(event.clipboardData.files) })

/* ---- buttons ---- */
function sent(text) {
    if (!locked) return go('done-open')
    $('ways').hidden = true; $('picture-sent').hidden = false; one('b', $('picture-sent')).textContent = text; one('.send-button', $('picture-sent')).focus({ preventScroll: true }); $('picture-sent').scrollIntoView({ block: 'nearest' })
}
const DO = {
    choose: picture, paste: picture,
    'choose-file': () => file(), 'send-this': () => file('picture.png, 0.4 MB'),
    'copy-secret': b => say(b, 'Copied. It stays there until you copy something else.'),
    hide: b => { const t = $('secret-text'), on = t.textContent.startsWith('\u2022'); t.textContent = on ? 'heron-4071-tulip' : '\u2022'.repeat(12); b.textContent = on ? 'Hide it' : 'Show it' },
    'copy-link': b => say(b, 'Copied. Paste it in your chat.'), 'save-file': b => say(b, 'Saved with your downloads.'),
    'made-up': () => { $('secret').value = 'heron-4071-tulip'; wrong('secret', '') },
    share: () => sent('Shared.'), 'copy-picture': () => sent('Copied. Paste it in your chat.'), 'save-picture': () => sent('Saved. Send it in your chat.'),
    again: () => { $('ways').hidden = false; $('picture-sent').hidden = true },
    'copy-message': b => say(b, 'Copied.'), told: () => go('done'),
    another: () => { $('secret').value = ''; DO.again(); go('start') },
}
document.addEventListener('click', event => { const b = event.target.closest('[data-do]'); if (b && b.getAttribute('aria-disabled') !== 'true') DO[b.dataset.do](b) })
document.addEventListener('input', event => { if (event.target.getAttribute('aria-invalid')) wrong(event.target.id, '') })
const form = (id, work) => $(id)?.addEventListener('submit', event => { event.preventDefault(); work() })
form('ask-form', () => {
    const typed = $('phrase').value.toLowerCase().split(/[\s,-]+/).filter(Boolean).join(' ')
    if (!wrong('phrase', !typed ? 'Type the passphrase. The sender has it.' : typed === 'blank green dance gaze dune ultra' ? '' : 'These words did not open it. Check each word, and the order, with the sender.')) { $('phrase').value = ''; go('read') }
})
form('link-form', () => { if (!wrong('link', $('link').value.trim() ? '' : 'Paste the link or type the code first.')) go('got') })
form('file-form', () => go('sent'))
form('make-form', () => {
    const n = $('secret').value.trim().length
    if (!wrong('secret', !n ? 'Type a secret first.' : n > 240 ? `That is ${n - 240} letters too many.` : '')) { DO.again(); go('send') }
})
$('make-form')?.addEventListener('change', () => {
    locked = $('lock').checked
    const days = one('[name=dayssecret]:checked').value, gmail = one('[name=kindsecret]:checked').value === 'gmail'
    $('options').textContent = `${gmail ? 'A Gmail password. ' : ''}${locked ? 'With a passphrase' : 'No passphrase'}. Opens for ${days} day${days === '1' ? '' : 's'}.`
    $('lock-off').hidden = locked; $('own-box').hidden = !locked
    $('lock-help').textContent = locked ? 'We make up six words, and you say them to the other person.' : 'Anyone who has the picture can open it.'
    for (const t of document.querySelectorAll('[data-card-title]')) { t.textContent = gmail ? 'A Gmail password' : 'A secret for you' }
    for (const t of document.querySelectorAll('[data-card-how]')) t.textContent = locked ? 'then type the passphrase.' : 'and it opens.'
    one('#s-send .send-help').hidden = !locked
    for (const h of document.querySelectorAll('#s-send .send-result__do > .send-help')) h.hidden = !locked
})
