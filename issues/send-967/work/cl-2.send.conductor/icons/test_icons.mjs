/* node --test test_icons.mjs. SITE=<a checkout of the site>: also that the page names a card by the same 16 bytes as the site. */
import { test } from 'node:test'; import assert from 'node:assert/strict'; import { randomBytes } from 'node:crypto'; import path from 'node:path'
import { icon, drawing, traits, familyOf, FAMILIES } from './icons.mjs'
test('the same key gives the same icon, as bytes and as text, and the words say what is drawn', () => {
    for (let i = 0; i < 300; i++) { const id = randomBytes(16), one = icon(id); assert.equal(icon(id.toString('hex')), one); assert.equal(traits(id).family, familyOf(id)) }
    for (const family of Object.keys(FAMILIES)) { const seen = new Map(); for (let i = 0; i < 3000; i++) { const id = randomBytes(16), words = JSON.stringify(traits(id, { family })), d = drawing(id, { family }); if (seen.has(words)) assert.equal(seen.get(words), d); seen.set(words, d) } }
})
test('every icon is whole: no number that is none, nothing that loads, runs or says something, and light', () => {
    for (const family of Object.keys(FAMILIES)) for (let i = 0; i < 2000; i++) { const s = icon(randomBytes(16), { family, round: i % 2 === 0, size: 24 }); assert.doesNotMatch(s, /NaN|undefined|null|var\(|<script|<text|<image|href|\son\w+=/); assert.ok(s.length < 4000, `${family} ${s.length}`) }
})
test('what is no name of a card is refused', () => { for (const bad of ['', 'abc', 'zz'.repeat(16), new Uint8Array(15), null, undefined]) assert.throws(() => icon(bad), TypeError); for (const family of ['constructor', 'x']) assert.throws(() => icon(randomBytes(16), { family }), TypeError) })
test('the 16 bytes on the page are the ones of a card on the site', { skip: !process.env.SITE }, async () => {
    const K = await import(path.resolve(process.env.SITE, 'website/assets/secret/key-card.mjs')), sub = crypto.subtle, e = await sub.generateKey({ name: 'RSA-OAEP', modulusLength: 4096, publicExponent: Uint8Array.of(1, 0, 1), hash: 'SHA-256' }, true, ['encrypt', 'decrypt']), signing = await K.makeSigningKey(), card = await K.readCard(await K.makeCard({ encryptKey: e.publicKey, signing, name: 'Ana Made-Up' }))
    const all = Buffer.concat([Buffer.from('send.sgit.ai compare v2\n'), Buffer.from(await sub.exportKey('spki', e.publicKey)), Buffer.from(await sub.exportKey('spki', signing.publicKey))]); assert.deepEqual([...card.id], [...new Uint8Array(await sub.digest('SHA-256', all)).subarray(0, 16)]); assert.ok(icon(card.id))
})
