/* page.mjs: a birthday picture with a name. It is ready when one opens it. Everything is drawn here: no request, no account, nothing kept.
 * What one sees is the file: "Save" and "Send" take the dots of the canvas on the page. */
import { scene, LOVES } from './scenes.mjs'
import { write, letters } from './name.mjs'
const EN = { garden: 'Garden', sea: 'The sea', stars: 'Stars', tint0: 'Rose', tint1: 'Green', tint2: 'Violet', candles: 'Candles: {}', where_garden: 'in a garden', where_sea: 'by the sea', where_stars: 'under the stars', one: 'A cake with one candle {}. Above it: {}', many: 'A cake with {} candles {}. Above it: {}', still: 'The picture still says {}. Whose birthday is it?', write: 'Write the name', right: '{} is right', saved: 'Saved: {}', earlier: 'Saved the picture as it was before your last change. Save again to have the new one.', wrong: 'This browser could not make the picture. Please try another one.', file: 'birthday.png',
    sendsays: 'On the real Send, {} ({} KB) would now go to the box on the home page, and you choose who can open it. This trial ends here: nothing was sent.' }
const PT = { trial: 'Um ensaio, ainda não publicado. Nada é enviado nem guardado.', h1: 'Imagem de aniversário com nome', title: 'Imagem de aniversário com nome: um ensaio', name: 'De quem é o aniversário?', loves: 'A imagem', tints: 'A cor', line: 'As palavras por cima do nome', send: 'Enviar a alguém', save: 'Guardar', where: 'Grátis e sem conta. É o teu navegador que desenha a imagem, e o nome fica aqui até a enviares.',
    garden: 'Jardim', sea: 'O mar', stars: 'Estrelas', tint0: 'Rosa', tint1: 'Verde', tint2: 'Violeta', candles: 'Velas: {}', where_garden: 'num jardim', where_sea: 'à beira do mar', where_stars: 'debaixo das estrelas', one: 'Um bolo com uma vela {}. Por cima: {}', many: 'Um bolo com {} velas {}. Por cima: {}', still: 'A imagem ainda diz {}. De quem é o aniversário?', write: 'Escrever o nome', right: '{} está certo', saved: 'Guardado: {}', earlier: 'Ficou guardada a imagem de antes da última alteração. Guarda outra vez para teres a nova.', wrong: 'Este navegador não conseguiu fazer a imagem. Experimenta outro.', file: 'aniversario.png',
    sendsays: 'No Send verdadeiro, {} ({} KB) iria agora para a caixa da página inicial, e tu escolhes quem o pode abrir. Este ensaio acaba aqui: nada foi enviado.' }
const $ = id => document.getElementById(id), pt = new URLSearchParams(location.search).get('lang') === 'pt', T = pt ? PT : EN, say = (k, ...x) => T[k].replace(/\{\}/g, () => x.shift()), h = (tag, set = {}, ...kids) => { const e = Object.assign(document.createElement(tag), set); e.append(...kids); return e }
if (pt) { document.documentElement.lang = 'pt-PT'; document.title = PT.title; for (const e of document.querySelectorAll('[data-t]')) e.textContent = PT[e.dataset.t]; Object.assign($('other'), { href: '?lang=en', textContent: 'English', lang: 'en-GB', hreflang: 'en-GB' }); if ($('line').value === $('line').defaultValue) $('line').value = 'Parabéns' }
const OURS = 'Tilda'; let loves = LOVES[0], tint = 0, back, was = '', mine = $('name').value !== OURS, next = 0, edits = 0, press = 0          // mine: the person has touched the name, perhaps before this page was ready, or said that ours is right
const c = $('picture'), name = () => $('name').value, candles = () => Number($('candles').value)
function draw() {
    cancelAnimationFrame(next); next = 0; const key = [loves, tint, candles()].join(); if (key !== was) { back = scene(loves, tint, { candles: candles() }); was = key }
    c.getContext('2d', { willReadFrequently: true }).drawImage(back, 0, 0); write(c, name(), $('line').value)
    const n = candles(), words = [$('line').value, name()].map(t => t.trim()).filter(Boolean).join(' '), at = say('where_' + loves); c.setAttribute('aria-label', n === 1 ? say('one', at, words) : say('many', n, at, words)); $('candles-l').textContent = say('candles', n)
}
const soon = () => { edits++; quiet(); next ||= requestAnimationFrame(draw) }, quiet = () => { $('send').hidden = $('save').hidden = false; $('told').classList.remove('warn'); $('told').textContent = '' }
const pick = (set, value, text, on, ...more) => { const i = h('input', { type: 'radio', name: set, value, checked: on }); i.addEventListener('change', () => { set === 'loves' ? loves = value : tint = Number(value); if (set === 'tints') small(); soon() }); return h('label', { className: `pick ${set === 'tints' ? 't' + value : ''}` }, i, ...more, h('span', {}, text)) }
const minis = LOVES.map(() => h('canvas', { width: 220, height: 220 })), small = () => LOVES.forEach((l, i) => minis[i].getContext('2d').drawImage(scene(l, tint, { side: 220, candles: 5 }), 0, 0))
for (const m of minis) m.setAttribute('aria-hidden', 'true'); $('loves').append(...LOVES.map((l, i) => pick('loves', l, say(l), !i, minis[i]))); $('tints').append(...[0, 1, 2].map(t => pick('tints', String(t), say('tint' + t), !t)))
$('name').addEventListener('input', () => { mine = true; soon() }); /* The first press selects our name, so that the first letter takes its place. Some browsers undo that at the end of the press, so it is done there too, once. */
let pressed = false; $('name').addEventListener('focus', () => { if (!mine) $('name').select() }); $('name').addEventListener('click', () => { if (!mine && !pressed) $('name').select(); pressed = true }); for (const id of ['line', 'candles']) $(id).addEventListener('input', soon)
/** The dots that one sees, as a file. The last letter that one wrote is in it. */
const file = () => { draw(); return new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(new Error('no picture')), 'image/png')) }
const tell = text => { quiet(); $('told').textContent = text }
/** A name that nobody has touched is asked about once, so that nobody gets the birthday of somebody else. */
function sure(go, from) {
    if (mine) return go(); $('send').hidden = $('save').hidden = true; $('told').classList.add('warn')
    const yes = h('button', { type: 'button', id: 'right', textContent: say('right', OURS) }), no = h('button', { type: 'button', id: 'write', className: 'main', textContent: say('write') }); no.addEventListener('click', () => { quiet(); $('name').focus(); $('name').select() }); yes.addEventListener('click', () => { mine = true; quiet(); from.focus(); go() })
    $('told').replaceChildren(h('span', { textContent: say('still', OURS) }), h('div', { className: 'row' }, no, yes)); no.focus()
}
/** A slow device can take a moment for the file. Only the last press speaks, and it says when the picture has changed since. After a note of cg-2.send.conductor. */
const now = f => e => sure(async () => { const my = ++press, then = edits; let t; try { t = await f(() => edits !== then) } catch { t = say('wrong') } if (my === press) tell(t) }, e.currentTarget)
$('save').addEventListener('click', now(async changed => { const b = await file(), url = URL.createObjectURL(b); h('a', { href: url, download: T.file }).click(); setTimeout(() => URL.revokeObjectURL(url), 60000); return changed() ? say('earlier') : say('saved', T.file) }))
$('send').addEventListener('click', now(async () => { const b = await file(); return say('sendsays', T.file, Math.ceil(b.size / 1000)) }))
small(); draw(); letters().then(draw)
