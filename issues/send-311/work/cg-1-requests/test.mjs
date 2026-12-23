import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

// No network. An opaque return object proves there is no reading or rewriting.
const results = []
const response = {}
globalThis.fetch = (...args) => { results.push(args); return response }
globalThis.open = (...args) => { results.push(args); return response }
const { google } = await import('./google-request.js')
const { bridge, installSend } = await import('./service-requests.js')

test('all pinned Send families, including a custom prefix and a vault read', () => {
    const next = bridge(() => 'other', () => 'send')
    for (const path of ['transfers/create', 'vault/read/demo/a', 'vault/presigned/read-url/demo/a',
        'vault/batch/demo', 'info/health', 'info/version', 'presigned/capabilities', 'health']) {
        const url = 'https://example.invalid/mount/api/' + path
        assert.equal(next(url), 'send')
        assert.equal(next(new Request(url)), 'send')
        assert.equal(next(new URL(url)), 'send')
    }
    for (const path of ['assets/app.js', 'api/vaults', 'api/other?x=/api/transfers/', 'help'])
        assert.equal(next('https://example.invalid/' + path), 'other')
})

test('one call, original arguments, body, signal and returned value', () => {
    const original = globalThis.fetch
    installSend()
    const once = globalThis.fetch
    installSend()
    assert.equal(once, globalThis.fetch)
    const url = 'https://example.invalid/api/vault/write/demo/file'
    const init = { signal: AbortSignal.abort(), method: 'PUT', body: new Blob(['invented']) }
    assert.equal(fetch(url, init), response)
    assert.equal(results.length, 1)
    assert.equal(results[0][0], url)
    assert.equal(results[0][1], init)
    globalThis.fetch = original
})

test('Google requests and pop-up stay on their own transport', () => {
    globalThis.fetch = () => assert.fail('Google entered Send')
    const url = 'https://example.invalid/demo'
    assert.equal(google('fetch', url), response)
    assert.equal(google('open', url, 'demo', 'popup'), response)
    assert.deepEqual(results.slice(-2), [[url], [url, 'demo', 'popup']])
    assert.throws(() => google('other', url), TypeError)
})

test('the applied site installs before loading the API and keeps callback order', () => {
    const read = file => readFileSync(join(process.argv[2], 'website/assets/app', file), 'utf8')
    const api = read('api.js'), drive = read('google.js')
    const back = readFileSync(join(process.argv[2], 'www/assets/app/google-return.js'), 'utf8')
    assert.ok(/installSend\(\)[\s\S]*await import\(url\)/.test(api))
    assert.ok(/history\.replaceState[\s\S]*function google\(/.test(back))
    assert.ok(!/\bfetch\(|window\.open\(/.test(drive + back))
    assert.equal((drive.match(/google\('fetch',/g) || []).length, 5)
    assert.equal((drive.match(/google\('open',/g) || []).length, 1)
    assert.equal((back.match(/google\('fetch',/g) || []).length, 1)
})
