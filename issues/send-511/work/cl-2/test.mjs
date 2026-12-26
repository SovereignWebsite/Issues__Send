/* test.mjs: try-google.mjs against a small copy of Google Drive, written from the documentation. It shows that the program runs to its end, asks what it says, and cleans up.
 * It shows nothing about the real Google.    node --test test.mjs */
import test from 'node:test'
import assert from 'node:assert/strict'
import http from 'node:http'
import { execFile } from 'node:child_process'
import path from 'node:path'

/** strict: writes with an old or wrong etag are refused. */
async function drive({ strict = false } = {}) {
    const files = new Map(), asked = []; let n = 0
    const foreign = { id: 'not-ours', name: 'keyring.json', v: 1, revs: [{ id: 'r0', body: 'of the person' }] }; files.set(foreign.id, foreign)
    const show = f => ({ id: f.id, name: f.name, version: String(f.v), headRevisionId: f.revs.at(-1).id }), no = (code, reason) => [code, { error: { message: reason, errors: [{ reason }] } }]
    const server = http.createServer(async (q, r) => {
        const parts = []; for await (const p of q) parts.push(p)
        const body = Buffer.concat(parts).toString(), u = new URL(q.url, 'http://x'), [, up, v, id, rev] = /^(\/upload)?\/drive\/(v[23])\/files\/?([^/]*)(?:\/revisions\/?(.*))?$/.exec(u.pathname) ?? [], f = files.get(id), media = u.searchParams.get('alt') === 'media'
        asked.push(`${q.method} ${u.pathname}`)
        const [status, out] = (() => {
            if (q.headers.authorization !== 'Bearer made-up-token') return no(401, 'authError')
            if (u.pathname.endsWith('/about')) return [200, { storageQuota: { usageInDrive: String([...files.values()].reduce((s, x) => s + x.revs.at(-1).body.length, 0)) } }]
            if (!id && q.method === 'GET') return [200, { files: [...files.values()].map(show) }]
            if (!id) { const meta = JSON.parse(/\r\n\r\n(\{.*?\})\r\n--/s.exec(body)[1]); if (meta.parents[0] !== 'appDataFolder') return no(400, 'notHidden'); const x = { id: 'made' + ++n, name: meta.name, v: 1, revs: [{ id: 'r' + ++n, body: /octet-stream\r\n\r\n([\s\S]*)\r\n--/.exec(body)[1] }] }; files.set(x.id, x); return [200, show(x)] }
            if (!f) return no(404, 'notFound')
            if (rev !== undefined) { const i = f.revs.findIndex(x => x.id === rev); if (!rev) return [200, { revisions: f.revs.map(({ id }) => ({ id })) }]; if (i < 0) return no(404, 'notFound'); if (q.method === 'DELETE') { if (f.revs.length === 1) return no(403, 'last'); f.revs.splice(i, 1); return [204] } return [200, f.revs[i].body] }
            if (q.method === 'DELETE') { files.delete(id); return [204] }
            if (q.method === 'GET') return [200, media ? f.revs.at(-1).body : v === 'v2' ? { etag: `"${f.v}"` } : show(f)]
            if (strict && q.headers['if-match'] && q.headers['if-match'] !== `"${f.v}"`) return no(412, 'conditionNotMet')
            if (up) { f.revs.push({ id: 'r' + ++n, body }); f.v++; return [200, show(f)] }
            if (JSON.parse(body).trashed) return no(403, 'notSupportedForAppDataFolderFiles')
            f.v++; return [200, show(f)]
        })()
        r.writeHead(status, { 'content-type': typeof out === 'string' ? 'application/octet-stream' : 'application/json' }); r.end(out === undefined ? '' : typeof out === 'string' ? out : JSON.stringify(out))
    })
    await new Promise(ok => server.listen(0, '127.0.0.1', ok)); return { files, asked, at: `http://127.0.0.1:${server.address().port}`, close: () => server.close() }
}
const run = (env, ...args) => new Promise(ok => execFile(process.execPath, [path.join(import.meta.dirname, 'try-google.mjs'), ...args], { env: { PATH: process.env.PATH, ...env } }, (e, out, err) => ok({ code: e?.code ?? 0, out: out + err })))

for (const strict of [false, true]) test(`it runs to its end, tells both answers about If-Match apart (${strict ? 'refused' : 'ignored'}), and leaves only what is not its own`, async () => {
    const g = await drive({ strict }), r = await run({ GOOGLE_TOKEN: 'made-up-token', GOOGLE_API: g.at }); g.close(); assert.equal(r.code, 0, r.out)
    assert.match(r.out, strict ? /wrong `If-Match` refused\? \| yes, 412/ : /wrong `If-Match` refused\? \| no: 200/); assert.match(r.out, strict ? /old `etag` refused\? \| yes, 412/ : /old `etag` refused\? \| no: 200/)
    assert.match(r.out, /just before mine\? \| yes, so a look back finds it/); assert.match(r.out, /older versions in the hidden folder be deleted\? \| (\d+) of \1, and 1 is left/); assert.match(r.out, /go into the bin\? \| no: 403/); assert.match(r.out, /all \d+ files that this made/)
    assert.deepEqual([...g.files.keys()], ['not-ours']); assert.equal(g.files.get('not-ours').revs.length, 1); assert.ok(!g.asked.some(a => a.includes('not-ours'))); assert.ok(!r.out.includes('made-up-token'))
})
test('--leave and --look: still there, and gone', async () => {
    const g = await drive(), env = { GOOGLE_TOKEN: 'made-up-token', GOOGLE_API: g.at }, id = /Left (\S+)\./.exec((await run(env, '--leave')).out)[1]
    assert.match((await run(env, '--look', id)).out, /still there/); assert.match((await run(env, '--look', id)).out, /gone, or cannot be reached: 404/); g.close(); assert.deepEqual([...g.files.keys()], ['not-ours'])
})
test('no token, and a token for another address: it stops', async () => { assert.equal((await run({})).code, 1); assert.match((await run({ GOOGLE_TOKEN: 'x', GOOGLE_API: 'https://example.com' })).out, /only to Google/) })
