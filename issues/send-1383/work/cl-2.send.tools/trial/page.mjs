/* page.mjs: the page to write on. It asks only its own address, for its letters and its examples. It keeps nothing. The examples are .txt, as a script of this
 * repository writes its navigation into each .md. */
import { marked } from './vendor/marked.esm.js'
import { makePdf, textOf, chapters } from './make-pdf.mjs'
import { withSigns } from './plain-text.mjs'
import { webPage } from './web-page.mjs'

const PT = { keepText: 'Podes guardar o texto em Mais → Guardar como Markdown. As imagens ficam de fora.', trial: 'Um ensaio, ainda não publicado. Tudo acontece neste navegador, e nada é enviado nem guardado.', h1: 'Escreve aqui e recebe um bom PDF', words: 'O teu texto', how: 'Basta um texto simples. Com alguns sinais, és tu que dizes: como', plain: 'O teu texto não tem sinais, por isso esta página encontrou sozinha os títulos, as listas e as tabelas. Há alguma coisa errada?', signsin: 'Escrever os sinais no meu texto', signsoff: 'Só parágrafos, por favor', contents: 'Um índice', open: 'Abrir um ficheiro', picture: 'Pôr uma imagem', try: 'Ou vê um exemplo:', report: 'um relatório', letter: 'uma carta', see: 'É assim que fica', look: 'O aspeto', colour: 'Cor', logo: 'O teu logótipo', nologo: 'Sem o logótipo', size: 'Papel', language: 'O texto está em', pdf: 'Guardar o PDF', send: 'Enviar a alguém', more: 'Mais', html: 'Guardar como página web', md: 'Guardar como Markdown', all: 'Ver as {} páginas', less: 'Ver só a primeira', above: 'Quem escreve, o lugar e a data vão por cima do título.',
    title: 'Markdown entra, um bom PDF sai: um ensaio', Letter: 'Carta', Report: 'Relatório', Article: 'Artigo', page: 'Página {} de {}', pages: '{} páginas', one: '1 página', making: 'A fazer o PDF', wrong: 'Isto não deu: {}', empty: 'Escreve alguma coisa, ou abre um ficheiro.', saved: 'Guardado: {}', lost: 'Estes sinais não existem nas nossas letras, e saem como ?: {}', noalt: 'Esta imagem ainda não diz o que mostra: {}. Escreve-o entre os parênteses retos, para quem não a vê.', missing: 'Esta imagem não está aqui: {}. Usa "Pôr uma imagem". Nada é ido buscar a outro sítio.', replace: 'Isto substitui o que escreveste. Continuar?', say: 'Diz aqui o que a imagem mostra', notimage: 'Este ficheiro não é uma imagem que este navegador saiba ler.', large: 'Este ficheiro é demasiado grande para um texto: mais de 2 MB.', notitle: 'O texto não tem título. Começa a primeira linha com # para o PDF ter um nome.',
    sendsays: 'No Send verdadeiro, este PDF iria agora para a caixa da página inicial, e tu escolhes quem o pode abrir. Este ensaio acaba aqui: nada foi enviado.', done: 'feito', open2: 'por fazer', Picture: 'Imagem', Logo: 'Logótipo', file: 'documento', signs: '# Um título\n## Um título mais pequeno\n\n**forte**, *inclinado*\n\n- um ponto\n- outro ponto\n\n1. primeiro\n2. segundo\n\n> uma citação\n\n[palavras](https://example.org)\n\n| Planta | Quilos |\n|---|--:|\n| Feijão | 31,5 |' }
