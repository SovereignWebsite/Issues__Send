/* page.mjs: one page for what one does with a photo before one sends it: crop and turn, cover, words, smaller, and a product for a shop. The jobs can be done in any order, and none
 * takes dots from the next. The work is done by picture.mjs, the engine of the photo tools on Send, unchanged, and by shop.mjs. Nothing is sent and nothing is kept.
 * A part on the picture is { x, y, width, height } in dots of the photo as it was opened, whichever way it is turned. */
import { open, make, smaller, usual, TYPES } from './picture.mjs'
import { SIZES, clear, place, zip } from './shop.mjs'

const PT = { title: 'Uma foto pronta a enviar: um ensaio', trial: 'Um ensaio, ainda não publicado. A foto fica neste navegador, e nada é enviado nem guardado.', h1: 'Prepara uma foto e envia-a', begin: 'Escolhe uma foto', choose: 'Escolher uma foto', drop: 'ou larga-a aqui, ou cola-a', try: 'Ou experimenta com uma das nossas. São desenhos, e não há ninguém nelas.', street: 'Uma rua, com uma cara e uma matrícula', mug: 'Uma caneca para vender', undo: 'Anular', another: 'Outra foto', jobs: 'O que fazer', out: 'É isto que segue', send: 'Enviar a alguém', save: 'Guardar', gone: 'O que tapaste ou cortaste não está no ficheiro novo, e também lá não estão o lugar, a hora e o telemóvel. A tua foto não muda: ainda tem tudo.',
    crop: 'Cortar e rodar', cover: 'Tapar', words: 'Palavras', small: 'Mais pequena', shop: 'Para uma loja', left: 'Rodar à esquerda', right: 'Rodar à direita', free: 'Livre', square: 'Quadrado', wide: 'Larga 16:9', tall: 'Alta 4:5', whole: 'A foto inteira', shape: 'Forma', another2: 'Mais uma', colour: 'Cor', text: 'As palavras', size: 'Tamanho', band: 'Numa faixa', bold: 'Forte', off: 'Tirar', most: 'No máximo', asis: 'Como está', own: 'Outro', kb: 'KB', kind: 'Tipo de ficheiro', white: 'Fundo branco', gaps: 'Também nos vãos, como numa asa', strength: 'Quanto do fundo', all3: 'Guardar os três (ZIP)',
    howcrop: 'Puxa o canto, ou puxa a parte que fica. Teclado: as setas movem, com Shift mudam o tamanho.', howcover: 'Puxa sobre o que ninguém deve ver. Teclado: as setas movem, com Shift mudam o tamanho, Delete tira.', howwords: 'Puxa as palavras para o seu lugar. Teclado: as setas movem-nas.', cropname: 'A parte que fica', covername: 'Tapado {}', wordsname: 'Palavras: {}', say: 'Escreve aqui',
    now: '{} × {} pontos, {}. Antes: {} × {}, {}.', working: 'A fazer a foto nova…', opening: 'A abrir a foto…', saved: 'Guardado: {}', sendsays: 'No Send verdadeiro, isto iria agora para a caixa da página inicial, e tu escolhes quem o pode abrir. Este ensaio acaba aqui: nada foi enviado.', ready: 'Três tamanhos, com a coisa ao meio.', 'size-shop': 'Para a loja', 'size-post': 'Para uma publicação', 'size-small': 'Para uma lista', fewer: 'A tua foto tem menos pontos, por isso é mais pequena do que {} × {}.', mixed: 'O fundo desta foto não é liso, por isso fica como está. Sem um modelo, esta página só consegue tirar um fundo liso: fotografa a coisa diante de uma parede ou de uma folha.', nothing: 'Não se encontrou fundo para tirar. Experimenta com mais.', all: 'Com tanta força, a própria coisa desaparece. Experimenta com menos.', look: 'Vê bem as margens antes de enviar: o que tem quase a cor do fundo pode desaparecer com ele.', shopnote: 'As palavras e o corte das outras tarefas vêm com ela.',
    kind2: 'Este ficheiro não é um JPEG, PNG, WebP ou GIF.', large: 'Este ficheiro tem mais de 50 MB.', dots: 'Esta foto é demasiado grande para esta página.', damaged: 'Esta foto não se lê como devia, por isso não foi aberta.', moves: 'Esta imagem mexe-se, e só ficaria a primeira.', most2: 'Não se consegue fazer tão pequena. Escolhe um tamanho maior, ou JPEG.', wrong: 'Isto não deu neste navegador.', askbig: 'Esta foto é muito grande. Num telemóvel, a página pode fechar-se. Abrir mesmo assim?' }
