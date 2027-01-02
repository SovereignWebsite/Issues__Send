/* page.js: two people who write to each other (Issues__Send #1508), a drawing to click. A contact is a conversation. The keys are real and really tried; nothing leaves the page.
 * In this drawing a picture that is dragged or copied carries a number that only this page knows. On Send the picture itself carries the key or the message. */
import { WORDS } from './words.js'
import { WAYS, SAY } from './ways.js'
import { makePair, lock, open } from './keys.js'
import { padlock, contactCard, letterbox, envelope, face as round, tile, TONES, KINDS } from './art.js'

const ask = new URLSearchParams(location.search), lang = ask.get('lang') === 'pt' || (!ask.get('lang') && /^pt/i.test(navigator.language)) ? 'pt' : 'en', W = WORDS[lang]
let way = Object.hasOwn(WAYS, ask.get('words') ?? '') ? ask.get('words') : 'mix'
const t = (k, n) => (SAY[lang][way][k] ?? k.split('.').reduce((o, x) => o[x], W)).replaceAll('{n}', n ?? '').replaceAll('{a}', () => SAY[lang][way].anew), PIC = { card: contactCard, letterbox, padlock }
const el = (tag, props = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(props)) if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'svg') e.innerHTML = v; else if (v !== false && v != null) e.setAttribute(k, v === true ? '' : v); e.append(...kids.flat(Infinity).filter(x => x != null && x !== false)); return e }          // svg comes from art.js only
document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en'; document.title = t('title')
const $ = id => document.getElementById(id); $('h').textContent = t('title'); $('note').textContent = t('note'); $('again').textContent = t('again'); $('other').textContent = t('other'); const there = () => { $('other').href = `?lang=${lang === 'pt' ? 'en' : 'pt'}&words=${way}` }; there(); $('other').lang = lang === 'pt' ? 'en' : 'pt-PT'
$('tasks').querySelector('summary').textContent = t('tasks'); $('side').setAttribute('aria-label', t('tasks')); $('tasks').open = innerWidth > 1100 && innerHeight > 820
$('wayl').querySelector('span').textContent = t('words'); $('way').setAttribute('aria-label', t('words')); $('way').append(...Object.keys(WAYS).map(k => el('option', { value: k, selected: k === way }, SAY[lang][k].name))); $('way').addEventListener('change', e => { way = e.target.value; there(); ALL.forEach(draw) })
$('again').addEventListener('click', () => location.reload())

const PICS = new Map(); let count = 0, copied = null, now = 'ana'
const pic = p => { const id = `send-drawing-${++count}`; PICS.set(id, p); return id }
const clock = () => new Date().toLocaleTimeString(lang === 'pt' ? 'pt-PT' : 'en-GB', { hour: '2-digit', minute: '2-digit' })
const persona = (id, name, colour, kind) => ({ id, name, colour, kind, pair: null, people: [], did: [], at: null, view: 'key', notice: null, look: false, loose: [], pressed: null })
const ALL = [persona('ana', 'Ana', 'teal', 'creature'), persona('ben', 'Ben', 'amber', 'creature')], rest = me => ALL.find(p => p !== me)
const shows = p => ({ hash: p.pair.hash, colour: p.colour, kind: p.kind })
const note = (me, what, n) => { me.did.unshift({ at: clock(), what, n }); me.did.length = Math.min(me.did.length, 6) }

