/* What only a vault does, on a made-up one: no access key, a stop at each step, many at once, what is left after deleting, other programs in the same vault, and what a saving costs.
 *   SEND_API=<checkout of the API> node --test vault/only-here.test.mjs */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { world, vault, lib } from './world.mjs'
const all = async p => { const out = []; for await (const x of p.list()) out.push(...x); return out }, code = f => f().then(() => 'done', e => e.code), text = async b => (await b.text()).slice(7)
const on = (name, f) => test(name, async t => { const w = await world(); try { await f(w, t) } finally { await w.close() } })

on('without the access key: everything can be read, and nothing written', async w => {
    const e = await w.device().write(w.seal('one')), p = w.device({ token: 'made-up and wrong' }); assert.equal(p.can().write, true, 'nobody knows it before the first try'); assert.equal(await text(await p.read(e.id)), 'one'); assert.equal((await all(p)).length, 1)
    for (const f of [() => p.write(w.seal('x')), () => p.replace(e.id, w.seal('x'), { if: e.version }), () => p.bin(e.id), () => p.remove(e.id)]) assert.equal(await code(f), 'ESIGNEDOUT'); assert.equal(p.can().write, false); assert.equal(w.device({ token: '' }).can().write, false); assert.equal((await all(p)).length, 1)
})
on('a stop at each step of a write, before the request goes and after it arrived: no file, and its bytes are gone', async (w, t) => {
    const p = w.device(); await p.write(w.seal('one')); w.calls.n = 0; await p.write(w.seal('two')); const steps = w.calls.n, n = (await all(p)).length, left = { hook: [], after: [] }
    for (const when of ['hook', 'after']) for (let i = 1; i <= steps; i++) {
        const c = new AbortController(), before = new Set(await w.orphans()); w.calls.n = 0; w.calls[when] = k => { if (k === i) { c.abort(); if (when === 'after') throw new TypeError('Failed to fetch') } }; assert.equal(await code(() => p.write(w.seal('stopped ' + i), { signal: c.signal })), 'EABORT', `step ${i}`); w.calls[when] = null; await new Promise(r => setTimeout(r, 20))
        assert.equal((await all(p)).length, n, `step ${i}`); left[when].push((await w.orphans()).filter(x => !before.has(x)).length) }
    t.diagnostic(`${steps} requests for a write; objects that no list names after a stop at each: ${left.hook.join(' ')} | ${left.after.join(' ')}`); assert.ok(left.hook.every((x, i) => x <= (i === steps - 1 ? 3 : 0)), 'the bytes of the file do not stay')
})
on('an answer that gets lost at each step of a write: it is said truly, and a second try leaves one file', async (w, t) => {
    const p = w.device(), said = []; await p.write(w.seal('one')); w.calls.n = 0; await p.write(w.seal('two')); const steps = w.calls.n
    for (let i = 1; i <= steps; i++) { const id = await p.newId(), try1 = () => p.write(w.seal('lost ' + i), { id }), is = async () => (await all(p)).filter(e => e.id === id).length; w.calls.n = 0; w.calls.after = k => { if (k === i) throw new TypeError('Failed to fetch') }; const r = await code(try1); w.calls.after = null; said.push(r); assert.equal(await is(), r === 'done' ? 1 : 0, `step ${i}: ${r}`); await try1(); assert.equal(await is(), 1); assert.equal(await text(await p.read(id)), 'lost ' + i) } t.diagnostic(said.join(' ')); assert.equal(said.at(-1), 'done')
})
on('twelve devices that write in the same moment: all twelve files are there', async (w, t) => {
    const r = await Promise.allSettled(Array.from({ length: 12 }, (_, i) => w.device().write(w.seal('from ' + i)))), good = r.filter(x => x.status === 'fulfilled').length, list = await all(w.device()); assert.equal(list.length, good, 'what was said to be there is there, and no more'); t.diagnostic(`${good} of 12 came through, with ${w.calls.n} requests and ${w.server.stats.conflicts} times "somebody was quicker"; ${(await w.orphans()).length} objects are left that no list names`)
})
on('remove: the content is gone from the server, and its line stays in the history for whoever has the reading key', async (w, t) => {
    const p = w.device(), e = await p.write(w.seal('one')); await p.remove(e.id); assert.ok(!w.server.files(w.vaultId).some(f => f.endsWith(e.version)), 'the object is deleted')
    const v = await vault.openReadOnly(w.http, w.readKey), log = await v.logCommits({ limit: 9 }), old = await v.listTreeAt(log[1].id, '/send-kept'); assert.match(old[0].name, new RegExp(e.id)); t.diagnostic(`in the history: ${old[0].name}, ${old[0].size} bytes`)
    await assert.rejects(new lib.ObjectStore(w.http, w.vaultId, null)._sgSend.vaultRead(w.vaultId, 'bare/data/' + e.version).then(b => { if (b === null) throw new Error('gone') }), /gone/)
})
on('a stop, or a lost answer, at each step of remove and of replace: the file is whole or gone, and never a line without its bytes', async (w, t) => {
    const p = w.device(), said = new Set()
    for (const when of ['hook', 'after']) for (const what of ['remove', 'replace']) for (let i = 1; i <= 14; i++) {
        const e = await p.write(w.seal('one')); w.calls.n = 0; w.calls[when] = k => { if (k === i) throw new TypeError('Failed to fetch') }; const r = await code(() => what === 'remove' ? p.remove(e.id) : p.replace(e.id, w.seal('two'), { if: e.version })); w.calls[when] = null; said.add(`${what} ${r}`)
        const line = (await all(p)).find(x => x.id === e.id); if (line) assert.match(await text(await p.read(e.id)), /^(one|two)$/, `${what}, step ${i}`); else assert.equal(what, 'remove'); if (r === 'done') assert.equal(what === 'remove' ? line : await text(await p.read(e.id)), what === 'remove' ? undefined : 'two')
    } t.diagnostic([...said].join(', '))
})
on('bin: the content stays, and whoever has the reading key can still open it', async w => { const p = w.device(), e = await p.write(w.seal('one')); await p.bin(e.id); const v = await vault.openReadOnly(w.http, w.readKey), [f] = await vault.listFolder(v, '/send-bin'); assert.equal(new TextDecoder().decode(await vault.readFile(v, '/send-bin', f.name)), 'sealed:one', 'the encrypted bytes, and not the file') })
on('the library of the vault reads what we wrote, and what it writes with publish() goes beside ours', async w => {
    const p = w.device(), v = await vault.openVault(w.http, w.vaultKey, { cloneBranch: 'send-made-up' }), e = await p.write(w.seal('one')); await vault.writeFile(v, '/', 'note.txt', 'of somebody else'); await vault.publish(v); const f = await p.write(w.seal('two'))
    assert.deepEqual((await all(p)).map(x => x.id).sort(), [e.id, f.id].sort()); const again = await vault.openVault(w.http, w.vaultKey, { cloneBranch: 'send-again' }); assert.equal(await vault.readText(again, '/', 'note.txt'), 'of somebody else')
})
on('another program that uses push(), as the page of the vault does: our file drops out of the list, although we said that it is there', async (w, t) => {
    const p = w.device(), v = await vault.openVault(w.http, w.vaultKey, { cloneBranch: 'send-made-up' }); await p.write(w.seal('one')); await vault.writeFile(v, '/', 'note.txt', 'of somebody else'); await v.push(); const n = (await all(p)).length; t.diagnostic(`files of ours in the list after it: ${n} of 1`); assert.equal(n, 0)
})
test('what the list and one saving cost, by how many files there are', async t => {
    for (const n of [1, 100, 510, 2000]) { const w = await world(); try { await w.fill(n); const p = w.device(), took = async f => { Object.assign(w.calls, { n: 0, up: 0, down: 0 }); const t0 = performance.now(); await f(); return `${w.calls.n} requests, ${Math.round(w.calls.up / 1024)} KB up, ${Math.round(w.calls.down / 1024)} KB down, ${Math.round(performance.now() - t0)} ms` }
        t.diagnostic(`${n} files: the list ${await took(() => all(p))}; one saving ${await took(() => p.write(w.seal('one')))}`); assert.equal((await all(p)).length, n + 1) } finally { await w.close() } }
})
on('4 MB, the largest that goes in: up and down, byte for byte', async (w, t) => { const b = new Uint8Array(4 * 1024 * 1024); b.set(new TextEncoder().encode('sealed:')); for (let i = 7; i < b.length; i += 997) b[i] = i; const p = w.device(), e = await p.write(new Blob([b])), got = new Uint8Array(await (await p.read(e.id)).arrayBuffer()); assert.ok(Buffer.from(got).equals(Buffer.from(b))); t.diagnostic(`${w.calls.up} bytes up for ${b.length}`) })
