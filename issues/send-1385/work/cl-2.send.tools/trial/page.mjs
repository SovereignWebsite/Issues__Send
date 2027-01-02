/* page.mjs: a voice becomes words, and the words become something to send (#1385). It begins with a finished example. The next press is always in the same place: write it down,
 * make it, send it. Beside it stands where the sound or the words would go, and what it costs. The helpers are made up (pretend.mjs). The page loads only its own files. */
import { loudness, doubts, tidy, clock, wav } from './listen.mjs'
import { write, make, PRICE, MAKE, FACES } from './pretend.mjs'
import { withVoice } from './with-voice.mjs'

const PT = { title: 'Falaste, e aqui está escrito: um ensaio', trial: 'Um ensaio, ainda não publicado. A voz do exemplo e todas as respostas são inventadas. Nada sai deste navegador, e nada custa dinheiro.', h1: 'Falaste. Aqui está, escrito', go: 'Escrever', make: 'Fazer', stop: 'Parar', send: 'Enviar a alguém', save: 'Guardar', times: 'Com os tempos', voice: 'Com a voz, numa só página que a toca', exact: 'Ver exatamente o que segue', yours: 'A tua própria voz', ask: 'Ouve-se outra pessoa? Pergunta-lhe primeiro, também antes de gravar.', record: 'Gravar aqui', open: 'Abrir um som ou um filme', example: 'O nosso exemplo', keep: 'Guardar a gravação', who: 'Quem escreve', here: 'Este navegador', heremore: 'O som fica neste aparelho. Da primeira vez carregam-se cerca de 110 MB, e pode demorar mais do que o próprio som.', account: 'Um modelo na tua conta OpenRouter', accountmore: 'Mais rápido. O som vai para a OpenRouter e para uma empresa que diz não guardar nada.', again: 'Escrever outra vez', faces: 'Só neste ensaio: o que faz o ajudante inventado', face: 'O ajudante',
    want: 'O que queres dele', words: 'Todas as palavras', points: 'O essencial', todo: 'A fazer', letter: 'Uma carta', other: 'Em português', isexample: 'O nosso exemplo: uma mensagem de voz de {}, em inglês', isown: 'A tua gravação, {}', isfile: 'O teu ficheiro, {}', notyet: 'Ainda não está escrito.', quiet: 'Ouve-se muito pouco. É o microfone certo?', stays: 'O som fica neste navegador. Não custa nada.', goes: 'O som vai para a OpenRouter e para uma empresa que diz não guardar nada. Custa no máximo {} $, inventados.', wordsgo: 'As palavras vão para um modelo na tua conta OpenRouter, a voz não. Custa no máximo {} $, inventados.', nowmake: 'Ainda não está feito.', opening: 'A abrir…', begins: 'Começa…', until: 'Escrito até {} de {}…', moment: 'Um momento…', done: 'Aqui está.', stopped: 'Parado.', broken: 'Interrompeu-se.', refused: 'O ajudante recusou.', broke: 'Alguma coisa falhou.', nothing: 'Nada foi escrito.', free: 'Não custou nada.', cost: 'Custou {} $, inventados.', unknown: 'Não se sabe quanto custou: vê na tua conta.',
    fast: 'Mais palavras do que alguém consegue dizer neste tempo. Talvez uma passagem tenha vindo duas vezes.', slow: 'Muito som e quase nenhuma palavra. Talvez falte alguma coisa.', right: 'Está certo', silent: 'Há som até {}, e nenhuma palavra.', marks: 'Há {} passagens para ouvir.', mark: 'Há 1 passagem para ouvir.', nomarks: 'Nada assinalado.', compare: 'A página só compara as palavras com a duração do som. O resto também pode estar errado.', next: 'Ir até lá', hear: 'Ouvir a partir de {}', from: 'As palavras a partir de {}', readit: 'Escrito por um modelo: lê antes de enviares.', old: 'As palavras mudaram desde então.', remake: 'Fazer outra vez', didyou: 'Disseste isto?', didmore: 'O modelo não diz onde o ouviu. Por isso não segue.', yesin: 'Sim, juntar', unheard: 'Há passagens assinaladas que não ouviste. Enviar assim mesmo?', sendit: 'Enviar assim', lose: 'Mudaste palavras. Escrever outra vez substitui-as. Continuar?', leave: 'A tua gravação não está guardada, e isto toma o lugar dela. Continuar?', unchecked: 'Há passagens assinaladas que não ouviste.',
    recording: 'A gravar, {}. Fica neste aparelho.', stoprec: 'Parar a gravação', recagain: 'Gravar outra vez', off: 'O microfone está desligado.', nomic: 'O navegador não deu o microfone. Permite-o para esta página, ou abre um ficheiro.', large: 'Este ficheiro é demasiado grande: cabem 100 MB.', nosound: 'Este navegador não encontra som nele.', long: 'Tem {} de duração. Cabem 30 minutos.', short: 'Quase não tem som.', noexample: 'O exemplo não carregou.', saved: 'Guardado: {}', sendsays: 'No Send verdadeiro, isto iria agora para a caixa da página inicial, e tu escolhes quem o pode abrir. Este ensaio acaba aqui: nada foi enviado.', onepage: 'Uma página com a voz ({}) e este texto:', works: 'Funciona', slowly: 'É lento', stops: 'Para a meio', refuses: 'Recusa', gap: 'Deixa qualquer coisa de fora', odd: 'Responde coisas estranhas' }