const EN = { keepText: 'You can still save the text under More → Save as Markdown. Pictures are separate.', title: 'Markdown in, a good PDF out: a trial', all: 'See all {} pages', less: 'See only the first', above: 'Who writes, the place and the date go above the title.', Letter: 'Letter', Report: 'Report', Article: 'Article', page: 'Page {} of {}', pages: '{} pages', one: '1 page', making: 'Making the PDF', wrong: 'That did not work: {}', empty: 'Write something, or open a file.', saved: 'Saved: {}', lost: 'Our letters do not have these signs, and they come out as ?: {}', noalt: 'This picture does not say what it shows yet: {}. Write it between the square brackets, for somebody who cannot see it.', missing: 'This picture is not here: {}. Use "Put in a picture". Nothing is fetched from elsewhere.', replace: 'This takes the place of what you wrote. Go on?', say: 'Say here what the picture shows', notimage: 'This file is not a picture that this browser can read.', large: 'This file is too large for a text: more than 2 MB.', notitle: 'The text has no title. Begin the first line with # and the PDF has a name.',
    sendsays: 'On the real Send, this PDF would now go to the box on the home page, and you choose who can open it. This trial ends here: nothing was sent.', done: 'done', open2: 'not done', Picture: 'Picture', Logo: 'Logo', file: 'document', signs: '# A title\n## A smaller title\n\n**strong**, *slanted*\n\n- a point\n- another point\n\n1. first\n2. second\n\n> words of somebody else\n\n[words](https://example.org)\n\n| Plant | Kilos |\n|---|--:|\n| Beans | 31.5 |' }
const $ = id => document.getElementById(id), isPt = new URLSearchParams(location.search).get('lang') === 'pt', T = isPt ? PT : EN, say = (k, ...x) => T[k].replace(/\{\}/g, () => x.shift())
if (isPt) { document.documentElement.lang = 'pt-PT'; for (const e of document.querySelectorAll('[data-t]')) e.textContent = PT[e.dataset.t]; Object.assign($('other'), { href: '?lang=en', textContent: 'English', lang: 'en-GB', hreflang: 'en-GB' }); $('language').value = 'pt-PT' }
document.title = say('title'); if (isPt) $('pages').setAttribute('aria-label', 'Páginas'); $('signs').textContent = say('signs')
for (const [value, name] of [['report', 'Report'], ['letter', 'Letter'], ['article', 'Article']]) { const l = document.createElement('label'), i = Object.assign(document.createElement('input'), { type: 'radio', name: 'look', value, checked: value === 'report' }); l.append(Object.assign(document.createElement('canvas'), { width: 1, height: 1, ariaHidden: 'true' }), i, say(name)); $('looks').append(l) }

const files = new Map(), fontFile = name => { if (!files.has(name)) files.set(name, fetch(new URL('fonts/' + name, import.meta.url)).then(async r => { if (!r.ok) throw new Error(name); return new Uint8Array(await r.arrayBuffer()) }).catch(e => { files.delete(name); throw e })); return files.get(name) }
const faces = new Map(), pictures = new Map(); let logo = null, made = null, turn = 0, written = '', plainly = false

/** A picture is drawn anew before it goes in, so what a camera wrote into it (the place, the time) does not come along. */
async function readPicture(file) {
    const bitmap = await createImageBitmap(file), most = 2000, k = Math.min(1, most / Math.max(bitmap.width, bitmap.height)), c = Object.assign(document.createElement('canvas'), { width: Math.max(1, Math.round(bitmap.width * k)), height: Math.max(1, Math.round(bitmap.height * k)) }), g = c.getContext('2d'); g.drawImage(bitmap, 0, 0, c.width, c.height); bitmap.close()
    const type = file.type === 'image/jpeg' ? 'image/jpeg' : 'image/png', blob = await new Promise(ok => c.toBlob(ok, type, .9)); return { bytes: new Uint8Array(await blob.arrayBuffer()), width: c.width, height: c.height, type, drawn: c }
}
/** A text without signs gets them here, unless somebody wants only its paragraphs. */
const found = () => plainly ? null : withSigns($('words').value)
const options = () => ({ tokens: marked.lexer(found() ?? $('words').value), contents: $('contents').checked ? { 'pt-PT': 'Índice', 'es-ES': 'Índice', 'fr-FR': 'Sommaire', 'de-DE': 'Inhalt', 'it-IT': 'Indice' }[$('language').value] ?? 'Contents' : null, lang: $('language').value, look: document.querySelector('[name=look]:checked').value, colour: $('colour').value, size: $('size').value, logo, picture: href => pictures.get(decode(href)) ?? null, words: { picture: say('Picture'), done: say('done'), open: say('open2') } })
const decode = s => { try { return decodeURIComponent(s) } catch { return s } }

