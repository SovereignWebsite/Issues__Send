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