const EN = { title: 'You spoke, and here it is written: a trial', words: 'All words', points: 'Main points', todo: 'To do', letter: 'A letter', other: 'In Portuguese', isexample: 'Our example: a voice note of {}', isown: 'Your recording, {}', isfile: 'Your file, {}', notyet: 'It is not written down yet.', quiet: 'It is very quiet. Is the right microphone on?', stays: 'The sound stays in this browser. It costs nothing.', goes: 'The sound goes to OpenRouter, and to a company that says it keeps nothing. It costs at most ${}, made up.', wordsgo: 'The words go to a model on your OpenRouter account, and not the voice. It costs at most ${}, made up.', nowmake: 'This is not made yet.', opening: 'Opening it…', begins: 'It begins…', until: 'Written down until {} of {}…', moment: 'A moment…', done: 'Here it is.', stopped: 'Stopped.', broken: 'It broke off.', refused: 'The helper refused.', broke: 'Something broke.', nothing: 'Nothing was written down.', free: 'It cost nothing.', cost: 'It cost ${}, made up.', unknown: 'What it cost is not known: look at your account.',
    fast: 'More words than anybody can say in this time. Maybe a passage came twice.', slow: 'A lot of sound, and hardly a word. Maybe something is missing.', right: 'It is right', silent: 'There is sound until {}, and no words.', marks: 'There are {} passages to listen to.', mark: 'There is 1 passage to listen to.', nomarks: 'No marks.', compare: 'The page only compares the words with the length of the sound. The others can be wrong too.', next: 'Go there', hear: 'Hear it from {}', from: 'The words from {}', readit: 'A model wrote this: read it before you send it.', old: 'The words changed since then.', remake: 'Make it again', didyou: 'Did you say this?', didmore: 'The model does not say where it heard it. So it does not go out.', yesin: 'Yes, put it in', unheard: 'There are marked passages that you have not listened to. Send it as it is?', sendit: 'Send it as it is', lose: 'You changed words. Writing it down again takes their place. Go on?', leave: 'Your recording is not saved, and this takes its place. Go on?', unchecked: 'There are marked passages that you have not listened to.',
    recording: 'Recording, {}. It stays on this device.', stoprec: 'Stop recording', recagain: 'Record again', off: 'The microphone is off.', nomic: 'The browser gave no microphone. Allow it for this page, or open a file.', large: 'This file is too large: 100 MB fit.', nosound: 'This browser finds no sound in it.', long: 'This is {} long. 30 minutes fit.', short: 'There is hardly any sound in it.', noexample: 'The example did not load.', saved: 'Saved: {}', sendsays: 'On the real Send, this would now go to the box on the home page, and you choose who can open it. This trial ends here: nothing was sent.', onepage: 'One page with the voice ({}) and this text:', works: 'It works', slowly: 'It is slow', stops: 'It breaks in the middle', refuses: 'It refuses', gap: 'It leaves something out', odd: 'It sends back something odd' }