const EN = { title: 'A photo, made ready to send: a trial', save: 'Save it', crop: 'Crop and turn', cover: 'Cover', words: 'Words', small: 'Smaller', shop: 'For a shop', left: 'Turn left', right: 'Turn right', free: 'Free', square: 'Square', wide: 'Wide 16:9', tall: 'Tall 4:5', whole: 'The whole photo', shape: 'Shape', another2: 'One more', colour: 'Colour', text: 'The words', size: 'Size', band: 'On a band', bold: 'Bold', off: 'Take it away', most: 'At most', asis: 'As it is', own: 'Other', kb: 'KB', kind: 'Kind of file', white: 'White background', gaps: 'Also in the gaps, as in a handle', strength: 'How much of the background', all3: 'Save all three (ZIP)',
    howcrop: 'Pull the corner, or pull the part that stays. Keyboard: the arrows move it, with Shift they change its size.', howcover: 'Pull over what nobody should see. Keyboard: the arrows move it, with Shift they change its size, Delete takes it away.', howwords: 'Pull the words to their place. Keyboard: the arrows move them.', cropname: 'The part that stays', covername: 'Cover {}', wordsname: 'Words: {}', say: 'Write here',
    now: '{} × {} dots, {}. Before: {} × {}, {}.', working: 'Making the new photo…', opening: 'Opening the photo…', saved: 'Saved: {}', sendsays: 'On the real Send, this would now go to the box on the home page, and you choose who can open it. This trial ends here: nothing was sent.', ready: 'Three sizes, with the thing in the middle.', 'size-shop': 'For the shop', 'size-post': 'For a post', 'size-small': 'For a list', fewer: 'Your photo has fewer dots, so this is smaller than {} × {}.', mixed: 'The background of this photo is not plain, so it stays as it is. With no model this page can only take away a plain one: photograph the thing before a wall or a sheet of paper.', nothing: 'No background was found to take away. Try it with more.', all: 'With so much, the thing itself goes too. Try it with less.', look: 'Look at the edges before you send it: what has nearly the colour of the background can go with it.', shopnote: 'The words and the crop of the other jobs come along.',
    kind2: 'This file is not a JPEG, PNG, WebP or GIF.', large: 'This file is larger than 50 MB.', dots: 'This photo is too large for this page.', damaged: 'This photo does not read as it should, so it was not opened.', moves: 'This picture moves, and only its first image would be left.', most2: 'It cannot be made as small as that. Choose a larger size, or JPEG.', wrong: 'That did not work in this browser.', askbig: 'This photo is very large. On a phone the page may close. Open it all the same?' }
const $ = id => document.getElementById(id), isPt = new URLSearchParams(location.search).get('lang') === 'pt', T = isPt ? PT : EN, say = (k, ...x) => T[k].replace(/\{\}/g, () => x.shift()), tongue = isPt ? 'pt-PT' : 'en-GB'
if (isPt) { document.documentElement.lang = 'pt-PT'; for (const e of document.querySelectorAll('[data-t]')) e.textContent = PT[e.dataset.t]; Object.assign($('other'), { href: '?lang=en', textContent: 'English', lang: 'en-GB', hreflang: 'en-GB' }); $('jobs').setAttribute('aria-label', say('jobs')) }
document.title = say('title')
function h(tag, set = {}, ...kids) { const e = document.createElement(tag); for (const [k, v] of Object.entries(set)) k.startsWith('on') ? e.addEventListener(k.slice(2), v) : k in e && typeof v !== 'string' ? e[k] = v : e.setAttribute(k, v); e.append(...kids.filter(k => k != null)); return e }
const num = n => Math.round(n).toLocaleString(tongue), weigh = n => n < 1e6 ? `${num(Math.max(1, n / 1000))} KB` : `${(n / 1e6).toLocaleString(tongue, { maximumFractionDigits: 1 })} MB`

