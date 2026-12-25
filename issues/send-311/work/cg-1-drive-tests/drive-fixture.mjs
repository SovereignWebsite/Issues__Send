// Node test transport for #311. The browser still exercises two origins and real sockets.
// The simulated service owns all file bytes, upload progress, sharing and bin state.
import assert from 'node:assert/strict'
import { drive } from './drive.mjs'

export async function driveFixture(g, unit) {
    const storage = new Map()
    const service = drive({ storage, limit: 96 * 1024 * 1024 })
    const login = await service.request('/sign-in', { method: 'POST' })
    assert.equal((await login.json()).outcome, 'accepted')

    // Inspection and reset interface for the original browser assertions. The display name was
    // observed at the HTTP boundary and is deliberately absent from twin storage.
    function view(id, file) {
        return file && {
            id, name: g.sessions.get(id).name, data: file.bytes,
            // The handover test holds this object across a later take-back.
            get trashed() { return file.trashed },
            get permissions() { return [{ type: 'user' }, ...(file.shared ? [{ type: 'anyone' }] : [])] }
        }
    }
    g.files = {
        get size() { return storage.size },
        get: id => view(id, storage.get(id)),
        *values() { for (const [id, file] of storage) yield view(id, file) },
        clear: () => storage.clear()
    }

    async function put(url, range, body) {
        const session = g.sessions.get(url.searchParams.get('upload_id'))
        assert.ok(session)
        const parts = /^bytes (?:(\d+)-(\d+)|\*)\/(\d+)$/.exec(range)
        assert.ok(parts)
        session.size ||= Number(parts[3])
        assert.equal(Number(parts[3]), session.size)
        if (parts[1]) {
            assert.ok(Number(parts[1]) <= session.kept, 'no gap')
            assert.ok(body.length % unit === 0 || Number(parts[2]) + 1 === session.size)
        }
        const reply = await service.request(url.pathname + url.search, {
            method: 'PUT', headers: { 'Content-Range': range }, body
        })
        if (reply.status === 308) {
            const through = reply.headers.get('Range')
            session.kept = through ? Number(through.split('-')[1]) + 1 : 0
        }
        return reply
    }

    // Force a broken TCP connection after one complete unit of a larger piece.
    // Only the twin can say how much the next probe will find.
    async function interrupt(url, from, body) {
        const session = g.sessions.get(url.searchParams.get('upload_id'))
        const range = `bytes ${from}-${from + unit - 1}/${session.size}`
        const reply = await put(url, range, body.subarray(0, unit))
        assert.equal(reply.status, 308)
    }

    async function handle(url, method, body, range, answer, no) {
        const deleting = method === 'DELETE' && !url.pathname.includes('/permissions/')
        if ((deleting && g.o.noDelete) || (method === 'PATCH' && g.o.noBin))
            return no(403, 'insufficientFilePermissions')
        if (method === 'PUT' && !g.sessions.has(url.searchParams.get('upload_id')))
            return no(404, 'notFound')
        const start = url.pathname === '/upload/files' && method === 'POST'
        if (start && g.o.full) return no(403, 'storageQuotaExceeded')
        if (method === 'POST' && url.pathname.endsWith('/permissions')) {
            if (g.o.noSharing) return no(403, 'publishOutNotPermitted')
            assert.deepEqual(JSON.parse(body), { type: 'anyone', role: 'reader', allowFileDiscovery: false })
        }
        if (method === 'PATCH') assert.deepEqual(JSON.parse(body), { trashed: true })
        const reply = method === 'PUT' ? await put(url, range, body)
            : await service.request(url.pathname + url.search, {
                method, body: body.length ? body : undefined
            })
        if (reply.status === 308) {
            const through = reply.headers.get('Range')
            return answer(308, undefined, through ? { Range: through } : {})
        }
        if (reply.status === 204) {
            if (deleting) g.deleted++
            return answer(204)
        }
        if (reply.headers.get('Content-Type') === 'application/octet-stream')
            return answer(200, Buffer.from(await reply.arrayBuffer()), { 'content-type': 'application/octet-stream' })
        const result = await reply.json()
        if (start && reply.ok) {
            const location = new URL(reply.headers.get('Location'), g.base)
            assert.equal(location.origin, g.base)
            const id = location.searchParams.get('upload_id')
            g.sessions.set(id, { name: JSON.parse(body).name, size: g.o.size, kept: 0 })
            return answer(reply.status, result, { Location: location.href })
        }
        if (g.o.late && result.sha256Checksum) await new Promise(done => setTimeout(done, g.o.late))
        if (g.o.damaged && result.sha256Checksum) result.sha256Checksum = 'f'.repeat(64)
        return answer(reply.status, result)
    }
    async function cancel(url, id) {
        await service.request(url.pathname + url.search, { method: 'DELETE' })
        g.sessions.delete(id)
    }
    return { interrupt, handle, cancel }
}