const $ = id => document.getElementById(id), isPt = new URLSearchParams(location.search).get('lang') === 'pt', T = isPt ? PT : EN, say = (k, ...x) => T[k].replace(/\{\}/g, () => x.shift())
if (isPt) { document.documentElement.lang = 'pt-PT'; for (const e of document.querySelectorAll('[data-t]')) e.textContent = PT[e.dataset.t]; Object.assign($('other'), { href: '?lang=en', textContent: 'English', lang: 'en-GB', hreflang: 'en-GB' }); $('kinds').setAttribute('aria-label', PT.want) }
document.title = say('title')
const el = (tag, set = {}, ...inside) => { const e = Object.assign(document.createElement(tag), set); e.append(...inside.filter(Boolean)); return e }, button = (textContent, onclick, more = {}) => el('button', { type: 'button', textContent, onclick, ...more })
const RATE = 16000, LONGEST = 1800, LARGEST = 100 * 2 ** 20, KINDS = ['todo', 'points', 'letter', 'other', 'words']

/** sound: { file, long, loud, is: 'example' | 'own' | 'file', safe }. parts: [{ from, to, text, fine }]. made: for each kind { lines: [{ text, part }], says, old } */
let asked = false, sound = null, samples = null, parts = [], silent = [], made = {}, kind = 'todo', unsaved = false, busy = '', stopper = null, recorder = null, until = null, turn = 0
const way = () => document.querySelector('[name=way]:checked').value, cost = c => c === null ? say('unknown') : c ? say('cost', c) : say('free'), time = p => button(clock(p.from), () => { $('play').currentTime = p.from; until = p.to; $('play').play().catch(() => {}) }, { className: 'time', ariaLabel: say('hear', clock(p.from)) })
for (const f of FACES) $('face').append(new Option(say(f === 'slow' ? 'slowly' : f), f))
$('kinds').append(...KINDS.map(k => button(say(k), () => { kind = k; $('said').textContent = ''; $('told').textContent = ''; draw() }, { id: 'k-' + k })))

/** On a phone the result stands right below the choice, as the bar with the buttons is always in sight. On a computer the buttons stand first. */
const small = matchMedia('(max-width: 59.99rem)')
/** There the way to speak stands on top too, and who writes it down stands beside the sound that waits for it. */
function place() {
    const s = small.matches, before = (at, e) => at.previousElementSibling === e || at.before(e), last = (parent, e) => parent.lastElementChild === e || parent.append(e)
    if (s) before($('see'), $('speak')); else if ($('yours').firstElementChild !== $('speak')) $('yours').prepend($('speak'))
    if (s && sound && sound.is !== 'example' && !parts.length) before($('kinds'), $('who')); else last($('yours'), $('who'))
    if (!s) last($('see'), $('panel')); else if ($('kinds').nextElementSibling !== $('panel')) $('kinds').after($('panel')); document.body.classList.toggle('own', !!sound && sound.is !== 'example')
}
small.addEventListener('change', place)

