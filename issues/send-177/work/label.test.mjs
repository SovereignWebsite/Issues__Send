/* node --test label.test.mjs      Every secret and passphrase here is made up. */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { seal, open, inspect, toText, toLink, fromText, checksum, LABEL, KEY, SALT, IV } from './label.mjs'

const NOW = Date.UTC(2026, 11, 22, 14, 0), DAY = 86400000
const WORDS = 'maple otter lemon ridge cobalt wind', SECRET = 'tulip-ladder-42'
const in7 = new Date(NOW + 7 * DAY)
const make = (o = {}) => seal({ text: SECRET, passphrase: WORDS, endsAt: in7, now: NOW, ...o })
const makeOpen = (o = {}) => make({ opens: 'open', passphrase: undefined, ...o })
const read = (b, o = {}) => open(b, { passphrase: WORDS, now: NOW, ...o })
// Two fixed examples, the ones in README.md, so that another program can be checked against them.
const FIXED_OPEN = 's.ER5-OACYAlT4qQLh6vfCrVAF0yXrCTX8u_LzYR-58Ct5xGu5dkHMer5BfSCGa1HL8VbayPHy6WppAbSG34oxwKD4ypdMdoCahFg-BJldOl5k31o'
const FIXED_PASS = 's.Eh5-OACGIPWOo99othTJS4BxTFwkNkvo2Eom9AMquSm68vtFIgiZoRL4PaGOFgEie-26ZoVKrhSvQAMAfcGBxYB0PA'
const code = c => e => { assert.equal(e.code, c, `${e.code}: ${e.message}`); assert.ok(!e.message.includes(SECRET)); return true }
/** An attacker's change: the checksum is made right again, so only the encryption can notice. */
const forge = (bytes, at, value) => { const b = bytes.slice(); b[at] = value; b.set(checksum(b.subarray(0, -2)), b.length - 2); return b }
const has = (hay, needle) => Buffer.from(hay).includes(Buffer.from(needle))

test('the checksum matches the published check value of CRC-16/CCITT-FALSE', () => {
    assert.deepEqual(checksum(new TextEncoder().encode('123456789')), Uint8Array.of(0x29, 0xb1))
})

test('round trip, passphrase, as bytes, link and a block of text with line breaks', async () => {
    const b = await make({ template: 'gmail' })
    assert.deepEqual([...b.subarray(0, LABEL)], [0x12, 0x1e, 0x7e, 0x38, 0])
    assert.deepEqual(inspect(b, { now: NOW }), { version: 1, opens: 'passphrase', needs: 'passphrase', endsAt: in7, ended: false })
    for (const t of [toLink(b, 'https://send.sgit.ai/secret/'), toText(b), toText(b).replace(/(.{30})/g, '$1\r\n')])
        assert.deepEqual(await read(fromText(t)), { text: SECRET, template: 'gmail', endsAt: in7 })
    assert.equal((await read(b, { passphrase: '  maple  otter lemon\nridge cobalt wind ' })).text, SECRET)
})

test('round trip, open: asks for nothing', async () => {
    const b = await makeOpen()
    assert.equal(inspect(b, { now: NOW }).needs, 'nothing')
    assert.deepEqual(await open(b, { now: NOW }), { text: SECRET, template: '', endsAt: in7 })
})

test('a wrong or missing passphrase never gives a secret', async () => {
    const b = await make()
    await assert.rejects(read(b, { passphrase: 'maple otter lemon bridge cobalt wind' }), code('EOPEN'))
    await assert.rejects(read(b, { passphrase: '' }), code('EPASSPHRASE'))
})

test('forgetting the passphrase never makes an open secret by accident', async () => {
    await assert.rejects(make({ passphrase: '  ' }), code('EPASSPHRASE'))
    await assert.rejects(make({ opens: 'open' }), code('EPASSPHRASE'))
})

test('a changed type does not open, in both directions, with a corrected checksum', async () => {
    await assert.rejects(open(forge(await make({ text: 'x'.repeat(50) }), 0, 0x11), { now: NOW }), code('EOPEN'))
    await assert.rejects(read(forge(await makeOpen(), 0, 0x12)), code('EOPEN'))
})

test('the label itself is protected: same key, same place, another label', async () => {
    // Every byte after the label is untouched, so the key and IV are right and only the label differs.
    for (const at of [1, 2, 3]) {
        const b = await makeOpen()
        await assert.rejects(open(forge(b, at, b[at] + 1), { now: NOW }), code('EOPEN'))
    }
})

test('a changed end date does not open, with a corrected checksum', async () => {
    const b = await make(), later = forge(b, 2, b[2] + 1)
    assert.ok(inspect(later, { now: NOW }).endsAt > in7)
    await assert.rejects(read(later), code('EOPEN'))
    let none = b; for (const at of [1, 2, 3]) none = forge(none, at, 0)
    assert.equal(inspect(none, { now: NOW }).endsAt, null)
    await assert.rejects(read(none), code('EOPEN'))
})

