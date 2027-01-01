/** The trial page of #1385. The helpers are made up (pretend.mjs). The page may load only its own files: voice.mp3, the example. */
import { give, MOST } from './give.mjs'
import { asFile } from './turn.mjs'
import { loudness, doubts, tidy, clock, wav } from './listen.mjs'
import { write, make, PRICE, MAKE, FACES } from './pretend.mjs'

const $ = id => document.getElementById(id), el = (tag, set = {}, ...inside) => { const e = Object.assign(document.createElement(tag), set); e.append(...inside); return e }
const button = (textContent, onclick, more = {}) => el('button', { type: 'button', textContent, onclick, ...more }), chosen = name => document.querySelector(`input[name=${name}]:checked`).value, many = (n, s) => `${n} ${s}${n === 1 ? '' : 's'}`
const RATE = 16000, LONGEST = 1800, LARGEST = MOST.sound, KINDS = { summary: 'The main points', todo: 'What has to be done', letter: 'A letter' }
const SAYS = {
    blocked: 'Your browser did not let this page open Send. Allow it for this page and press again, or save it.', empty: 'There is nothing in it yet.', large: 'This is too large for Send. Nothing was sent. Save it.',
    silent: 'Send has not asked for it yet. If its window shows a fault, close it and save it here.', taken: 'Send has it, and nothing is sent yet. In its window you choose who can open it.', sent: 'Send says that it was sent. This page does not learn to whom.',
    stopped: 'It was not sent. It is still here.', closed: 'The window of Send was closed. This page did not hear that it was sent. It is still here.',
}
const FAULT = { stopped: 'Stopped.', broken: 'It broke off.', refused: 'The helper refused.' }, MARK = { fast: 'More words than anybody can say in this time. Maybe a passage came twice.', slow: 'A lot of sound, and hardly a word. Maybe something is missing.' }
/** sound: { file, long, loud, example, own (recorded here), safe }. parts: [{ from, to, text, fine, row }]. made: { kind, lines, old } */
let sound = null, parts = [], silent = [], made = null, changed = false, stopper = null, going = null, recorder = null, until = null, busy = false
const price = () => { $('price').textContent = !sound ? '' : chosen('way') === 'here' ? 'It costs nothing.' : `It costs at most $${PRICE.account(sound.long)}, made up.` }
const cost = c => c === null ? 'What it cost is not known: look at your account.' : c ? `It cost $${c}, made up.` : 'It cost nothing.'

async function have(file, { example = false, own = false } = {}) {
    const tell = t => { $('told').textContent = t }; tell('Opening it…'); let samples
    if (file.size > LARGEST) return tell('This file is too large: 100 MB fit.')
    try { const b = await new OfflineAudioContext(1, 1, RATE).decodeAudioData(await file.arrayBuffer()); samples = b.getChannelData(0).slice(); for (let c = 1; c < b.numberOfChannels; c++) { const d = b.getChannelData(c); for (let i = 0; i < samples.length; i++) samples[i] += (d[i] - samples[i]) / (c + 1) } } catch { return tell('This browser finds no sound in it.') }
    const long = samples.length / RATE; if (long > LONGEST) return tell(`This is ${clock(long)} long. 30 minutes fit.`); if (long < 0.5) return tell('There is hardly any sound in it.')
    const loud = loudness(samples, RATE); sound = { file, long, loud, example, own, safe: !own }; if ($('play').src) URL.revokeObjectURL($('play').src); $('play').src = URL.createObjectURL(wav(samples, RATE)); until = null
    parts = []; silent = []; made = null; changed = false; $('done').hidden = true; $('have').hidden = false; $('what').textContent = `${example ? 'The example' : own ? 'Your recording' : 'Your file'}, ${clock(long)} long.${loud.some(x => x > 0.01) ? '' : ' It is very quiet: is the right microphone on?'}`; price(); tell(''); $('go').focus()
}

async function record() {
    const tell = t => { $('rec').textContent = t }; if (recorder) return recorder.stop(); if (busy) return tell('Wait until the words are written, or press Stop.')
    let stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }) } catch { return tell('The browser gave no microphone. Allow it for this page, or open a file.') }
    const got = [], began = Date.now(), r = recorder = new MediaRecorder(stream), tick = setInterval(() => { const s = (Date.now() - began) / 1000; tell(`Recording, ${clock(s)}. It stays on this device.`); if (s >= LONGEST - 1) r.stop() }, 250)
    r.ondataavailable = e => got.push(e.data); r.onstop = () => { clearInterval(tick); stream.getTracks().forEach(t => t.stop()); recorder = null; $('record').textContent = 'Record again'; tell('The microphone is off.'); have(new Blob(got, { type: r.mimeType.split(';')[0] }), { own: true }) }
    r.start(1000); $('record').textContent = 'Stop recording'; tell('Recording, 0:00. It stays on this device.')
}

