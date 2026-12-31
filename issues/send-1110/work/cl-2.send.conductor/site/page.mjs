/* page.mjs: the page to try Pollinations. Signing in never makes a picture by itself: one press, one picture, one price. No word of a person goes on the page but as text. */
import { pollinations } from './api/v0/v0.1/v0.1.1/pollinations.mjs'
import { pollinationsSignIn, cleaned, KEYS } from './api/v0/v0.1/v0.1.1/sign-in.mjs'

const $ = id => document.getElementById(id), show = (id, yes) => { $(id).hidden = !yes }, el = (tag, text, more = {}) => Object.assign(document.createElement(tag), { textContent: text ?? '', ...more }), here = location.origin + location.pathname, WORDS = 'pollinations-words'
const SAY = {
    ESIGNEDOUT: 'The key has ended. Sign in again. Nothing was made and nothing was paid.', ELIMIT: 'Your limit is used up. Nothing was made. Sign in again to set a new one.', EBALANCE: 'There is not enough money on your Pollinations account. Nothing was made.', EBLOCKED: 'Pollinations or the maker of the model refused these words. Change them and try again.',
    ECANNOT: 'Pollinations could not do this one. Choose another one that draws, or other words.', EBUSY: 'Pollinations is busy. Try again in a minute.', EOFFLINE: 'No connection to Pollinations. Look if your internet works, and try again.', EDAMAGED: 'What came back is not a picture. It may be paid.', ETOOLARGE: 'What came back is too large. It may be paid.', EABORT: 'Stopped. The picture may have been made and paid all the same.'
}
const LOST = 'The picture did not come. It may be made and paid all the same.', ONCE = ' Press again with the same words: that asks for the same picture, and not for a second one.', KEYLIVES = { 'more rights': 'This key could also see or change your account, so we did not take it.', 'no end': 'This key has no end, so we did not take it. Sign in again, and leave the days as they are.' }, dollars = n => '$' + n.toFixed(4).replace(/0{1,2}$/, ''), day = t => new Date(t).toLocaleString('en-GB', { weekday: 'long', hour: '2-digit', minute: '2-digit' })

let box = null, session = null, stop = null, shown = '', models = [], open = null          // open: { words, model, seed } of a picture that may be made and paid, and did not come
if (document.querySelector('meta[name=pollinations-pretend]')?.content === 'yes') { const { pretendPollinations } = await import('./api/v0/v0.1/v0.1.1/tests/pretend.mjs'); box = pretendPollinations({ redirects: [here] }); show('pretend', true); show('wrong', true) }
const net = box ? { fetch: box.fetch } : {}, service = pollinations({ token: () => session?.token() ?? Promise.reject(Object.assign(new Error('signed out'), { code: 'ESIGNEDOUT' })), ...net }), signIn = () => pollinationsSignIn({ redirect: here, budget: Number($('budget').value), days: Number($('days').value), ...net })
$('keys').href = KEYS

