/* content-hash.mjs: Dropbox's own hash of a file: SHA-256 of each 4 MiB, and SHA-256 of those together (https://www.dropbox.com/developers/reference/content-hash).
 * With it a file that arrived damaged is found, on the way up and on the way down. No page and no network in here. Apache 2.0. */
export const BLOCK = 4 * 1024 * 1024
const sha = async bytes => new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))

/** The hash of a Blob, 64 letters. It holds one block at a time, so a film does not fill the memory. */
export async function contentHash(blob) {
    const all = []
    for (let at = 0; at < blob.size; at += BLOCK) all.push(...await sha(await blob.slice(at, at + BLOCK).arrayBuffer()))
    return [...await sha(new Uint8Array(all))].map(b => b.toString(16).padStart(2, '0')).join('')
}