// ---------------------------------------------------------------- what is open
const JOBS = ['crop', 'cover', 'words', 'small', 'shop']; let pic = null, name = '', job = 'crop', edit, past = [], round = 0, out = null, urls = [], chosen = 0
const fresh = () => ({ crop: { x: 0, y: 0, width: pic.width, height: pic.height }, turn: 0, shape: 0, covers: [], words: [], most: 0, type: usual(pic), white: true, strength: 50, gaps: false })
const keep = () => { past.push(JSON.stringify(edit)); if (past.length > 60) past.shift(); $('undo').disabled = false }
$('undo').addEventListener('click', () => { const now = JSON.stringify(edit); let was; do was = past.pop(); while (was === now); if (!was) { $('undo').disabled = true; return } edit = JSON.parse(was); chosen = Math.min(chosen, Math.max(0, edit.words.length - 1)); $('undo').disabled = !past.length; panel(); draw(); soon(); if ($('undo').disabled) $('name').focus() })

/** A part of a picture of w × h dots, after n quarter turns clockwise. */
const turned = ({ x, y, width, height }, n, w, h) => [{ x, y, width, height }, { x: h - y - height, y: x, width: height, height: width }, { x: w - x - width, y: h - y - height, width, height }, { x: y, y: w - x - width, width: height, height: width }][n]
const view = () => edit.turn % 2 ? [pic.height, pic.width] : [pic.width, pic.height], seen = r => turned(r, edit.turn, pic.width, pic.height), back = r => turned(r, (4 - edit.turn) % 4, ...view())
const inside = ({ x, y, width, height }, [w, h] = view()) => { width = Math.min(w, Math.max(1, Math.round(width))); height = Math.min(h, Math.max(1, Math.round(height))); return { x: Math.min(w - width, Math.max(0, Math.round(x))), y: Math.min(h - height, Math.max(0, Math.round(y))), width, height } }

