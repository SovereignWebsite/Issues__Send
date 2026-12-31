/* page.mjs: the page to try Dropbox as a place. The head of the page says which Dropbox: an app key for the real one, or "pretend" for trying it. With neither it says so and asks nobody.
 * What it says stands in SAY and in index.html; no word of a file or of a person goes on the page but as text. */
import { dropboxPlace } from './api/v0/v0.1/v0.1.1/dropbox.mjs'
import { dropboxSignIn, cleaned } from './api/v0/v0.1/v0.1.1/sign-in.mjs'

const $ = id => document.getElementById(id), show = (id, yes) => { $(id).hidden = !yes }, el = (tag, text, more = {}) => Object.assign(document.createElement(tag), { textContent: text ?? '', ...more })
const SAY = {
    ENOTFOUND: 'This file is not there any more. Another device may have deleted it.', ECHANGED: 'This file was changed somewhere else since you saw it. Nothing was changed here.', ESIGNEDOUT: 'Dropbox asks you to sign in again. Your files are still there.',
    EOFFLINE: 'No connection to Dropbox. If you were putting a file in, look first if it arrived.', EROOM: 'Your Dropbox is full. Nothing was put in.', ETOOLARGE: 'This file is too large for this page.', ECANNOT: 'Dropbox cannot do this one.', EABORT: 'Stopped.', EBUSY: 'Dropbox is busy. Try again in a minute.', EDAMAGED: 'The file arrived damaged. Try again.'
}
const RIGHTS = { 'files.metadata.read': 'See the names, sizes and times of its files', 'files.content.read': 'Read its files', 'files.content.write': 'Put files in, change them and delete them' }
const meta = name => document.querySelector(`meta[name=${name}]`)?.content.trim() ?? '', appKey = meta('dropbox-app-key'), here = location.origin + location.pathname

let box = null, session = null, place = null, entries = new Map()
if (!appKey && meta('dropbox-pretend') === 'yes') { const { pretendDropbox } = await import('./api/v0/v0.1/v0.1.1/tests/pretend.mjs'); box = pretendDropbox({ redirects: [here] }); show('pretend', true); show('wrong', true) }
const connected = !!(appKey || box), signIn = connected && dropboxSignIn({ appKey: appKey || 'pretendappkey', redirect: here, ...(box ? { fetch: box.fetch } : {}) })

/* Sealing, for this page alone: AES-GCM with a key that never leaves the page. Send has its own way, and this is not it. */
const key = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']), MARK = new TextEncoder().encode('sealed-on-the-try-page\n')
const seal = async text => { const iv = crypto.getRandomValues(new Uint8Array(12)); return new Blob([MARK, iv, await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(text))]) }
async function unseal(blob) { const b = new Uint8Array(await blob.arrayBuffer()); if (!MARK.every((x, i) => b[i] === x)) return { text: new TextDecoder().decode(b), sealed: false }; try { return { text: new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(MARK.length, MARK.length + 12) }, key, b.slice(MARK.length + 12))), sealed: true } } catch { return { text: null, sealed: true } } }

function say(text, label, act) { $('say').replaceChildren(el('span', text)); if (label) { const b = el('button', label, { type: 'button' }); b.onclick = () => doing(b, act); $('say').append(b) } }
/** One press at a time, and each fault in a sentence. */
async function doing(button, act) {
    button.disabled = true
    try { await act() } catch (e) { say(SAY[e.code] ?? 'That did not work.', ...(e.code === 'ESIGNEDOUT' ? ['Sign in', async () => { session = null; await begin() }] : [])) } finally { button.disabled = false }
}
const size = n => n < 1024 ? `${n} bytes` : `${(n / 1024).toFixed(1)} KB`, clock = d => new Date(d).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })

