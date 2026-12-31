/* outbox.mjs: a trial of the format of an outbox (Issues__Send #661, part 3). Not in Send, and not read by security yet.
 *
 * One list for each conversation and each direction. Ana's list for Rui lies in Ana's Google Drive, shared by its address. It is always SIZE bytes:
 *
 *   IV (12) | AES-GCM with the key of this list, label LABEL ( length of the record (2) | length of the body (4) | record | body | zeros ) | tag (16)
 *
 *   record   signRecord() of key-card.mjs: signed by Ana's card, for Rui's card, over the SHA-256 of the body. Its purpose is "list", 4, which key-card.mjs does not have yet: run.sh adds it
 *   body     JSON { v: 1, c, n, files: [{ id, key, name, size, at }], got: [[id, at]], over?, moved? }     the newest first
 *            c: which conversation. n: goes up with each writing. got: the receipts, for files of the other list.  over: she ended it.
 *            moved: the box has a new address and a new key: the text of invite(), locked for the reader's own key. Whoever has only the old key of the list cannot open it
 *
 * The address and the key of the list go over once, in a signed picture for one person: invite(). Each file has its own key, as every file of Send. */
export const SIZE = 65536, MOST = 50, LABEL = 'send.sgit.ai outbox v1', PURPOSE = 'list'
const enc = s => new TextEncoder().encode(s), ID = /^[\w-]{20,80}$/, KEY = /^[\w-]{43}$/, C = /^[\w-]{22}$/
/** What a name may not have: control characters, and the invisible ones that turn or hide letters. The two joiners stay: some languages and pictures need them. The page shows a name as text in <bdi> all the same. */
const UNSEEN = /[\p{Cc}\p{Cs}]|(?![\u200c\u200d])\p{Cf}/u
const time = t => Number.isSafeInteger(t) && t > 0
export class OutboxFault extends Error { constructor(code) { super(`outbox: ${code}`); this.code = code } }
const no = code => { throw new OutboxFault(code) }
const only = (o, keys) => o && typeof o === 'object' && !Array.isArray(o) && Object.keys(o).every(k => keys.includes(k))

export const empty = c => ({ v: 1, c, n: 0, files: [], got: [] })
export async function begin(send) { return { c: send.crypto.bytesToBase64url(send.crypto.randomBytes(16)), key: await send.crypto.exportKey(await send.crypto.generateKey()) } }
export const invite = ({ c, key, id }) => JSON.stringify({ outbox: 1, c, id, key })
export function invited(text) { let o; try { o = JSON.parse(text) } catch { no('EINVITE') } if (!only(o, ['outbox', 'c', 'id', 'key']) || o.outbox !== 1 || !C.test(o.c) || !ID.test(o.id) || !KEY.test(o.key)) no('EINVITE'); return { c: o.c, id: o.id, key: o.key } }

/** A list is what somebody else wrote: only this form, and nothing else in it. */
function checked(l) {
    if (!only(l, ['v', 'c', 'n', 'files', 'got', 'over', 'moved']) || l.v !== 1 || !C.test(l.c) || !Number.isSafeInteger(l.n) || l.n < 1 || !Array.isArray(l.files) || !Array.isArray(l.got) || l.files.length > MOST || l.got.length > MOST || 'over' in l && l.over !== true || 'moved' in l && (typeof l.moved !== 'string' || !/^s\.[\w-]{100,4000}$/.test(l.moved) || l.files.length)) no('EFORM')
    for (const f of l.files) if (!only(f, ['id', 'key', 'name', 'size', 'at']) || !ID.test(f.id) || !KEY.test(f.key) || typeof f.name !== 'string' || enc(f.name).length > 255 || UNSEEN.test(f.name) || !Number.isSafeInteger(f.size) || f.size < 0 || !time(f.at)) no('EFORM')
    for (const g of l.got) if (!Array.isArray(g) || g.length !== 2 || !ID.test(g[0]) || !time(g[1])) no('EFORM')
    if (new Set(l.files.map(f => f.id)).size !== l.files.length) no('EFORM')
    return l
}
/** With one file more, or one receipt more. The oldest go when there are too many: the files themselves stay in the Drive. */
export const withFile = (l, f) => ({ ...l, files: [f, ...l.files.filter(x => x.id !== f.id)].sort((a, b) => b.at - a.at).slice(0, MOST) })
export const withReceipt = (l, id, at) => l.got.some(g => g[0] === id) ? l : { ...l, got: [[id, at], ...l.got].slice(0, MOST) }

/** me: { card, privateKey } of the writer. to: the card of the reader (readCard). Gives the bytes, and the list as it was written, with its next number. */
export async function write({ send, kc, me, to, key, list }) {
    const next = checked({ ...list, n: list.n + 1 }), body = enc(JSON.stringify(next))
    const { bytes: record } = await kc.signRecord({ send, signer: { privateKey: me.privateKey }, from: me.card, to, content: body, purpose: PURPOSE })
    const plain = new Uint8Array(SIZE - send.crypto.OVERHEAD), v = new DataView(plain.buffer); if (6 + record.length + body.length > plain.length) no('EFULL')
    v.setUint16(0, record.length); v.setUint32(2, body.length); plain.set(record, 6); plain.set(body, 6 + record.length)
    return { bytes: await send.crypto.encryptBytes(await send.crypto.importKey(key), plain, LABEL), list: next }
}
/** from: the card of whoever should have written it; me: the card it has to be for. seen: { n, hash } of the last list that was accepted here. Gives { list, seen, fresh }. */
export async function read({ send, kc, bytes, from, me, key, c, seen = null }) {
    if (bytes.length !== SIZE) no('EFORM')
    let plain; try { plain = await send.crypto.decryptBytes(await send.crypto.importKey(key, ['decrypt']), bytes, LABEL) } catch { no('EDAMAGED') }
    const v = new DataView(plain.buffer, plain.byteOffset), r = v.getUint16(0), b = v.getUint32(2); if (6 + r + b > plain.length) no('EFORM')
    const body = plain.slice(6 + r, 6 + r + b); let got; try { got = await kc.readRecord({ bytes: plain.slice(6, 6 + r), from, me, content: body, purpose: PURPOSE }) } catch { no('ENOTTHEIRS') }
    let l; try { l = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(body)) } catch { no('EFORM') } checked(l)
    if (l.c !== c) no('ENOTTHEIRS')
    const hash = await send.crypto.sha256Hex(body)
    if (seen && (l.n < seen.n || l.n === seen.n && hash !== seen.hash)) no('EOLD')
    return { list: l, seen: { n: l.n, hash }, fresh: !seen || l.n > seen.n }
}
/** A new key for the box. The new list goes to a new address, with the same conversation and the numbers going on; the old one keeps no file, and says only where to go. next: { c, id, key } of the new list. */
export const moved = async ({ send, to, list, next }) => ({ ...list, files: [], got: [], moved: send.secret.toText(await send.secret.seal({ text: invite(next), template: 'outbox', opens: 'person', to: to.encryptKey, endsAt: null })) })
export async function follow({ send, list, privateKey }) { let o; try { o = await send.secret.open(send.secret.fromText(list.moved), { privateKey }) } catch { no('ENOKEY') } const next = invited(o.text); if (next.c !== list.c) no('ENOTTHEIRS'); return next }
