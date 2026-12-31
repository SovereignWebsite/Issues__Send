/** The trial page of #1104. The real page is the one of cl-2.send.openrouter. */
import { give, MOST } from './give.mjs'
import { propose, sing, PRICE, DOES } from './pretend.mjs'
import { KINDS } from './tune.mjs'

const $ = id => document.getElementById(id), el = (tag, set = {}, ...inside) => { const e = Object.assign(document.createElement(tag), set); e.append(...inside); return e }
const usd = n => `$${n.toFixed(n && n < .01 ? 3 : 2)}`, size = n => n < 1e6 ? `${Math.round(n / 1000)} KB` : `${(n / 1e6).toFixed(1)} MB`
const FAULTS = { refused: 'The service refused these words. Nothing was paid.', cut: 'The connection broke before the song was here. It may have cost something all the same.' }
const SAYS = {
    blocked: 'Your browser did not let this page open Send. Allow it for this page and press again, or save the song.', empty: 'There is no song yet.', large: 'This is too large for Send. Nothing was sent. Save it.',
    silent: 'Send has not asked for it yet. If its window shows a fault, close it and save the song here.', taken: 'Send has it, and nothing is sent yet. In its window you choose who can open it.', sent: 'Send says that it was sent. This page does not learn to whom.',
    stopped: 'It was not sent. It is still here.', closed: 'The window of Send was closed. This page did not hear that it was sent. It is still here.',
}
let spent = 0, sure = true, busy = false, tries = [], chosen = null, going = null

for (const [id, k] of Object.entries(KINDS)) $('kind').append(el('option', { value: id, textContent: k.name }))
for (const [id, name] of Object.entries(DOES)) $('does').append(el('option', { value: id, textContent: name }))
const price = () => { $('price').replaceChildren(el('span', { className: 'price', textContent: `One try costs ${usd(PRICE.song)}, made up.` }), ` Proposed words cost ${usd(PRICE.words)}.${spent || !sure ? ` So far: ${sure ? '' : 'at least '}${usd(spent)}.` : ''}`) }

/** One question at a time: a second press while the first runs would pay twice. */
async function ask(what, f) {
    if (busy) return; busy = true; for (const b of [$('go'), $('propose')]) b.disabled = true; $('says').textContent = what
    try { const r = await f(); spent += r.usd; $('says').textContent = `Here it is. It cost ${usd(r.usd)}, made up.`; return r } catch (e) { if (e.usd === null) sure = false; else spent += e.usd ?? 0; $('says').textContent = FAULTS[e.code] ?? 'Something went wrong in this page.' }
    finally { busy = false; for (const b of [$('go'), $('propose')]) b.disabled = false; price() }
}
$('propose').addEventListener('click', async () => {
    const about = $('about').value.trim(); if (!about) { $('says').textContent = 'Say first who it is for.'; return $('about').focus() }
    const before = $('words').value, r = await ask('Asking for words…', () => propose({ about, does: $('does').value })); if (!r) return
    if ($('words').value === before) $('words').value = r.words; else $('says').textContent = 'You wrote in the meantime, so your words stay as they are.'
})
$('make').addEventListener('submit', async e => {
    e.preventDefault(); const words = $('words').value.trim(); if (!words) { $('says').textContent = 'There are no words yet.'; return $('words').focus() }
    const turn = tries.length + 1, kind = $('kind').value, r = await ask('Making the song…', () => sing({ words, kind, seconds: Number($('long').value), turn, does: $('does').value })); if (!r) return
    const t = { turn, words, sound: r.sound, safe: false, url: URL.createObjectURL(r.sound) }; tries.push(t); $('tries').hidden = false
    const radio = el('input', { type: 'radio', name: 'try', onchange: () => choose(t) }), audio = el('audio', { controls: true, src: t.url }); audio.setAttribute('aria-label', `Try ${turn}`)
    $('list').prepend(el('article', { className: 'try' }, el('label', {}, radio, `Try ${turn}, ${KINDS[kind].name.toLowerCase()}, ${size(r.sound.size)}, ${usd(r.usd)}`), audio, el('details', {}, el('summary', { textContent: 'Its words' }), el('p', { className: 'answer', textContent: words })))); radio.checked = true; choose(t)
})

/** One try at a time is with Send, and it stays connected: making or choosing another one changes nothing for the window that is open. */
const tell = text => { $('window').textContent = text }
function take(t) {
    if (going) return tell(`The window of Send still has try ${going.turn}. Send it there or close that window first.`)
    const mine = going = { turn: t.turn }; tell(`Try ${t.turn}: Send opens in a window of its own…`)
    give(new File([t.sound], 'song.wav', { type: 'audio/wav' }), word => { if (word === 'sent') t.safe = true; if (!['silent', 'taken'].includes(word) && going === mine) going = null; tell(`Try ${t.turn}: ${SAYS[word]}`) }, { most: MOST.sound })
}
// each try was paid for: ask before the page goes while one is being made, or is neither saved nor sent
addEventListener('beforeunload', e => { if (busy || tries.some(t => !t.safe)) e.preventDefault() })

function choose(t) {
    chosen = t
    const go = el('button', { type: 'button', className: 'main', textContent: 'Take it to Send', onclick: () => take(chosen) })
    const save = el('button', { type: 'button', textContent: 'Save it here', onclick: () => { el('a', { href: chosen.url, download: 'song.wav' }).click(); chosen.safe = true; if (!going) tell(`Try ${chosen.turn}: saved on this device.`) } })
    $('send').replaceChildren(el('div', { className: 'along' }, el('strong', { textContent: 'What goes along' }), el('ul', {}, el('li', { textContent: `Try ${t.turn}, as a sound of ${size(t.sound.size)}. In a real song one hears the words, so they go along too, with each name in them` })), el('strong', { textContent: 'What stays here' }), el('ul', {}, el('li', { textContent: 'The other tries, the written words, and what it cost' }), el('li', { textContent: 'What you wrote in the box for the name. If the words say the name, one hears it' }))),
        el('p', { className: 'low', textContent: 'It goes to a window of SGit Send in this browser. Nothing is sent before you press there, and then it is encrypted. Say to them that a program made it.' }), el('div', { className: 'row' }, go, save))
}
price()
