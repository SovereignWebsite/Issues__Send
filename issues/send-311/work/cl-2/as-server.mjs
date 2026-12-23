/* as-server.mjs: puts the twin behind a port, with the shape of tests/server.mjs of the API, so that the API's own tests run
 * against the twin without a change. Only for tests: on the site there is no port. */
import http from 'node:http'
import { twin, memory, TWIN_KEY } from './send.mjs'

export async function startServer({ port = 0 } = {}) {
    const storage = memory(), log = [], stats = { conflicts: 0 }, { request, settings } = twin({ storage })
    const PLACE = 'send.twin.v1/', kept = under => Array.from({ length: storage.length }, (_, i) => storage.key(i)).filter(k => k.startsWith(PLACE + under)).map(k => k.slice(PLACE.length + under.length))
    const cors = { 'access-control-allow-origin': '*', 'access-control-expose-headers': '*' }
    const server = http.createServer(async (req, res) => {
        if (req.method === 'OPTIONS') { res.writeHead(204, { ...cors, 'access-control-allow-methods': 'GET,PUT,POST,DELETE', 'access-control-allow-headers': req.headers['access-control-request-headers'] ?? '' }); return res.end() }
        const parts = []; for await (const part of req) parts.push(part)
        const headers = Object.fromEntries(Object.entries(req.headers).filter(([k]) => k === 'content-type' || k.startsWith('x-sgraph-')))
        try {
            const answer = await request(req.url, { method: req.method, headers, body: ['GET', 'HEAD'].includes(req.method) ? undefined : Buffer.concat(parts) })
            log.push(`${req.method} ${req.url} -> ${answer.status}`)
            let body = Buffer.from(await answer.arrayBuffer())
            if (req.url === '/api/info/version') body = Buffer.from(body.toString().replace('"twin"', '"in-memory"'))      // the one place where the API's tests ask for a name
            if (body.includes('"status":"conflict"')) stats.conflicts++
            res.writeHead(answer.status, { ...cors, ...Object.fromEntries(answer.headers) }); res.end(body)
        } catch { req.socket.destroy() }                                       // nobody is there
    })
    await new Promise(done => server.listen(port, '127.0.0.1', done))
    const at = server.address().port
    return {
        token: TWIN_KEY, log, stats, settings, port: at, server, base: `http://127.0.0.1:${at}`, baseLocalhost: `http://localhost:${at}`,
        transfers: { get: id => { const text = storage.getItem(`${PLACE}f/${id}`); return text === null ? undefined : { payload: Buffer.from(JSON.parse(text), 'base64') } }, has: id => storage.getItem(`${PLACE}t/${id}`) !== null, get size() { return kept('t/').length } },
        vaults: () => [...new Set(kept('v/').map(k => k.split('/')[0]))], files: vid => kept(`v/${vid}/`),
        close: () => new Promise(done => server.close(done)),
    }
}
