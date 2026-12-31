/* pretend.mjs: a Dropbox that does not exist, for tests and for trying a page. It answers as Dropbox's own specification says (github.com/dropbox/dropbox-api-spec), and forgets everything when it is closed. Apache 2.0.
 *
 *   const box = pretendDropbox()
 *   dropboxPlace({ token: box.token, fetch: box.fetch })        one device; the same line again is a second one
 *   pretendDropbox({ alsoRights: ['account_info.read'] })       gives more rights than were asked for
 *   box.make = { offline: true }        what goes wrong, until it is taken back. Also: signedOut, full, damaged, cutAfterWrite (true),
 *                                       slow (milliseconds), busy (seconds that it asks us to wait), tooManyWrites (how many times)
 *
 * It is not proof of how Dropbox behaves. Where the specification is silent, ASSUMED below names what we assumed. */
import { contentHash } from '../content-hash.mjs'

/** What the specification does not say. The module must not depend on it, and the tests run with each. */
export const ASSUMED = { moveChangesRev: [true, false] }
const RIGHT = { 'files/list_folder': 'files.metadata.read', 'files/list_folder/continue': 'files.metadata.read', 'files/get_metadata': 'files.metadata.read', 'files/download': 'files.content.read', 'files/upload': 'files.content.write', 'files/upload_session/start': 'files.content.write', 'files/upload_session/append_v2': 'files.content.write', 'files/upload_session/finish': 'files.content.write', 'files/move_v2': 'files.content.write', 'files/delete_v2': 'files.content.write', 'files/restore': 'files.content.write' }
const ON_CONTENT = /^files\/(download|upload)/, low = p => p.toLowerCase()
class Answer extends Error { constructor(status, error, summary) { super(summary); this.status = status; this.error = error } }
const no = (...tags) => { let e; for (const t of tags.toReversed()) e = e ? { '.tag': t, [t]: e } : { '.tag': t }; return new Answer(409, e, tags.join('/')) }
const plain = x => JSON.stringify(x).replace(/[\u007f-\uffff]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'))
const url64 = b => btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
const random = n => url64(crypto.getRandomValues(new Uint8Array(n)))

export function pretendDropbox({ appKey = 'pretendappkey', redirects = [], page = 3, room = 2 * 1024 ** 3, moveChangesRev = true, alsoRights = [], now = Date.now, hours = 4 } = {}) {
    const files = new Map(), old = new Map(), sessions = new Map(), cursors = new Map(), codes = new Map(), tokens = new Map(), calls = []; let count = 0          // files: by path in small letters; old: `${path} ${rev}`
    const rev = () => (0x5f000000000 + ++count).toString(16), time = d => new Date(d ?? now()).toISOString().replace(/\.\d+Z$/, 'Z')
    const box = { make: {}, calls, files, get open() { return tokens.size }, get size() { return [...files.values()].reduce((n, f) => n + f.blob.size, 0) } }
    const mint = rights => { const t = 'pretend-' + random(24); tokens.set(t, { rights, until: now() + hours * 3600_000 }); return t }
    const own = mint(['files.metadata.read', 'files.content.read', 'files.content.write']); box.token = async () => own

    const meta = f => ({ name: f.path.slice(f.path.lastIndexOf('/') + 1), id: f.id, client_modified: f.made, server_modified: f.changed, rev: f.rev, size: f.blob.size, path_lower: low(f.path), path_display: f.path, is_downloadable: true, content_hash: f.hash })
    const find = (p, ...where) => { const f = /^id:/.test(p) ? [...files.values()].find(f => f.id === p) : files.get(low(p)); if (!f) throw no(...where, 'not_found'); return f }
    const free = p => { const dot = p.lastIndexOf('.'), cut = dot > p.lastIndexOf('/') + 1 ? dot : p.length; for (let n = 1; ; n++) { const q = `${p.slice(0, cut)} (${n})${p.slice(cut)}`; if (!files.has(low(q))) return q } }
    const good = p => { if (!/^\/[^]+$/.test(p) || /\/(\/|$)/.test(p)) throw no('path', 'malformed_path'); return p }
    const keep = f => old.set(`${low(f.path)} ${f.rev}`, { ...f })
    const isFolder = p => [...files.keys()].some(k => k.startsWith(low(p) + '/'))

    async function commit(c, blob) {
        if (box.make.full || box.size + blob.size > room) throw no('path', 'reason', 'insufficient_space')
        const mode = c.mode?.['.tag'] ?? c.mode ?? 'add', hash = await contentHash(blob); let path = c.path, there
        if (/^id:/.test(path)) { there = [...files.values()].find(f => f.id === path); if (!there) throw c.strict_conflict && mode === 'update' && [...old.values()].some(f => f.id === path) ? no('path', 'reason', 'conflict', 'file') : no('path', 'reason', 'not_found'); path = there.path } else { good(path); there = files.get(low(path)) }
        if (!there && isFolder(path)) throw no('path', 'reason', 'conflict', 'folder')
        const same = there && !c.strict_conflict && there.hash === hash; if (same && mode !== 'overwrite') return meta(there)          // without strict_conflict the same bytes write nothing
        const clash = mode === 'add' ? !!there : mode === 'update' ? (there ? there.rev !== c.mode.update : !!c.strict_conflict) : false
        if (clash) { if (!c.autorename) throw no('path', 'reason', 'conflict', 'file'); path = free(path); there = null }
        if (there) keep(there)
        const f = { id: there?.id ?? 'id:' + random(16), path, blob, hash, rev: rev(), made: c.client_modified ?? time(), changed: time() }; files.set(low(path), f); return meta(f)
    }
    const listing = a => { const from = low(a.path); if (from && !isFolder(from)) throw no('path', 'not_found'); const all = [...files.values()].filter(f => low(f.path).startsWith(from + '/') && (a.recursive || !low(f.path).slice(from.length + 1).includes('/'))).map(f => ({ '.tag': 'file', ...meta(f) })); const folders = new Set(); for (const f of files.values()) { const p = f.path.split('/').slice(1, -1); p.forEach((_, i) => folders.add('/' + p.slice(0, i + 1).join('/'))) } return [...[...folders].filter(p => low(p).startsWith(from + '/') && (a.recursive || !low(p).slice(from.length + 1).includes('/'))).map(p => ({ '.tag': 'folder', name: p.split('/').at(-1), id: 'id:folder' + url64(new TextEncoder().encode(low(p))), path_lower: low(p), path_display: p })), ...all] }
    const pageOf = list => { const entries = list.slice(0, page), rest = list.slice(page), cursor = 'cursor-' + random(8); cursors.set(cursor, rest); return { entries, cursor, has_more: rest.length > 0 } }

    const does = {
        'files/list_folder': a => pageOf(listing(a)),
        'files/list_folder/continue': a => { const rest = cursors.get(a.cursor); if (!rest) throw no('reset'); return pageOf(rest) },
        'files/get_metadata': a => ({ '.tag': 'file', ...meta(find(a.path, 'path')) }),
        'files/upload': (a, blob) => commit(a, blob),
        'files/upload_session/start': (a, blob) => { const session_id = 'session-' + random(12); sessions.set(session_id, [blob]); return { session_id } },
        'files/upload_session/append_v2': (a, blob) => { const s = sessions.get(a.cursor.session_id); if (!s) throw no('not_found'); if (new Blob(s).size !== a.cursor.offset) throw no('incorrect_offset'); s.push(blob); return null },
        'files/upload_session/finish': (a, blob) => { const s = sessions.get(a.cursor.session_id); if (!s) throw no('lookup_failed', 'not_found'); if (new Blob(s).size !== a.cursor.offset) throw no('lookup_failed', 'incorrect_offset'); return commit(a.commit, new Blob([...s, blob])) },
        'files/move_v2': a => { const f = find(a.from_path, 'from_lookup'); let to = good(a.to_path); if (low(to) === low(f.path)) throw no('to', 'conflict', 'file'); if (files.has(low(to))) { if (!a.autorename) throw no('to', 'conflict', 'file'); to = free(to) } keep(f); files.delete(low(f.path)); const g = { ...f, path: to, ...(moveChangesRev ? { rev: rev() } : {}) }; files.set(low(to), g); return { metadata: { '.tag': 'file', ...meta(g) } } },
        'files/delete_v2': a => { const f = find(a.path, 'path_lookup'); if (a.parent_rev && a.parent_rev !== f.rev) throw no('path_write', 'conflict', 'file'); keep(f); files.delete(low(f.path)); return { metadata: { '.tag': 'file', ...meta(f) } } },
        'files/restore': a => { const f = old.get(`${low(a.path)} ${a.rev}`); if (!f) throw no('invalid_revision'); const g = { ...f, rev: rev(), changed: time() }; files.set(low(f.path), g); return meta(g) }
    }

    const json = (status, x) => new Response(JSON.stringify(x), { status, headers: { 'content-type': 'application/json' } })
    /** The same as fetch, for the addresses of Dropbox and for no other. */
    box.fetch = async (address, o = {}) => {
        const u = new URL(address), name = u.pathname.replace(/^\/2\//, ''), body = o.body instanceof Blob ? o.body : o.body instanceof URLSearchParams ? o.body : o.body === undefined || o.body === null ? new Blob() : new Blob([o.body])
        if (o.signal?.aborted) throw new DOMException('stopped', 'AbortError'); if (box.make.offline) throw new TypeError('Failed to fetch')
        if (box.make.slow) await new Promise((yes, stop) => { const t = setTimeout(yes, box.make.slow); o.signal?.addEventListener('abort', () => { clearTimeout(t); stop(new DOMException('stopped', 'AbortError')) }) })
        const headers = new Headers(o.headers); calls.push(name)
        if (u.href === 'https://api.dropboxapi.com/oauth2/token') return exchange(body instanceof URLSearchParams ? body : new URLSearchParams(await body.text()))
        const token = (headers.get('authorization') ?? '').replace(/^Bearer /, ''), who = tokens.get(token)
        if (!who || box.make.signedOut) return json(401, { error_summary: 'invalid_access_token/', error: { '.tag': 'invalid_access_token' } }); if (now() >= who.until) return json(401, { error_summary: 'expired_access_token/', error: { '.tag': 'expired_access_token' } })
        if (u.href === 'https://api.dropboxapi.com/2/auth/token/revoke') { tokens.delete(token); return json(200, null) }
        if (!RIGHT[name] || u.host !== (ON_CONTENT.test(name) ? 'content' : 'api') + '.dropboxapi.com') return new Response('Unknown API function', { status: 400 })
        if (!who.rights.includes(RIGHT[name])) return json(401, { error_summary: 'missing_scope/', error: { '.tag': 'missing_scope', required_scope: RIGHT[name] } })
        if (box.make.busy) return json(429, { error_summary: 'too_many_requests/', error: { reason: { '.tag': 'too_many_requests' }, retry_after: box.make.busy } })
        if (box.make.tooManyWrites && RIGHT[name] === 'files.content.write') { box.make.tooManyWrites--; return json(429, { error_summary: 'too_many_write_operations/', error: { reason: { '.tag': 'too_many_write_operations' }, retry_after: 1 } }) }
        try {
            const raw = ON_CONTENT.test(name), text = raw ? headers.get('dropbox-api-arg') : await body.text(); if (raw && /[^\x20-\x7e]/.test(text ?? '')) return new Response('the header is not plain', { status: 400 }); const arg = JSON.parse(text)
            if (name === 'files/download') { const f = find(arg.path, 'path'); if (box.make.stuck) return new Response(new ReadableStream({ start(c) { c.enqueue(new Uint8Array(1)); o.signal?.addEventListener('abort', () => c.error(new DOMException('stopped', 'AbortError'))) } }), { headers: { 'dropbox-api-result': plain(meta(f)) } }); return new Response(box.make.damaged ? new Blob([f.blob.slice(1), 'x']) : f.blob, { headers: { 'dropbox-api-result': plain(meta(f)), 'content-type': 'application/octet-stream' } }) }
            if (raw && arg.content_hash && arg.content_hash !== await contentHash(body)) throw no('content_hash_mismatch')
            const answer = await does[name](arg, body); if (box.make.cutAfterWrite && RIGHT[name] === 'files.content.write') throw new TypeError('Failed to fetch'); return json(200, answer)
        } catch (e) { if (e instanceof Answer) return json(e.status, { error_summary: e.message + '/', error: e.error }); throw e }
    }

    /** The page of Dropbox on which a person says yes or no: its question, and the address to which each answer leads. */
    box.question = address => {
        const q = new URL(address).searchParams, back = q.get('redirect_uri'), rights = (q.get('scope') ?? '').split(' ').filter(Boolean)
        if (q.get('client_id') !== appKey || !redirects.includes(back) || q.get('response_type') !== 'code' || q.get('code_challenge_method') !== 'S256' || !q.get('code_challenge')) throw new Error('Dropbox would not show its question')
        const to = more => `${back}${back.includes('?') ? '&' : '?'}${new URLSearchParams({ ...more, state: q.get('state') ?? '' })}`
        return { rights, yes: () => { const code = random(16); codes.set(code, { challenge: q.get('code_challenge'), back, rights: [...alsoRights, ...rights] }); return to({ code }) }, no: () => to({ error: 'access_denied', error_description: 'The user chose not to give your app access' }) }
    }
    async function exchange(q) {
        const c = codes.get(q.get('code')); codes.delete(q.get('code')); if (q.get('client_id') !== appKey) return json(400, { error: 'invalid_client: Invalid client_id' })
        const proof = url64(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(q.get('code_verifier') ?? '')))); if (!c || c.back !== q.get('redirect_uri') || c.challenge !== proof) return json(400, { error: 'invalid_grant' })
        return json(200, { access_token: mint(c.rights), expires_in: hours * 3600, token_type: 'bearer', ...(c.rights.length ? { scope: c.rights.join(' ') } : {}), account_id: 'dbid:pretend', uid: '1' })
    }
    return box
}
