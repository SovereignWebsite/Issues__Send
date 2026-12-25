// Simulation. These requests use a fresh loopback server and invented bytes only.
import test from 'node:test'
import assert from 'node:assert/strict'
import { startServer } from '../cl-2/as-server.mjs'

test('preflight accepts the API headers and rejects unknown names', async t => {
    const server = await startServer()
    t.after(() => server.close())
    const preflight = names => fetch(server.base + '/api/transfers/create', {
        method: 'OPTIONS', headers: { 'Access-Control-Request-Headers': names }
    })
    assert.equal((await preflight('Content-Type, X-SGraph-Access-Token')).status, 204)
    assert.equal((await preflight('content-type, x-invented')).status, 403)
})

test('transfer inspection follows the same records as upload and download', async t => {
    const server = await startServer()
    t.after(() => server.close())
    const { transfers, base } = server
    const url = base + '/api/transfers/'
    const post = (path, body) => fetch(url + path, {
        method: 'POST', headers: { 'x-sgraph-access-token': server.token }, body
    })
    const id = 'parcel2026'
    const bytes = Buffer.alloc(3 * 1024 * 1024, 17)
    assert.equal(transfers.get(id), undefined)
    assert.equal((await post('create', JSON.stringify({ transfer_id: id }))).status, 200)
    assert.deepEqual([...transfers.keys()], [id])
    assert.equal(transfers.get(id).payload, null)
    assert.equal((await post('upload/' + id, bytes)).status, 200)
    const [entry] = transfers.values()
    assert.equal(entry.meta.status, 'uploaded')
    assert.ok(entry.payload.equals(bytes))
    entry.payload.fill(0)
    assert.equal((await post('complete/' + id)).status, 200)
    assert.equal(transfers.get(id).meta.status, 'ready')
    const response = await fetch(url + 'download/' + id + '?preview=example')
    assert.ok(Buffer.from(await response.arrayBuffer()).equals(bytes))
    assert.equal(transfers.get(id).meta.download_count, 1)
    assert.ok(server.log.every(line => !line.includes('?')))
})
