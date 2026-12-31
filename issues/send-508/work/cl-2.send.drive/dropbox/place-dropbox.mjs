/* place-dropbox.mjs: the Dropbox module of Issues__Send #1112 (v0.1.1) as a place for files in the last form of #508. A trial, not in Send.
 *
 *   dropboxAsPlace({ inner, sealed, isSignedIn })      inner: dropboxPlace() of the module; sealed(bytes): are these bytes encrypted by us?
 *
 * The module was made before the form was final: it takes a name, and gives no id before the write. Here the name of a file IS our id: "send-<32 letters>", random, so it names nothing.
 * Behind "-from-" stands the id of the file that it came from, which Dropbox could not hold otherwise. Dropbox's own id is only used inside. */
export class PlaceFault extends Error { constructor(code, words = '') { super(`dropbox: ${code}`); this.name = 'PlaceFault'; this.code = code; this.words = words } }
const ID = /^[0-9a-f]{32}$/, NAME = /^send-([0-9a-f]{32})(?:-from-([0-9a-f]{32}))?$/, no = (code, words) => { throw new PlaceFault(code, words) }
const faultOf = e => e instanceof PlaceFault ? e : Object.assign(new PlaceFault(e?.code ?? 'ECANNOT'), e?.retryAfter > 0 && { after: e.retryAfter })
const same = async (a, b) => { const [x, y] = await Promise.all([a, b].map(async z => new Uint8Array(await z.arrayBuffer()))); return x.length === y.length && x.every((n, i) => n === y[i]) }

export function dropboxAsPlace({ inner, sealed = () => false, isSignedIn = () => true }) {
    const known = new Map(), fresh = new Set()          // known: our id -> Dropbox's id. fresh: ids given here, and not used yet
    const guarded = f => async (...a) => { try { return await f(...a) } catch (e) { throw faultOf(e) } }
    const entryOf = e => { const [, id, from] = NAME.exec(e.name) ?? []; if (!id || e.folder) return null; known.set(id, e.id); return { id, place: 'dropbox', size: e.size, made: e.made, changed: e.changed, version: e.version, ...from && { from } } }
    async function * pages(o) { try { for await (const page of inner.list({ ...o, folder: '' })) { const mine = page.map(entryOf).filter(Boolean); if (mine.length) yield mine } } catch (e) { throw faultOf(e) } }
    /** Our id does not open anything at Dropbox by itself. A page that was just opened looks through the list once. */
    async function find(id, o) { if (typeof id !== 'string' || !ID.test(id)) no('ENOTFOUND'); if (!known.has(id)) for await (const page of pages(o)) if (page.some(e => e.id === id)) break; return known.get(id) ?? no('ENOTFOUND') }
    const encrypted = async blob => { if (blob.size > inner.can().largest) no('ETOOLARGE'); if (!await sealed(new Uint8Array(await blob.arrayBuffer()))) no('ECANNOT', 'Only what is encrypted goes to Dropbox.') }
    const there = async (id, o) => { for await (const page of pages(o)) { const e = page.find(e => e.id === id); if (e) return e } return null }

    const place = {
        id: 'dropbox',
        can: () => ({ write: isSignedIn(), from: true, bin: true, versions: false, notices: 'refuses-older', readers: 'you and Dropbox', key: 'persona', room: null, largest: inner.can().largest,
            stays: { bin: { where: '"Deleted files" at Dropbox', days: 30 }, remove: { where: '"Deleted files" at Dropbox', days: null } } }),          // 30 days or longer, by the kind of account, which we do not know
        room: async () => null,          // needs one right more than we ask for
        list: o => pages({ signal: o?.signal }),
        newId: async () => { const id = [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join(''); fresh.add(id); return id },

        write: guarded(async (blob, { id, from, signal, progress } = {}) => {
            if (id !== undefined && !ID.test(id) || from !== undefined && !ID.test(from)) no('ECANNOT'); await encrypted(blob); id ??= await place.newId()
            const again = async e => await same(await place.read(e.id, { signal }), blob) ? e : no('ECHANGED')
            if (!fresh.delete(id)) { const e = await there(id, { signal }); if (e) return again(e) }          // not from here, or used before: it may be there
            let e; try { e = await inner.write({ name: `send-${id}${from ? `-from-${from}` : ''}` }, blob, { signal, progress }) } catch (x) { const e = x?.code === 'EOFFLINE' || x?.code === 'EBUSY' ? await there(id).catch(() => null) : null; if (e) return again(e); throw x }
            return entryOf(e) ?? no('ECHANGED')
        }),
        read: guarded(async (id, o) => inner.read(await find(id, o), o)),
        replace: guarded(async (id, blob, { if: version, signal } = {}) => { if (typeof version !== 'string' || !version) no('ECANNOT'); await encrypted(blob); return entryOf(await inner.write({}, blob, { id: await find(id, { signal }), if: version, signal })) }),
        bin: guarded(async id => { const { undo } = await inner.bin(await find(id)); known.delete(id); return { undo: guarded(async () => entryOf(await undo())) } }),
        remove: guarded(async id => { await inner.remove(await find(id)); known.delete(id); return {} })
    }
    return Object.freeze(place)
}