const say = (text, more) => { $('say').replaceChildren(...(text ? [el('span', text), ...more ? [' ', more] : []] : [])) }, chosen = () => models.find(m => m.id === document.querySelector('input[name=model]:checked')?.value)
function draw() { const m = chosen(); $('go').textContent = session ? `Make it${m ? `, ${dollars(m.price)}` : ''}` : 'Sign in with Pollinations'; show('signed', !!session); show('signing', !session); show('end', !!session); $('go').disabled = !!session && !m || !!stop; show('stop', !!stop) }
async function fault(e) { say(open ? (e.code === 'EABORT' ? SAY.EABORT : LOST) + ONCE : SAY[e.code] ?? 'That did not work.'); if (['ESIGNEDOUT', 'ELIMIT'].includes(e.code)) { session?.forget(); session = null } else if (session) await left().catch(() => {}); draw() }
async function left() {
    const l = await service.limits(); $('left').textContent = l.left === null ? 'No limit is set.' : `${dollars(l.left)} left.`; $('until').textContent = l.until ? `Until ${day(l.until)}.` : 'It has no end.'
    const wide = [l.left === null && 'You took the limit away at Pollinations, so this page could spend all that is on your account.', l.kinds === null && 'This key may make everything, and not only pictures.', l.account?.length && 'This key can also see or change your account.'].filter(Boolean); $('wide').textContent = wide.join(' '); show('wide', wide.length > 0)
}
async function list() {
    try { models = (await service.models()).filter(m => m.well).slice(0, 6); if (!models.length) throw Object.assign(new Error('none'), { code: 'ECANNOT' })
        $('models').replaceChildren(...models.map((m, i) => { const l = el('label'), r = el('input', null, { type: 'radio', name: 'model', value: m.id, checked: i === 0 }), t = el('span', m.title); r.onchange = draw; t.append(el('small', m.maker)); l.append(r, t, el('b', dollars(m.price))); return l }))
    } catch { const b = el('button', 'Get the list again', { type: 'button' }); b.onclick = list; $('models').replaceChildren(el('p', 'The list did not come.'), b) } draw()
}
async function begin() {
    say(''); const go = await signIn().begin(); if (!box) { try { sessionStorage.setItem(WORDS, $('words').value) } catch { /* then the person types them again */ } location.assign(go); return }          // the words wait in this tab, and the page that comes back takes them out
    const q = box.question(go); $('ask-host').textContent = q.host; $('ask-budget').textContent = dollars(q.budget); $('ask-days').textContent = q.days === 1 ? 'one day' : `${q.days} days`; box.make = {}; document.querySelectorAll('[data-wrong]').forEach(b => b.setAttribute('aria-pressed', 'false')); show('make', false); show('ask', true); $('ask-title').focus()
    $('yes').onclick = () => back(q.yes()); $('no').onclick = () => back(q.no())
}
async function back(address) {
    show('ask', false); show('make', true)
    try { session = await signIn().finish(address); if (session) { await left(); say('You are signed in. Nothing is made and nothing is paid until you press "Make it".') } } catch (e) { session = null; if (KEYLIVES[e.why]) say(KEYLIVES[e.why], el('a', 'End it at Pollinations', { href: KEYS, target: '_blank', rel: 'noopener noreferrer' })); else say(e.why === 'refused' ? 'You said no, and nothing was opened.' : e.why === 'not asked here' ? 'This sign-in did not begin here, or it took too long. Try again.' : SAY[e.code] ?? 'That did not work.') } draw(); $('go').focus()
}
async function make() {
    const m = chosen(), words = $('words').value; if (!m) return; const again = open?.words === words && open.model === m.id ? { seed: open.seed } : {}; open = null; stop = new AbortController(); draw(); say('It is being drawn. This can take a minute.')
    try {
        const p = await service.picture({ words, model: m.id, ...again, signal: stop.signal }); stop = null; if (shown) URL.revokeObjectURL(shown); shown = URL.createObjectURL(p.blob); $('picture').src = shown; $('picture').alt = `The picture that ${m.title} drew. You asked for: ${words}`; $('save').href = shown; $('save').download = 'picture.' + p.blob.type.split('/')[1].replace('jpeg', 'jpg')
        $('stands').textContent = p.stands ? `Its address there: ${p.stands}` : ''; await left().catch(() => {}); $('paid').textContent = `Drawn by ${m.title}, for ${dollars(m.price)}.`; show('result', true); say(''); draw(); $('result-title').focus()
    } catch (e) { stop = null; if (e.why === 'it may be paid' && ['EOFFLINE', 'EBUSY', 'EABORT'].includes(e.code)) open = { words, model: m.id, seed: e.seed }; await fault(e) }
}
$('make').onsubmit = e => { e.preventDefault(); if (!$('words').value.trim()) { say('Write first what you want to see.'); $('words').focus(); return } (session ? make() : begin()).catch(fault) }
$('stop').onclick = () => stop?.abort()
$('again').onclick = () => { $('top').focus(); make() }
$('forget').onclick = () => { session?.forget(); session = null; draw(); say('This page forgot the key. It still works until its day, unless you end it at Pollinations.') }
for (const b of document.querySelectorAll('[data-wrong]')) b.onclick = () => { const on = b.getAttribute('aria-pressed') !== 'true'; document.querySelectorAll('[data-wrong]').forEach(x => x.setAttribute('aria-pressed', String(x === b && on))); box.make = on ? { [b.dataset.wrong]: true } : {} }

try { const w = sessionStorage.getItem(WORDS); sessionStorage.removeItem(WORDS); if (w) $('words').value = w } catch { /* no storage */ }
await list(); if (/[?&](code|error)=/.test(location.search)) { const address = location.href; history.replaceState(null, '', cleaned(address)); await back(address) }
document.documentElement.dataset.ready = 'yes'
