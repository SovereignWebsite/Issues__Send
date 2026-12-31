/* place-vault.mjs: a vault as a place for files, in the last form of Issues__Send #508. A trial for the plan beside it: not in Send, and only ever used with made-up vaults on the test server of the API.
 *
 *   vaultAsPlace({ lib, keys, vaultId, endpoint, token, sealed, fetch })      lib: the classes of the vault library; keys: SGVaultCrypto.deriveKeys(); sealed(bytes): are these bytes encrypted by us?
 *
 * Each file is one line in the folder "send-kept" of the vault, named "send-<id>-<made>-<changed>[-from-<id>]", and its bytes are one object. A line is moved to "send-bin" and back. Who has no key of the vault sees none of this.
 * Each change reads the newest list, changes one line, and moves the vault's pointer only if nobody moved it in between (compare and swap on the server). Else it begins again with the newer list. So nothing is merged by guess.
 * The HTTP client is our own: the one of the library cannot be stopped, and waits for ever. */
export class PlaceFault extends Error { constructor(code, words = '') { super(`vault: ${code}`); this.name = 'PlaceFault'; this.code = code; this.words = words } }
const ID = /^[0-9a-f]{32}$/, LINE = /^send-([0-9a-f]{32})-([0-9a-z]+)-([0-9a-z]+)(?:-from-([0-9a-f]{32}))?$/, KEPT = 'send-kept', BIN = 'send-bin', LARGEST = 4 * 1024 * 1024, TRIES = 12
const no = (code, words) => { throw new PlaceFault(code, words) }, random = () => [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join('')
const lineOf = (id, made, changed, from) => `send-${id}-${made.toString(36)}-${changed.toString(36)}${from ? `-from-${from}` : ''}`

export function vaultAsPlace({ lib, keys, vaultId, endpoint, token = '', sealed = () => false, fetch = globalThis.fetch }) {
    const here = `vault:${vaultId}`; let refused = false
    async function call(method, path, { signal, body, write, json } = {}) {
        let r; try { r = await fetch(`${endpoint}/api/vault/${path}`, { method, signal, body: json ? JSON.stringify(json) : body, cache: 'no-store', headers: { ...json && { 'content-type': 'application/json' }, ...write && { 'x-sgraph-access-token': token, 'x-sgraph-vault-write-key': keys.writeKey } } }) } catch { no(signal?.aborted ? 'EABORT' : 'EOFFLINE') }
        if (r.status === 404) return null; if (r.status === 401 || r.status === 403) { refused = true; no('ESIGNEDOUT') } if (r.status === 413) no('ETOOLARGE')
        if (!r.ok) throw Object.assign(new PlaceFault(r.status === 429 || r.status >= 500 ? 'EBUSY' : 'ECANNOT'), Number(r.headers.get('retry-after')) > 0 && { after: Number(r.headers.get('retry-after')) })
        try { return await r.arrayBuffer() } catch { no(signal?.aborted ? 'EABORT' : 'EOFFLINE') }
    }
    /** What the classes of the library need of a client, with a signal. Nothing is taken from their caches: they would hide a file that is gone, or damaged. */
    function tools(signal) {
        const http = { vaultRead: (v, f) => call('GET', `read/${v}/${f}`, { signal }), vaultWrite: (v, f, k, body) => call('PUT', `write/${v}/${f}`, { signal, body, write: true }), vaultDelete: (v, f) => call('DELETE', `delete/${v}/${f}`, { signal, write: true }),
            vaultBatch: async (v, k, operations) => JSON.parse(new TextDecoder().decode(await call('POST', `batch/${v}`, { signal, json: { operations }, write: true }))).results }
        const store = Object.assign(new lib.ObjectStore(http, vaultId, keys.writeKey), { _cacheGet: async () => null, _cachePut: async () => {} })
        return { store, refs: new lib.RefManager(http, vaultId, keys.writeKey, keys.readKey, store), commits: new lib.Commit(store, keys.readKey) }
    }
    const opened = async f => { try { return await f() } catch (e) { if (e instanceof PlaceFault) throw e; no(/^Object not found/.test(e.message) ? 'ENOTFOUND' : 'EDAMAGED') } }
    /** The vault as it is now: its pointer, and the two lists. */
    async function look(signal) {
        const t = tools(signal); return opened(async () => {
            const head = await t.refs.readRef(keys.refFileId) ?? no('ENOTFOUND'), root = (await t.commits.loadTree((await t.commits.loadCommit(head)).tree_id)).entries
            const folder = async name => { const e = root.find(e => e.name === name && e.tree_id); return e ? (await t.commits.loadTree(e.tree_id)).entries : [] }, [kept, bin] = await Promise.all([folder(KEPT), folder(BIN)]); return { ...t, head, root, kept, bin }
        })
    }
    const find = (list, id) => list.find(e => LINE.exec(e.name)?.[1] === id && e.blob_id), entryOf = e => { const [, id, made, changed, from] = LINE.exec(e.name); return { id, place: here, size: e.size, made: new Date(parseInt(made, 36)).toISOString(), changed: new Date(parseInt(changed, 36)).toISOString(), version: e.blob_id, ...from && { from } } }
    /** One change of the lists: f(lists) changes them, or throws. Again from the start when somebody else was quicker. */
    async function change(f, signal) {
        for (let n = 0; n < TRIES; n++) {
            const t = await look(signal), out = f(t), folders = []; t.store.beginBatch()
            for (const [name, list] of [[KEPT, t.kept], [BIN, t.bin]]) if (list.length) folders.push({ name, tree_id: await t.commits.createTree(list) })
            const treeId = await t.commits.createTree([...t.root.filter(e => ![KEPT, BIN].includes(e.name)), ...folders]), commit = await t.commits.createCommit({ parentIds: [t.head], treeId, message: 'Files of Send' }); await t.store.flushBatch()
            try { await t.refs.writeRefIfMatch(keys.refFileId, commit); return out } catch (e) { if (e.code !== 'ECAS') throw e instanceof PlaceFault ? e : new PlaceFault('EBUSY') }
            await new Promise(r => setTimeout(r, Math.random() * 40 * (n + 1)))
        }
        no('EBUSY')
    }
    const known = id => typeof id === 'string' && ID.test(id) || no('ENOTFOUND'), forget = blob => tools().store.delete(blob).then(() => true, () => false)
    async function bytesOf(blob) { if (blob.size > LARGEST) no('ETOOLARGE'); const b = new Uint8Array(await blob.arrayBuffer()); if (!b.length || !await sealed(b)) no('ECANNOT', 'Only what is encrypted goes into a vault.'); return b }
    async function put(b, signal) { const t = tools(signal); return { blob_id: await t.store.store(await lib.Crypto.encrypt(b, keys.readKey)), size: b.length, content_hash: await t.commits.computeContentHash(b), tree_id: null } }
    async function content(e, signal) { const t = tools(signal); return opened(async () => { return new Uint8Array(await lib.Crypto.decrypt(await t.store.load(e.blob_id), keys.readKey)) }) }
    const guarded = f => async (...a) => { try { return await f(...a) } catch (e) { throw e instanceof PlaceFault ? e : new PlaceFault('ECANNOT') } }, stopped = signal => signal?.aborted && no('EABORT')
    /** The new bytes are there, and the change of the list did not come back well. If it did arrive, that is said. If it did not, the bytes go again. If nobody can tell, nothing is deleted. */
    async function settle(fault, id, line) { const t = await look().catch(() => null); if (!t) throw fault; const e = find(t.kept, id); if (e?.blob_id === line.blob_id) return e; await forget(line.blob_id); throw fault }

    const place = {
        id: here,
        can: () => ({ write: !!(token && keys.writeKey) && !refused, from: true, bin: true, versions: false, notices: 'refuses-older', readers: 'whoever has the vault key', key: 'vault key', largest: LARGEST,
            stays: { bin: { where: 'the vault', days: null }, remove: { where: 'the history of the vault, without its content', days: null } } }),
        room: async () => null,          // the server does not say
        async * list({ signal } = {}) { stopped(signal); const all = (await look(signal)).kept.filter(e => e.blob_id && LINE.test(e.name)).map(entryOf); for (let i = 0; i < all.length; i += 200) yield all.slice(i, i + 200) },
        newId: async () => random(),
        write: guarded(async (blob, { id, from, signal, progress } = {}) => {
            if (id !== undefined && !ID.test(id) || from !== undefined && !ID.test(from)) no('ECANNOT'); const b = await bytesOf(blob); stopped(signal); id ??= random()
            const again = async e => { const old = await content(e, signal); return old.length === b.length && old.every((x, i) => x === b[i]) ? entryOf(e) : no('ECHANGED') }, there = t => find(t.bin, id) ? no('ECHANGED') : find(t.kept, id)
            const before = there(await look(signal)); if (before) return again(before)
            progress?.(0, b.length); const now = Date.now(), line = { name: lineOf(id, now, now, from), ...await put(b, signal) }; let e, other
            try { e = await change(t => { other = there(t); if (other) no('ECHANGED'); t.kept.push(line); return line }, signal) }
            catch (x) { if (other) { await forget(line.blob_id); return again(other) } e = await settle(x, id, line); if (x.code === 'EABORT') { await place.remove(id); throw x } }
            progress?.(b.length, b.length); return entryOf(e)
        }),
        read: guarded(async (id, { signal } = {}) => { known(id); stopped(signal); return new Blob([await content(find((await look(signal)).kept, id) ?? no('ENOTFOUND'), signal)]) }),
        replace: guarded(async (id, blob, { if: version, signal } = {}) => {
            known(id); if (typeof version !== 'string' || !version) no('ECANNOT'); const b = await bytesOf(blob), old = find((await look(signal)).kept, id) ?? no('ENOTFOUND'); if (old.blob_id !== version) no('ECHANGED')
            const line = await put(b, signal); let e
            try { e = await change(t => { const i = t.kept.findIndex(x => x === find(t.kept, id)); if (i < 0) no('ENOTFOUND'); if (t.kept[i].blob_id !== version) no('ECHANGED'); const [, , made, , from] = LINE.exec(t.kept[i].name); return t.kept[i] = { name: lineOf(id, parseInt(made, 36), Date.now(), from), ...line } }, signal) } catch (x) { e = await settle(x, id, line) }
            await forget(version); return entryOf(e)          // the older list goes for good: else every one of them stays in the history
        }),
        bin: guarded(async id => { known(id); const move = (a, b) => change(t => { const e = find(t[a], id) ?? no('ENOTFOUND'); t[a].splice(t[a].indexOf(e), 1); t[b].push(e); return e }); await move('kept', 'bin'); return { undo: guarded(async () => entryOf(await move('bin', 'kept'))) } }),
        remove: guarded(async id => { known(id); const e = await change(t => { for (const l of [t.kept, t.bin]) { const e = find(l, id); if (e) { l.splice(l.indexOf(e), 1); return e } } no('ENOTFOUND') }); await forget(e.blob_id); return {} })
    }
    return Object.freeze(place)
}
