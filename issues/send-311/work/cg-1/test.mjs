import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { drive, memory } from './drive.mjs'

const unit = 256 * 1024
const post = { method: 'POST' }
const remove = { method: 'DELETE' }
const bin = { method: 'PATCH', body: JSON.stringify({ trashed: true }) }
const grant = { ...post, body: JSON.stringify({ type: 'anyone', role: 'reader', allowFileDiscovery: false }) }
const start = request => request('/upload/files?uploadType=resumable&fields=id,sha256Checksum',
  { ...post, body: JSON.stringify({ name: 'Invented parcel', mimeType: 'application/octet-stream' }) })
const put = (range, body) => ({ method: 'PUT', headers: { 'Content-Range': 'bytes ' + range }, body })
const session = async request => (await start(request)).headers.get('Location')
const login = async request => (await request('/sign-in', post)).json()
async function sender(settings) {
  const { request } = drive({ storage: memory(), ...settings })
  assert.equal((await login(request)).outcome, 'accepted')
  return request
}
const parcel = async request => request(await session(request), put('0-2/3', new Blob([Uint8Array.of(0, 128, 255)])))
const path = async request => '/drive/files/' + (await (await parcel(request)).json()).id

test('sign-in outcomes and revoke leave no implicit access', async () => {
  for (const signIn of ['accepted', 'wider', 'refused', 'closed']) {
    const { request } = drive({ storage: memory(), signIn })
    const answer = await login(request)
    assert.equal(answer.outcome, signIn)
    assert.equal(answer.scope.split(' ').filter(Boolean).length,
      signIn === 'accepted' ? 1 : signIn === 'wider' ? 2 : 0)
    assert.equal((await start(request)).status, signIn === 'accepted' ? 200 : 401)
    assert.equal((await request('/revoke', post)).status, 200)
    assert.equal((await start(request)).status, 401)
  }
})

test('lost reply, status probe, overlap, final digest and retry', async () => {
  const request = await sender({ dropOnce: true })
  const url = await session(request)
  const data = Uint8Array.from({ length: 8 * unit + 7 }, (_, i) => i % 251)
  const cut = 8 * unit, total = data.length
  const query = () => request(url, put('*/' + total))
  assert.equal((await query()).headers.get('Range'), null)
  const piece = () => request(url, put('0-' + (cut - 1) + '/' + total, new Blob([data.slice(0, cut)])))
  await assert.rejects(piece(), /Simulated connection loss/)
  const probe = await query()
  assert.equal(probe.status, 308)
  assert.equal(probe.headers.get('Range'), 'bytes=0-' + (cut - 1))
  assert.equal((await piece()).status, 308)
  const result = await request(url, put(cut + '-' + (total - 1) + '/' + total, data.slice(cut)))
  const saved = await result.json()
  assert.match(saved.id, /^[A-Za-z0-9_-]{20,80}$/)
  assert.equal(saved.sha256Checksum, createHash('sha256').update(data).digest('hex'))
  assert.deepEqual(await (await query()).json(), saved)
})

test('other tab can read only while shared, even after sender revokes sign-in', async () => {
  const storage = memory(), request = await sender({ storage })
  const file = await path(request), permissions = file + '/permissions'
  const reader = drive({ storage })
  const get = () => reader.request(file + '?alt=media')
  assert.equal((await get()).status, 404)
  assert.equal((await reader.request(permissions)).status, 401)
  assert.equal((await request(permissions + '?fields=id', grant)).status, 200)
  const list = await (await request(permissions + '?fields=permissions(id,type)')).json()
  assert.deepEqual(list.permissions.map(p => p.type), ['user', 'anyone'])
  await request('/revoke', post)
  assert.deepEqual([...new Uint8Array(await (await get()).arrayBuffer())], [0, 128, 255])
  assert.equal((await drive({ storage: memory() }).request(file + '?alt=media')).status, 404)
  assert.equal((await drive({ storage, removed: true }).request(file + '?alt=media')).status, 404)
  await login(request)
  assert.equal((await request(permissions + '/' + list.permissions[1].id, remove)).status, 204)
  assert.equal((await get()).status, 404)
  assert.equal((await request(file + '?fields=id', bin)).status, 200)
  reader.reset()
  assert.equal((await request(permissions)).status, 404)
})

test('bin alone does not withdraw the link in the site fixture', async () => {
  const request = await sender()
  const file = await path(request)
  await request(file + '/permissions', grant)
  await request(file, bin)
  assert.equal((await request(file + '?alt=media')).status, 200)
})

test('settings, byte budget and browser quota', async () => {
  const request = await sender({ blockSharing: true, limit: 5 })
  const file = await path(request)
  const blocked = await request(file + '/permissions', grant)
  assert.equal((await blocked.json()).error.errors[0].reason, 'publishOutNotPermitted')
  const storage = { ...memory(), setItem() { throw new DOMException('', 'QuotaExceededError') } }
  for (const reply of [await start(await sender({ driveFull: true })), await parcel(request),
    await parcel(await sender({ storage })), await parcel(await sender({ limit: 2 }))]) {
    assert.equal(reply.status, 403)
    assert.equal((await reply.json()).error.errors[0].reason, 'storageQuotaExceeded')
  }
})

test('reject gaps, wrong lengths, short non-final pieces, cancellation and foreign requests', async () => {
  const request = await sender()
  const url = await session(request)
  for (const range of ['1-1/2', '0-1/2', '0-0/2', '0-0/0'])
    assert.equal((await request(url, put(range, 'a'))).status, 400)
  await assert.rejects(request(url, { ...put('0-0/1', 'a'), signal: AbortSignal.abort() }), { name: 'AbortError' })
  assert.equal((await request(url, remove)).status, 204)
  assert.equal((await request(url, put('*/1'))).status, 404)
  for (const route of ['https://elsewhere.invalid/', '//elsewhere.invalid/', '/sign-in?unexpected=1'])
    assert.equal((await request(route, post)).status, 400)
  assert.equal((await request('/sign-in', { ...post, headers: { 'X-Other': 'test' } })).status, 400)
})

for (const binary of [false, true]) test('size, permanent removal and reset in ' + (binary ? 'Map' : 'text storage'), async () => {
  const storage = binary ? new Map() : memory()
  const owner = drive({ storage })
  await login(owner.request)
  const read = drive({ storage }).request
  const file = await path(owner.request)
  const size = () => read(file + '?fields=size')
  assert.equal((await size()).status, 404)
  await owner.request(file + '/permissions', grant)
  assert.deepEqual(await (await size()).json(), { size: '3' })
  assert.equal((await read(file, remove)).status, 401)
  assert.deepEqual(new Uint8Array(await (await read(file + '?alt=media')).arrayBuffer()), Uint8Array.of(0, 128, 255))
  assert.equal((await owner.request(file, remove)).status, 204)
  assert.equal((await size()).status, 404)
  assert.equal((await read(file + '?alt=media')).status, 404)
  assert.equal((await owner.request(file, remove)).status, 404)
  const second = await path(owner.request)
  await owner.request(second + '/permissions', grant)
  owner.reset()
  assert.equal((await read(second + '?fields=size')).status, 404)
})