// ---------------------------------------------------------------- what stands there
function draw() {
    const has = parts.length > 0, ready = has && (kind === 'words' || !!made[kind]), goes = ready && lines().length > 0; place(); $('see-h').textContent = sound ? say('is' + sound.is, clock(sound.long)) : ''; $('kinds').hidden = !has; for (const k of KINDS) $('k-' + k).setAttribute('aria-pressed', String(k === kind))
    $('panel').replaceChildren(...!sound ? [] : !has ? busy ? [] : [el('p', { textContent: say('notyet') })] : kind === 'words' ? wordsPanel() : made[kind] ? madePanel(made[kind]) : [el('p', { textContent: say('nowmake') })])
    $('go').hidden = !sound || has || !!busy; $('make').hidden = !has || ready || !!busy; $('send').hidden = $('save').hidden = !goes || !!busy; $('stop').hidden = !busy; $('again').hidden = !has || !!busy; $('along').hidden = !goes || !!busy; $('keep').hidden = sound?.is !== 'own'
    for (const id of ['record', 'open', 'example']) $(id).disabled = !!busy || (!!recorder && id !== 'record'); for (const b of $('kinds').children) b.disabled = !!busy
    $('where').textContent = busy || !sound ? '' : !has ? way() === 'here' ? say('stays') : say('goes', PRICE.account(sound.long)) : !ready ? say('wordsgo', MAKE) : kind === 'words' && open().length ? say('unchecked') : ''
    if (has) marks(); exact()
}
const open = () => { const d = doubts(parts, sound.loud); return [...parts.filter((p, i) => d.of[i].length && !p.fine), ...d.silent] }
function wordsPanel() {
    return [el('p', { id: 'marks' }), el('ul', { id: 'parts' }, ...parts.map(p => { const area = el('textarea', { rows: 1, value: p.text, ariaLabel: say('from', clock(p.from)), oninput: () => { p.text = area.value; p.fine = false; unsaved = true; if ($('asitis')) { $('said').textContent = ''; $('send').hidden = $('save').hidden = false } for (const m of Object.values(made)) m.old = true; marks(); exact() } }); p.row = el('li', {}, time(p), area, el('div', { className: 'mark', hidden: true })); return p.row }))]
}
/** The marks change while somebody writes, and what they write in stays where it is. */
function marks() {
    const d = doubts(parts, sound.loud); silent = d.silent; if (kind !== 'words' || !$('parts')) return
    parts.forEach((p, i) => { const at = p.row.querySelector('.mark'), on = d.of[i].length > 0 && !p.fine; p.row.classList.toggle('marked', on); at.hidden = !on; at.replaceChildren(...on ? [el('span', { textContent: d.of[i].map(k => say(k)).join(' ') }), button(say('right'), () => { p.fine = true; marks(); exact(); p.row.querySelector('textarea').focus() })] : []) })
    $('parts').querySelectorAll('.gap').forEach(g => g.remove()); for (const g of silent) { const li = el('li', { className: 'gap marked' }, el('div', { className: 'mark' }, time(g), el('span', { textContent: say('silent', clock(Math.min(g.to, sound.long))) }))), next = parts.find(p => p.from >= g.to - .05); next ? next.row.before(li) : $('parts').append(li) }
    const n = $('parts').querySelectorAll('.marked').length; $('marks').replaceChildren((n ? n === 1 ? say('mark') : say('marks', n) : say('nomarks')) + ' ' + say('compare') + ' ', ...n ? [button(say('next'), () => { const m = $('parts').querySelector('.marked'); m.scrollIntoView({ block: 'center' }); m.querySelector('button').focus() }, { className: 'plain', id: 'next' })] : []); if (!busy) $('where').textContent = n ? say('unchecked') : ''
}
/** A task or a point that the model cannot place in the sound: perhaps nobody said it. It goes out only when the person says so. */
const loose = (what, l) => ['todo', 'points'].includes(what) && !l.yes && !parts[l.part]
function madePanel(m) {
    const ask = m.lines.filter(l => loose(kind, l))
    return [el('p', { className: 'low', id: 'readit', textContent: `${say('readit')}${m.old ? ' ' + say('old') : ''}` }, m.old && button(say('remake'), build, { className: 'plain', id: 'remake' })),
        el('ul', { className: kind === 'letter' ? 'letter' : '', lang: textLang() }, ...m.lines.filter(l => !loose(kind, l)).map(l => { const p = parts[l.part]; return el('li', { className: p && kind !== 'letter' ? '' : 'bare' }, p && kind !== 'letter' && time(p), el('p', { textContent: l.text })) })),
        ask.length && el('div', { id: 'ask' }, el('h3', { textContent: say('didyou') }), el('p', { className: 'low', textContent: say('didmore') }), ...ask.map(l => el('div', { className: 'row' }, el('p', { lang: textLang(), textContent: l.text }), button(say('yesin'), () => { l.yes = true; draw(); ($('ask')?.querySelector('button') ?? $('see-h')).focus() }, { ariaLabel: `${say('yesin')}: ${l.text}` }))))].filter(Boolean)
}
/** In which language the text is, as far as the page knows. The example is English. */
const textLang = () => kind === 'other' || (isPt && kind !== 'words') ? 'pt-PT' : sound?.is === 'example' || kind !== 'words' ? 'en-GB' : ''