// ---------------------------------------------------------------- the picture, and the parts on it
const stage = $('stage'), screen = h('canvas', { 'aria-hidden': 'true' }), pen = document.createElement('canvas').getContext('2d')
function draw() {
    const [w, hh] = view(), by = Math.min(1, 1400 / Math.max(w, hh)), x = screen.getContext('2d'); screen.width = Math.max(1, Math.round(w * by)); screen.height = Math.max(1, Math.round(hh * by))
    x.setTransform(...[[by, 0, 0, by, 0, 0], [0, by, -by, 0, screen.width, 0], [-by, 0, 0, -by, screen.width, screen.height], [0, -by, by, 0, 0, screen.height]][edit.turn]); x.drawImage(pic.source, 0, 0); x.setTransform(1, 0, 0, 1, 0, 0)
    stage.style.aspectRatio = `${w} / ${hh}`; stage.style.width = `min(100%, ${(54 * w / hh).toFixed(2)}vh)`; parts()
}
/** The words in lines that fit what stays of the photo, and the room they take, in dots of the photo. */
function measure(t) {
    pen.font = `${t.bold ? 'bold ' : ''}100px system-ui, sans-serif`; const c = seen(edit.crop), wide = l => pen.measureText(l).width * t.size / 100, most = c.width - t.size, lines = []
    for (const line of t.text.split('\n')) { let now = ''; for (const word of line.split(' ')) { const next = now ? `${now} ${word}` : word; if (now && wide(next) > most) { lines.push(now); now = word } else now = next } lines.push(now) }
    return { text: lines.join('\n'), width: Math.max(...lines.map(wide)), height: lines.length * t.size * 1.2 }
}
/** Their place is a point of the view, so that they stand upright whichever way the photo is turned. They never leave what stays of the photo. */
const wordsAt = t => { const r = seen({ x: t.x, y: t.y, width: 0, height: 0 }), m = measure(t), c = seen(edit.crop), pad = t.size * .25, hold = (v, from, room, size) => Math.round(Math.max(from + pad, Math.min(v, from + room - size - pad))); return { ...m, x: hold(r.x, c.x, c.width, m.width), y: hold(r.y, c.y, c.height, m.height) } }
function parts() {
    const on = stage.contains(document.activeElement) ? document.activeElement.dataset?.part : null, [w, hh] = view(), px = stage.clientWidth / w, all = [], cropped = edit.crop.width < pic.width || edit.crop.height < pic.height
    edit.covers.forEach((c, i) => all.push(['cover', `cover-${i}`, seen(c), say('covername', i + 1), c])); edit.words.forEach((t, i) => t.text.trim() && all.push(['words', `words-${i}`, wordsAt(t), say('wordsname', t.text.slice(0, 40)), t])); if (job === 'crop' || cropped) all.push(['crop', 'crop', seen(edit.crop), say('cropname')])
    stage.classList.toggle('still', !['crop', 'cover', 'words'].includes(job)); stage.replaceChildren(screen, ...all.map(([kind, id, r, label, t]) => {
        const live = kind === job, e = h('div', { class: `part ${kind}${live ? '' : ' dead'}`, 'data-part': id }); if (live) { e.tabIndex = 0; e.setAttribute('role', 'group'); e.setAttribute('aria-label', label); e.setAttribute('aria-describedby', 'how') } else e.setAttribute('aria-hidden', 'true')
        Object.assign(e.style, { left: `${100 * r.x / w}%`, top: `${100 * r.y / hh}%`, width: `${100 * r.width / w}%`, height: `${100 * r.height / hh}%` }); if (kind === 'cover') e.style.background = t.colour
        if (kind === 'words') { const pad = t.size * .25 * px; e.textContent = r.text; Object.assign(e.style, { fontSize: `${t.size * px}px`, fontWeight: t.bold ? 'bold' : 'normal', color: t.colour }); if (t.band) Object.assign(e.style, { background: t.band, padding: `${pad}px`, margin: `-${pad}px`, width: `calc(${100 * r.width / w}% + ${2 * pad}px)`, height: `calc(${100 * r.height / hh}% + ${2 * pad}px)` }) }
        if (live && kind !== 'words') e.append(h('span', { class: 'corner', 'aria-hidden': 'true' })); return e
    })); if (on) stage.querySelector(`[data-part="${on}"]`)?.focus()
}
const which = id => id === 'crop' ? edit.crop : id.startsWith('cover') ? edit.covers[+id.slice(6)] : edit.words[+id.slice(6)]
/** r in the view. keepShape: the crop has a fixed shape. */
function set(id, r) {
    if (id.startsWith('words')) { const t = which(id); let p = back({ x: Math.round(r.x), y: Math.round(r.y), width: 0, height: 0 }); t.x = p.x; t.y = p.y; const held = wordsAt(t); p = back({ x: held.x, y: held.y, width: 0, height: 0 }); t.x = p.x; t.y = p.y }
    else if (id === 'crop') { const [w, hh] = view(); if (edit.shape) { let width = Math.min(r.width, w - r.x), height = width / edit.shape; if (height > hh - r.y) { height = hh - r.y; width = height * edit.shape } r = { ...r, width, height } } edit.crop = back(inside(r)) }
    else Object.assign(which(id), back(inside(r)))
    parts()
}
stage.addEventListener('pointerdown', e => {
    if (!['crop', 'cover', 'words'].includes(job) || e.button) return; const box = stage.getBoundingClientRect(), [w, hh] = view(), at = v => [(v.clientX - box.left) / box.width * w, (v.clientY - box.top) / box.height * hh], [x0, y0] = at(e), on = e.target.closest('.part:not(.dead)'), corner = !!e.target.closest('.corner')
    let id = on?.dataset.part ?? null, moved = false; if (job === 'words' && !id) return; e.preventDefault(); const was = id && (id.startsWith('words') ? wordsAt(which(id)) : seen(which(id))), full = id === 'crop' && !corner && was.width === w && was.height === hh; if (full) id = null; else on?.focus(); if (id?.startsWith('words') && chosen !== +id.slice(6)) { chosen = +id.slice(6); panel() } stage.setPointerCapture(e.pointerId)
    const move = v => {
        const [x, y] = at(v); if (!moved && Math.hypot(v.clientX - e.clientX, v.clientY - e.clientY) < 5) return; if (!moved) { moved = true; keep(); if (!id) { if (job === 'crop') id = 'crop'; else { edit.covers.push({ x: 0, y: 0, width: 1, height: 1, colour: ink }); id = `cover-${edit.covers.length - 1}` } } }
        if (corner) return set(id, { ...was, width: Math.max(8, x - was.x), height: Math.max(8, y - was.y) }); if (on && !full) return set(id, { ...was, x: was.x + x - x0, y: was.y + y - y0 })
        const cx = Math.min(w, Math.max(0, x)), cy = Math.min(hh, Math.max(0, y)); set(id, { x: Math.min(cx, x0), y: Math.min(cy, y0), width: Math.abs(cx - x0), height: Math.abs(cy - y0) })
    }
    const end = () => { for (const [k, f] of [['pointermove', move], ['pointerup', end], ['pointercancel', end]]) stage.removeEventListener(k, f); if (moved) { stage.querySelector(`[data-part="${id}"]`)?.focus(); panel(); soon() } }; for (const [k, f] of [['pointermove', move], ['pointerup', end], ['pointercancel', end]]) stage.addEventListener(k, f)
})
stage.addEventListener('keydown', e => {
    const on = e.target.closest?.('.part'), d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!on || e.ctrlKey || e.metaKey) return; const id = on.dataset.part
    if (['Delete', 'Backspace'].includes(e.key) && id !== 'crop') { e.preventDefault(); keep(); (job === 'cover' ? edit.covers : edit.words).splice(+id.slice(6), 1); chosen = 0; panel(); parts(); soon(); (stage.querySelector('.part:not(.dead)') ?? $('more')).focus(); return }
    if (!d) return; e.preventDefault(); keep(); const r = id.startsWith('words') ? wordsAt(which(id)) : seen(which(id)), by = e.altKey ? 1 : Math.max(1, Math.round(Math.max(...view()) / 100)); set(id, e.shiftKey && !id.startsWith('words') ? { ...r, width: Math.max(1, r.width + d[0] * by + (edit.shape && id === 'crop' ? d[1] * by : 0)), height: Math.max(1, r.height + d[1] * by) } : { ...r, x: r.x + d[0] * by, y: r.y + d[1] * by }); soon()
})
addEventListener('resize', () => pic && parts())

