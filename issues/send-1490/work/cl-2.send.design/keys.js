/* keys.js: real keys for the drawing, made by the browser itself and gone with the tab. Nothing is stored and nothing is sent.
 * RSA of 4096 bits, as Send has; a line of text goes under a fresh AES key, and that key under the RSA key. The number is the one that Send shows: the start of the SHA-256 of the public key.
 * For a drawing only: the format of what is locked here is not the format of Send. */
const C = crypto.subtle, RSA = { name: 'RSA-OAEP', hash: 'SHA-256' }
export async function makePair() {
  const t = performance.now(), { publicKey, privateKey } = await C.generateKey({ ...RSA, modulusLength: 4096, publicExponent: new Uint8Array([1, 0, 1]) }, true, ['encrypt', 'decrypt'])
  const hash = new Uint8Array(await C.digest('SHA-256', await C.exportKey('spki', publicKey)))
  return { publicKey, privateKey, hash, number: [...hash.slice(0, 16)].map(b => b.toString(16).padStart(2, '0')).join('').match(/.{4}/g).join(' '), seconds: (performance.now() - t) / 1000 }
}
export async function lock(text, publicKey) {
  const k = await C.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt']), iv = crypto.getRandomValues(new Uint8Array(12))
  return { iv, key: new Uint8Array(await C.encrypt(RSA, publicKey, await C.exportKey('raw', k))), body: new Uint8Array(await C.encrypt({ name: 'AES-GCM', iv }, k, new TextEncoder().encode(text))) }
}
/** The text, or null when the key does not fit: it is really tried. */
export async function open(box, privateKey) {
  try { const k = await C.importKey('raw', await C.decrypt(RSA, privateKey, box.key), 'AES-GCM', false, ['decrypt']); return new TextDecoder().decode(await C.decrypt({ name: 'AES-GCM', iv: box.iv }, k, box.body)) } catch { return null }
}
export const looks = box => btoa(String.fromCharCode(...box.body, ...box.key)).slice(0, 132)