async function list() {
    const all = []; for await (const page of place.list()) all.push(...page)
    entries = new Map(all.map(e => [e.id, e])); show('none', !all.length)
    $('files').replaceChildren(...all.sort((a, b) => b.changed.localeCompare(a.changed)).map(e => {
        const li = el('li'), about = el('div', e.name); about.append(el('small', `${size(e.size)}, ${clock(e.changed)}`)); li.append(about); li.dataset.id = e.id
        for (const [label, act] of [['Open', () => look(e)], ['Rename', () => rename(e, li)], ['Delete', () => remove(e)]]) { const b = el('button', label, { type: 'button' }); b.setAttribute('aria-label', `${label} ${e.name}`); b.onclick = () => doing(b, act); li.append(b) } return li
    }))
}
async function look(e) {
    const blob = await place.read(e.id), { text, sealed } = await unseal(blob), start = new Uint8Array(await blob.slice(0, 160).arrayBuffer())
    $('look-title').textContent = e.name; $('you').textContent = text ?? 'This file was sealed in a page that is closed, and its key went with it.'
    $('they').replaceChildren(...[['Name', e.name], ['Size', size(e.size)], ['Put in at', clock(e.changed)], ['What stands in it', sealed ? 'It cannot read it' : 'It can read all of it']].flatMap(([a, b]) => [el('dt', a), el('dd', b)]))
    $('bytes').textContent = new TextDecoder('latin1').decode(start).replace(/[^\x20-\x7e\n]/g, '·') + (blob.size > 160 ? ' …' : ''); show('look', true); $('look-title').focus()
}
async function rename(e, li) {
    const field = el('input', null, { value: e.name, maxLength: 80 }), ok = el('button', 'Save', { type: 'button' }), no = el('button', 'Cancel', { type: 'button' }); field.setAttribute('aria-label', `New name for ${e.name}`)
    const save = () => doing(ok, async () => { const { entry, undo } = await place.rename(e.id, field.value, { if: e.version }); await list(); say(`Its name is now ${entry.name}.`, 'Undo', async () => { await undo(); await list(); say('The old name is back.') }) })
    ok.onclick = save; no.onclick = () => list().catch(() => {}); field.onkeydown = k => { if (k.key === 'Enter') save(); if (k.key === 'Escape') no.onclick() }; li.replaceChildren(field, ok, no); field.focus(); field.select()
}
async function remove(e) {
    const { undo } = await place.bin(e.id, { if: e.version }); if ($('look-title').textContent === e.name) show('look', false); await list()
    say(`${e.name} is deleted. Dropbox keeps it for some weeks under "Deleted files".`, 'Undo', async () => { await undo(); await list(); say(`${e.name} is back.`) })
}
/** The same list on two devices, both at the version that they read. */
async function race() {
    const steps = []; const step = t => { steps.push(t); $('steps').replaceChildren(...steps.map(x => el('li', x))) }, B = x => new Blob([JSON.stringify(x)]), read = async (p, e) => JSON.parse(await (await p.read(e.id)).text())
    const phone = place, laptop = dropboxPlace({ token: session.token, ...(box ? { fetch: box.fetch } : {}) }), e = await phone.write({ name: 'shopping.json' }, B(['bread'])); step('Phone and laptop both read the list: bread.')
    const later = await laptop.write({}, B(['bread', 'milk']), { id: e.id, if: e.version }); step('The laptop saves first: bread, milk. Dropbox takes it.')
    try { await phone.write({}, B(['bread', 'apples']), { id: e.id, if: e.version }); step('The phone saves too, and Dropbox took it. That should not happen.'); return } catch (x) { if (x.code !== 'ECHANGED') throw x } step('The phone saves the old list with apples. Dropbox refuses it: the list was changed.')
    const both = [...new Set([...await read(phone, e), 'apples'])]; const last = await phone.write({}, B(both), { id: e.id, if: later.version }); step(`The phone reads the new list, puts its apples in, and saves: ${both.join(', ')}. Nothing is lost.`); await phone.bin(e.id, { if: last.version }); await list()
}

async function begin() {
    show('in', false); const go = await signIn.begin(); if (!box) { location.assign(go); return }
    const q = box.question(go); $('rights').replaceChildren(...q.rights.map(r => el('li', RIGHTS[r] ?? r))); show('out', false); show('ask', true); $('ask-title').focus()
    box.make = {}; document.querySelectorAll('[data-wrong]').forEach(b => b.setAttribute('aria-pressed', 'false'))
    $('yes').onclick = () => doing($('yes'), () => back(q.yes())); $('no').onclick = () => doing($('no'), () => back(q.no()))
}
async function back(address) {
    show('ask', false)
    try { session = await signIn.finish(address); if (!session) { show('out', true); return } } catch (e) { show('out', true); const h = $('out').querySelector('h1'); h.nextElementSibling.textContent = e.why === 'refused' ? 'You said no, and nothing was opened. You can sign in whenever you like.' : e.why === 'more rights' || e.why === 'rights not named' ? 'Dropbox gave this page other rights than it asked for. So we did not take them, and you are not signed in.' : e.why === 'rights' ? 'Dropbox gave this page fewer rights than it needs, so you are not signed in.' : SAY[e.code] ?? 'That did not work.'; h.focus(); return }
    place = dropboxPlace({ token: session.token, ...(box ? { fetch: box.fetch } : {}) }); $('until').textContent = `Signed in until ${clock(session.until)}.`; show('out', false); show('in', true); $('in').querySelector('h1').focus(); say(''); $('say').replaceChildren(); await doing($('sign-out'), list)
}

if (connected) $('sign-in').onclick = () => doing($('sign-in'), begin); else { $('sign-in').disabled = true; $('out').querySelector('h1').nextElementSibling.textContent = 'This page is not connected to Dropbox yet, so nobody can sign in. Nothing was asked of Dropbox.' }
$('sign-out').onclick = () => doing($('sign-out'), async () => { const ended = await session.signOut(); session = place = null; $('files').replaceChildren(); $('steps').replaceChildren(); show('look', false); show('in', false); show('out', true); const h = $('out').querySelector('h1'); h.nextElementSibling.textContent = ended ? 'You are signed out. Your files are still in your Dropbox.' : 'You are signed out here. Dropbox did not answer, so its pass ends by itself in some hours.'; h.focus() })
$('put').onsubmit = ev => { ev.preventDefault(); const b = $('put').querySelector('.go'); doing(b, async () => { const text = $('words').value, e = await place.write({ name: $('name').value }, $('seal').checked ? await seal(text) : new Blob([text])); await list(); say(`${e.name} is in your Dropbox.`, 'See what Dropbox sees', () => look(e)) }) }
$('race').onclick = () => doing($('race'), race)
for (const b of document.querySelectorAll('[data-wrong]')) b.onclick = () => { const on = b.getAttribute('aria-pressed') !== 'true'; document.querySelectorAll('[data-wrong]').forEach(x => x.setAttribute('aria-pressed', String(x === b && on))); box.make = on ? { [b.dataset.wrong]: true } : {} }

if (connected && /[?&](code|error)=/.test(location.search)) { const address = location.href; history.replaceState(null, '', cleaned(address)); await back(address) }
document.documentElement.dataset.ready = 'yes'
