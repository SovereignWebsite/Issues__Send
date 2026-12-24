// Invented bytes only. All operations go through the two supplied functions.
const size = 262145
const sample = Uint8Array.from({ length: size }, (_, i) => i % 251)
const post = data => ({ method: 'POST', body: JSON.stringify(data) })
const errors = {
  401: 'No uses left. Increase the number of uses.',
  404: 'File unavailable. Check the link or the removed file setting.',
  410: 'Link expired. Make another file or move the clock back.',
  413: 'File too large. Raise the request limit.',
  429: 'Daily limit reached. Change the limit or advance the clock a day.',
  500: 'Service error. Clear the forced error in Admin.',
  507: 'Storage full. Raise the space limit or turn off to clear samples.'
}
export class Notice extends Error {}
async function checked(promise) {
  const reply = await promise
  if (reply.ok || reply.status === 308) return reply
  if (reply.status === 403) {
    const reason = (await reply.json()).error?.errors?.[0]?.reason
    throw new Notice(reason === 'publishOutNotPermitted' ? 'Drive sharing is blocked.' : 'Drive is full. Check the space limit.')
  }
  throw new Notice(errors[reply.status] ?? 'Request failed. Check the settings.')
}

export async function run(services, kind, signal, id) {
  const call = fn => (path, init) => checked(fn(path, { ...init, signal }))
  const send = call(services.send), google = call(services.google)
  if (id) {
    const reply = await (kind === 'drive' ? google('/drive/files/' + id + '?alt=media')
      : kind === 'vault' ? send('/api/vault/read/' + id + '/parcel')
      : send('/api/transfers/download/' + id))
    const got = new Uint8Array(await reply.arrayBuffer())
    if (got.length !== size || !got.every((b, i) => b === sample[i]))
      throw new Notice('Sample did not match.')
    return 'Opened and checked all 262,145 bytes.'
  }
  if (kind === 'vault') {
    const name = crypto.randomUUID().slice(0, 8)
    await send('/api/vault/write/' + name + '/parcel', { method: 'PUT', body: sample })
    return name
  }
  if (kind === 'send') {
    const created = await send('/api/transfers/create', post({
      file_size_bytes: size, expires_at: Date.now() + services.clock + 3600000
    }))
    const { transfer_id } = await created.json()
    await send('/api/transfers/upload/' + transfer_id, { method: 'POST', body: sample })
    await send('/api/transfers/complete/' + transfer_id, post({}))
    return transfer_id
  }
  const login = await google('/sign-in', { method: 'POST' })
  const { outcome } = await login.json()
  if (outcome !== 'accepted') throw new Notice({
    wider: 'Stopped. Drive offered more access than requested.',
    refused: 'Sign-in refused. No upload started.',
    closed: 'Sign-in closed. No upload started.'
  }[outcome])
  const start = await google('/upload/files?uploadType=resumable',
    post({ name: 'parcel.bin', mimeType: 'application/octet-stream' }))
  const path = start.headers.get('Location')
  const put = (range, body) => google(path, { method: 'PUT', range: 'bytes ' + range + '/' + size, body })
  let partial
  try { partial = await put('0-262143', sample.slice(0, -1)) }
  catch (e) {
    if (!(e instanceof TypeError)) throw e
    partial = await put('*')
  }
  if (partial.status !== 308 || partial.headers.get('Range') !== 'bytes=0-262143')
    throw new Notice('Upload interrupted. Try again.')
  const file = await (await put('262144-262144', sample.slice(-1))).json()
  await google('/drive/files/' + file.id + '/permissions',
    post({ type: 'anyone', role: 'reader', allowFileDiscovery: false }))
  return file.id
}
