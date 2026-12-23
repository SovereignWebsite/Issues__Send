/* The twin of the Send server. SEND_API=<a checkout of SGit-AI__Website__Send__API> node --test test.mjs */
import test from 'node:test'
import assert from 'node:assert/strict'
import { cp, mkdtemp, readFile, rm, copyFile } from 'node:fs/promises'
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { twin, memory, SETTINGS, TWIN_KEY } from './send.mjs'

const RELEASE = path.join(process.env.SEND_API ?? '../../../../../SGit-AI__Website__Send__API', 'releases/v0.1.3')
const { startServer } = await import(pathToFileURL(path.resolve(RELEASE, 'tests/server.mjs')))
const { SendTransfers } = await import(pathToFileURL(path.resolve(RELEASE, 'send/send-transfers.js')))
const hash = text => createHash('sha256').update(text).digest('hex')
const client = (t, accessToken = TWIN_KEY) => new SendTransfers({ endpoint: 'https://twin.invalid', accessToken, fetch: (url, { mode, ...init }) => t.request(url.replace('https://twin.invalid', ''), init) })
const file = { bytes: new Uint8Array(3000).map((_, i) => i % 251), filename: 'made-up.txt' }

test("the API's own tests for transfers, vaults and one person pass against the twin, unchanged", async () => {
    const dir = await mkdtemp(path.join(tmpdir(), 'twin-'))
    try {
        await cp(RELEASE, dir, { recursive: true })
        await copyFile(new URL('./send.mjs', import.meta.url), path.join(dir, 'tests/send.mjs'))
        await copyFile(new URL('./as-server.mjs', import.meta.url), path.join(dir, 'tests/server.mjs'))
        const { NODE_TEST_CONTEXT, ...env } = process.env
        const run = spawnSync(process.execPath, ['--test', '--test-reporter=tap', ...['transfers', 'vault', 'person'].map(n => path.join(dir, `tests/${n}.test.mjs`))], { encoding: 'utf8', env })
        assert.equal(run.status, 0, run.stdout.split('\n').filter(l => /not ok|error:|expected|actual/.test(l)).join('\n'))
        assert.ok(Number(/^# pass (\d+)/m.exec(run.stdout)[1]) >= 20)
    } finally { await rm(dir, { recursive: true }) }
})

/** One list of requests, for the twin and for the server that the API's tests use. ID stands for the transfer that was made without a wish. */
function requests(key) {
    const K = { 'x-sgraph-access-token': key }, W = { ...K, 'x-sgraph-vault-write-key': 'a'.repeat(64) }, X = { ...K, 'x-sgraph-vault-write-key': 'b'.repeat(64) }, b64 = s => Buffer.from(s).toString('base64')
    const make = (body, headers = K) => ['POST', '/api/transfers/create', headers, typeof body === 'string' ? body : JSON.stringify(body)]
    const whole = (id, more) => [make({ transfer_id: id, ...more }), ['POST', '/api/transfers/upload/' + id, K, 'the bytes of ' + id], ['POST', '/api/transfers/complete/' + id, K]]
    const batch = (operations, headers = W) => ['POST', '/api/vault/batch/vault0001', headers, JSON.stringify({ operations })]
    return [
        ['GET', '/api/info/health'], ['GET', '/api/info/version'], ['GET', '/api/info/else'], ['GET', '/api/health'], ['GET', '/'], ['GET', '/api/nothing'], ['GET', '/api/presigned/capabilities'],
        make({}, {}), make({}, { 'x-sgraph-access-token': 'wrong' }), make('not json'), make(''), make({ transfer_id: 'short' }), make({ transfer_id: 'has a space in it' }), make({ transfer_id: '' }), make({ delete_auth_hash: 'not a hash', max_downloads: 'x', expires_at: null }),
        make({ transfer_id: 'transfer01', file_size_bytes: 12, content_type_hint: 'text/plain', max_downloads: 2, delete_auth_hash: hash('erase it') }), make({ transfer_id: 'transfer01' }),
        ['GET', '/api/transfers/info/transfer01'], ['GET', '/api/transfers/download/transfer01'], ['POST', '/api/transfers/complete/transfer01', K], ['POST', '/api/transfers/upload/transfer01', {}, 'x'], ['POST', '/api/transfers/upload/nobody0001', K, 'x'],
        ['POST', '/api/transfers/upload/transfer01', K, 'hello'], ['GET', '/api/transfers/download/transfer01'], ['POST', '/api/transfers/complete/transfer01', {}], ['POST', '/api/transfers/complete/nobody0001', K], ['POST', '/api/transfers/complete/transfer01', K],
        ['GET', '/api/transfers/info/transfer01'], ['GET', '/api/transfers/download/transfer01'], ['GET', '/api/transfers/download-base64/transfer01'], ['GET', '/api/transfers/download/transfer01'], ['GET', '/api/transfers/info/transfer01'],
        ['DELETE', '/api/transfers/delete/transfer01', {}], ['DELETE', '/api/transfers/delete/transfer01', K], ['DELETE', '/api/transfers/delete/transfer01', { ...K, 'x-sgraph-transfer-delete-auth': 'no' }], ['DELETE', '/api/transfers/delete/transfer01', { ...K, 'x-sgraph-transfer-delete-auth': 'erase it' }],
        ['GET', '/api/transfers/info/transfer01'], ['DELETE', '/api/transfers/delete/transfer01', K], ...whole('transfer02'), ['DELETE', '/api/transfers/delete/transfer02', { ...K, 'x-sgraph-transfer-delete-auth': 'x' }],
        ...whole('transfer03', { expires_at: 1000 }), ['GET', '/api/transfers/download/transfer03'], ['GET', '/api/transfers/info/transfer03'], ['GET', '/api/transfers/download/nobody0001'], ['PUT', '/api/transfers/create', K, '{}'], ['GET', '/api/transfers/else/transfer02'], ['GET', '/api/transfers'],
        ['GET', '/api/vault/read/NOT-ONE/x'], ['GET', '/api/vault/read/vault0001/x'], ['GET', '/api/vault/public-info/vault0001'], ['PUT', '/api/vault/write/vault0001/a/one', {}, '1'], ['PUT', '/api/vault/write/vault0001/a/one', K, '1'], ['PUT', '/api/vault/write/vault0001/a/one', W, 'one'], ['PUT', '/api/vault/write/vault0001/a/one', X, '1'],
        ['GET', '/api/vault/read/vault0001/a/one'], ['GET', '/api/vault/read/vault0001/a%2Fone'], ['PUT', '/api/vault/write/vault0001/obj-cas-imm-1', W, 'for ever'], ['GET', '/api/vault/read/vault0001/obj-cas-imm-1'], ['GET', '/api/vault/list/vault0001'], ['GET', '/api/vault/list/vault0001?prefix=a/'], ['GET', '/api/vault/list/vault0009'],
        ['GET', '/api/vault/public-info/vault0001'], ['GET', '/api/vault/health/vault0001'], ['GET', '/api/vault/presigned/read-url/vault0001'], ['GET', '/api/vault/else/vault0001'],
        batch([{ op: 'read', file_id: 'a/one' }, { op: 'read', file_id: 'none' }], {}), batch([{ op: 'write', file_id: 'b', data: b64('b') }], {}), batch([{ op: 'write', file_id: 'b', data: b64('b') }], X), ['POST', '/api/vault/batch/vault0001', W, 'not json'], ['POST', '/api/vault/batch/vault0001', W, '{}'],
        batch([{ op: 'write', file_id: 'b', data: b64('b') }, { op: 'write-if-match', file_id: 'c', data: b64('c'), match: null }, { op: 'write-if-match', file_id: 'b', data: b64('b2'), match: b64('b') }]),
        batch([{ op: 'write', file_id: 'd', data: b64('d') }, { op: 'write-if-match', file_id: 'b', data: b64('b3'), match: b64('b') }, { op: 'write', file_id: 'e', data: b64('e') }]), batch([{ op: 'write-if-match', file_id: 'c', data: b64('c'), match: null }]), batch([{ op: 'write-if-match', file_id: 'none', data: b64('c'), match: b64('x') }]),
        ['GET', '/api/vault/list/vault0001'], batch([{ op: 'delete', file_id: 'b' }, { op: 'read', file_id: 'b' }]), ['DELETE', '/api/vault/delete/vault0001/c', X], ['DELETE', '/api/vault/delete/vault0001/c', W], ['DELETE', '/api/vault/delete/vault0001/c', W], ['GET', '/api/vault/list/vault0001'],
    ]
}
/** What has to be the same: the status, the words, the bytes and how long they may be kept. Times, versions and ids that are drawn by chance are not. */
async function seen(answer, address) {
    const type = answer.headers.get('content-type'), raw = Buffer.from(await answer.arrayBuffer())
    const body = !type.startsWith('application/json') ? raw.toString('base64') : JSON.parse(raw, (k, v) => ['time', 'version', 'created_at'].includes(k) ? typeof v : v)
    if (address.endsWith('/create') && body.transfer_id && !/^transfer0/.test(body.transfer_id)) { assert.match(body.transfer_id, /^[a-z0-9]{12}$/); assert.equal(body.upload_url, '/api/transfers/upload/' + body.transfer_id); body.transfer_id = body.upload_url = 'by chance' }
    return { status: answer.status, type, cache: answer.headers.get('cache-control'), body }
}
test('the same list of requests gets the same answers from the twin and from the server in the tests of the API', async () => {
    const server = await startServer(), t = twin({ storage: memory() })
    try {
        const list = requests(server.token), mine = requests(TWIN_KEY), used = new Set()
        assert.ok(list.length > 80, String(list.length))
        for (const [i, [method, address, headers = {}, body]] of list.entries()) {
            const theirs = await seen(await fetch(server.base + address, { method, headers, body }), address), ours = await seen(await t.request(address, { method, headers: mine[i][2], body }), address)
            assert.deepEqual(ours, theirs, `${i}: ${method} ${address}`); used.add(ours.status)
        }
        assert.deepEqual([...used].sort(), [200, 400, 401, 403, 404, 409, 410])
    } finally { await server.close() }
})

test('the client of the site sends and opens a file, in two tabs that share the storage', async () => {
    const storage = memory(), sender = client(twin({ storage })), reader = client(twin({ storage }), '')
    const sent = await sender.send({ ...file, maxDownloads: 1, revocable: true })
    const got = await reader.receive(sent)
    assert.equal(got.filename, file.filename); assert.deepEqual(got.bytes, file.bytes)
    await assert.rejects(reader.receive(sent), { code: 'EGONE' })
    await sender.remove(sent.transferId, sent.deleteSecret)
    await assert.rejects(reader.info(sent.transferId), { code: 'ENOTFOUND' })
    for (let i = 0; i < storage.length; i++) assert.ok(!storage.getItem(storage.key(i)).includes(file.filename) && !storage.getItem(storage.key(i)).includes(TWIN_KEY))
})

test('every setting does what it says, and can be changed while the twin runs', async () => {
    const t = twin({ storage: memory(), usesLeft: 1 }), c = client(t), { settings: s } = t
    const sent = await c.send({ ...file, expiresAt: Date.now() + 3600e3 })
    assert.equal(s.usesLeft, 0); await assert.rejects(c.send(file), { code: 'EAUTH', status: 401 })
    s.usesLeft = null; s.dayLimit = 1; await assert.rejects(c.send(file), { status: 429 })
    s.clock = 2 * 86400e3; await c.send(file)                                  // another day: the limit starts again, and the link has ended
    await assert.rejects(c.receive(sent), { code: 'EGONE' }); s.clock = 0; await c.receive(sent)
    s.dayLimit = null; s.largest = 1000; await assert.rejects(c.send(file), { code: 'ETOOLARGE' }); s.largest = SETTINGS.largest
    s.fail = { path: '/api/transfers/upload/', status: 500 }; await assert.rejects(c.send(file), { code: 'EHTTP', status: 500 }); await c.receive(sent); s.fail = null
    s.offline = true; await assert.rejects(c.receive(sent), { code: 'ENETWORK' }); s.offline = false
    s.slow = 60; const before = performance.now(); await c.health(); assert.ok(performance.now() - before >= 55)
    assert.throws(() => { s.slwo = 1 }, TypeError); assert.throws(() => twin({ storage: memory(), larget: 1 }), TypeError)
})

test('a browser that is full says so, and what was there stays whole', async () => {
    const t = twin({ storage: memory(), space: 8000 }), c = client(t), first = await c.send(file)
    await assert.rejects(c.send({ ...file, bytes: new Uint8Array(6000) }), { status: 507 })
    assert.deepEqual((await c.receive(first)).bytes, file.bytes)
    let left = 3; const storage = memory(), set = storage.setItem                // the browser's own limit, in the middle of two entries
    storage.setItem = (k, v) => { if (left-- === 0) throw new DOMException('', 'QuotaExceededError'); set(k, v) }
    await assert.rejects(client(twin({ storage })).send(file), { status: 507 })
    assert.equal(storage.length, 2)                                              // the empty transfer and the count of the day
})

test('nothing gets out, and a real access key gets nothing', async () => {
    const storage = memory(), t = twin({ storage })
    for (const address of ['https://send.sgraph.ai/api/info/health', '//send.sgraph.ai/api', 'api/info/health', '/\\send.sgraph.ai/api', new URL('https://send.sgraph.ai/'), undefined]) await assert.rejects(t.request(address), TypeError, String(address))
    await assert.rejects(client(t, 'another-made-up-key').send(file), { code: 'EAUTH' }); assert.equal(storage.length, 0)
    await assert.rejects(t.request('/api/info/health', { signal: AbortSignal.abort() }), { name: 'AbortError' })
    assert.doesNotMatch((await readFile(new URL('./send.mjs', import.meta.url), 'utf8')).replace(/\/\*[^]*?\*\/|\/\/.*$/gm, ''), /\bfetch\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource|\bimport\b/)
})

test('reset takes out what the twin kept, and nothing else', async () => {
    const storage = memory(); storage.setItem('somebody.else', 'stays')
    const t = twin({ storage }); await client(t).send(file); assert.ok(storage.length > 2)
    t.reset(); assert.equal(storage.length, 1); assert.equal(storage.getItem('somebody.else'), 'stays')
})