/* What came in: a key or a message, from a drop or a paste. It is taken wherever one is. */
function contact(me, from, came) {
  let c = me.people.find(c => c.id === from.id); if (c) return c
  c = { id: from.id, name: from.name, number: safety(me.pair.hash, from.pair.hash), card: { ...shows(from) }, publicKey: from.pair.publicKey, talk: [{ kind: 'key', came }], text: '', files: me.loose.splice(0) }; me.people.unshift(c); return c          // the look of the key as it was given: it stays what one got
}
/** One number from both keys, so both see the same. How long it has to be is for security to say. */
const safety = (a, b) => { const [x, y] = [a, b].sort((p, q) => { const i = p.findIndex((v, i) => v !== q[i]); return p[i] - q[i] }); return Array.from({ length: 6 }, (_, i) => String(((x[i * 2] << 16 | x[i * 2 + 1] << 8 | y[i * 2]) * 256 + y[i * 2 + 1]) % 100000).padStart(5, '0')).join(' ') }
const sure = c => el('details', { class: 'sure', open: c.sure, ontoggle: e => { c.sure = e.target.open } }, el('summary', {}, t('sure', c.name)), el('p', {}, t('sureP', c.name)), el('p', {}, t('number'), ': ', el('b', {}, c.number)))
async function take(me, id) {
  const p = PICS.get(id); me.notice = null; if (!p || !me.pair) return
  if (p.kind === 'key') {
    if (p.from === me) return tell(me, t('self')); const had = me.people.some(c => c.id === p.from.id), c = contact(me, p.from, 'key'); if (!had) note(me, 'gotKey', c.name); go(me, c); return
  }
  const text = await open(p.box, me.pair.privateKey); if (text === null) return tell(me, p.from === me ? t('mineMsg', p.to) : t('notYours'))
  const c = contact(me, p.from, 'message'); if (c.talk.some(m => m.id === id)) { go(me, c); return tell(me, t('have')) }
  c.talk.push({ kind: 'theirs', id, ...JSON.parse(text), at: clock() }); note(me, 'opened', c.name); go(me, c)
}
const go = (me, c) => { me.at = c; me.view = 'talk'; me.notice = null; c.files.push(...me.loose.splice(0)); draw(me); me.el.querySelector('textarea').focus({ preventScroll: true }) }
const tell = (me, text) => { me.notice = text; draw(me) }
const FILES = new Map()
function files(me, list) {
  const some = [...list].filter(f => f.size <= 20e6).map(f => { const key = 'f' + ++count; FILES.set(key, { url: /^image\/(png|jpeg|webp|gif)$/.test(f.type) ? URL.createObjectURL(f) : null }); return { key, name: f.name } })
  if (some.length < list.length) tell(me, t('nofile')); if (!some.length) return
  if (me.view === 'talk') { me.at.files.push(...some); draw(me); me.el.querySelector('textarea').focus() } else { me.loose.push(...some); me.view = me.people.length ? 'list' : 'key'; tell(me, t('whoFor')) }
}
async function copy(me, id, says) { copied = id; me.pressed = says; try { await navigator.clipboard.writeText(id) } catch { /* the page remembers it */ } }
async function send(me) {
  const c = me.at, text = c.text.trim(); if (!text && !c.files.length) return me.el.querySelector('textarea').focus()
  const what = { text, files: c.files.splice(0) }; c.text = ''; const box = await lock(JSON.stringify(what), c.publicKey), id = pic({ kind: 'message', from: me, to: c.name, box })
  c.talk.push({ kind: 'mine', id, ...what, at: clock() }); note(me, 'wrote', c.name); copy(me, id, id); draw(me); me.el.querySelector('textarea').focus({ preventScroll: true })
}

/* The pictures */
const dragged = (id, name) => ({ draggable: 'true', 'data-pic': id, role: 'img', 'aria-label': name, ondragstart: e => { e.dataTransfer.setData('text/plain', id); e.dataTransfer.effectAllowed = 'copy' } })
const card = (look, name, more = {}) => el('div', { class: 'card', 'data-colour': look.colour, ...more }, el('span', { svg: PIC[WAYS[way].pic](look), style: 'display:contents' }), el('b', { translate: 'no' }, name))
const face = look => el('span', { class: 'face', 'data-colour': look.colour, svg: round(look) })
const attached = f => { const url = FILES.get(f.key)?.url; return [el('span', { class: 'file' }, f.name), url && el('img', { src: url, alt: '', onload: e => { const s = e.target.closest('.talk'); if (s && !s.querySelector('.keep:last-child')) s.scrollTop = s.scrollHeight } })] }

