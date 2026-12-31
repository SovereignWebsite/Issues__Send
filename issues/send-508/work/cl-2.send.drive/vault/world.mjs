/* world.mjs: one made-up vault on the test server of the API as a world of suite.mjs. SEND_API: a checkout of SGit-AI/SGit-AI__Website__Send__API. Nothing leaves this machine. */
import path from 'node:path'
import vm from 'node:vm'
import { pathToFileURL } from 'node:url'
import { vaultAsPlace } from './place-vault.mjs'
const at = path.resolve(process.env.SEND_API ?? 'SEND_API is missing', 'releases/v0.1.5'), from = f => import(pathToFileURL(path.join(at, f)))
const { startServer } = await from('tests/server.mjs'); (await from('tests/_lib.mjs')).loadVaultLibrary(); export const vault = await from('send/send-vault.js')
export const lib = vm.runInThisContext('({ ObjectStore: SGVaultObjectStore, RefManager: SGVaultRefManager, Commit: SGVaultCommit, Crypto: SGSendCrypto })')

export async function world() {
    const server = await startServer(), http = vault.client({ endpoint: server.base, accessToken: server.token }), { vault: made, vaultId, vaultKey, readKey } = await vault.createVault(http, { name: 'Made-up vault' }), keys = await SGVaultCrypto.deriveKeys(made._passphrase, vaultId)
    const told = [], wrong = {}, sealed = b => new TextDecoder().decode(b.subarray(0, 7)) === 'sealed:', seal = t => new Blob(['sealed:' + t]), calls = { n: 0, up: 0, down: 0, hook: null, after: null }
    async function fetch(url, o = {}) {
        const size = o.body?.byteLength ?? o.body?.length ?? 0, body = typeof o.body === 'string' ? o.body.replace(/"(?:data|match)":"([^"]*)"/g, (_, x) => Buffer.from(x, 'base64').toString('latin1')) : o.body ? Buffer.from(o.body).toString('latin1') : ''; told.push(`${o.method} ${url} ${body}`); calls.n++; calls.up += size; calls.hook?.(calls.n, o)
        if (wrong.offline) throw new TypeError('Failed to fetch'); if (wrong.slow) await new Promise((ok, stop) => { const t = setTimeout(ok, 300); o.signal?.addEventListener('abort', () => { clearTimeout(t); stop(o.signal.reason) }) })
        const k = calls.n, r = await globalThis.fetch(url, o); calls.after?.(k, o); if (wrong.lostAnswer && o.method !== 'GET') { await r.arrayBuffer(); throw new TypeError('Failed to fetch') }
        const b = new Uint8Array(await r.arrayBuffer()); calls.down += b.length; if (wrong.damaged && b.length && o.method === 'GET' && !url.includes('/bare/refs/')) b[b.length - 1] ^= 1; return new Response(b, { status: r.status, headers: r.headers })
    }
    const device = (more = {}) => vaultAsPlace({ lib, keys, vaultId, endpoint: server.base, token: server.token, sealed, fetch, ...more })
    const store = () => { const s = new lib.ObjectStore(http, vaultId, keys.writeKey); s._cacheGet = async () => null; return s }, commits = () => new lib.Commit(store(), keys.readKey), head = () => new lib.RefManager(http, vaultId, keys.writeKey, keys.readKey).readRef(keys.refFileId)
    async function lists() { const c = commits(), root = (await c.loadTree((await c.loadCommit(await head())).tree_id)).entries, out = { root: root.filter(e => !e.tree_id && e.name !== '.vault-settings.json') }; for (const f of ['send-kept', 'send-bin']) { const e = root.find(e => e.name === f); out[f] = e ? (await c.loadTree(e.tree_id)).entries : [] } return out }
    /** The objects that no list of the vault names, in all of its history. */
    async function orphans() {
        const c = commits(), seen = new Set(), tree = async id => { if (!id || seen.has(id)) return; seen.add(id); for (const e of (await c.loadTree(id)).entries) if (e.tree_id) await tree(e.tree_id); else seen.add(e.blob_id) }
        for (const top of [await head(), made._headCommitId]) for (let next = [top]; next.length;) { const id = next.pop(); if (!id || seen.has(id)) continue; seen.add(id); const x = await c.loadCommit(id); await tree(x.tree_id); next.push(...x.parents) } return server.files(vaultId).filter(f => f.startsWith('bare/data/')).map(f => f.slice(10)).filter(id => !seen.has(id))
    }
    return { server, vaultId, vaultKey, readKey, http, keys, calls, lists, orphans, sealed, seal, device, bare: () => device({ sealed: undefined }), close: () => server.close(),
        make: async (what, on) => { wrong[what] = on },
        never: { signedOut: 'reading a vault needs no sign-in; what happens without the access key is in the tests of the vault', full: 'the documentation of the server names no answer for a vault that is full' },
        foreign: async () => { const v = await vault.openVault(http, vaultKey, { cloneBranch: 'send-made-up' }); await vault.writeFiles(v, [{ folder: '/', name: 'holiday.jpg', data: 'sealed:not ours' }, { folder: '/send-kept', name: 'holiday.jpg', data: 'sealed:not ours' }]); await vault.publish(v); told.length = 0; return 'f'.repeat(32) },
        fill: async n => { const v = await vault.openVault(http, vaultKey, { cloneBranch: 'send-made-up' }); await vault.writeFiles(v, Array.from({ length: n }, (_, i) => ({ folder: '/send-kept', name: `send-${i.toString(16).padStart(32, '0')}-mjtp0000-mjtp0000`, data: 'sealed:made up' }))); await vault.publish(v) },
        count: async () => { const l = await lists(); return l.root.length + l['send-kept'].length }, seen: async () => told.join('\n') }
}
