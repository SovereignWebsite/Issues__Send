/* signed.mjs: a file of Admin with a signature, to sign and to check (Issues__Send #521, step 2). A proposal, and not on the site.
 *
 *   node signed.mjs sign <file: decisions, status, agents or numbers> <the JSON file> <the private key, PEM> > decisions.signed.json
 *
 * One file and not two: the words and the signature come together, so a browser never holds a new one beside an old one. */
const FOR = 'send.sgit.ai/admin/1', FILES = ['decisions', 'status', 'agents', 'numbers'], TIME = /^20\d\d-\d\d-\d\dT\d\d:\d\dZ$/, DAY = 86400000
const bytes = s => new TextEncoder().encode(s), b64 = b => Buffer.from(b).toString('base64url'), date = s => Date.parse(s.replace('Z', ':00Z')), stamp = ms => new Date(ms).toISOString().slice(0, 16) + 'Z'
/** What is signed: what it is for, which file, from when, until when, and the words as they are. Only the last one can hold a new line, so there is one way to read it. */
export const signedText = ({ file, at, until, body }) => bytes([FOR, file, at, until, body].join('\n'))
export async function idOf(spki) { return 'sha256:' + Buffer.from(await crypto.subtle.digest('SHA-256', spki)).toString('hex') }

export async function sign({ file, body, privateKey, id, now = Date.now(), days = 2 }) {
    if (!FILES.includes(file)) throw new Error('no such file'); JSON.parse(body)
    const it = { v: 1, file, at: stamp(now), until: stamp(now + days * DAY), body }
    return { ...it, key: id, sig: b64(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, privateKey, signedText(it))) }
}
/** keys: [{ id, publicKey }], fixed in the site. seen: the newest `at` of this file that this browser has shown. Gives { ok: true, data, at } or { ok: false, why }. The words are read only after the signature is right. */
export async function check(x, { file, keys, seen = '', now = Date.now() }) {
    const no = why => ({ ok: false, why }), is = v => typeof v === 'string'
    if (x === null || typeof x !== 'object' || x.v !== 1 || ![x.file, x.at, x.until, x.body, x.key, x.sig].every(is) || !TIME.test(x.at) || !TIME.test(x.until) || !/^[\w-]{86}$/.test(x.sig)) return no('form')
    if (x.file !== file) return no('another file')
    const key = keys.find(k => k.id === x.key); if (!key) return no('a key that the site does not know')
    const raw = Uint8Array.from(atob(x.sig.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))
    if (!await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, key.publicKey, raw, signedText(x))) return no('signature')
    if (date(x.at) > now + 600000) return no('from the future'); if (date(x.until) < now) return no('ended'); if (seen && date(x.at) < date(seen)) return no('older than what this browser has seen')
    return { ok: true, data: JSON.parse(x.body), at: x.at }
}
export const publicKeyOf = spki => crypto.subtle.importKey('spki', spki, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify'])

if (process.argv[2] === 'sign') {
    const { readFile } = await import('node:fs/promises'), { createPrivateKey, createPublicKey } = await import('node:crypto'), [, , , file, from, pem] = process.argv, k = createPrivateKey(await readFile(pem))
    const privateKey = await crypto.subtle.importKey('pkcs8', k.export({ type: 'pkcs8', format: 'der' }), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign'])
    console.log(JSON.stringify(await sign({ file, body: await readFile(from, 'utf8'), privateKey, id: await idOf(createPublicKey(k).export({ type: 'spki', format: 'der' })) })))
}
