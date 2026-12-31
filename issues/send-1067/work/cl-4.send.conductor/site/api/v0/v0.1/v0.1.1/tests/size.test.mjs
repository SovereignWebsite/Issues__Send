import { test } from 'node:test'
import assert from 'node:assert/strict'
import { say, LIMITS, UNITS } from '../size.mjs'

test('bytes, kilobytes, megabytes, and the units as an option', () => {
    assert.equal(say(0), '0 bytes'); assert.equal(say(1), '1 byte'); assert.equal(say(1023), '1023 bytes')
    assert.equal(say(1536), '1.5 KB'); assert.equal(say(340 * 1024), '340 KB'); assert.equal(say(2 * 1024 ** 2), '2 MB')
    assert.equal(say(12, { ...UNITS, bytes: 'octets' }), '12 octets')
})
test('what it refuses, with a code', () => {
    assert.throws(() => say('12'), { code: 'kind' }); assert.throws(() => say(1.5), { code: 'kind' })
    assert.throws(() => say(-1), { code: 'negative' }); assert.equal(LIMITS.bytes, Number.MAX_SAFE_INTEGER)
})
test('v0.1.1: a size that rounds up to the next unit is said in that unit', () => {
    assert.equal(say(1024 ** 2 - 1), '1 MB'); assert.equal(say(1024 ** 3 - 1), '1 GB'); assert.equal(say(Math.round(1024 * 1023.96)), '1 MB')
    assert.equal(say(1024 ** 2), '1 MB'); assert.equal(say(1023 * 1024), '1023 KB')
})