/** The words can be kept without a PDF. What the page said about them stays until somebody changes them. By cg-2.send.conductor, after a note of cg-2.send.design-review. */
let savedWords = null
function refreshTextAction(text) {
    $('md').disabled = !text.trim()
    if (text !== savedWords) {
        savedWords = null
        $('said').textContent = ''
    }
}
async function make() {
    const mine = ++turn, text = $('words').value; refreshTextAction(text); if (!text.trim()) { made = null; $('pages').replaceChildren(); $('all').hidden = $('plain').hidden = true; $('notes').replaceChildren(); $('told').textContent = say('empty'); for (const b of ['pdf', 'send', 'html', 'md']) $(b).disabled = true; return }
    try {
        const o = options(), got = await makePdf({ ...o, fontFile }); if (mine !== turn) return; made = { ...got, options: o, source: text }
        await show(got, mine); if (mine !== turn) return; for (const b of ['pdf', 'send', 'html', 'md']) $(b).disabled = false
        $('plain').hidden = !o.tokens.some(t => ['heading', 'list', 'table'].includes(t.type)) || found() === null; $('contents-l').hidden = o.look === 'letter' || chapters(o.tokens).length < 2; $('told').textContent = got.pages.length === 1 ? say('one') : say('pages', got.pages.length); tell(o, got); little(o, mine)
    } catch (e) { if (mine !== turn) return; made = null; for (const b of ['pdf', 'send', 'html']) $(b).disabled = true; $('told').textContent = say('wrong', e.message) + ' ' + say('keepText') }
}
function tell(o, got) {
    const notes = [], walk = ts => { for (const t of ts ?? []) { if (t.type === 'image') { if (!o.picture(t.href)) notes.push(say('missing', t.href.slice(0, 80))); else if (!t.text.trim() || t.text === say('say')) notes.push(say('noalt', t.href)) } walk(t.tokens); walk(t.items); for (const c of [...t.header ?? [], ...(t.rows ?? []).flat()]) walk(c.tokens) } }; walk(o.tokens)
    if (got.lost.length) notes.push(say('lost', got.lost.slice(0, 20).join(' '))); if (!o.tokens.some(t => t.type === 'heading')) notes.push(say('notitle'))
    if (o.look === 'letter' && o.tokens.find(t => t.type !== 'space')?.type === 'heading') notes.push(say('above'))
    $('notes').replaceChildren(...[...new Set(notes)].map(n => Object.assign(document.createElement('li'), { textContent: n })))
}
const fileOf = font => { const [f, style, set] = font.split('/'); return f === 'signs' ? `page-signs-${style}.ttf` : `page-${f}-${set}-${({ '': '400-normal', b: '700-normal', i: '400-italic', bi: '700-italic' })[style]}.ttf` }
/** The pages on the screen: what the maker of the PDF wrote down, drawn again with the same letters. */
async function load(pages) {
    for (const font of new Set(pages.flatMap(p => p.ops.filter(o => o[0] === 'text').map(o => o[1])))) if (!faces.has(font)) { const family = 'p' + faces.size, face = new FontFace(family, await fontFile(fileOf(font))); faces.set(font, family); document.fonts.add(await face.load()) }
}
async function show(got, mine) {
    await load(got.pages); if (mine !== turn) return; const wide = Math.min(736, $('pages').clientWidth - 24 || 320), box = $('pages'), top = box.scrollTop
    got.pages.forEach((page, n) => {
        let c = box.children[n]; if (!c) box.append(c = document.createElement('canvas')); const k = wide * Math.min(2, devicePixelRatio || 1) / page.width; paint(c, page, k); c.setAttribute('role', 'img'); c.setAttribute('aria-label', say('page', n + 1, got.pages.length))
    }); while (box.children.length > got.pages.length) box.lastChild.remove(); box.scrollTop = top; if (got.pages.length < 2) box.classList.remove('all'); folded()
}
function paint(c, page, k) {
        c.width = Math.round(page.width * k); c.height = Math.round(page.height * k); const g = c.getContext('2d'); g.scale(k, k); g.fillStyle = '#fff'; g.fillRect(0, 0, page.width, page.height)
        for (const [what, ...a] of page.ops) {
            if (what === 'text') { const [font, size, colour, text, x, y] = a; g.font = `${size}px ${faces.get(font)}`; g.fillStyle = colour; g.fillText(text, x, y) }
            else if (what === 'box') { const [x, y, w, h, colour, round] = a; g.fillStyle = colour; g.beginPath(); g.roundRect(x, y, w, h, round); g.fill() }
            else if (what === 'line') { const [points, width, colour, closed] = a; g.beginPath(); points.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); if (closed) g.closePath(); g.lineWidth = width; g.strokeStyle = colour; g.stroke() }
            else if (what === 'picture') { const [p, x, y, w, h] = a; g.drawImage(p.drawn, x, y, w, h) }
        }
}
/** On a phone only the first page stands there, until somebody wants all. */
const folded = () => { const n = $('pages').children.length, all = $('pages').classList.contains('all'); $('all').hidden = n < 2; $('all').textContent = all ? say('less') : say('all', n); $('all').setAttribute('aria-expanded', String(all)) }
$('all').addEventListener('click', () => { $('pages').classList.toggle('all'); folded() })
/** The three looks, each as a small page of this very text: its beginning is enough. */
async function little(o, mine) {
    for (const l of $('looks').querySelectorAll('label')) try { const look = l.querySelector('input').value, { pages } = await makePdf({ ...o, tokens: o.tokens.slice(0, 14), look, fontFile }); if (mine !== turn) return; await load(pages.slice(0, 1)); if (mine !== turn) return; paint(l.querySelector('canvas'), pages[0], 168 / pages[0].width) } catch { return }
}
const dressed = () => { document.querySelector('.colour').hidden = document.querySelector('[name=look]:checked').value === 'letter' }          // a letter has no colour but the one in its logo
$('looks').addEventListener('input', dressed)
let wait = 0; const soon = (ms = 250) => { refreshTextAction($('words').value); clearTimeout(wait); wait = setTimeout(make, ms) }
$('words').addEventListener('input', () => soon()); for (const id of ['colour', 'size', 'language', 'looks', 'contents']) $(id).addEventListener('input', () => soon(60)); addEventListener('resize', () => soon())
addEventListener('beforeunload', e => { if ($('words').value !== written) e.preventDefault() })