// ---------------------------------------------------------------- the five jobs
let ink = '#000000'
const btn = (k, onclick, set = {}) => h('button', { type: 'button', onclick, ...set }, say(k)), doing = f => () => { keep(); f(); panel(); draw(); soon() }
const choice = (legend, list, now, f) => h('label', { class: 'in' }, say(legend), h('select', { onchange: e => { keep(); f(e.target.value); draw(); soon() } }, ...list.map(([v, t]) => h('option', { value: String(v), selected: String(v) === String(now) }, t))))
const turn = by => doing(() => { edit.turn = (edit.turn + by + 4) % 4; if (edit.shape) fit(edit.shape) })
/** The largest part of this shape, in the middle. */
function fit(shape) { edit.shape = shape; const [w, hh] = view(); if (!shape) return; const width = Math.min(w, hh * shape), height = width / shape; edit.crop = back(inside({ x: (w - width) / 2, y: (hh - height) / 2, width, height })) }
const PANELS = {
    crop: () => [h('div', { class: 'row' }, btn('left', turn(-1)), btn('right', turn(1)), choice('shape', [[0, say('free')], [1, say('square')], [16 / 9, say('wide')], [4 / 5, say('tall')]], edit.shape, v => fit(Number(v))), btn('whole', doing(() => { edit.shape = 0; edit.crop = fresh().crop }), { class: 'plain' }))],
    cover: () => [h('div', { class: 'row' }, h('label', { class: 'in' }, h('input', { type: 'color', value: ink, oninput: e => { ink = e.target.value; const on = stage.querySelector('.part.cover:focus'), last = edit.covers.at(-1); if (on) which(on.dataset.part).colour = ink; else if (last) last.colour = ink; parts(); soon() } }), say('colour')), btn('another2', () => { keep(); const c = seen(edit.crop), width = c.width / 4, height = c.height / 8, n = edit.covers.length % 6; edit.covers.push({ ...back(inside({ x: c.x + (c.width - width) / 2, y: c.y + c.height * (.2 + n * .1), width, height })), colour: ink }); parts(); stage.querySelector(`[data-part="cover-${edit.covers.length - 1}"]`)?.focus(); soon()}, { id: 'more' }))],
    words: () => {
        if (!edit.words.length) newWords(); const t = edit.words[chosen] ?? edit.words[chosen = 0], live = f => e => { f(e); parts(); soon() }
        return [h('label', { class: 'up', for: 'text' }, say('text')), h('textarea', { id: 'text', rows: '2', maxlength: '300', placeholder: say('say'), onfocus: () => keep(), oninput: live(e => { t.text = e.target.value }) }, t.text),
            h('div', { class: 'row' }, h('label', { class: 'in' }, say('size'), h('input', { type: 'range', min: '2', max: '25', step: '.5', value: String(t.size / Math.min(...view()) * 100), onpointerdown: () => keep(), oninput: live(e => { t.size = Math.round(Math.min(...view()) * e.target.value / 100) }) })), h('label', { class: 'in' }, h('input', { type: 'color', value: t.colour, oninput: live(e => { t.colour = e.target.value; if (t.band) t.band = against(t.colour) }) }), say('colour')), h('label', { class: 'in' }, h('input', { type: 'checkbox', checked: !!t.band, onchange: live(e => { keep(); t.band = e.target.checked ? against(t.colour) : '' }) }), say('band')), h('label', { class: 'in' }, h('input', { type: 'checkbox', checked: t.bold, onchange: live(e => { keep(); t.bold = e.target.checked }) }), say('bold')),
                btn('another2', () => { keep(); newWords(); chosen = edit.words.length - 1; panel(); parts(); $('text').focus() }, { id: 'more' }), btn('off', doing(() => { edit.words.splice(chosen, 1); chosen = 0 }), { class: 'plain' }))]
    },
    small: () => {
        const own = h('input', { type: 'number', min: '5', max: '50000', value: String(edit.most && ![2e6, 1e6, 5e5, 2e5].includes(edit.most) ? edit.most / 1000 : 300), 'aria-label': `${say('own')}, KB`, oninput: e => { if (e.target.value >= 5) { edit.most = Math.round(e.target.value * 1000); list.value = 'own'; soon() } } }), list = h('select', { id: 'most', onchange: e => { keep(); own.parentElement.hidden = e.target.value !== 'own'; edit.most = e.target.value === 'own' ? Math.round(own.value * 1000) : Number(e.target.value); soon() } }, ...[[0, say('asis')], [2e6, '2 MB'], [1e6, '1 MB'], [5e5, '500 KB'], [2e5, '200 KB'], ['own', say('own')]].map(([v, t]) => h('option', { value: String(v) }, t))); list.value = [0, 2e6, 1e6, 5e5, 2e5].includes(edit.most) ? String(edit.most) : 'own'
        const o = h('label', { class: 'in' }, own, 'KB'); o.hidden = list.value !== 'own'; return [h('div', { class: 'row' }, h('label', { class: 'in' }, say('most'), list), o, choice('kind', [[TYPES.jpeg, 'JPEG'], [TYPES.png, 'PNG'], [TYPES.webp, 'WebP']], edit.type, v => { edit.type = v }))]
    },
    shop: () => [h('div', { class: 'row' }, h('label', { class: 'in' }, h('input', { type: 'checkbox', checked: edit.white, onchange: e => { keep(); edit.white = e.target.checked; panel(); soon() } }), say('white')), edit.white ? h('label', { class: 'in' }, say('strength'), h('input', { type: 'range', min: '0', max: '100', value: String(edit.strength), onpointerdown: () => keep(), oninput: e => { edit.strength = Number(e.target.value); soon() } })) : null, edit.white ? h('label', { class: 'in' }, h('input', { type: 'checkbox', id: 'gaps', checked: edit.gaps, onchange: e => { keep(); edit.gaps = e.target.checked; soon() } }), say('gaps')) : null), h('p', { class: 'low' }, say('shopnote'))],
}
const against = c => { const v = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)); return v[0] * .3 + v[1] * .59 + v[2] * .11 > 140 ? '#000000' : '#ffffff' }
function newWords() { const c = seen(edit.crop), size = Math.round(Math.min(c.width, c.height) * .09), p = back({ x: Math.round(c.x + size), y: Math.round(c.y + c.height - size * 2.4), width: 0, height: 0 }); edit.words.push({ text: '', x: p.x, y: p.y, size, colour: '#ffffff', bold: true, band: '#000000' }) }
function panel() { $('panel').replaceChildren(...PANELS[job]()); for (const b of $('jobs').children) b.setAttribute('aria-pressed', String(b.dataset.job === job)); $('how').textContent = T['how' + job] ?? '' }
$('jobs').append(...JOBS.map(j => h('button', { type: 'button', 'data-job': j, 'aria-pressed': 'false', onclick: () => { const shop = job === 'shop' || j === 'shop'; job = j; panel(); parts(); if (shop) soon(0) } }, say(j))))