// ---------------------------------------------------------------- what goes out
const lines = () => kind === 'words' ? parts.filter(p => p.text.trim()).map(p => ({ text: p.text.trim(), from: p.from, to: p.to })) : made[kind].lines.filter(l => !loose(kind, l)).map(l => { const p = kind === 'letter' ? null : parts[l.part]; return p ? { text: l.text, from: p.from, to: p.to } : { text: l.text } })
function text() {
    const all = lines(), t = $('times').checked; if (kind === 'letter') return all.map(l => l.text).join('\n\n'); if (kind === 'words' && !t) return all.map(l => l.text).join(' ')
    return all.map(l => (t && l.from !== undefined ? `${clock(l.from)}  ` : ['todo', 'points'].includes(kind) ? '- ' : '') + l.text).join('\n')
}
function exact() { if ($('along').hidden) return; $('times').closest('label').hidden = kind === 'letter' || $('voice').checked; $('all').textContent = ($('voice').checked ? say('onepage', clock(sound.long)) + '\n\n' : '') + text() }
/** A sound in which every browser can jump: as it came when it is one of the common kinds, else written anew. */
const playable = () => /^audio\/(mpeg|mp4|x-m4a|wav)$/.test(sound.file.type) ? sound.file : wav(samples, RATE)
const output = async () => $('voice').checked ? [await withVoice({ title: say(kind), lines: lines(), sound: playable(), lang: document.documentElement.lang, langText: textLang(), hear: T.hear, clock }), kind + '.html'] : [new Blob([text() + '\n'], { type: 'text/plain' }), kind + '.txt']
const give = (blob, as, where = 'said') => { const a = el('a', { href: URL.createObjectURL(blob), download: as }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 30000); $(where).textContent = say('saved', as) }
$('save').addEventListener('click', async () => { give(...await output()); if (kind === 'words') unsaved = false }); const sent = () => { $('said').textContent = say('sendsays') }
/** Words that are marked and that nobody listened to: the page asks once, as the photo page does when nothing is covered. */
$('send').addEventListener('click', () => {
    if (kind !== 'words' || asked || !open().length) return sent(); const back = () => { $('said').textContent = ''; draw() }; $('send').hidden = $('save').hidden = true; $('where').textContent = ''
    $('said').replaceChildren(el('strong', { textContent: say('unheard') }), el('span', { className: 'row' }, button(say('next'), () => { back(); $('next').click() }, { className: 'main', id: 'listen' }), button(say('sendit'), () => { asked = true; back(); sent(); $('send').focus() }, { id: 'asitis' }))); $('listen').focus()
}); for (const id of ['times', 'voice']) $(id).addEventListener('change', exact)
$('keep').addEventListener('click', () => { give(sound.file, 'voice.' + ({ 'audio/webm': 'webm', 'audio/mp4': 'm4a', 'audio/ogg': 'ogg' }[sound.file.type] ?? 'sound'), 'rec'); sound.safe = true })

// ---------------------------------------------------------------- a sound comes in
async function have(file, is) {
    const mine = ++turn, tell = t => { if (mine === turn) $('rec').textContent = t }; if (is !== 'example') tell(say('opening')); if (file.size > LARGEST) return tell(say('large')); let s
    try { const b = await new OfflineAudioContext(1, 1, RATE).decodeAudioData(await file.arrayBuffer()); s = b.getChannelData(0).slice(); for (let c = 1; c < b.numberOfChannels; c++) { const d = b.getChannelData(c); for (let i = 0; i < s.length; i++) s[i] += (d[i] - s[i]) / (c + 1) } } catch { return tell(say('nosound')) }
    const long = s.length / RATE; if (long > LONGEST) return tell(say('long', clock(long))); if (long < .5) return tell(say('short')); if (mine !== turn) return
    samples = s; const loud = loudness(s, RATE); sound = { file, long, loud, is, safe: is !== 'own' }; if ($('play').src) URL.revokeObjectURL($('play').src); $('play').src = URL.createObjectURL(wav(s, RATE)); until = null; parts = []; made = {}; asked = unsaved = false; $('said').textContent = ''; tell(is === 'own' ? say('off') : ''); $('told').textContent = loud.some(x => x > .01) ? '' : say('quiet')
    if (is !== 'example') { kind = 'words'; draw(); $('see-h').focus({ preventScroll: true }); $('see').scrollIntoView() }
}
/** The example stands there finished, so that one sees at once what comes out. */
async function example() {
    const mine = ++turn, blob = await fetch(new URL('voice.mp3', import.meta.url)).then(r => r.ok ? r.blob() : null).catch(() => null); if (mine !== turn) return          // it arrived late, and somebody has a sound of their own meanwhile
    if (!blob) { $('told').textContent = say('noexample'); return } await have(new File([blob], 'voice.mp3', { type: 'audio/mpeg' }), 'example'); if (sound?.is !== 'example') return; const got = []; await write({ example: true, long: sound.long, way: 'here', face: 'works' }, p => got.push(...p)); for (const what of KINDS) if (what !== 'words') { const r = await make({ what, parts: got, example: true, pt: isPt, face: 'works' }); made[what] = { lines: r.lines, old: false } } if (sound?.is !== 'example' || parts.length) return; parts = tidy(got, sound.long); kind = 'todo'; draw() }
