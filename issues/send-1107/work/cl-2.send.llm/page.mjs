/** The page to try the limits on. It has no network: its policy allows none, and the service is pretend.mjs. */
import { read, holds, book } from './limits.mjs'
import { pretend, FACES, MODELS } from './pretend.mjs'

export const POLICY = { schema: 'limits/0.1', set_by: 'Sunny Robin', for: 'The team that makes invitations', until: new Date(Date.now() + 30 * 864e5).toISOString(), money: { usd: 1, each: 'month' }, models: MODELS.slice(0, 2).map(({ id, name }) => ({ id, name })), kinds: ['text', 'picture'], about: 'Invitations' }

const $ = id => document.getElementById(id), usd = n => `$${n.toFixed(2)}`
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e }
const EACH = { day: 'each day', week: 'each week', month: 'each month' }
const WHAT = { money: 'The money', day: 'The last day', models: 'Which models', kinds: 'What is made', about: 'What it is for' }
const HELD = { service: 'The service holds it. It refuses also when somebody takes the key elsewhere.', page: 'Only this page holds it. That is a help and no protection.', nobody: 'Nobody holds it. It is a request, and a model may not follow it.' }
const WHY = { none: 'The service says that it has no such limit.', silent: 'The service did not say.', wider: 'The limit of the service lets through more than the policy.' }
const NO = { day: 'The last day is over.', money: 'There is not enough money left for this.', models: 'This model is not in the policy.', kinds: 'This is not a thing that the policy allows.', cost: 'Nobody can say what this costs, so the page cannot hold the limit.', asked: 'The service has to be asked again about the key.', time: 'This device does not say what time it is.' }

const policy = read(POLICY); let service, mine
const lines = [['Set by', policy.set_by], ['For', policy.for], ['Until', new Date(policy.until).toLocaleDateString('en-GB', { dateStyle: 'long', timeZone: 'UTC' })], ['Money', `${usd(policy.money.usd)} ${EACH[policy.money.each] ?? 'in all'}`], ['Models', policy.models.map(m => m.name).join(', ')], ['Kinds', policy.kinds.join(', ')], ['Only for', policy.about]]
$('policy').append(...lines.map(([a, b]) => { const p = el('p'); p.append(el('strong', `${a}: `), b); return p }))

function money() { const s = mine.spent(Date.now()); $('spent').textContent = `This page has used ${usd(s.usd)} of ${usd(policy.money.usd)}. The key has used ${usd(service.used)} in all.` }
function show() {
    service = pretend($('face').value, policy); mine = book(policy); $('said').textContent = $('told').textContent = ''
    $('holds').replaceChildren(...holds(policy, service.says()).map(h => { const li = el('li'); li.dataset.what = h.what; li.dataset.held = h.held; li.append(el('strong', WHAT[h.what]), el('span', HELD[h.held], h.held)); if (WHY[h.why]) li.append(' ', WHY[h.why]); return li }))
    money()
}
for (const [id, f] of Object.entries(FACES)) { const o = el('option', f.name); o.value = id; $('face').append(o) }
$('face').addEventListener('change', show)

for (const m of MODELS) {
    const here = el('button', `Ask ${m.name}, ${usd(m.costs)}`); here.type = 'button'; here.dataset.model = m.id
    here.addEventListener('click', () => {
        const leave = mine.ask({ model: m.id, kind: 'text', most: m.costs }, service.says(), Date.now())
        if (!leave.yes) $('said').textContent = `Not asked, nothing spent. ${NO[leave.by]}`
        else { const a = service.answer({ model: m.id }); leave.done(a.no ? 0 : a.usd); $('said').textContent = a.no ? `The service refused. ${NO[a.no]}` : `${a.text} It cost ${usd(a.usd)}.` }
        money()
    })
    const away = el('button', `Ask ${m.name} elsewhere`); away.type = 'button'; away.dataset.model = m.id
    away.addEventListener('click', () => { const a = service.answer({ model: m.id }); $('told').textContent = a.no ? `The service refused. ${NO[a.no]}` : `The service answered, and it cost ${usd(a.usd)}. This page could not stop it.`; money() })
    $('here').append(here); $('away').append(away)
}
show()
