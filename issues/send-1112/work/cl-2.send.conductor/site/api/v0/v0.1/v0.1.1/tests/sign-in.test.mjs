/* The sign-in against the pretend Dropbox. */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { dropboxSignIn, cleaned, RIGHTS } from '../sign-in.mjs'
import { dropboxPlace } from '../dropbox.mjs'
import { pretendDropbox } from './pretend.mjs'

const redirect = 'https://example.org/dropbox/', appKey = 'madeupkey123'
function made(o = {}) { const box = pretendDropbox({ appKey, redirects: [redirect], ...o }), kept = new Map(), storage = { getItem: k => kept.get(k) ?? null, setItem: (k, v) => kept.set(k, v), removeItem: k => kept.delete(k) }; return { box, kept, storage, signIn: dropboxSignIn({ appKey, redirect, storage, fetch: box.fetch, now: o.now }) } }

test('yes: a session that works, and nothing of it is kept', async () => {
    const { box, kept, signIn } = made(), go = await signIn.begin(), q = new URL(go).searchParams; assert.equal(new URL(go).origin, 'https://www.dropbox.com'); assert.equal(q.get('token_access_type'), 'online'); assert.equal(q.get('scope'), RIGHTS.join(' ')); assert.ok(!go.includes(JSON.parse([...kept.values()][0]).verifier), 'the verifier stays here')
    const s = await signIn.finish(box.question(go).yes()); assert.equal(kept.size, 0); assert.ok(!JSON.stringify(s).includes(await s.token()))
    const p = dropboxPlace({ token: s.token, fetch: box.fetch }), e = await p.write({ name: 'a' }, new Blob(['1'])); assert.equal(await (await p.read(e.id)).text(), '1')
    const t = await s.token(); assert.equal(await s.signOut(), true); await assert.rejects(s.token(), { code: 'ESIGNEDOUT' }); await assert.rejects(p.read(e.id), { code: 'ESIGNEDOUT' }); assert.equal((await box.fetch('https://api.dropboxapi.com/2/files/list_folder', { method: 'POST', headers: { authorization: `Bearer ${t}` }, body: '{"path":""}' })).status, 401, 'Dropbox ended it too')
})
test('no, a foreign answer, one opened twice, and a late one: nobody is signed in', async () => {
    let clock = 1e12; const { box, signIn } = made({ now: () => clock }); assert.equal(await signIn.finish(redirect), null); await assert.rejects(signIn.finish(box.question(await signIn.begin()).no()), e => e.code === 'ESIGNEDOUT' && e.why === 'refused')
    await assert.rejects(signIn.finish(redirect + '?code=abc&state=abc'), { code: 'ESIGNEDOUT' }); const other = box.question(await signIn.begin()).yes(); await signIn.begin(); await assert.rejects(signIn.finish(other), { code: 'ESIGNEDOUT' })
    const twice = box.question(await signIn.begin()).yes(); await signIn.finish(twice); await assert.rejects(signIn.finish(twice), { code: 'ESIGNEDOUT' }); const late = box.question(await signIn.begin()).yes(); clock += 11 * 60_000; await assert.rejects(signIn.finish(late), { code: 'ESIGNEDOUT' })
})
test('the token ends by itself, and a signing out with no connection still forgets it here', async () => {
    let clock = 1e12; const { box, signIn } = made({ now: () => clock }), s = await signIn.finish(box.question(await signIn.begin()).yes()); clock = s.until; await assert.rejects(s.token(), { code: 'ESIGNEDOUT' }); const s2 = await signIn.finish(box.question(await signIn.begin()).yes()); box.make = { offline: true }; assert.equal(await s2.signOut(), false); await assert.rejects(s2.token(), { code: 'ESIGNEDOUT' })
})
test('fewer rights than asked for: said at once, and not at the first press', async () => { const { box, signIn } = made(), go = new URL(await signIn.begin()); go.searchParams.set('scope', 'files.metadata.read'); await assert.rejects(signIn.finish(box.question(go.href).yes()), e => e.code === 'ECANNOT' && e.why === 'rights') })
test('more rights than asked for, or none named: refused, and the token is ended at Dropbox', async () => {
    for (const [o, change, why, more] of [[{ alsoRights: ['account_info.read'] }, x => x, 'more rights', ['account_info.read']], [{ alsoRights: ['sharing.write', 'account_info.read'] }, x => x, 'more rights', ['sharing.write', 'account_info.read']], [{}, x => { x.searchParams.delete('scope'); return x }, 'rights not named', []]]) {
        const { box, signIn, kept } = made(o), go = change(new URL(await signIn.begin())), n = box.calls.length; await assert.rejects(signIn.finish(box.question(go.href).yes()), e => e.code === 'ECANNOT' && e.why === why && JSON.stringify(e.more) === JSON.stringify(more)); assert.equal(kept.size, 0); assert.equal(box.calls.length, n + 2); assert.ok(box.calls.at(-1).endsWith('auth/token/revoke')); assert.equal(box.open, 1, 'only the token of the tests itself is left')
    }
})
test('the address is clean afterwards, and a strange app key is refused', () => { assert.equal(cleaned(redirect + '?lang=pt&code=a&state=b'), redirect + '?lang=pt'); for (const k of ['', undefined, 'a b&x=1']) assert.throws(() => dropboxSignIn({ appKey: k, redirect, storage: {} }), { code: 'ECANNOT' }) })