function keyView(me) {
  me.card ??= pic({ kind: 'key', from: me }); const n = rest(me).name, b = el('button', { type: 'button', class: 'main', onclick: () => { copy(me, me.card, 'key'); note(me, 'gaveKey'); draw(me); me.el.querySelector('.give .main').focus({ preventScroll: true }) } }, me.pressed === 'key' ? t('copied') : t('copy'))
  return el('div', { class: 'give' }, el('h2', {}, t('keyT')), el('p', {}, t('keyP')), card(shows(me), me.name, dragged(me.card, t('keyOf', me.name))), el('div', { class: 'row' }, b), el('p', { class: 'soft wide' }, t('drag', n)),
    el('button', { type: 'button', class: 'quiet', 'aria-expanded': String(me.look), onclick: () => { me.look = !me.look; draw(me) } }, t('look')),
    me.look && el('div', { class: 'look' }, el('fieldset', {}, el('legend', {}, t('colour')), TONES.map(c => el('button', { type: 'button', class: 'dot', 'data-colour': c, 'aria-label': t('colours.' + c), 'aria-pressed': String(c === me.colour), onclick: () => { me.colour = c; draw(me); me.el.querySelector(`.dot[data-colour=${c}]`).focus() } }))), el('fieldset', {}, el('legend', {}, t('figure')), KINDS.map(s => el('button', { type: 'button', class: 'fig', 'data-fig': s, 'aria-label': t('figures.' + s), 'aria-pressed': String(s === me.kind), svg: tile({ ...shows(me), kind: s }), onclick: () => { me.kind = s; draw(me); me.el.querySelector(`[data-fig=${s}]`).focus() } })))),
    el('div', { class: 'got' }, el('div', { class: 'row' }, el('p', {}, el('b', {}, t('gotT')), el('br'), t('gotP')), el('button', { type: 'button', onclick: () => paste(me) }, t('paste')))),
    el('div', { class: 'folds' }, el('details', { class: 'tech' }, el('summary', {}, t('lost')), el('p', {}, t('lostP'))), SAY[lang][way].tech && el('details', { class: 'tech' }, el('summary', {}, t('tech')), el('p', {}, t('techP')))))
}
const paste = me => copied ? take(me, copied) : tell(me, t('empty'))