test('the end date: opens just before, refuses at the moment itself, rounds up to a quarter hour', async () => {
    const b = await make(), end = in7.getTime()
    assert.equal((await read(b, { now: end - 1 })).text, SECRET)
    await assert.rejects(read(b, { now: end, passphrase: undefined }), code('EENDED'))   // before it asks for the passphrase
    assert.equal(inspect(b, { now: end }).ended, true)
    const odd = await makeOpen({ endsAt: new Date(NOW + 3600001) })
    assert.equal(inspect(odd, { now: NOW }).endsAt.toISOString(), '2026-12-22T15:15:00.000Z')
    await assert.rejects(make({ endsAt: new Date(NOW) }), code('EDATE'))
    await assert.rejects(make({ endsAt: undefined }), code('EDATE'))
    assert.equal((await open(await makeOpen({ endsAt: null }), { now: NOW + 9999 * DAY })).endsAt, null)
})

test('one damaged byte, at every place, is called damage before a passphrase is asked for', async () => {
    for (const b of [await make(), await makeOpen()])
        for (let i = 0; i < b.length; i++) { const d = b.slice(); d[i] ^= 0x41; assert.throws(() => inspect(d, { now: NOW }), code('EDAMAGED')) }
})

test('one changed byte after the label, with a corrected checksum, never opens', async () => {
    const b = await makeOpen()
    for (let i = LABEL; i < b.length - 2; i++) await assert.rejects(open(forge(b, i, b[i] ^ 1), { now: NOW }), code('EOPEN'))
    const p = await make()
    for (const i of [LABEL, LABEL + SALT, LABEL + SALT + IV, p.length - 3]) await assert.rejects(read(forge(p, i, p[i] ^ 1)), code('EOPEN'))
})

test('the two fixed examples open', async () => {
    assert.equal((await open(fromText(FIXED_OPEN), { now: NOW })).text, SECRET)
    assert.equal((await read(fromText(FIXED_PASS))).text, SECRET)
})

test('a cut link is damage, and other text is not a secret', async () => {
    const t = FIXED_OPEN                          // fixed, because a 2 byte checksum misses 1 random cut in 65,536
    for (let n = 3; n < t.length; n++) assert.throws(() => inspect(fromText(t.slice(0, n)), { now: NOW }), code('EDAMAGED'))
    for (const x of ['', 'hello', '#abc123def456', 'https://send.sgit.ai/open/#river-cloud-3847']) assert.throws(() => fromText(x), code('EMARK'))
})

test('an unknown type, a newer version and a limit on openings are refused, not guessed', async () => {
    const b = await make()
    for (const t of [0, 4, 15]) assert.throws(() => inspect(forge(b, 0, 0x10 | t), { now: NOW }), code('ETYPE'))
    for (const v of [0, 2, 15]) assert.throws(() => inspect(forge(b, 0, v << 4 | 2), { now: NOW }), code('EVERSION'))
    await assert.rejects(read(forge(b, 4, 1)), code('ESERVER'))
})

test('for one person: the page knows what it needs, and refuses politely', async () => {
    const b = forge(await make(), 0, 0x13)
    assert.equal(inspect(b, { now: NOW }).needs, 'key')
    await assert.rejects(read(b), code('ENOTYET'))
    await assert.rejects(make({ opens: 'person' }), code('ENOTYET'))
})

test('an empty text, other alphabets and a long text come back whole', async () => {
    for (const text of ['', '\ufeffolá 🔑 пароль\n', 'long text, '.repeat(10000)])
        for (const b of [await make({ text }), await makeOpen({ text })]) assert.equal((await read(fromText(toText(b)))).text, text)
})

test('the secret, the template and the passphrase are never in clear in the bytes', async () => {
    for (const b of [await make({ template: 'gmail' }), await makeOpen({ template: 'gmail' })])
        for (const s of [SECRET, 'gmail', WORDS, 'tulip', 'maple']) { assert.ok(!has(b, s)); assert.ok(!toText(b).includes(Buffer.from(s).toString('base64url').slice(0, 6))) }
})

test('two seals of the same secret share only the label', async () => {
    const a = await makeOpen(), b = await makeOpen()
    assert.deepEqual(a.subarray(0, LABEL), b.subarray(0, LABEL))
    assert.notDeepEqual(a.subarray(LABEL, LABEL + KEY), b.subarray(LABEL, LABEL + KEY))
    assert.notDeepEqual(a.subarray(LABEL + KEY, LABEL + KEY + IV), b.subarray(LABEL + KEY, LABEL + KEY + IV))
})
