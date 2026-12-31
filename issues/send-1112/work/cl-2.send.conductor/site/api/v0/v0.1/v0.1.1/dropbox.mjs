/* dropbox.mjs: the app's own folder in somebody's Dropbox, as a place for files, in the form of Issues__Send #508. Apache 2.0.
 *
 *   const place = dropboxPlace({ token: session.token })
 *   for await (const page of place.list()) ...          entries without their content
 *   const entry = await place.write({ name: 'letter.sealed' }, blob)
 *   const blob  = await place.read(entry.id)
 *
 * It knows bytes, names and ids, and nothing of keys or pages. Who calls it seals first: Dropbox can read each byte and each name that comes here.
 * An id says which file it is. version is Dropbox's rev. Never does a write go over a file that the caller did not name together with its version. */
import { PlaceFault } from './fault.mjs'
import { contentHash } from './content-hash.mjs'
export { PlaceFault }

const MiB = 1024 * 1024
/** largest is a limit of ours and not of Dropbox: more was never tried. part: above it a file goes up in parts of this size. */
export const LIMITS = Object.freeze({ largest: 1024 * MiB, part: 8 * MiB, name: 255, page: 500, tries: 3, wait: 30, silence: 60_000 })
const RPC = 'https://api.dropboxapi.com/2/', CONTENT = 'https://content.dropboxapi.com/2/'
/** A header may hold only plain letters, so the rest is written as \uXXXX, as Dropbox asks. */
const header = arg => JSON.stringify(arg).replace(/[\u007f-\uffff]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'))
const seconds = d => new Date(d).toISOString().replace(/\.\d+Z$/, 'Z')

/** The signal of the caller and an end of our own in one. more(): something came, so the time begins anew. late(): it ended because nothing came. */
function limited(ms, signal) { const c = new AbortController(); let t, late = false; const stop = () => c.abort(), more = () => { clearTimeout(t); t = setTimeout(() => { late = true; c.abort() }, ms) }; if (signal?.aborted) c.abort(); signal?.addEventListener('abort', stop, { once: true }); more(); return { signal: c.signal, more, late: () => late, end() { clearTimeout(t); signal?.removeEventListener('abort', stop) } } }

export function dropboxPlace({ token, fetch = (...a) => globalThis.fetch(...a), silence = LIMITS.silence, sleep = ms => new Promise(r => setTimeout(r, ms)) }) {
    const stop = signal => { if (signal?.aborted) throw new PlaceFault('EABORT') }

    /** One call. again: may it be sent a second time when nobody knows if the first arrived? A write may not: it could leave two files. */
    async function call(address, { arg, body, signal, again = false, raw = false }) {
        for (let n = 1; ; n++) {
            stop(signal)
            const headers = { authorization: `Bearer ${await token()}` }; let sent = body
            if (body !== undefined) { headers['content-type'] = 'application/octet-stream'; headers['dropbox-api-arg'] = header(arg) } else if (raw) headers['dropbox-api-arg'] = header(arg); else { headers['content-type'] = 'application/json'; sent = JSON.stringify(arg) }
            const until = limited(body === undefined ? silence : silence * 5, signal); let r; try { r = await fetch(address, { method: 'POST', headers, body: sent, signal: until.signal, cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer' }) } catch { until.end(); stop(signal); throw new PlaceFault('EOFFLINE', again ? until.late() ? 'no answer' : '' : 'not known if it arrived') }
            if (r.ok && raw) return Object.assign(r, { until })          // whoever reads it ends it
            if (r.ok) return r.json().catch(() => { stop(signal); throw new PlaceFault('EOFFLINE', again ? '' : 'not known if it arrived') }).finally(until.end)
            let answer = null; try { answer = await r.json() } catch { /* some answers are plain text */ } until.end()
            const tags = tagsOf(answer?.error)
            if (r.status === 429 || tags.includes('too_many_write_operations') || tags.includes('too_many_requests')) {          // Dropbox did nothing with it, so it may be sent again
                const wait = Number(answer?.error?.retry_after) || 1; if (n >= LIMITS.tries || wait > LIMITS.wait) throw new PlaceFault('EBUSY', '', wait)
                await sleep(wait * 1000); continue
            }
            if (r.status >= 500) { if (again && n < LIMITS.tries) { await sleep(n * 1000); continue } throw new PlaceFault('EBUSY', again ? '' : 'not known if it arrived') }
            throw faultOf(r.status, tags)
        }
    }
    const rpc = (name, arg, o = {}) => call(RPC + name, { ...o, arg })
    const about = async (id, signal) => { const m = await rpc('files/get_metadata', { path: id }, { signal, again: true }); if (m['.tag'] !== 'file') throw new PlaceFault('ENOTFOUND'); return m }
    const idOf = id => { if (typeof id !== 'string' || !/^id:./.test(id)) throw new PlaceFault('ENOTFOUND', 'id'); return id }

    async function move(id, change, version, signal) {
        const was = await about(idOf(id), signal); if (version !== undefined && was.rev !== version) throw new PlaceFault('ECHANGED')
        const old = entryOf(was), to = pathOf(change.folder ?? old.folder, change.name ?? old.name), from = was.path_display ?? was.path_lower
        if (to === from) return { entry: old, undo: async () => old }
        if (to.toLowerCase() === from.toLowerCase()) throw new PlaceFault('ECANNOT', 'only capitals')          // Dropbox says that it does not do this one
        const { metadata } = await rpc('files/move_v2', { from_path: id, to_path: to, autorename: true }, { signal }), entry = entryOf(metadata)
        return { entry, undo: async () => (await move(entry.id, { folder: old.folder, name: old.name }, entry.version)).entry }
    }

    async function put(commit, blob, { signal, progress }) {
        if (blob.size <= LIMITS.part) { const m = await call(CONTENT + 'files/upload', { arg: { ...commit, content_hash: await contentHash(blob) }, body: blob, signal }); progress?.(blob.size, blob.size); return m }
        const piece = at => blob.slice(at, at + LIMITS.part), send = async (name, arg, b) => call(CONTENT + 'files/upload_session/' + name, { arg: { ...arg, content_hash: await contentHash(b) }, body: b, signal })
        const { session_id } = await send('start', {}, piece(0)); let at = LIMITS.part; progress?.(at, blob.size)
        for (; blob.size - at > LIMITS.part; at += LIMITS.part) { await call(CONTENT + 'files/upload_session/append_v2', { arg: { cursor: { session_id, offset: at }, content_hash: await contentHash(piece(at)) }, body: piece(at), signal, raw: true }).then(r => r.until.end()); progress?.(at + LIMITS.part, blob.size) }
        const m = await send('finish', { cursor: { session_id, offset: at }, commit }, piece(at)); progress?.(blob.size, blob.size); return m
    }

    const place = {
        id: 'dropbox',
        /** Facts, for before a press is offered. */
        can: () => ({
            write: true, rename: true, move: true, folders: 'real', bin: true, versions: true, notices: 'refuses-older', readers: 'you and Dropbox', key: null,
            words: null,            // Dropbox has them, with one more right than we ask for
            room: null,             // the same
            largest: LIMITS.largest,
            forGood: false          // remove() leaves the file under "Deleted files" at Dropbox for some weeks. No app can end that for a person
        }),

        /** Pages of entries, without content. folder: '' the top alone, 'letters' that one alone, left out: all of them. */
        async * list({ folder, signal } = {}) {
            const arg = { path: folder ? pathOf(folder) : '', recursive: folder === undefined, limit: LIMITS.page }
            let page; try { page = await rpc('files/list_folder', arg, { signal, again: true }) } catch (e) { if (e.code === 'ENOTFOUND' && folder) return; throw e }          // an empty folder is none
            for (;;) {
                const files = page.entries.filter(e => e['.tag'] === 'file').map(entryOf); if (files.length) yield files
                if (!page.has_more) return
                page = await rpc('files/list_folder/continue', { cursor: page.cursor }, { signal, again: true })
            }
        },

        /** The bytes as they stand there. Compared with Dropbox's hash before anybody gets them. */
        async read(id, { signal, progress } = {}) {
            const r = await call(CONTENT + 'files/download', { arg: { path: idOf(id) }, signal, again: true, raw: true })
            let info = {}; try { info = JSON.parse(r.headers.get('dropbox-api-result')) ?? {} } catch { /* the hash is then missing, below */ }
            if (info.size > LIMITS.largest) { r.body?.cancel().catch(() => {}); r.until.end(); throw new PlaceFault('ETOOLARGE') }
            const parts = []; let have = 0
            try { for (const reader = r.body.getReader(); ;) { const { done, value } = await reader.read(); if (done) break; r.until.more(); parts.push(value); have += value.length; if (have > LIMITS.largest) { reader.cancel().catch(() => {}); throw new PlaceFault('ETOOLARGE') } progress?.(have, info.size) } } catch (e) { if (e instanceof PlaceFault) throw e; stop(signal); throw new PlaceFault('EOFFLINE', r.until.late() ? 'no answer' : '') } finally { r.until.end() }
            const blob = new Blob(parts, { type: 'application/octet-stream' }); if (!info.content_hash || await contentHash(blob) !== info.content_hash) throw new PlaceFault('EDAMAGED')
            return blob
        },

        /** Without id: always a new file. A name that is taken gets a number, "letter (1).sealed", and the entry says so.
         *  With id and if: in the place of that version and of no other, for a list that is merged. An older version is refused by Dropbox itself: ECHANGED.
         *  What the caller gave and Dropbox cannot hold is named in entry.lost, and is not kept anywhere. */
        async write(meta, blob, { id, if: version, from, signal, progress } = {}) {
            if (blob.size > LIMITS.largest) throw new PlaceFault('ETOOLARGE')
            if ((id === undefined) !== (version === undefined)) throw new PlaceFault('ECANNOT', 'id and if go together')
            const commit = id === undefined ? { path: pathOf(meta?.folder ?? '', meta?.name ?? ''), mode: { '.tag': 'add' }, autorename: true } : { path: idOf(id), mode: { '.tag': 'update', update: version }, autorename: false }
            const m = await put({ ...commit, strict_conflict: true, mute: true, ...(meta?.made ? { client_modified: seconds(meta.made) } : {}) }, blob, { signal, progress })
            const lost = [...['kind', 'words'].filter(k => meta?.[k] !== undefined), ...(from === undefined ? [] : ['from'])]
            return { ...entryOf(m), ...(lost.length ? { lost } : {}) }
        },

        /** Dropbox takes no version with these two. We look, then ask: a change in the moment between is not refused. Nothing is lost by it, because the content is not touched. */
        rename: async (id, name, { if: version, signal } = {}) => move(id, { name: named(name) }, version, signal),
        move: async (id, folder, { if: version, signal } = {}) => move(id, { folder: folder ?? '' }, version, signal),

        /** Into Dropbox's own "Deleted files". undo brings that version back, if nothing else has taken its name. */
        async bin(id, { if: version, signal } = {}) {
            const { metadata: m } = await rpc('files/delete_v2', { path: idOf(id), parent_rev: version ?? (await about(id, signal)).rev }, { signal })          // always with a version: then Dropbox never deletes a folder with all that is in it
            return { undo: async () => {
                const taken = await about(m.path_lower).then(() => true, e => { if (e.code === 'ENOTFOUND') return false; throw e }); if (taken) throw new PlaceFault('ECHANGED', 'name taken')
                return entryOf(await rpc('files/restore', { path: m.path_display ?? m.path_lower, rev: m.rev }))
            } }
        },
        /** The same call, with no way back offered. can().forGood is false: say so to the person before the press. */
        async remove(id, o) { await place.bin(id, o); return {} },
        async words() { throw new PlaceFault('ECANNOT', 'words') }
    }
    return Object.freeze(place)
}

/** What we say of a file. What Dropbox does not tell us is missing: kind and words. */
function entryOf(m) {
    const path = m.path_display ?? m.path_lower ?? '', folder = path.slice(1, Math.max(1, path.lastIndexOf('/')))
    return { id: m.id, place: 'dropbox', name: m.name, size: m.size, made: m.client_modified, changed: m.server_modified, folder, version: m.rev }
}
function named(name) { if (typeof name !== 'string' || !name.trim() || name.length > LIMITS.name || /[/\\\u0000-\u001f\u007f]/.test(name) || /^\.\.?$/.test(name)) throw new PlaceFault('ECANNOT', 'name'); return name }
function pathOf(folder, name) { return '/' + [...String(folder).split('/').filter(Boolean), ...(name === undefined ? [] : [name])].map(named).join('/') }
/** Dropbox's errors are boxes in boxes: { '.tag': 'path', path: { '.tag': 'conflict', ... } }. This gives ['path', 'conflict', ...]. */
function tagsOf(e, out = []) { for (let n = 0; e && typeof e === 'object' && n < 8; n++) { const t = e['.tag']; if (typeof t === 'string') out.push(t); e = e[t] ?? e.reason ?? null } return out }
function faultOf(status, tags) {
    const has = (...t) => t.some(x => tags.includes(x))
    if (has('missing_scope') || status === 403) return new PlaceFault('ECANNOT', 'rights')
    if (status === 401) return new PlaceFault('ESIGNEDOUT')
    if (has('not_found', 'not_file', 'not_folder')) return new PlaceFault('ENOTFOUND')
    if (has('conflict')) return new PlaceFault('ECHANGED')
    if (has('insufficient_space')) return new PlaceFault('EROOM')
    if (has('payload_too_large')) return new PlaceFault('ETOOLARGE')
    if (has('content_hash_mismatch')) return new PlaceFault('EDAMAGED')
    if (has('reset')) return new PlaceFault('ECHANGED', 'list again')
    if (has('invalid_revision')) return new PlaceFault('ENOTFOUND', 'version')
    return new PlaceFault('ECANNOT', /^[a-z_]{1,40}$/.test(tags.at(-1) ?? '') ? tags.at(-1) : `answer ${status}`)
}