async function record() {
    const tell = t => { $('rec').textContent = t }; if (recorder) return recorder.stop(); let stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }) } catch { return tell(say('nomic')) }
    const got = [], began = Date.now(), r = recorder = new MediaRecorder(stream), tick = setInterval(() => { const s = (Date.now() - began) / 1000; tell(say('recording', clock(s))); if (s >= LONGEST - 1) r.stop() }, 250); $('play').pause()
    r.ondataavailable = e => got.push(e.data); r.onstop = () => { clearInterval(tick); stream.getTracks().forEach(t => t.stop()); recorder = null; $('record').textContent = say('recagain'); $('record').classList.remove('main'); have(new Blob(got, { type: r.mimeType.split(';')[0] }), 'own').then(draw) }
    turn++; r.start(1000); $('record').textContent = say('stoprec'); $('record').classList.add('main'); tell(say('recording', '0:00')); draw()
}
/** What exists only here is not lost without a question. */
const may = () => sound && !sound.safe ? confirm(say('leave')) : !unsaved || confirm(say('lose'))
$('record').addEventListener('click', () => { if (recorder || may()) record() }); $('open').addEventListener('click', () => { if (may()) $('file').click() }); $('file').addEventListener('change', e => { const f = e.target.files[0]; e.target.value = ''; if (f) have(f, 'file') }); $('example').addEventListener('click', () => { if (may()) example() })
$('play').addEventListener('timeupdate', () => { const t = $('play').currentTime; if (kind === 'words') for (const p of parts) p.row?.classList.toggle('now', !$('play').paused && t >= p.from && t < p.to); if (until !== null && t >= until) { $('play').pause(); until = null } }); $('play').addEventListener('seeking', () => { if (until !== null && $('play').currentTime > until) until = null })

// ---------------------------------------------------------------- the helpers
const failed = e => [T[e.message] && ['stopped', 'broken', 'refused'].includes(e.message) ? say(e.message) : say('broke'), 'cost' in e ? e.cost : null]
async function run() {
    if (busy || !sound || recorder) return; const mine = sound, by = way(), got = [], tell = t => { $('told').textContent = t }; let end, c; busy = 'write'; stopper = new AbortController(); parts = []; made = {}; asked = unsaved = false; $('said').textContent = ''; kind = 'words'; draw(); tell(say('begins')); $('stop').focus()
    try { ({ cost: c } = await write({ example: mine.is === 'example', long: mine.long, way: by, stop: stopper.signal, face: $('face').value }, more => { got.push(...more); tell(say('until', clock(tidy(got, mine.long).at(-1)?.to ?? 0), clock(mine.long))) })); end = say('done') } catch (e) { [end, c] = failed(e) }
    busy = ''; if (by === 'here') c = 0; parts = tidy(got, mine.long).map(p => ({ ...p, fine: false })); draw(); tell(`${end}${parts.length ? '' : ' ' + say('nothing')} ${cost(c)}`); $('see-h').focus()
}
async function build() {
    if (busy || !parts.length) return; const what = kind, now = parts, tell = t => { $('told').textContent = t }; busy = 'make'; stopper = new AbortController(); draw(); tell(say('moment')); let end
    try { const r = await make({ what, parts: now.map(p => p.text), example: sound.is === 'example', pt: isPt, stop: stopper.signal, face: $('face').value }), all = (Array.isArray(r.lines) ? r.lines : []).filter(l => typeof l?.text === 'string' && l.text.trim()).map(l => ({ text: l.text.replace(/\s+/g, ' ').trim(), part: Number.isInteger(l.part) && now[l.part] ? l.part : null })); if (all.length) made[what] = { lines: all, old: false }; end = `${all.length ? say('done') : say('nothing')} ${cost(r.cost)}` } catch (e) { const [w, c] = failed(e); end = `${w} ${cost(c)}` }
    busy = ''; draw(); tell(end); $('see-h').focus()
}
$('go').addEventListener('click', run); $('make').addEventListener('click', build); $('stop').addEventListener('click', () => stopper?.abort()); $('again').addEventListener('click', () => { if (!unsaved || confirm(say('lose'))) run() }); for (const r of document.querySelectorAll('[name=way]')) r.addEventListener('change', () => draw())
addEventListener('beforeunload', e => { if (recorder || (sound && !sound.safe) || unsaved) e.preventDefault() })          // a recording exists only here until it is saved
example()
