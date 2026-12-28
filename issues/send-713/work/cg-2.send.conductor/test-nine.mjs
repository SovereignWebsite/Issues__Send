// These are doubles for the runner. No Send workflow is exercised here.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { nine } from './nine.mjs'

const input = Buffer.from([0, 17, 128, 255, 10])
const make = data => [data], open = ([data]) => data
const route = { make, open }
const pass = ['pass', 'pass', 'pass']

test('each maker runs once and each reader sees all three outputs in order', async () => {
    const made = [], opened = []
    const routes = [0, 1, 2].map(i => ({
        make(data) {
            made.push(i)
            return [Uint8Array.of(i), data]
        },
        async open([tag, data]) {
            opened.push([tag[0], i])
            return data
        }
    }))
    assert.deepEqual(await nine(input, routes), [pass, pass, pass])
    assert.deepEqual(made, [0, 1, 2])
    assert.deepEqual(opened, [0, 1, 2].flatMap(m => [[m, 0], [m, 1], [m, 2]]))
})

test('a mismatch in one direction leaves eight passes', async () => {
    const mark = { make: data => [data, Uint8Array.of(42)], open }
    const picky = { make, open: ([data, extra]) => extra ? data.slice(1) : data }
    assert.deepEqual(await nine(input, [route, mark, picky]), [pass, ['pass', 'pass', 'different bytes'], pass])
})

test('a mutating reader cannot spoil later cells, even with Buffer input', async () => {
    const before = Buffer.from(input)
    const change = { make: x => [Buffer.from(x)], open: ([x]) => { x.fill(1); return x } }
    const row = ['pass', 'different bytes', 'pass']
    assert.deepEqual(await nine(input, [route, change, route]), [row, row, row])
    assert.deepEqual(input, before)
})

test('absent, throwing and malformed adapters leave other rows usable', async () => {
    const bad = { make: () => { throw Error('fixture detail') }, open: () => Promise.reject(Error()) }
    assert.deepEqual(await nine(input, [undefined, bad, route]), [
        Array(3).fill('missing maker'), Array(3).fill('make failed'), ['missing opener', 'open failed', 'pass']
    ])
    for (const invalid of [null, [], [new Uint8Array()], Array(2), ['text']]) {
        const rows = await nine(input, [{ make: () => invalid, open: () => true }, route, route])
        assert.deepEqual(rows[0], Array(3).fill('make failed'))
        assert.deepEqual(rows[1], ['invalid answer', 'pass', 'pass'])
    }
})

test('an async timeout aborts the operation and continues', async () => {
    let aborted = 0
    const wait = (_, signal) => new Promise(() => signal.addEventListener('abort', () => aborted++))
    const rows = await nine(input, [{ make: wait, open: wait }, route, route], { timeout: 20 })
    assert.equal(aborted, 3)
    assert.deepEqual(rows, [Array(3).fill('make failed'), ['open failed', 'pass', 'pass'], ['open failed', 'pass', 'pass']])
})

test('invalid runs cannot report a vacuous pass', async () => {
    await assert.rejects(nine(Buffer.alloc(0), [route, route, route]), TypeError)
    await assert.rejects(nine(input, []), TypeError)
    await assert.rejects(nine(input, [route, route, route], { timeout: 0 }), TypeError)
})

test('strict entry point fails on gaps and hides input and exceptions', () => {
    const url = JSON.stringify(new URL('./nine.mjs', import.meta.url).href)
    for (const mode of ['complete', 'partial', 'repeated']) {
        const code = `
            import { testSend } from ${url}
            const data = Buffer.from('invented blue canoe')
            const fresh = () => ({ make: x => [x], open: ([x]) => x })
            const first = fresh()
            const bad = { open: () => { throw Error('invented red boat') } }
            testSend('runner-double', data, { page: first, program: fresh(), description: ${mode === 'complete' ? 'fresh()' : mode === 'partial' ? 'bad' : 'first'} })
        `
        const run = spawnSync(process.execPath, ['--input-type=module', '-e', code], { encoding: 'utf8', env: {}, timeout: 5000 })
        const log = run.stdout + run.stderr
        assert.equal(run.status, mode === 'complete' ? 0 : 1)
        assert.doesNotMatch(log, /invented blue canoe|invented red boat/)
        if (mode === 'repeated') {
            assert.match(log, /Repeated make adapter/)
            continue
        }
        assert.match(log, /make \/ open \| page \| program \| description/)
        if (mode === 'partial') {
            assert.match(log, /missing maker/)
            assert.match(log, /open failed/)
        }
    }
})