const file = (title, end) => (title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || say('file')) + end, name = end => file(textOf(made?.options.tokens.find(t => t.type === 'heading')?.tokens), end)
/** The name for the words alone. When the page has not caught up, it comes from the first heading in them, never from an older one. */
const nameOf = text => made?.source === text ? name('.md') : file(/^#{1,6}[ \t]+(.+)$/m.exec(text)?.[1] ?? '', '.md')
const give = (data, type, end) => { const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([data], { type })), download: end === '.md' ? nameOf(data) : name(end) }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 30000); $('said').textContent = say('saved', a.download) }
/** What is saved is what stands there now, also when somebody presses before the page has caught up. */
const now = f => async () => { savedWords = null; clearTimeout(wait); await make(); if (made) f() }
$('pdf').addEventListener('click', now(() => give(made.bytes, 'application/pdf', '.pdf')))
$('md').addEventListener('click', () => {
    const text = $('words').value
    if (!text.trim()) return
    give(text, 'text/markdown', '.md')
    savedWords = written = text
})
$('html').addEventListener('click', now(() => give(webPage({ ...made.options, title: made.title }), 'text/html', '.html')))
$('send').addEventListener('click', now(() => { $('said').textContent = say('sendsays') }))

$('signs-in').addEventListener('click', () => { const t = found(); if (t !== null) { $('words').value = t; plainly = true; $('words').focus(); $('words').setSelectionRange(0, 0); soon(0) } })
$('signs-off').addEventListener('click', () => { plainly = true; $('words').focus(); soon(0) }); $('words').addEventListener('input', () => { if (!$('words').value.trim()) plainly = false })          // a new text begins anew
const may = () => !$('words').value.trim() || $('words').value === written || confirm(say('replace'))
const putText = text => { plainly = false; $('words').value = written = text.replace(/\r\n?/g, '\n'); $('words').scrollTop = 0; $('says').textContent = ''; return make() }
$('open').addEventListener('click', () => $('file').click()); $('picture').addEventListener('click', () => $('picture-file').click()); $('logo').addEventListener('click', () => $('logo-file').click())
/** An example or a file that arrives late never takes the place of what somebody wrote or chose meanwhile. By cg-2.send.conductor. */
let documentTurn = 0
$('words').addEventListener('input', () => { documentTurn++ })
async function loadDocument(load, initial = false) {
    const mine = ++documentTurn, before = $('words').value
    const current = () => mine === documentTurn && $('words').value === before
    try {
        const { text, which, plan } = await load()
        if (!current()) return
        if (plan && !pictures.has('plan.png')) pictures.set('plan.png', plan)
        if (which) { document.querySelector(`[name=look][value=${which}]`).checked = true; dressed() }
        await putText(text)
    } catch (e) {
        if (!current()) return
        if (initial) return make()
        $('says').textContent = say('wrong', e.message)
    }
}
const openText = async f => {
    if (f.size > 2e6) { documentTurn++; $('says').textContent = say('large'); return }
    if (may()) await loadDocument(async () => ({ text: await f.text() }))
}
const putPicture = async f => {
    try { const p = await readPicture(f); let id = f.name.replace(/[^\p{L}\p{N}._-]+/gu, '-') || 'picture.png'; while (pictures.has(id)) id = id.replace(/(\.\w+)?$/, '-2$1'); pictures.set(id, p); const w = $('words'), at = w.selectionEnd, before = w.value.slice(0, at), lead = before && !before.endsWith('\n\n') ? before.endsWith('\n') ? '\n' : '\n\n' : ''; w.setRangeText(`${lead}![${say('say')}](${id})\n\n`, at, at, 'end'); const from = at + lead.length + 2; w.focus(); w.setSelectionRange(from, from + say('say').length); $('says').textContent = ''; soon(0) } catch { $('says').textContent = say('notimage') }
}
$('file').addEventListener('change', e => { const f = e.target.files[0]; e.target.value = ''; if (f) openText(f) })
$('picture-file').addEventListener('change', e => { const f = e.target.files[0]; e.target.value = ''; if (f) putPicture(f) })
$('logo-file').addEventListener('change', async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { logo = { ...await readPicture(f), alt: say('Logo') }; $('logo-off').hidden = false; $('says').textContent = ''; soon(0) } catch { $('says').textContent = say('notimage') } })
$('logo-off').addEventListener('click', () => { logo = null; $('logo-off').hidden = true; $('logo').focus(); soon(0) })
for (const ev of ['dragover', 'drop']) $('words').addEventListener(ev, e => { const f = e.dataTransfer?.files?.[0]; if (ev === 'dragover') { if (e.dataTransfer?.types.includes('Files')) e.preventDefault() } else if (f) { e.preventDefault(); f.type.startsWith('image/') ? putPicture(f) : openText(f) } })
for (const b of document.querySelectorAll('[data-example]')) b.addEventListener('click', () => { if (may()) return example(b.dataset.example) })
function example(which, initial = false) {
    return loadDocument(async () => {
        const r = await fetch(new URL(`${which}-${isPt ? 'pt' : 'en'}.txt`, import.meta.url))
        if (!r.ok) throw new Error(r.status)
        const text = await r.text()
        const plan = which === 'report' && !pictures.has('plan.png') ? await readPicture(await (await fetch(new URL('plan.png', import.meta.url))).blob()) : null
        return { text, which, plan }
    }, initial)
}
if ($('words').value) make()
else example('report', true)