const hear = (from, to) => { const p = $('play'); p.currentTime = from; until = to; p.play().catch(() => {}) }
$('play').addEventListener('timeupdate', () => { const t = $('play').currentTime; parts.forEach(p => p.row?.classList.toggle('now', !$('play').paused && t >= p.from && t < p.to)); if (until !== null && t >= until) { $('play').pause(); until = null } })
$('play').addEventListener('seeking', () => { if (until !== null && $('play').currentTime > until) until = null })
const time = (from, to) => button(clock(from), () => hear(from, to), { className: 'time', ariaLabel: `Hear it from ${clock(from)}` })
const open = () => [...document.querySelectorAll('#parts .marked')]

function look() {
    const d = doubts(parts, sound.loud); parts.forEach((p, i) => { const at = p.row.querySelector('.mark'), on = d.of[i].length && !p.fine; p.row.classList.toggle('marked', !!on); at.hidden = !on; if (!on) at.replaceChildren(); else if (!at.firstChild) at.append(el('span', { textContent: d.of[i].map(k => MARK[k]).join(' ') }), button('It is right', () => { p.fine = true; look(); p.row.querySelector('textarea').focus() })) })
    const same = JSON.stringify(silent) === JSON.stringify(d.silent); silent = d.silent
    if (!same) { document.querySelectorAll('#parts .gap').forEach(g => g.remove()); for (const g of silent) { const li = el('li', { className: 'gap marked' }, el('div', { className: 'mark' }, time(g.from, g.to), el('span', { textContent: `There is sound until ${clock(Math.min(g.to, sound.long))}, and no words.` }))), next = parts.find(p => p.from >= g.to - 0.05); next ? next.row.before(li) : $('parts').append(li) } }
    const n = open().length; $('marks').textContent = (n ? `${many(n, 'place')} to listen to.` : 'No marks.') + ' This page only compares the words with the length of the sound. Words without a mark can be wrong too.'; $('next').hidden = !n; sum()
}
const words = () => parts.map(p => p.text.trim()).filter(Boolean).join(' '), times = () => parts.filter(p => p.text.trim()).map(p => `${clock(p.from)}  ${p.text.trim()}`).join('\n')
const madeText = () => made.lines.map(l => made.kind === 'letter' ? l.text : `- ${l.text}`).join(made.kind === 'letter' ? '\n\n' : '\n')
const text = () => ({ words, times, made: madeText })[chosen('what')]?.()
function sum() {
    const w = chosen('what'), t = text(), n = open().length; $('see').hidden = w === 'voice'; $('all').textContent = t ?? ''
    $('along').replaceChildren(el('li', { textContent: w === 'voice' ? `The sound as you ${sound.own ? 'recorded' : 'opened'} it, ${clock(sound.long)}, and not the words` : `${w === 'made' ? KINDS[made.kind] : w === 'times' ? 'The words with their times' : 'The words'}, ${t.length} characters, as a text file, and not the voice` }), ...n && w !== 'voice' ? [el('li', { textContent: `${many(n, 'place')} that you have not checked` })] : [])
    if (made) $('makesays').textContent = made.says + (made.old ? ' The words changed since then.' : '')
}

async function run() {
    if (busy || !sound || recorder) return; const tell = t => { $('told').textContent = t }; if (changed) { changed = false; return tell('You changed words. They go when it is written down again. Press once more if you want that.') }
    const mine = sound, way = chosen('way'), got = []; let end, c; busy = true; tell('It begins…'); stopper = new AbortController(); $('go').disabled = true; $('stop').hidden = false; $('done').hidden = true; for (const id of ['example', 'record', 'file']) $(id).disabled = true
    try { ({ cost: c } = await write({ file: mine.file, example: mine.example, long: mine.long, way, stop: stopper.signal, face: $('face').value }, more => { got.push(...more); tell(`Written down until ${clock(tidy(got, mine.long).at(-1)?.to ?? 0)} of ${clock(mine.long)}…`) })); end = 'Here it is.' } catch (e) { c = 'cost' in e ? e.cost : null; end = FAULT[e.message] ?? 'Something broke.' }
    busy = false; $('go').disabled = false; $('stop').hidden = true; for (const id of ['example', 'record', 'file']) $(id).disabled = false
    if (way === 'here') c = 0; const t = tidy(got, mine.long); tell(`${end}${t.length ? '' : ' Nothing was written down.'} ${cost(c)}`); if (!t.length) return
    parts = t.map(p => { const area = el('textarea', { rows: 1, value: p.text, ariaLabel: `The words from ${clock(p.from)}`, oninput: () => { o.text = area.value; o.fine = false; changed = true; if (made) made.old = true; look() } }), o = { ...p, fine: false }; o.row = el('li', {}, time(p.from, p.to), area, el('div', { className: 'mark', hidden: true })); return o })
    $('parts').replaceChildren(...parts.map(p => p.row)); silent = []; made = null; $('made').replaceChildren(); $('makesays').textContent = ''; $('madetoo').hidden = true; if (chosen('what') === 'made') document.querySelector('input[value=words]').checked = true
    $('goes').textContent = `The words above go to a model on your OpenRouter account, and not the voice. Each costs at most $${MAKE}, made up.`; $('sent').textContent = ''; $('done').hidden = false; look(); $('h-done').focus()
}

