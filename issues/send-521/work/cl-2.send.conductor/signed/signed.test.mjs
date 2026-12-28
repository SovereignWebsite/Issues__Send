/* node --test signed.test.mjs   Every key is made for the test and gone after it. */
import test from 'node:test'
import assert from 'node:assert/strict'
import { sign, check, idOf } from './signed.mjs'
const make = async () => { const k = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']); return { ...k, id: await idOf(await crypto.subtle.exportKey('spki', k.publicKey)) } }
const now = Date.parse('2026-12-28T13:00:00Z'), body = '{"v":1,"waiting":[{"say":"Yes.\\nBoth."}]}\n', a = await make(), b = await make(), stranger = await make(), keys = [a, b], file = 'decisions'
const good = await sign({ file, body, ...a, now }), why = async (x, more = {}) => (await check(x, { file, keys, now, ...more })).why

test('a signed file gives its words, also through JSON, and with the next key of the list', async () => {
    const r = await check(JSON.parse(JSON.stringify(good)), { file, keys, now }); assert.ok(r.ok); assert.deepEqual(r.data, JSON.parse(body)); assert.ok((await check(await sign({ file, body, ...b, now }), { file, keys, now })).ok)
})
test('one letter changed anywhere is refused', async () => {
    assert.equal(await why({ ...good, body: body.replace('Yes', 'No') }), 'signature'); assert.equal(await why({ ...good, at: '2026-12-28T13:01Z' }), 'signature'); assert.equal(await why({ ...good, until: '2027-12-28T13:00Z' }), 'signature'); assert.equal(await why({ ...good, sig: 'A'.repeat(86) }), 'signature')
})
test('a stranger\'s key, and a stranger who writes a known name on it', async () => {
    const x = await sign({ file, body, ...stranger, now }); assert.equal(await why(x), 'a key that the site does not know'); assert.equal(await why({ ...x, key: a.id }), 'signature')
})
test('a right file in a wrong place, and one put back from before', async () => {
    const status = await sign({ file: 'status', body, ...a, now }); assert.equal(await why(status), 'another file'); assert.equal(await why({ ...status, file }), 'signature')
    assert.equal(await why(good, { seen: '2026-12-28T13:30Z' }), 'older than what this browser has seen'); assert.equal(await why(good, { now: now + 3 * 86400000 }), 'ended'); assert.equal(await why(good, { now: now - 3600000 }), 'from the future'); assert.equal(await why(good, { seen: good.at }), undefined)
})
test('another form is refused before anything is read', async () => { for (const x of [null, 5, 'x', [], {}, { ...good, v: 2 }, { ...good, body: {} }, { ...good, sig: good.sig + 'A' }, { ...good, at: 'today' }]) assert.equal(await why(x), 'form') })
test('a signature for anything else, by the same key, is no signature here', async () => {
    const sig = Buffer.from(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, a.privateKey, new TextEncoder().encode(body))).toString('base64url'); assert.equal(await why({ ...good, sig }), 'signature')
})