// ---------------------------------------------------------------- what comes out
/** The edit in the words of the engine. A band is a cover below the words, so it is as solid as any other. */
function told(size) {
    const words = edit.words.filter(t => t.text.trim()), bands = words.filter(t => t.band).map(t => { const r = wordsAt(t), pad = t.size * .25, [w, hh] = view(), x = Math.max(0, r.x - pad), y = Math.max(0, r.y - pad); return { ...back({ x, y, width: Math.max(1, Math.min(w, r.x + r.width + pad) - x), height: Math.max(1, Math.min(hh, r.y + r.height + pad) - y) }), colour: t.band } })
    return { crop: edit.crop, turn: edit.turn, ...size, covers: [...edit.covers, ...bands], words: words.map(t => { const r = wordsAt(t), p = back({ x: r.x, y: r.y, width: 0, height: 0 }); return { text: r.text, x: p.x, y: p.y, size: t.size, colour: t.colour, bold: t.bold } }) }
}
const stem = () => name.replace(/\.[^.]*$/, '').replace(/[^\p{L}\p{N}_-]+/gu, '-').slice(0, 60) || 'photo', END = { [TYPES.jpeg]: '.jpg', [TYPES.png]: '.png', [TYPES.webp]: '.webp' }
const show = blob => { const u = URL.createObjectURL(blob); urls.push(u); return u }, give = (blob, as) => { const a = h('a', { href: URL.createObjectURL(blob), download: as }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 30000); $('told').textContent = say('saved', as) }
let clock; const soon = (ms = 350) => { clearTimeout(clock); round++; out = null; for (const b of ['send', 'save']) $(b).disabled = true; $('result').textContent = say('working'); clock = setTimeout(work, ms) }
async function work() {
    const mine = round, old = urls; urls = []; $('told').textContent = ''
    try {
        const files = job === 'shop' ? await shop(mine) : await one(mine); if (mine !== round || !files) return; out = files; for (const b of ['send', 'save']) $(b).disabled = false; $('save').textContent = say(files.length > 1 ? 'all3' : 'save')
    } catch (e) { if (mine !== round) return; $('new').replaceChildren(); $('result').textContent = T[{ most: 'most2', 'not-smaller': 'most2' }[e.code]] ?? say('wrong') } finally { for (const u of old) URL.revokeObjectURL(u) }
}
async function one(mine) {
    const made = await (edit.most ? smallerThan(edit.most) : make(pic, told(), { type: edit.type })); if (mine !== round) return null
    $('new').replaceChildren(h('img', { src: show(made.blob), alt: '' })); $('result').textContent = say('now', num(made.width), num(made.height), weigh(made.blob.size), num(pic.width), num(pic.height), weigh(pic.bytes)); return [{ name: stem() + '-new' + END[edit.type], blob: made.blob }]
}
/** At most so many bytes. The engine never makes a file larger than the one that was opened, so a goal above that is no goal. */
async function smallerThan(most) { const first = await make(pic, told(), { type: edit.type }); return first.blob.size <= most ? first : smaller(pic, told(), { most, type: edit.type }) }
async function shop(mine) {
    const c = edit.crop, [cw, ch] = edit.turn % 2 ? [c.height, c.width] : [c.width, c.height], by = Math.min(1, 2400 / Math.max(cw, ch)), made = await make(pic, told({ width: Math.max(1, Math.floor(cw * by)), height: Math.max(1, Math.floor(ch * by)) }), { type: TYPES.png }); if (mine !== round) return null
    const bitmap = await createImageBitmap(made.blob), base = h('canvas', {}); base.width = made.width; base.height = made.height; const g = base.getContext('2d', { willReadFrequently: true }); g.drawImage(bitmap, 0, 0); bitmap.close(); let box = { x: 0, y: 0, width: base.width, height: base.height }, no = null
    if (edit.white) { const image = g.getImageData(0, 0, base.width, base.height), got = clear(image, edit.strength, edit.gaps); if (got.no) no = got.no; else { box = got.box; for (let p = 0; p < got.alpha.length; p++) image.data[p * 4 + 3] = Math.min(image.data[p * 4 + 3], got.alpha[p]); g.putImageData(image, 0, 0) } }
    const files = [], boxes = []; for (const s of SIZES) { const k = place(base, box, edit.white && !no ? s : { ...s, fill: 1 }), blob = await new Promise(ok => k.toBlob(ok, TYPES.jpeg, .9)), file = { name: `${stem()}-${s.id}-${k.width}x${k.height}.jpg`, blob }; if (mine !== round) return null; files.push(file); boxes.push(h('figure', {}, h('img', { src: show(blob), alt: '' }), h('figcaption', {}, h('strong', {}, say('size-' + s.id)), h('br'), `${num(k.width)} × ${num(k.height)}, ${weigh(blob.size)}`, k.width < s.width ? h('div', { class: 'low' }, say('fewer', num(s.width), num(s.height))) : null, h('br'), h('button', { type: 'button', 'aria-label': `${say('save')}: ${say('size-' + s.id)}`, onclick: () => give(blob, file.name) }, say('save'))))) }
    $('new').replaceChildren(...boxes); $('result').textContent = no ? say(no) : `${say('ready')}${edit.white ? ' ' + say('look') : ''}`; return files
}
$('save').addEventListener('click', async () => { if (!out) return; if (out.length === 1) return give(out[0].blob, out[0].name); const files = []; for (const f of out) files.push({ name: f.name, bytes: new Uint8Array(await f.blob.arrayBuffer()) }); give(zip(files), `${stem()}-three.zip`) })
$('send').addEventListener('click', () => { $('told').textContent = say('sendsays') })