async function build(kind) {
    if (busy) return; busy = true; const tell = t => { $('makesays').textContent = t }, all = document.querySelectorAll('#makes button'); all.forEach(b => { b.disabled = true }); $('go').disabled = true; tell('A moment…'); const now = parts
    try {
        const r = await make({ what: kind, parts: now.map(p => p.text), example: sound.example, face: $('face').value }), lines = (Array.isArray(r.lines) ? r.lines : []).filter(l => typeof l?.text === 'string' && l.text.trim()).map(l => ({ text: l.text.replace(/\s+/g, ' ').trim(), part: Number.isInteger(l.part) && now[l.part] ? l.part : null }))
        if (!lines.length) tell(`Nothing came back. ${cost(r.cost)}`); else {
            made = { kind, lines, old: false, says: `${KINDS[kind]}. ${cost(r.cost)} A model wrote this: read it before you send it.` }
            $('made').replaceChildren(...lines.map(l => el('li', {}, ...l.part === null ? [] : [time(now[l.part].from, now[l.part].to)], el('p', { textContent: l.text + (l.part === null && kind !== 'letter' ? ' (the model does not say where you said this)' : '') }))))
            $('madename').textContent = KINDS[kind]; $('madetoo').hidden = false; document.querySelector('input[value=made]').checked = true; sum()
        }
    } catch (e) { tell(`${FAULT[e.message] ?? 'Something broke.'} ${cost('cost' in e ? e.cost : null)}`) }
    busy = false; $('go').disabled = false; all.forEach(b => { b.disabled = false })
}

const output = () => chosen('what') === 'voice' ? sound.file : asFile(text())
for (const [v, n] of Object.entries(FACES)) $('face').append(new Option(n, v)); $('makes').append(...Object.entries(KINDS).map(([k, n]) => button(n, () => build(k))))
$('example').addEventListener('click', async () => { try { const r = await fetch('voice.mp3'); if (!r.ok) throw 0; await have(await r.blob(), { example: true }) } catch { $('told').textContent = 'The example did not load.' } })
$('file').addEventListener('change', () => { const f = $('file').files[0]; if (f) have(f) }); $('record').addEventListener('click', record); $('go').addEventListener('click', run); $('stop').addEventListener('click', () => stopper?.abort())
$('next').addEventListener('click', () => { const m = open()[0]; m?.scrollIntoView({ block: 'center' }); m?.querySelector('button').focus() })
for (const r of document.querySelectorAll('input[name=way]')) r.addEventListener('change', price); for (const r of document.querySelectorAll('input[name=what]')) r.addEventListener('change', sum)
$('send').addEventListener('click', () => { going?.stop(); const voice = chosen('what') === 'voice', mine = sound; $('sent').textContent = 'Send opens in a window of its own…'; going = give(output(), word => { if (word === 'sent' && voice) mine.safe = true; $('sent').textContent = SAYS[word] }, { most: voice ? MOST.sound : MOST.text }) })
$('save').addEventListener('click', () => { const f = output(), voice = chosen('what') === 'voice'; if (!f.size) { $('sent').textContent = SAYS.empty; return } const href = URL.createObjectURL(f), end = { 'audio/webm': 'webm', 'audio/mp4': 'm4a', 'audio/ogg': 'ogg', 'audio/mpeg': 'mp3', 'audio/wav': 'wav' }[f.type]; el('a', { href, download: voice ? f.name ?? `voice.${end ?? 'sound'}` : 'words.txt' }).click(); setTimeout(() => URL.revokeObjectURL(href), 10000); if (voice) sound.safe = true; $('sent').textContent = 'Saved on this device.' })
// a recording exists only here until it is saved or sent
addEventListener('beforeunload', e => { if (recorder || (sound && !sound.safe)) e.preventDefault() })
