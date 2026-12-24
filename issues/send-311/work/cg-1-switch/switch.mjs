// Choose one pair of services before the caller starts. No automatic fallback.
import { twin, TWIN_KEY } from '../cl-2/send.mjs'
import { drive } from '../cg-1/drive.mjs'

const prefix = 'sgit.preview.311.'
export const stateKey = prefix + 'active'
export const current = () => JSON.parse(localStorage.getItem(stateKey))
export const defaults = {
  usesLeft: null, dayLimit: null, largest: 4500000, space: 3000000,
  clock: 0, slow: 0, offline: false, fail: '',
  signIn: 'accepted', driveFull: false, dropOnce: false,
  removed: false, blockSharing: false, limit: 3000000
}

export function apply(options) {
  const id = current()?.id ?? crypto.randomUUID()
  localStorage.setItem(stateKey, JSON.stringify({ id, version: crypto.randomUUID(), options }))
}
export function usesAvailable() {
  const state = current()
  const saved = scoped(state).getItem('remaining')
  if (saved === null) return state.options.usesLeft
  const { version, count } = JSON.parse(saved)
  return version === state.version ? count : state.options.usesLeft
}

export function disable() {
  localStorage.removeItem(stateKey)
  for (const key of Object.keys(localStorage))
    if (key.startsWith(prefix + 'data.')) localStorage.removeItem(key)
}

function scoped(state) {
  const base = prefix + 'data.' + state.id + '.'
  const keys = () => Object.keys(localStorage).filter(k => k.startsWith(base))
  function check() {
    if (current()?.version !== state.version)
      throw new DOMException('Settings changed', 'AbortError')
  }
  return {
    check,
    get length() { return keys().length },
    key(i) { return keys()[i]?.slice(base.length) ?? null },
    getItem(k) { check(); return localStorage.getItem(base + k) },
    setItem(k, v) { check(); localStorage.setItem(base + k, v) },
    removeItem(k) { check(); localStorage.removeItem(base + k) }
  }
}

export function selectServices(live) {
  const state = current()
  if (!state) {
    if (!live) throw new Error('Preview is off')
    return live()
  }
  const storage = scoped(state)
  const { usesLeft, dayLimit, largest, space, clock, slow, offline, fail,
    signIn, driveFull, dropOnce, removed, blockSharing, limit } = state.options
  const server = twin({ storage, dayLimit, largest, space, clock, slow, offline,
    usesLeft: usesAvailable(),
    fail: fail ? { path: '/api/transfers/' + fail + '/', status: 500 } : null })
  const files = drive({ storage, signIn, driveFull, dropOnce, removed, blockSharing, limit })

  // The preview speaks only relative paths and generates its own fixture headers.
  // Never forward an account, a bearer header, an OAuth window or a signed URL.
  const request = (service, google) => async (path, init = {}) => {
    storage.check()
    if (typeof path !== 'string' || !/^\/(?!\/)/.test(path) ||
        Object.keys(init).some(k => !['method', 'body', 'range', 'signal'].includes(k)))
      throw new TypeError('Expected a local sample request')
    const { method, body, range, signal } = init
    const headers = {}
    if (google && range) headers['Content-Range'] = range
    if (!google && (method === 'POST' || method === 'PUT')) headers['x-sgraph-access-token'] = TWIN_KEY
    if (!google && method === 'PUT' && path.startsWith('/api/vault/write/')) headers['x-sgraph-vault-write-key'] = '0'.repeat(64)
    const result = await service.request(path, { method, body, signal, headers })
    storage.check()
    if (!google && path === '/api/transfers/create' && result.ok && usesLeft !== null)
      storage.setItem('remaining', JSON.stringify({ version: state.version, count: server.settings.usesLeft }))
    return result
  }
  return { send: request(server, false), google: request(files, true), clock }
}