function talkView(me) {
  const c = me.at, last = c.talk.at(-1)
  const line = m => m.kind === 'key' ? el('li', { class: 'keyline' }, card(c.card, c.name), el('div', {}, el('p', {}, m.came === 'key' ? t('added', c.name) : t('cameWith', c.name)), sure(c), c.talk.length < 3 && undo()))
    : el('li', { class: m.kind }, el('div', { class: 'say' }, m.text, m.files.map(attached)), m.kind === 'mine' && el('div', { class: m === last ? 'env' : 'env was' }, el('div', { class: 'pic', ...dragged(m.id, t('forN', c.name)), svg: envelope(c.card) }), el('div', {}, el('p', {}, t('carry', c.name)), m === last && el('button', { type: 'button', 'data-copy': m.id, onclick: () => { copy(me, m.id, m.id); note(me, 'copied', c.name); draw(me); me.el.querySelector('[data-copy]').focus({ preventScroll: true }) } }, me.pressed === m.id ? t('carried', c.name) : t('copyAgain')))))
  const box = el('textarea', { id: me.id + '-box', rows: 1, maxlength: 400, placeholder: t('write', c.name), oninput: e => { c.text = e.target.value }, onkeydown: e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); send(me) } } }); box.value = c.text
  const fresh = c.talk.length === 1, undo = () => el('button', { type: 'button', class: 'quiet', onclick: () => { me.people = me.people.filter(x => x !== c); me.view = 'key'; note(me, 'undone', c.name); draw(me) } }, t('undo'))
  const pick = el('input', { type: 'file', multiple: true, hidden: true, onchange: e => files(me, e.target.files) })
  const head = el('div', { class: 'head' }, el('button', { type: 'button', class: 'quiet goback', onclick: () => { me.view = 'list'; draw(me) } }, '‹ ', t('back')), face(c.card), el('h2', { translate: 'no' }, c.name))
  const write = el('div', { class: 'box' }, c.files.length > 0 && el('div', { class: 'files' }, c.files.map(f => el('span', {}, f.name, el('button', { type: 'button', 'aria-label': `${t('remove')}: ${f.name}`, onclick: () => { c.files = c.files.filter(x => x !== f); draw(me) } }, '×')))), el('label', { for: me.id + '-box' }, t('write', c.name)), pick,
      el('div', { class: 'line' }, el('button', { type: 'button', class: 'plus', 'aria-label': t('attach'), title: t('attach'), onclick: () => pick.click() }, '+'), box, el('button', { type: 'button', class: 'main send', onclick: () => send(me) }, t('send'))))
  // somebody new, in the order of the article "Here is my key, write me something": who it was, write, your key, open
  if (fresh) return [head, el('div', { class: 'first' }, el('div', { class: 'keyline' }, card(c.card, c.name), el('div', {}, el('p', {}, t('isKey', c.name)), el('p', { class: 'soft' }, t('added', c.name)), sure(c), undo())), write, el('div', { class: 'mykey' }, face(shows(me)), el('p', {}, t('along', c.name))),
    el('div', { class: 'got' }, el('div', { class: 'row' }, el('p', {}, el('b', {}, t('answerT', c.name)), el('br'), t('answerP')), el('button', { type: 'button', onclick: () => paste(me) }, t('paste')))))]
  // once for each person, where there is something to lose: after the first message that one opened
  const firstOpened = c.talk.find(m => m.kind === 'theirs'); if (firstOpened && !me.copyAt) { me.copyAt = firstOpened.id; me.copy = 'ask' }
  const answer = how => () => { me.copy = how; draw(me); me.el.querySelector('textarea').focus({ preventScroll: true }) }
  const keep = m => m.id === me.copyAt && m.kind === 'theirs' && me.copy !== 'later' && el('li', { class: 'keep' }, el('p', {}, t(me.copy === 'kept' ? 'kept' : 'lostS')), me.copy === 'ask' && el('div', { class: 'row' }, el('button', { type: 'button', onclick: answer('kept') }, t('keep')), el('button', { type: 'button', class: 'quiet', onclick: answer('later') }, t('later'))))
  return [head, el('ol', { class: 'talk', tabindex: '0', 'aria-label': c.name }, c.talk.map(m => [line(m), keep(m)])), write]
}
const lastOf = c => { const m = c.talk.at(-1); return m.kind === 'key' ? t('canWrite', c.name) : m.text || m.files[0]?.name }

