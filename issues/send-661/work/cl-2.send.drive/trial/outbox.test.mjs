/* A trial: two made-up people, each with an outbox in the pretend Google Drive of the tests. How to run it: ../README.md. No real account, and nothing leaves this machine. */
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { pretend } from './pretend-google.mjs'
import { start, end, visitor, origin, says, WAIT } from './browser.mjs'

const cleanup = []; before(start); after(async () => { for (const f of cleanup) f(); await end() })
const SEEN = {}          // what the README says, measured
/** One browser, signed in. In the page: google, P (the place of #508), O (outbox.mjs), send, kc, and me: a card with its keys, made here and now. */
async function person(g, name, given = null) {
    const v = await visitor({ server: false, lost: true }); await v.context.addInitScript(s => { try { localStorage.setItem('send.sgit.ai.google-test', s) } catch { /* the pretend Google's own page */ } }, JSON.stringify(g.settings))
    const { page } = v; g.o.account = { displayName: name, emailAddress: `${name.toLowerCase()}@example.com` }
    await page.goto(origin + '/admin/drive-check/'); const [p] = await Promise.all([page.waitForEvent('popup', { timeout: WAIT }), page.click('#trial-sign-in')]); await p.click('#yes'); await says(page, '#trial-says', /Send made in this Drive|No file that Send made/)
    const token = g.token, card = await page.evaluate(async ([name, given]) => {
        const at = document.querySelector('script[src*="drive-check"]').src, mod = x => import(new URL(x, at).href)
        const [google, own, { GOOGLE }, { drivePlace }, O, kc, { loadApi }] = await Promise.all(['google.js', 'google-identity.mjs', 'google-config.js', 'place-drive.mjs', 'outbox.mjs', '../secret/key-card.mjs', 'api.js'].map(mod)), send = await loadApi()
        const b64 = send.crypto.bytesToBase64url, un = send.crypto.base64urlToBytes
        const rsa = given ? null : await send.keys.makeKeyPair(), signing = given ? { privateKey: await crypto.subtle.importKey('jwk', given.jwk, { name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign']) } : await kc.makeSigningKey(), bytes = given ? un(given.card) : await kc.makeCard({ encryptKey: rsa.publicKey, signing, name })
        Object.assign(window, { google, O, kc, send, rsa, b64, un, me: { card: await kc.readCard(bytes), privateKey: signing.privateKey }, P: drivePlace({ google, own, at: GOOGLE, sealed: b => b.length === O.SIZE }),
            tried: async f => { try { return await f() } catch (e) { return e.code ?? e.why ?? String(e) } },
            /** My list, written over: it reads what is there, changes it, and begins again when another device of mine was faster. */
            change: async (box, f, slow = null) => { for (let i = 0; i < 5; i++) { const e = await entry(box.id), now = (await O.read({ ...ctx(box), bytes: new Uint8Array(await (await P.read(box.id)).arrayBuffer()), from: me.card, me: box.to })).list; await slow?.(); slow = null
                const w = await O.write({ ...ctx(box), me, to: box.to, list: f(now) }); try { await P.replace(box.id, new Blob([w.bytes]), { if: e.version }); return w.list } catch (x) { if (x.code !== 'ECHANGED') throw x; window.again = (window.again ?? 0) + 1 } } },
            ctx: box => ({ send, kc, key: box.key, c: box.c }), entry: async id => { for await (const some of P.list()) for (const e of some) if (e.id === id) return e },
            open: async (to) => { const s = await O.begin(send), w = await O.write({ send, kc, me, to, key: s.key, list: O.empty(s.c) }), e = await P.write(new Blob([w.bytes])); await google.share(e.id); return window.box = { ...s, id: e.id, to } },
            put: async (box, name, text, slow) => { const l = await send.lockFile({ bytes: new TextEncoder().encode(text), filename: name }), { fileId } = await google.put(l.payload); await google.share(fileId); await change(box, now => O.withFile(now, { id: fileId, key: l.keyString, name, size: text.length, at: Date.now() }), slow); return fileId },
            look: async () => { const r = await O.read({ ...ctx(theirs), bytes: await google.get(theirs.id), from: theirs.from, me: me.card, seen: theirs.seen }); theirs.seen = r.seen; return r },
            take: async f => { const got = await send.openFile(await google.get(f.id), f.key); return [got.filename, new TextDecoder().decode(got.bytes)] } })
        return { card: b64(bytes), jwk: await crypto.subtle.exportKey('jwk', signing.privateKey) }
    }, [name, given])
    return { name, v, page, token, ...card }
}
/** The one picture that goes each way: signed by one, encrypted for the other, with seal() of the API as every secret for one person. Gives its bytes as text. */
const swap = async (a, b) => {
    const sealed = await a.page.evaluate(async card => { const to = await kc.readCard(un(card)), s = await open(to), text = O.invite(s), { bytes } = await kc.signRecord({ send, signer: { privateKey: me.privateKey }, from: me.card, to, content: new TextEncoder().encode('\n' + text), purpose: 'secret' }); return send.secret.toText(await send.secret.seal({ text: `${b64(bytes)}\n\n${text}`, template: 'signed', opens: 'person', to: to.encryptKey, endsAt: null })) }, b.card)
    await b.page.evaluate(async ([sealed, card]) => { const from = await kc.readCard(un(card)), { text } = await send.secret.open(send.secret.fromText(sealed), { privateKey: rsa.privateKey }), [record, template, ...rest] = text.split('\n'), said = rest.join('\n'); await kc.readRecord({ bytes: un(record), from, me: me.card, content: new TextEncoder().encode(`${template}\n${said}`), purpose: 'secret' }); window.theirs = { ...O.invited(said), from, seen: null } }, [sealed, a.card]); return sealed
}
const calls = (g, from) => g.log.slice(from).filter(x => x.method !== 'OPTIONS' && /^\/(drive|upload)\//.test(x.url))
const close = (...all) => Promise.all(all.map(x => x.v.context.close()))
async function pair() { const g = await pretend({}, { origin, cleanup }), ana = await person(g, 'Ana'), rui = await person(g, 'Rui'); SEEN.picture = (await swap(ana, rui)).length; await swap(rui, ana); return { g, ana, rui } }

test('ten files with no picture after the first one each way; Rui reads with no sign-in, writes only in his own, and his receipt comes back', async () => {
    const { g, ana, rui } = await pair(), files = []
    let at = g.log.length; for (let i = 1; i <= 10; i++) { files.push(await ana.page.evaluate(i => put(box, `shed ${i}.txt`, `made-up words ${i}`), i)); if (i === 1) { SEEN.send = calls(g, at).length; assert.ok(calls(g, at).every(x => !x.headers.authorization || x.headers.authorization === 'Bearer ' + ana.token)) } }
    at = g.log.length; const seen = await rui.page.evaluate(async () => { const { list, fresh } = await look(); return { fresh, n: list.n, names: list.files.map(f => f.name), all: await Promise.all(list.files.map(take)), again: (await look()).fresh } })
    assert.equal(seen.fresh, true); assert.equal(seen.again, false); assert.equal(seen.names.length, 10); assert.deepEqual(new Set(seen.all.map(String)), new Set(files.map((_, i) => `shed ${i + 1}.txt,made-up words ${i + 1}`)))
    assert.ok(calls(g, at).every(x => x.method === 'GET' && !x.headers.authorization), 'reading needs no sign-in')
    at = g.log.length; await rui.page.evaluate(id => change(box, now => O.withReceipt(now, id, Date.now())), files[9]); SEEN.receipt = calls(g, at).length
    const id = await rui.page.evaluate(() => box.id), writes = calls(g, at).filter(x => x.method !== 'GET'); assert.ok(writes.length === 1 && writes[0].url.includes(id) && writes[0].headers.authorization === 'Bearer ' + rui.token, 'only his own list')
    assert.deepEqual(await ana.page.evaluate(async () => (await look()).list.got.map(x => x[0])), [files[9]]); await close(ana, rui)
})
test('what a stranger with the address, and Google, can see: one size, whether it is empty or full of the longest names; no name, no key, no word', async () => {
    const { g, ana, rui } = await pair(), id = await ana.page.evaluate(() => box.id), sizes = [g.files.get(id).data.length]
    await ana.page.evaluate(() => change(box, now => { for (let i = 0; i < 60; i++) now = O.withReceipt(O.withFile(now, { id: ('1' + i).padEnd(44, 'x'), key: 'k'.repeat(43), name: '"'.repeat(255), size: 1e8, at: 1e12 + i }), ('2' + i).padEnd(44, 'y'), 1e12 + i); return now }))
    const f = g.files.get(id); sizes.push(f.data.length); assert.deepEqual(sizes, [65536, 65536]); assert.equal(await rui.page.evaluate(async () => (await look()).list.files.length), 50)
    const fps = [ana, rui].map(x => x.page.evaluate(() => me.card.fingerprint.slice(7))); for (const w of ['files', '"n"', 'Ana', 'Rui', ...await Promise.all(fps)]) assert.ok(!f.data.includes(w)); assert.match(f.name, /^Send, encrypted file, /); assert.deepEqual(Object.keys(f.appProperties).sort(), ['kind', 'v']); await close(ana, rui)
})
test('refused: an old list given again, another list with the same number, one bit changed, a list of somebody else with the right key, one from another conversation', async () => {
    const { g, ana, rui } = await pair(), id = await ana.page.evaluate(() => box.id), f = g.files.get(id), first = f.data; await ana.page.evaluate(() => put(box, 'one.txt', 'one')); const good = f.data; await rui.page.evaluate(() => look())
    const say = async data => { f.data = data; return rui.page.evaluate(() => tried(async () => (await look()).list.n)) }
    assert.equal(await say(first), 'EOLD'); const bit = Buffer.from(good); bit[9000] ^= 1; assert.equal(await say(bit), 'EDAMAGED'); assert.equal(await say(good.subarray(1)), 'EFORM')
    const forged = await rui.page.evaluate(async () => { const c = { send, kc, key: theirs.key, to: me.card }, other = { ...O.empty(theirs.c), n: 7 }; return Array.from((await O.write({ ...c, me, list: other })).bytes) }); assert.equal(await say(Buffer.from(forged)), 'ENOTTHEIRS', 'whoever has the key of the list still cannot write as Ana')
    const made = async more => Buffer.from(await ana.page.evaluate(async more => Array.from((await O.write({ send, kc, me, to: box.to, key: box.key, list: { ...O.empty(box.c), n: 1, ...more } })).bytes), more))
    assert.equal(await say(await made({})), 'EOLD', 'the same number, other content'); assert.equal(await say(await made({ n: 9, c: 'A'.repeat(22) })), 'ENOTTHEIRS'); assert.equal(await say(good), 2, 'and the good one still counts'); await close(ana, rui)
})
test('a list is no letter and a letter is no list; a name that turns or hides letters is refused', async () => {
    const { ana, rui } = await pair(), r = await ana.page.evaluate(async card => { const to = await kc.readCard(un(card)), body = new TextEncoder().encode('made up'), sign = purpose => kc.signRecord({ send, signer: { privateKey: me.privateKey }, from: me.card, to, content: body, purpose }), out = {}
        for (const [as, wanted] of [['list', 'text'], ['text', 'list'], ['file', 'list'], ['list', 'list']]) out[as + ' as ' + wanted] = await tried(async () => (await kc.readRecord({ bytes: (await sign(as)).bytes, from: me.card, me: to, content: body, purpose: wanted })).purpose)
        const named = name => tried(async () => (await O.write({ ...ctx(box), me, to, list: O.withFile(O.empty(box.c), { id: '1'.repeat(33), key: 'k'.repeat(43), name, size: 1, at: 1 }) })).list.n); out.names = [await named('fdp\u202eexe.txt'), await named('a\u200bb'), await named('a\u0001'), await named('família 👩\u200d👧.jpg')]; return out }, rui.card)
    assert.deepEqual(r, { 'list as text': 'record', 'text as list': 'record', 'file as list': 'record', 'list as list': 'list', names: ['EFORM', 'EFORM', 'EFORM', 1] }); await close(ana, rui)
})
test('a new key for the box: Rui is led to the new list with no picture; whoever has only the old key is not', async () => {
    const { g, ana, rui } = await pair(); await ana.page.evaluate(() => put(box, 'before.txt', 'one')); await rui.page.evaluate(() => look()); const old = await ana.page.evaluate(() => box.id)
    await ana.page.evaluate(async () => { const was = box, now = (await O.read({ ...ctx(was), bytes: new Uint8Array(await (await P.read(was.id)).arrayBuffer()), from: me.card, me: was.to })).list, key = (await O.begin(send)).key, w = await O.write({ send, kc, me, to: was.to, key, list: { ...now, n: now.n + 1 } }), e = await P.write(new Blob([w.bytes])); await google.share(e.id)
        window.box = { c: was.c, key, id: e.id, to: was.to }; const gone = await O.moved({ send, to: was.to, list: now, next: box }); await change(was, () => gone); await put(box, 'after.txt', 'two') })
    const thief = await rui.page.evaluate(async () => { const { list } = await look(), other = (await send.keys.makeKeyPair()).privateKey; return { files: list.files.length, says: await tried(() => O.follow({ send, list, privateKey: other })) } }); assert.deepEqual(thief, { files: 0, says: 'ENOKEY' })
    const names = await rui.page.evaluate(async () => { const { list } = await look(); Object.assign(theirs, await O.follow({ send, list, privateKey: rsa.privateKey })); return (await look()).list.files.map(f => f.name) }); assert.deepEqual(names, ['after.txt', 'before.txt']); assert.equal(g.files.get(old).data.length, 65536); await close(ana, rui)
})
test('two devices of Ana put a file in at the same moment: both are in the list', async () => {
    const { ana, rui, g } = await pair(), two = await person(g, 'Ana', { card: ana.card, jwk: ana.jwk }), box = await ana.page.evaluate(() => ({ c: window.box.c, key: window.box.key, id: window.box.id }))
    await two.page.evaluate(async ([box, card]) => { window.box = { ...box, to: await kc.readCard(un(card)) } }, [box, rui.card])
    await ana.page.exposeFunction('meanwhile', () => two.page.evaluate(() => put(window.box, 'from the phone.txt', 'b'))); await ana.page.evaluate(() => put(window.box, 'from the computer.txt', 'a', () => meanwhile()))
    assert.equal(await ana.page.evaluate(() => window.again), 1); assert.deepEqual((await rui.page.evaluate(async () => (await look()).list.files.map(f => f.name))).sort(), ['from the computer.txt', 'from the phone.txt']); await close(ana, rui, two)
})
test('Ana ends it: first said in the list, then the sharing stops; the bin alone does not stop it', async () => {
    const { ana, rui, g } = await pair(); await ana.page.evaluate(() => change(box, now => ({ ...now, over: true, files: [] }))); assert.equal(await rui.page.evaluate(async () => (await look()).list.over), true)
    await ana.page.evaluate(() => P.bin(box.id)); assert.equal(g.files.get(await ana.page.evaluate(() => box.id)).trashed, true); assert.equal(await rui.page.evaluate(() => tried(async () => (await look()).list.n)), 2, 'in the bin, and still readable for whoever has the address')
    await ana.page.evaluate(() => google.remove(box.id)); assert.equal(await rui.page.evaluate(() => tried(look)), 'gone'); await close(ana, rui)
})
after(() => console.log('# measured ' + JSON.stringify(SEEN)))