// ---------------------------------------------------------------- opening
async function take(file) {
    if (!file) return; const mine = ++round; clearTimeout(clock); $('says').textContent = say('opening')
    try {
        let p; try { p = await open(file) } catch (e) { if (e.code !== 'ask') throw e; if (!confirm(say('askbig'))) { $('says').textContent = ''; return } p = await open(file, undefined, true) }
        if (mine !== round) return p.close(); if (p.moves) { p.close(); throw { code: 'moves' } } pic?.close(); pic = p; name = file.name || 'photo.png'; past = []; chosen = 0; edit = fresh(); $('undo').disabled = true; $('begin').hidden = true; $('work').hidden = false; $('name').textContent = name; $('says').textContent = ''; if (!JOBS.includes(job)) job = 'crop'; panel(); draw(); soon(0); $('name').focus()
    } catch (e) { if (mine !== round) return; $('says').textContent = T[{ kind: 'kind2' }[e.code] ?? e.code] ?? say('wrong') }
}
$('choose').addEventListener('click', () => $('file').click()); $('another').addEventListener('click', () => { clearTimeout(clock); round++; pic?.close(); pic = null; out = null; for (const u of urls) URL.revokeObjectURL(u); urls = []; $('new').replaceChildren(); $('work').hidden = true; $('begin').hidden = false; $('choose').focus() })
$('file').addEventListener('change', e => { const f = e.target.files[0]; e.target.value = ''; take(f) })
for (const ev of ['dragover', 'drop']) addEventListener(ev, e => { if (!e.dataTransfer?.types.includes('Files')) return; e.preventDefault(); if (ev === 'drop') take(e.dataTransfer.files[0]) })
addEventListener('paste', e => { const f = e.clipboardData?.files?.[0]; if (f) { e.preventDefault(); take(f) } })
for (const b of document.querySelectorAll('[data-example]')) b.addEventListener('click', async () => { const mug = b.dataset.example === 'mug', r = await fetch(new URL(b.dataset.example + '.jpg', import.meta.url)).catch(() => null); if (!r?.ok) { $('says').textContent = say('wrong'); return } job = mug ? 'shop' : 'cover'; take(new File([await r.blob()], `${b.dataset.example}.jpg`, { type: 'image/jpeg' })) })
