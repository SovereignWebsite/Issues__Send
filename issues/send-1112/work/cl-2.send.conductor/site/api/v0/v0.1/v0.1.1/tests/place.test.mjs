/* The place against the pretend Dropbox. node --test, in the folder of the version. Nothing here goes to the network. */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { dropboxPlace, LIMITS } from '../dropbox.mjs'
import { CODES } from '../fault.mjs'
import { contentHash } from '../content-hash.mjs'
import { pretendDropbox, ASSUMED } from './pretend.mjs'

const B = t => new Blob([t]), sleep = async () => {}, all = async (p, o) => { const out = []; for await (const page of p.list(o)) out.push(...page); return out }
const device = box => dropboxPlace({ token: box.token, fetch: box.fetch, sleep })
const is = code => e => { assert.ok(CODES.includes(e.code), `${e.code} is not in the list`); assert.equal(e.code, code); return true }

test('the hash is that of Dropbox: nothing, one block, and more than one', async () => {
    assert.equal(await contentHash(B('')), 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855')          // the example in Dropbox's specification
    const { createHash } = await import('node:crypto'), h = (...b) => { const x = createHash('sha256'); b.forEach(y => x.update(y)); return x.digest() }, big = Buffer.alloc(9_711_423, 7), M = 4194304
    assert.equal(await contentHash(new Blob([big])), h(h(big.subarray(0, M)), h(big.subarray(M, 2 * M)), h(big.subarray(2 * M))).toString('hex'))
})

for (const moveChangesRev of ASSUMED.moveChangesRev) test(`put, list, read, rename, move, delete and bring back (a move changes the version: ${moveChangesRev})`, async () => {
    const box = pretendDropbox({ moveChangesRev }), p = device(box)
    const e = await p.write({ name: 'carta à Ana 💌.sealed', folder: 'letters', made: '2026-12-31T10:00:00.123Z' }, B('one'))
    assert.deepEqual({ ...e, id: 0, version: 0, changed: 0 }, { id: 0, place: 'dropbox', name: 'carta à Ana 💌.sealed', size: 3, made: '2026-12-31T10:00:00Z', changed: 0, folder: 'letters', version: 0 }); assert.match(e.id, /^id:/)
    assert.deepEqual(await all(p), [e]); assert.equal(await (await p.read(e.id)).text(), 'one'); assert.deepEqual(await all(p, { folder: '' }), []); assert.deepEqual(await all(p, { folder: 'letters' }), [e]); assert.deepEqual(await all(p, { folder: 'nothing here' }), [])
    const r = await p.rename(e.id, 'for Ana.sealed', { if: e.version }); assert.equal(r.entry.name, 'for Ana.sealed'); assert.equal(r.entry.id, e.id); assert.equal(r.entry.folder, 'letters')
    assert.equal((await r.undo()).name, e.name)
    const [now] = await all(p), m = await p.move(e.id, 'kept/2026', { if: now.version }); assert.equal(m.entry.folder, 'kept/2026'); assert.equal((await m.undo()).folder, 'letters')
    const b = await p.bin(e.id); assert.deepEqual(await all(p), []); await assert.rejects(p.read(e.id), is('ENOTFOUND')); const back = await b.undo(); assert.equal(back.name, e.name); assert.equal(await (await p.read(back.id)).text(), 'one')
    assert.deepEqual(await p.remove(back.id), {}); assert.deepEqual(await all(p), [])
})

test('a write never goes over a file: the same name gives two, and so do the same bytes', async () => {
    const p = device(pretendDropbox()), a = await p.write({ name: 'x.txt' }, B('same')), b = await p.write({ name: 'x.txt' }, B('same')), c = await p.write({ name: 'X.TXT' }, B('other'))
    assert.equal(new Set([a.id, b.id, c.id]).size, 3); assert.deepEqual([a.name, b.name, c.name], ['x.txt', 'x (1).txt', 'X (2).TXT']); assert.equal(await (await p.read(a.id)).text(), 'same')
})

test('two devices, one list: the older write is refused, and the merged one goes in', async () => {
    const box = pretendDropbox(), one = device(box), two = device(box), e = await one.write({ name: 'list.json' }, B('["a"]')), seen = (await all(two))[0]
    const after = await two.write({}, B('["a","b"]'), { id: e.id, if: seen.version }); assert.equal(after.id, e.id); assert.notEqual(after.version, e.version)
    await assert.rejects(one.write({}, B('["a","c"]'), { id: e.id, if: e.version }), is('ECHANGED')); assert.equal(await (await one.read(e.id)).text(), '["a","b"]'); assert.equal((await all(one)).length, 1, 'no "conflicted copy" beside it')
    await one.write({}, B('["a","b","c"]'), { id: e.id, if: after.version }); assert.equal(await (await two.read(e.id)).text(), '["a","b","c"]')
    await assert.rejects(two.write({}, B('["a","b"]'), { id: e.id, if: after.version }), is('ECHANGED'))
})
test('two devices at the same moment: one of twenty wins, and nothing is lost without a word', async () => {
    const box = pretendDropbox(), e = await device(box).write({ name: 'l' }, B('0')), r = await Promise.allSettled(Array.from({ length: 20 }, (_, i) => device(box).write({}, B('n' + i), { id: e.id, if: e.version })))
    assert.equal(r.filter(x => x.status === 'fulfilled').length, 1); for (const x of r) if (x.status === 'rejected') is('ECHANGED')(x.reason)
})
test('an older device cannot bring back what another one deleted, or delete what another one changed', async () => {
    const box = pretendDropbox(), one = device(box), two = device(box), e = await one.write({ name: 'l' }, B('1')); await two.bin(e.id, { if: e.version }); await assert.rejects(one.write({}, B('2'), { id: e.id, if: e.version }), is('ECHANGED')); assert.equal((await all(one)).length, 0)
    const f = await one.write({ name: 'm' }, B('1')); await two.write({}, B('2'), { id: f.id, if: f.version }); for (const act of [() => one.bin(f.id, { if: f.version }), () => one.remove(f.id, { if: f.version }), () => one.rename(f.id, 'n', { if: f.version }), () => one.move(f.id, 'n', { if: f.version })]) await assert.rejects(act(), is('ECHANGED')); assert.equal((await all(one))[0].name, 'm')
})
test('bringing back does not go over a new file with the old name', async () => {
    const p = device(pretendDropbox()), b = await p.bin((await p.write({ name: 'a' }, B('old'))).id), n = await p.write({ name: 'a' }, B('new')); await assert.rejects(b.undo(), is('ECHANGED')); assert.equal(await (await p.read(n.id)).text(), 'new')
})
test('without id and if together nothing is written over, and a name cannot leave its folder', async () => {
    const box = pretendDropbox(), p = device(box), e = await p.write({ name: 'a' }, B('1')), n = box.calls.length; await assert.rejects(p.write({}, B('2'), { id: e.id }), is('ECANNOT')); await assert.rejects(p.write({ name: 'a' }, B('2'), { if: e.version }), is('ECANNOT'))
    for (const name of ['', ' ', '..', '.', 'a/b', 'a\\b', 'a\nb', 'x'.repeat(256), undefined, 5]) { await assert.rejects(p.write({ name }, B('2')), is('ECANNOT')); await assert.rejects(p.rename(e.id, name), is('ECANNOT')) } await assert.rejects(p.write({ name: 'a', folder: '../..' }, B('2')), is('ECANNOT'))
    for (const id of ['/a', 'a', '', undefined, 'rev:aaaaaaaaa']) for (const act of [() => p.read(id), () => p.bin(id), () => p.rename(id, 'z')]) await assert.rejects(act(), is('ENOTFOUND')); assert.equal(box.calls.length, n, 'nothing was asked of Dropbox')
})
test('only capitals change: Dropbox cannot, so it is said and nothing is renamed', async () => { const p = device(pretendDropbox()), e = await p.write({ name: 'ana.txt' }, B('1')); await assert.rejects(p.rename(e.id, 'Ana.txt'), is('ECANNOT')); assert.equal((await p.rename(e.id, 'ana.txt')).entry.name, 'ana.txt') })
test('what cannot be kept is named, not lost in silence', async () => {
    const p = device(pretendDropbox()); assert.deepEqual((await p.write({ name: 'a', kind: 'image/png', words: { for: 'Ana' } }, B('1'), { from: 'id:x' })).lost, ['kind', 'words', 'from']); assert.equal('lost' in await p.write({ name: 'a' }, B('1')), false); await assert.rejects(p.words(), is('ECANNOT')); assert.equal(p.can().words, null); assert.equal(p.can().forGood, false)
})
test('500 files come in pages, each once, and none is downloaded for it', async () => { const box = pretendDropbox({ page: 77 }), p = device(box); for (let i = 0; i < 500; i++) await p.write({ name: `f${i}`, folder: i % 2 ? 'odd' : '' }, B(String(i))); let pages = 0; const seen = new Set(); for await (const l of p.list()) { pages++; l.forEach(e => seen.add(e.id)) } assert.equal(seen.size, 500); assert.equal(pages, 7); assert.ok(!box.calls.includes('files/download')) })
test('a large file goes up in parts, with progress, and comes back the same', async () => {
    const box = pretendDropbox(), p = device(box), big = new Uint8Array(2 * LIMITS.part + 5).map((_, i) => i * 7), steps = [], down = [], e = await p.write({ name: 'film' }, new Blob([big]), { progress: (a, b) => steps.push([a, b]) }); assert.deepEqual(steps.map(s => s[0]), [LIMITS.part, 2 * LIMITS.part, big.length]); assert.equal(e.size, big.length)
    assert.deepEqual(new Uint8Array(await (await p.read(e.id, { progress: a => down.push(a) })).arrayBuffer()), big); assert.equal(down.at(-1), big.length)
    for (const n of [LIMITS.part, LIMITS.part + 1, 2 * LIMITS.part]) assert.equal((await p.write({ name: 'edge' }, new Blob([big.subarray(0, n)]))).size, n)
})
test('too large, no room, damaged, signed out, no connection: each says which', async () => {
    const box = pretendDropbox(), p = device(box), e = await p.write({ name: 'a' }, B('abc')); await assert.rejects(p.write({ name: 'b' }, { size: LIMITS.largest + 1 }), is('ETOOLARGE'))
    for (const [what, code, act] of [['full', 'EROOM', () => p.write({ name: 'b' }, B('1'))], ['damaged', 'EDAMAGED', () => p.read(e.id)], ['signedOut', 'ESIGNEDOUT', () => all(p)], ['offline', 'EOFFLINE', () => all(p)]]) { box.make = { [what]: true }; await assert.rejects(act(), is(code)); box.make = {} } assert.equal((await all(p)).length, 1)
})
test('the answer of a write is lost on the way: it is not sent again by itself, and the page can look', async () => { const box = pretendDropbox(), p = device(box); box.make = { cutAfterWrite: true }; await assert.rejects(p.write({ name: 'a' }, B('1')), e => is('EOFFLINE')(e) && /not known/.test(e.message)); box.make = {}; assert.equal((await all(p)).length, 1) })
test('Dropbox is busy: we wait as long as it says, three times, and then say so', async () => {
    const box = pretendDropbox(), waits = [], p = dropboxPlace({ token: box.token, fetch: box.fetch, sleep: async ms => { waits.push(ms) } }); box.make = { tooManyWrites: 2 }; await p.write({ name: 'a' }, B('1')); assert.deepEqual(waits, [1000, 1000]); assert.equal((await all(p)).length, 1)
    box.make = { busy: 300 }; await assert.rejects(all(p), e => is('EBUSY')(e) && e.retryAfter === 300); assert.equal(waits.length, 2, 'five minutes are not waited for')
})
test('a server that never answers has an end, also in the middle of a file', async () => {
    const box = pretendDropbox(), p = dropboxPlace({ token: box.token, fetch: box.fetch, sleep, silence: 40 }), e = await p.write({ name: 'a' }, B('abc')), t = Date.now(), why = w => x => { is('EOFFLINE')(x); assert.equal(x.why, w); return true }
    box.make = { slow: 5000 }; await assert.rejects(all(p), why('no answer')); await assert.rejects(p.read(e.id), why('no answer')); await assert.rejects(p.write({ name: 'b' }, B('1')), why('not known if it arrived')); box.make = { stuck: true }; await assert.rejects(p.read(e.id), why('no answer')); assert.ok(Date.now() - t < 3000); box.make = {}; assert.equal(await (await p.read(e.id)).text(), 'abc')
})
test('stop: before, and in the middle', async () => { const box = pretendDropbox(), p = device(box), e = await p.write({ name: 'a' }, B('1')), c = new AbortController(); box.make = { slow: 200 }; const r = p.read(e.id, { signal: c.signal }); setTimeout(() => c.abort(), 20); await assert.rejects(r, is('EABORT')); await assert.rejects(p.write({ name: 'b' }, B('1'), { signal: c.signal }), is('EABORT')); box.make = {}; assert.equal((await all(p)).length, 1) })
test('no message has a name, a word of the file or the token in it, and only two addresses are asked', async () => {
    const box = pretendDropbox(), asked = new Set(), p = dropboxPlace({ token: box.token, sleep, fetch: (a, o) => { asked.add(new URL(a).host); assert.ok(!a.includes('secret-name')); return box.fetch(a, o) } }), e = await p.write({ name: 'secret-name' }, B('secret-word')), t = await box.token()
    for (const make of ['full', 'signedOut', 'offline', 'damaged']) { box.make = { [make]: true }; for (const act of [() => p.write({ name: 'secret-name' }, B('secret-word')), () => p.read(e.id), () => p.rename(e.id, 'secret-name 2')]) await act().catch(x => { assert.ok(!`${x} ${x.stack} ${JSON.stringify(x)}`.includes('secret-')); assert.ok(!`${x}${JSON.stringify(x)}`.includes(t)) }) } assert.deepEqual([...asked].sort(), ['api.dropboxapi.com', 'content.dropboxapi.com'])
})
