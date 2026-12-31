import { ofKey, ofAccount, ofModels, onlyReads, LONGEST } from './spent.mjs'
import { fetch } from './pretend.mjs'
const $ = id => document.getElementById(id), el = (tag, more = {}, ...inside) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(more)) k in e ? e[k] = v : e.setAttribute(k, v); e.append(...inside.filter(x => x != null)); return e }
const p = (...x) => el('p', {}, ...x), b = t => el('strong', {}, t)
const money = n => n === null ? 'not said' : n > 0 && n < .01 ? 'under $0.01' : (n < 0 ? '-$' : '$') + Math.abs(n).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const date = (s, more) => new Date(s).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC', ...more }), clock = () => new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' }) + ' UTC'
const said = () => el('p', { className: 'source' }, `OpenRouter says this, at ${clock()}`), ours = t => el('p', { className: 'source ours' }, t)
const tiles = list => el('dl', { className: 'tiles' }, ...list.map(([t, n]) => el('div', {}, el('dt', {}, t), el('dd', {}, typeof n === 'string' ? n : money(n)))))
const FAULTS = { key: 'This key does not work any more. Sign in again.', refused: 'OpenRouter does not show this to your key.', rate: 'OpenRouter asks us to wait a moment. Try again in a minute.', down: 'OpenRouter has a fault just now. Your numbers are safe there. Try again later.', network: 'OpenRouter could not be reached. Are you online?', answer: 'OpenRouter gave an answer that this page cannot read. So it shows no number, rather than a wrong one.' }

// The part of the trial: who one is, and which key one brings.
const WHO = [['own', 'Somebody with a key of 2 dollars'], ['spent', 'The same, and the key is used up'], ['open', 'Somebody whose key has no limit and no end'], ['team', 'Somebody in a team, with a budget for all'], ['down', 'OpenRouter has a fault']]
const BRING = [['good', 'A key as described above'], ['none', 'The same, and nothing was spent yet'], ['full', 'A key that can do everything'], ['reader', 'A key with "Read only" for everything'], ['lists', 'A key that can also read the list of keys'], ['endless', 'A key that never ends'], ['office', 'A key of an organisation'], ['ordinary', 'A key for asking models'], ['nonsense', 'Something that is no key']]
$('who').append(...WHO.map(([value, t]) => el('option', { value }, t)))
let turn = 0

async function show(place, read, draw) {
    const mine = turn, box = $(place); box.replaceChildren(p('Asking OpenRouter…'))
    let inside; try { inside = draw(await read()) } catch (e) { inside = [p(FAULTS[e.code] ?? FAULTS.answer), e.code === 'key' || e.code === 'refused' ? null : again()] } if (mine === turn) box.replaceChildren(...inside.filter(Boolean))
}
const again = () => el('div', { className: 'row' }, el('button', { type: 'button', onclick: () => { start(); $('t-key').tabIndex = -1; $('t-key').focus() } }, 'Ask again'))
const per = r => r ? ` each ${r}` : ''
function limits(k) {
    const out = [], s = k.stops
    if (s && s.left <= 0) out.push(p(b(s.whose === 'key' ? 'This key is used up. ' : 'The money for this is used up. '), s.resets ? `It begins again with the next ${s.resets}.` : 'It cannot pay for anything more. Sign in again to make a new one.'))
    else if (s) out.push(p(b(`${money(s.left)} left`), ` of ${money(s.limit)}${per(s.resets)}. Then OpenRouter stops ${s.whose === 'key' ? 'this key' : 'it'}.`))
    if (s && s.whose !== 'key') out.push(p({ workspace: 'This is a budget for a whole workspace. Others may use it too, so it can shrink without you.', person: 'This is a budget for all your keys together.' }[s.whose] ?? 'This is a budget above your key.', k.limit !== null ? ` Your key alone may spend ${money(k.limit)}${per(k.resets)}.` : ''))
    if (!s) out.push(p(b('Nothing stops this key.'), ' It can spend all that is on your account. Better: end it at OpenRouter, and sign in again with a limit.'))
    out.push(p(k.ends ? `It ends on ${date(k.ends, { year: 'numeric' })}.` : s ? 'It never ends. Better: end it at OpenRouter when you need it no more.' : 'It also never ends.')); return out
}
function start() {
    turn++; const key = `made-up-${$('who').value}`, o = { key, fetch }
    show('key', () => ofKey(o), k => [tiles([['Today', k.today], ['This week', k.week], ['This month', k.month], ['Since it was made', k.all]]), ...limits(k), said(), p('A day begins at 00:00 UTC, a week on Monday.'), again()])
    show('account', () => ofAccount(o), a => [tiles([['Bought', a.bought], ['Used', a.used], ['Left', a.left]]), a.gift ? p(`And ${money(a.gift)} that was given to you.`) : null, said(), ours('"Left" is reckoned by this page: bought, less used'), p('With all your keys together, also those that you use elsewhere.')])
}
$('who').onchange = start

