/* page.js: the page about PKI, a drawing to click (Issues__Send #1490). The keys are real, and everything happens in this tab. */
import { WORDS } from './words.js'
import { makePair, lock, open, looks } from './keys.js'
import { padlock, keyOf, person, hidden } from './art.js'

const asked = new URLSearchParams(location.search).get('lang'), lang = asked === 'pt' || (!asked && /^pt/i.test(navigator.language)) ? 'pt' : 'en', NAME = 'Maren'
const W = WORDS[lang], t = (k, more = {}) => W[k].replace(/\{(\w+)\}/g, (_, x) => ({ n: NAME, ...more })[x] ?? '')
const $ = id => document.getElementById(id)
const el = (tag, props = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(props)) if (k === 'on') e.addEventListener('click', v); else if (k === 'svg') e.innerHTML = v; else if (v !== false && v != null) e.setAttribute(k, v === true ? '' : v); e.append(...kids.flat().filter(x => x != null && x !== false)); return e }
const art = svg => el('span', { svg, style: 'display:contents' }).firstChild
const put = (id, ...kids) => $(id).replaceChildren(...kids.flat().filter(Boolean))
const numberOf = n => el('span', { class: 'number' }, n.split(' ').map(x => el('span', {}, x)))

document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en'; document.title = t('title')
for (const e of document.querySelectorAll('[data-t]')) e.textContent = t(e.dataset.t)
$('other').href = `?lang=${lang === 'pt' ? 'en' : 'pt'}`; $('other').lang = lang === 'pt' ? 'en' : 'pt-PT'
put('five', W.five.map(s => el('li', {}, el('span', {}, s))))
put('uses', W.uses.map(([a, b, to]) => el('li', {}, el('a', { href: to }, el('strong', {}, a), b))))
const still = Uint8Array.from({ length: 32 }, (_, i) => i * 73 + 41 & 255), ONE = { fixed: 0 }, TWO = { fixed: 1 }          // the picture on top is there before any key is
put('art-give', art(padlock(still, ONE)), art(padlock(still, ONE)), art(padlock(still, ONE))); put('art-keep', art(keyOf(still, ONE)))

const FACE = { you: person('#e8b48c', '#5a3a22', '#0b766c'), friend: person('#f2c9a5', '#c9762b', '#e2683c') }
let mine, friend, other, box = null
const ready = (async () => { [mine, friend] = await Promise.all([makePair(), makePair()]); $('friend-lock').replaceChildren(art(padlock(friend.hash, TWO))); $('lock').disabled = false; $('lock').textContent = t('lock') })()

/* 1. write, and lock */
$('lock').textContent = t('making'); $('line').value = t('example'); $('friend-lock').append(art(padlock(still, TWO)))
$('go').addEventListener('click', () => { const far = $('line').getBoundingClientRect().bottom - $('try').getBoundingClientRect().top > innerHeight; (far ? $('line').labels[0] : $('try')).scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); $('line').focus({ preventScroll: true }) })
$('lock').addEventListener('click', async () => {
  const text = $('line').value.trim(); if (!text) { $('lock-says').textContent = t('empty'); $('line').focus(); return }
  $('lock-says').textContent = ''; box = await lock(text, friend.publicKey); locked()
})
$('line').addEventListener('input', () => { if (!box) return; box = null; for (const id of ['locked', 'answer', 'done']) $(id).hidden = true })          // what stands beside it was made from the older words

/* 2. who can open it: each of them really tries */
function locked() {
  const says = $('says'), people = [['stranger', hidden, async () => open(box, (other ??= await makePair()).privateKey), 'strangerNo', () => keyOf(other.hash, { fixed: 3 })], ['you', FACE.you, () => open(box, mine.privateKey), 'youNo', () => keyOf(mine.hash, ONE)], [null, FACE.friend, () => open(box, friend.privateKey), null, () => keyOf(friend.hash, TWO)]]
  put('locked-box', art(padlock(friend.hash, { ...TWO, open: false })), el('p', { class: 'code', 'aria-hidden': 'true' }, looks(box))); says.replaceChildren(); $('answer').hidden = $('done').hidden = true; $('next').hidden = true
  put('people', people.map(([word, face, tries, no, theirs]) => { const b = el('button', { type: 'button', 'aria-pressed': 'false', on: async () => {
    for (const x of $('people').children) x.setAttribute('aria-pressed', x === b); const now = box, got = await tries(); if (now !== box) return
    const fit = el('div', { class: 'fit' }, art(theirs()), art(padlock(friend.hash, { ...TWO, open: got !== null })))          // their own key beside the lock: another colour and another pattern does not fit
    says.replaceChildren(got === null ? el('div', { class: 'pop' }, fit, el('p', {}, t(no))) : el('div', { class: 'yes pop' }, fit, el('p', {}, t('friendYes')), el('div', { class: 'read' }, got))); if (got !== null) $('next').hidden = false
    near(got === null ? 'says' : 'next')
  } }, art(face), word ? t(word) : NAME); return b }))
  $('locked').hidden = false; $('locked-t').focus({ preventScroll: true }); near('locked')
}
const near = id => { const r = $(id).getBoundingClientRect(); if (r.bottom > innerHeight || r.top < 0) $(id).scrollIntoView({ block: r.height > innerHeight ? 'start' : 'nearest' }) }