function draw(me) {
  const scroll = me.view
  const side = el('nav', { class: 'side', 'aria-label': `${t('people')}: ${me.name}` }, el('h2', {}, t('people')), !me.people.length && el('p', {}, t('nobody')), me.people.map(c => el('button', { type: 'button', class: 'who', 'aria-current': String(me.view === 'talk' && me.at === c), onclick: () => go(me, c) }, face(c.card), el('span', {}, el('b', { translate: 'no' }, c.name), el('small', {}, lastOf(c))))),
    el('button', { type: 'button', class: 'add', onclick: () => { me.view = 'key'; me.notice = null; me.pressed = null; draw(me) } }, t('add')), el('details', { class: 'lately', open: me.did.length < 3 || me.long, ontoggle: e => { me.long = e.target.open } }, el('summary', {}, t('lately')), el('ul', {}, me.did.map(d => el('li', {}, el('time', {}, d.at), ' ', t('did.' + d.what, d.n))))))
  me.el.setAttribute('data-colour', me.colour)
  me.el.replaceChildren(el('div', { class: 'top' }, me.pair && face(shows(me)), el('b', { translate: 'no' }, me.name), me.pair && (me.view !== 'key' ? el('button', { type: 'button', onclick: () => { me.view = 'key'; me.notice = null; me.pressed = null; draw(me) } }, t('yours')) : me.people.length > 0 && el('button', { type: 'button', class: 'tolist', onclick: () => { me.view = 'list'; draw(me) } }, t('people')))),
    me.pair ? el('div', { class: 'in' + (me.view === 'talk' ? ' talking' : me.view === 'list' ? ' listing' : '') }, side, el('div', { class: 'pane' }, me.view === 'talk' ? talkView(me) : keyView(me))) : el('div', { class: 'give' }, el('p', { role: 'status' }, t('making'))),
    me.notice ? el('div', { class: 'notice', role: 'status' }, el('p', {}, me.notice), el('button', { type: 'button', onclick: () => { me.notice = null; draw(me) } }, t('close'))) : '', el('div', { class: 'over' }, t('dropHere')))
  const s = scroll === 'talk' && me.el.querySelector('.talk'); if (s) { s.scrollTop = s.scrollHeight; const k = s.querySelector('.keep:last-child'); if (k) s.scrollTop = Math.min(s.scrollTop, k.previousElementSibling.getBoundingClientRect().top - s.getBoundingClientRect().top + s.scrollTop - 8) }          // the message that one just opened stays in sight
  const on = new Set([7, 8, 11, 12, 21]); for (const p of ALL) if (p.id === now || innerWidth > 799) for (const n of p.view !== 'talk' ? [1, 6, 15, 19, ...p.look ? [13] : []] : p.at.talk.length === 1 ? [16, 17, 20] : [5, 10, 20]) on.add(n)
  $('tasks').querySelector('ul').replaceChildren(...[...on].sort((a, b) => a - b).map(n => el('li', {}, el('b', {}, n), ' ', t('task.' + n))))
  for (const p of ALL) p.el.classList.toggle('now', p.id === now)
  $('tabs').replaceChildren(...ALL.map(p => el('button', { type: 'button', 'data-colour': p.colour, 'aria-pressed': String(p.id === now), 'aria-label': t('show', p.name), onclick: () => { now = p.id; draw(p) } }, p.name)))
}

for (const me of ALL) {
  me.el = el('section', { class: 'win', 'aria-label': t('window', me.name) }); let deep = 0
  me.el.addEventListener('dragenter', e => { e.preventDefault(); deep++; me.el.classList.add('drop') }); me.el.addEventListener('dragover', e => { e.preventDefault(); e.dataTransfer.dropEffect = 'copy' })
  me.el.addEventListener('dragleave', () => { if (--deep <= 0) { deep = 0; me.el.classList.remove('drop') } })
  me.el.addEventListener('drop', e => { e.preventDefault(); deep = 0; me.el.classList.remove('drop'); now = me.id; if (e.dataTransfer.files.length) files(me, e.dataTransfer.files); else take(me, e.dataTransfer.getData('text/plain')) })
  me.el.addEventListener('paste', e => { const id = e.clipboardData.getData('text/plain'); if (PICS.has(id)) { e.preventDefault(); take(me, id) } else if (e.clipboardData.files.length) { e.preventDefault(); files(me, e.clipboardData.files) } })
}
addEventListener('dragover', e => e.preventDefault()); addEventListener('drop', e => e.preventDefault())          // a file beside the windows does not open in the tab
$('stage').replaceChildren(...ALL.map(p => p.el)); ALL.forEach(draw)
for (const me of ALL) makePair().then(k => { me.pair = k; note(me, 'made'); draw(me) })