const REFUSED = {
    wrong: ['OpenRouter does not know this key.', 'Was it copied whole? Or has it ended?'], ordinary: ['This is a key for asking models.', 'It cannot tell what each model cost. You need the other kind, made as described here.'], team: ['This key belongs to an organisation.', 'This page is for the account of one person.'],
    endless: ['This key never ends.', 'If somebody got it, they could read your numbers for ever. Make one that ends in 7 days.'], long: [`This key lives longer than ${LONGEST} days.`, 'Make one that ends in 7 days.'], little: ['This key cannot read what was spent.', 'It needs "Activity" and "Billing", each on "Read Only".'], unsure: ['This page could not find out what this key can do.', 'So it does not use it. You can try again.']
}
function ask() {
    const pick = el('select', { id: 'bring' }, ...BRING.map(([value, t]) => el('option', { value }, t))), go = el('button', { type: 'button', className: 'main', id: 'go' }, 'Look at this key, and show the numbers')
    go.onclick = async () => {
        go.disabled = true; $('says').replaceChildren(p('Looking what this key can do…')); const o = { key: `made-up-${pick.value}`, fetch }, no = await onlyReads(o)
        if (no) { const [a, c] = no.why === 'can' ? [`This key can do too much: it can also read ${no.part}, and perhaps change them.`, 'Choose "Custom", and only the two rights that are named here.'] : REFUSED[no.why]; $('says').replaceChildren(p(b(a), ' ', c), p('The page has forgotten it.', no.why === 'wrong' || no.why === 'ordinary' || no.why === 'unsure' ? '' : ' Delete it at OpenRouter too.')); go.disabled = false; go.focus(); return }
        try { const m = await ofModels(o); $('says').replaceChildren(p('This key can only read what was spent. The page used it once, and ', b('has forgotten it'), '.')); numbers(m) } catch (e) { $('says').replaceChildren(p(FAULTS[e.code] ?? FAULTS.answer)); go.disabled = false }
    }
    $('models').replaceChildren(p('For this, OpenRouter wants a second key: one that ', b('can only read'), '. It cannot ask a model, spend money or change anything.'),
        el('ol', {}, el('li', {}, 'At OpenRouter, open ', el('a', { href: 'https://openrouter.ai/settings/management-keys', target: '_blank', rel: 'noopener noreferrer' }, 'Management keys'), ' and make a new key'), el('li', {}, 'Let it end in ', b('7 days')), el('li', {}, 'As access level choose ', b('Custom'), '. Then set ', b('Activity'), ' and ', b('Billing'), ' to ', b('Read Only'), ', and nothing else'), el('li', {}, 'Bring it here')),
        p('Before it is used, the page tries what the key may read. ', b('If the key could change something, the page refuses it.'), ' It reads once, and then forgets the key.'),
        el('div', { className: 'trial' }, el('label', { htmlFor: 'bring' }, 'In this trial, choose a made-up key'), pick, el('div', { className: 'row' }, go)))
}
function numbers(m) {
    const top = m.models[0]?.usd || 1, high = Math.max(...m.days.map(d => d.usd)), read = p(), once = n => n.toLocaleString('en-GB') + (n === 1 ? ' time' : ' times'), head = (...h) => el('thead', {}, el('tr', {}, ...h.map((t, i) => el('th', { scope: 'col', className: i ? 'n' : '' }, t)))); read.id = 'read'
    const chart = el('div', { id: 'days', role: 'img', 'aria-label': `What was spent on each day. The most was ${money(high)}. All days are in the table below.` }, ...m.days.map(d => { const bar = el('i'); bar.style.height = `${high ? d.usd / high * 100 : 0}%`; if (d.usd) bar.style.minHeight = '2px'; const s = el('span', {}, bar), on = () => { chart.querySelector('.on')?.classList.remove('on'); s.classList.add('on'); read.textContent = `${date(d.day)}: ${money(d.usd)}, asked ${once(d.times)}` }; s.onpointerenter = on; s.onclick = on; return s }))
    const most = m.days.find(d => d.usd === high); read.textContent = high ? `The most: ${money(high)} on ${date(most.day)}. Point at a day to see it` : ''
    const other = el('button', { type: 'button', onclick: () => { ask(); $('says').replaceChildren(); $('t-models').tabIndex = -1; $('t-models').focus() } }, 'Look again')
    $('models').replaceChildren(...[p(b(`${money(m.all)} in 30 days`), `, from ${date(m.from)} to ${date(m.to)}. Today is not in it yet.`), ...m.models.length ? [
        el('table', {}, head('Model', 'Times', 'Cost'), el('tbody', {}, ...m.models.map(x => { const bar = el('span', { className: 'bar', 'aria-hidden': 'true' }); bar.style.width = `${x.usd / top * 100}%`; return el('tr', {}, el('th', { scope: 'row' }, x.id, bar), el('td', { className: 'n' }, x.times.toLocaleString('en-GB')), el('td', { className: 'n' }, money(x.usd))) }))),
        el('h3', {}, 'Day by day'), chart, el('div', { className: 'ends', 'aria-hidden': 'true' }, el('span', {}, date(m.from)), el('span', {}, date(m.to))), read,
        el('details', {}, el('summary', {}, 'All 30 days as a table'), el('table', {}, head('Day (UTC)', 'Times', 'Cost'), el('tbody', {}, ...m.days.map(d => el('tr', {}, el('th', { scope: 'row' }, date(d.day)), el('td', { className: 'n' }, d.times.toLocaleString('en-GB')), el('td', { className: 'n' }, money(d.usd)))))))] : [p('Nothing was spent in these days.')],
        m.own ? p(`And ${money(m.own)} with your own key of another company. OpenRouter's estimate, not in the numbers above.`) : null, said(), ours('The sums for each model and day are added up by this page'), p('With all your keys together.'), el('div', { className: 'row' }, el('a', { className: 'button', href: 'https://openrouter.ai/settings/management-keys', target: '_blank', rel: 'noopener noreferrer' }, 'Delete the key at OpenRouter'), other), p('You need it no more, unless you want to look again before it ends.')].filter(Boolean))
    $('t-models').tabIndex = -1; $('t-models').focus()
}
start(); ask()
