/* page.mjs: words in, a greeting out. Nothing is loaded before the first press. By cl-2.send.openrouter@dinis. Apache 2.0. */
import { start, kept, BYTES } from './voice.mjs'
import { mix, LOUD } from './mix.mjs'
import { KINDS } from './tune.mjs'
import { give, MOST } from './give.mjs'
const $ = id => document.getElementById(id), show = (id, yes) => { $(id).hidden = !yes }, says = t => { $('says').textContent = t }, MB = `${Math.round(BYTES / 1e6)} MB`, NAME = 'greeting-spoken-by-a-computer.wav'
const el = (tag, o = {}, ...inside) => { const e = Object.assign(document.createElement(tag), o); e.append(...inside); return e }, picked = id => $(id).selectedOptions[0].textContent
let voice = null, busy = null, spoken = null, chosen = null, going = null; const tries = [], turns = new Map()
for (const [id, k] of Object.entries(KINDS)) $('kind').append(el('option', { value: id, textContent: k.name }))
$('size').textContent = MB
const first = yes => { show('first', yes); $('go').textContent = yes ? `Load the voice (${MB}) and make it` : 'Make it' }
first(true); kept().then(yes => { if (yes && !busy) first(false) }, () => {})

const WHY = { missing: 'The voice could not be loaded. Is there a connection? Nothing was made.', other: 'A file of the voice is not the one that we tried, so it was not used. Nothing was made.', start: 'This browser could not start the voice. It may not have enough memory.', stopped: 'Stopped. Your earlier tries are still here.' }
$('make').onsubmit = async e => {
    e.preventDefault(); if (busy) return; const words = $('words').value.trim(), who = $('who').value, kind = $('kind').value, loud = $('loud').value, name = [who, loud === 'none' ? 'no tune' : `${picked('kind')}, ${picked('loud').toLowerCase()}`].join(', ')
    if (!words) { says('Write first what it should say.'); return $('words').focus() }
    const mine = busy = new AbortController(); $('go').disabled = true; show('stop', true)
    try {
        if (!voice) { says('Loading the voice.'); const v = await start((n, all) => { if (mine.signal.aborted) return; show('bar', n < all); $('bar').max = all; $('bar').value = n; if (n === all) says('The voice is here. It starts.') }, mine.signal); voice = v; first(false) }
        if (spoken?.words !== words || spoken.who !== who) { says('The voice is being made.'); spoken = { words, who, sound: await voice.say(words, who, mine.signal) } }
        if (!spoken.sound.length) { spoken = null; says('There is nothing in these words that the voice can say.'); return }
        const same = JSON.stringify([words, kind]), turn = (turns.get(same) ?? 0) + 1; turns.set(same, turn)          // the same words again: another tune
        add({ name, words, blob: new Blob([mix({ voice: spoken.sound, words, kind, loud, turn })], { type: 'audio/wav' }) }); says(loud === 'none' ? 'Your greeting is ready.' : 'Your greeting is ready. Press again for another tune.')
    } catch (x) { voice?.end(); voice = null; says(WHY[x?.code] ?? WHY.start) } finally { busy = null; $('go').disabled = false; show('stop', false); show('bar', false) }
}
$('stop').onclick = () => { busy?.abort(); $('go').focus() }

function add(t) {
    const n = tries.push(t), url = URL.createObjectURL(t.blob), pick = el('input', { type: 'radio', name: 'try', id: `try-${n}`, checked: true, onchange() { chosen = t } }), save = el('a', { className: 'save', href: url, download: NAME, textContent: `Save try ${n}`, onclick() { t.away = true } }), sound = el('audio', { controls: true, src: url })
    sound.setAttribute('aria-label', `Try ${n}`); const label = el('label', { htmlFor: pick.id }, pick, `Try ${n}: ${t.name}`); $('list').prepend(el('div', { className: 'try' }, label, el('p', { className: 'low', textContent: t.words.length > 90 ? t.words.slice(0, 88).replace(/\s+\S*$/, '') + ' …' : t.words }), sound, save)); chosen = t; show('tries', true)
}
const TOLD = { blocked: 'The browser opened no window. Allow it for this page, or save the sound and choose it in Send yourself.', empty: 'There is no sound to send.', large: 'This sound is too large for Send.', silent: 'Send has not asked for the sound yet. You can wait, or save it and choose it in Send yourself.', taken: 'Send has the sound. Nothing is sent yet: go on in the other window.', sent: 'Sent.', stopped: 'Send did not take it. It is still here.', closed: 'The window was closed before Send said that it was sent. The sound is still here.' }
$('send').onclick = () => {
    if (going || !chosen) return; const t = chosen; $('window').textContent = 'Opening Send in another window.'; $('send').disabled = true; let over = false
    const g = give(new File([t.blob], NAME, { type: 'audio/wav' }), word => { $('window').textContent = TOLD[word]; if (word === 'sent') t.away = true; if (word !== 'taken' && word !== 'silent') { over = true; going = null; $('send').disabled = false } }, { most: MOST.sound }); if (!over) going = g
}
addEventListener('beforeunload', e => { if (busy || tries.some(t => !t.away)) e.preventDefault() })