/* 3. the other way round */
let back
$('next').addEventListener('click', async () => {
  back = await lock(t('answerText'), mine.publicKey); put('answer-box', art(padlock(mine.hash, { ...ONE, open: false })), el('p', { class: 'code', 'aria-hidden': 'true' }, looks(back)))
  put('answer-says'); $('open').hidden = false; $('done').hidden = true; $('answer').hidden = false; $('answer-t').focus({ preventScroll: true }); near('answer')
})
$('open').addEventListener('click', async () => {
  put('answer-says', el('div', { class: 'read pop' }, await open(back, mine.privateKey))); $('open').hidden = true; put('done-art', art(padlock(mine.hash, ONE)), art(keyOf(mine.hash, ONE))); $('done').hidden = false; $('give-says').textContent = ''; $('done-t').focus({ preventScroll: true }); near('done')
})
$('give').addEventListener('click', () => { $('give-says').textContent = t('giveSays') })
$('again').addEventListener('click', () => { box = null; for (const id of ['locked', 'answer', 'done']) $(id).hidden = true; $('try').scrollIntoView({ block: 'start' }); $('line').focus({ preventScroll: true }); $('line').select() })

/* 4. keys to throw away */
let count = 0
$('make').textContent = t('makeOne')
$('make').addEventListener('click', async () => {
  if ($('ring').children.length >= 6) { $('ring-says').textContent = t('enough'); return }
  $('make').disabled = true; $('make').textContent = t('making'); const k = await makePair(), i = ++count, s = Math.max(.1, k.seconds).toFixed(1); $('ring-says').textContent = ''
  const li = el('li', { class: 'pop' }, el('div', { class: 'pair' }, art(padlock(k.hash)), art(keyOf(k.hash))), el('h3', {}, t('keyNo', { i })), el('p', {}, t('madeIn', { s: lang === 'pt' ? s.replace('.', ',') : s })), el('button', { type: 'button', 'aria-label': `${t('throwIt')}: ${t('keyNo', { i })}`, on: () => { li.remove(); $('ring-says').textContent = `${t('keyNo', { i })}: ${t('gone')} ${t('lastOne')}`; $('make').focus({ preventScroll: true }) } }, t('throwIt')))
  $('ring').append(li); $('make').disabled = false; $('make').textContent = t('makeOne'); $('make').focus({ preventScroll: true })
})

/* 5. whose key is it: the true number, and one that is different in the middle */
ready.then(() => {
  const parts = friend.number.split(' '), swap = x => [...x].map(c => '0123456789abcdef'[(parseInt(c, 16) + 5) % 16]).join(''), bad = parts.map((x, i) => i === 3 || i === 4 ? swap(x) : x).join(' ')
  const badHash = friend.hash.map((b, i) => i > 5 && i < 10 ? b ^ 0xa5 : b), list = [{ number: bad, hash: badHash }, { number: friend.number, hash: friend.hash, hers: true }]; if (friend.hash[0] & 1) list.reverse()
  put('call-number', numberOf(friend.number))
  put('cards', list.map(c => el('div', {}, art(padlock(c.hash, TWO)), el('h3', {}, NAME), el('p', { class: 'small' }, t('number')), numberOf(c.number), el('button', { type: 'button', on: () => put('which-says', el('div', { class: c.hers ? 'yes pop' : 'pop' }, el('p', {}, t(c.hers ? 'right' : 'wrong')))) }, t('thisOne')))))
})
put('call-face', art(FACE.friend))
$('pass').addEventListener('click', () => { $('pass-says').textContent = t('passSays') })
