import test from 'node:test'
import assert from 'node:assert/strict'
import { read, holds, book, began, time, Unreadable, SCHEMA, FRESH } from './limits.mjs'
import { pretend, FACES } from './pretend.mjs'

const NOW = Date.parse('2027-01-13T12:00:00Z'), at = iso => Date.parse(iso), asked = new Date(NOW).toISOString()
const P = (more = {}) => ({ schema: SCHEMA, set_by: 'Sunny Robin', for: 'The team', until: '2027-01-31T18:00Z', money: { usd: 1, each: 'month' }, models: [{ id: 'made-up/small', name: 'Small' }, { id: 'made-up/painter' }], kinds: ['text', 'picture'], ...more })
const FULL = (more = {}) => ({ money: { limit: 1, left: 1, resets: 'month' }, ends: '2027-01-31T18:00:00Z', models: ['made-up/small'], asked, ...more })
const Q = (more = {}) => ({ model: 'made-up/small', kind: 'text', most: 0.1, ...more })
const held = (p, s) => Object.fromEntries(holds(read(p), s).map(h => [h.what, `${h.held} ${h.why}`]))
const no = (by, who) => ({ yes: false, by, held: who })

test('a policy is read from a text and from an object, and cannot be changed after', () => {
    const p = read(JSON.stringify(P())); assert.deepEqual(p, read(P())); assert.equal(p.until, '2027-01-31T18:00:00.000Z'); assert.equal(p.models[1].name, 'made-up/painter'); assert.equal(p.about, null)
    for (const f of [() => { p.until = 'x' }, () => { p.money.usd = 9 }, () => p.models.push(1), () => { p.models[0].id = 'x' }, () => p.kinds.push('sound')]) assert.throws(f, TypeError)
})
test('a policy that is not understood is refused, and the field is named', () => {
    const bad = [['policy', '{'], ['policy', []], ['policy', null], ['policy', ' '.repeat(20001)], ['schema', P({ schema: 'limits/0.2' })], ['children', P({ children: true })], ['set_by', P({ set_by: ' ' })], ['set_by', P({ set_by: 'Sunny\u202eRobin' })], ['set_by', P({ set_by: 'Sunny\nRobin' })], ['set_by', P({ set_by: 'a'.repeat(81) })], ['for', P({ for: undefined })],
        ['until', P({ until: '2027-01-31' })], ['until', P({ until: '2027-02-30T10:00Z' })], ['until', P({ until: null })], ['money', P({ money: null })], ['money.usd', P({ money: { usd: '1' } })], ['money.usd', P({ money: { usd: -1 } })], ['money.usd', P({ money: { usd: 0 } })], ['money.usd', P({ money: { usd: Infinity } })], ['money.each', P({ money: { usd: 1, each: 'year' } })], ['money.eur', P({ money: { usd: 1, eur: 1 } })],
        ['models', P({ models: [] })], ['models', P({ models: Array(21).fill({ id: 'a' }) })], ['models', P({ models: [{ id: 'a' }, { id: 'a' }] })], ['models.0', P({ models: ['a'] })], ['models.0.id', P({ models: [{ id: 'a b' }] })], ['models.0.id', P({ models: [{ id: '../a' }] })], ['models.0.free', P({ models: [{ id: 'a', free: true }] })], ['kinds', P({ kinds: ['video'] })], ['kinds', P({ kinds: [] })], ['kinds', P({ kinds: ['text', 'text'] })], ['about', P({ about: 'a'.repeat(301) })]]
    for (const [field, p] of bad) assert.throws(() => read(p), e => e instanceof Unreadable && e.field === field, field)
})
test('a time is one of UTC, and a day that there is', () => { assert.equal(time('2027-01-31T18:00Z'), at('2027-01-31T18:00:00Z')); for (const x of ['2027-01-31', '2027-01-31T18:00', '2027-01-31T18:00+01:00', '2027-02-29T00:00Z', 'x', 5, null, undefined]) assert.ok(Number.isNaN(time(x)), String(x)) })

test('the service holds what it says that it holds, and a theme is held by nobody', () => assert.deepEqual(held(P({ about: 'Only for invitations' }), FULL()), { money: 'service said', day: 'service said', models: 'service said', kinds: 'page never', about: 'nobody never' }))
test('a service that says "none", or says nothing, or says something odd, holds nothing', () => {
    assert.deepEqual(held(P(), { money: null, ends: null, models: null, asked }), { money: 'page none', day: 'page none', models: 'page none', kinds: 'page never' })
    for (const s of [undefined, null, 'x', [], {}, { asked }, { money: 'yes', ends: 'soon', models: 'all' }, { money: { limit: null, left: null, resets: null }, ends: 5, models: [1] }, { money: { limit: 1, left: 1, resets: 'hour' } }, { money: { limit: 1, left: 1 } }]) assert.deepEqual(held(P(), s), { money: 'page silent', day: 'page silent', models: 'page silent', kinds: 'page never' })
})
test('a wider limit of the service does not hold the one of the policy', () => {
    assert.deepEqual(held(P(), FULL({ money: { limit: 1.01, left: 1, resets: 'month' }, ends: '2027-01-31T18:00:01Z', models: ['made-up/small', 'made-up/giant'] })), { money: 'page wider', day: 'page wider', models: 'page wider', kinds: 'page never' })
    const each = (ours, theirs) => held(P({ money: { usd: 1, each: ours } }), FULL({ money: { limit: 1, left: 1, resets: theirs } })).money === 'service said'
    const all = [null, 'day', 'week', 'month'], yes = all.flatMap(o => all.filter(t => each(o, t)).map(t => `${o}<${t}`))
    assert.deepEqual(yes, ['null<null', 'day<null', 'day<day', 'day<week', 'day<month', 'week<null', 'week<week', 'month<null', 'month<month'])
})

test('leave is given for what the policy allows', () => { const b = book(read(P())); assert.deepEqual(b.may(Q(), FULL(), NOW), { yes: true }); assert.deepEqual(b.may(Q(), { asked }, NOW), { yes: true }) })
test('each limit says no by itself, and says who holds it', () => {
    const b = book(read(P())), m = (q, s, now = NOW) => b.may(Q(q), s, now)
    assert.deepEqual(m({}, FULL({ asked: '2027-01-31T18:00Z' }), at('2027-01-31T18:00Z')), no('day', 'page')); assert.deepEqual(m({}, FULL({ ends: '2027-01-13T12:00Z' })), no('day', 'service')); assert.deepEqual(m({}, FULL({ ends: 'soon' })), no('day', 'service'))
    assert.deepEqual(m({ model: 'made-up/giant' }, FULL()), no('models', 'page')); assert.deepEqual(m({ model: undefined }, FULL()), no('models', 'page')); assert.deepEqual(m({ model: 'made-up/painter' }, FULL()), no('models', 'service'))
    assert.deepEqual(m({ kind: 'sound' }, FULL()), no('kinds', 'page')); assert.deepEqual(m({ kind: 'video' }, FULL()), no('kinds', 'page'))
    assert.deepEqual(m({}, FULL({ money: { limit: 1, left: 0, resets: 'month' } })), no('money', 'service')); assert.deepEqual(m({}, FULL({ money: { limit: 1, left: -0.2, resets: 'month' } })), no('money', 'service')); assert.deepEqual(m({}, FULL({ money: { limit: 1, left: 0.05, resets: 'month' } })), no('money', 'service'))
    assert.deepEqual(m({ most: 1.01 }, { asked }), no('money', 'page')); assert.deepEqual(m({}, FULL(), NaN), no('time', 'page'))
    for (const most of [-1, NaN, '1']) assert.deepEqual(m({ most }, FULL()), no('cost', 'page'))
})
test('what the service said gets old', () => { const b = book(read(P())), m = a => b.may(Q(), FULL({ asked: a }), NOW).yes, iso = n => new Date(n).toISOString(); assert.equal(m(iso(NOW - FRESH)), true); assert.equal(m(iso(NOW - FRESH - 1)), false); assert.equal(m(iso(NOW + 60001)), false); assert.equal(m(undefined), false) })
test('the page counts, up to the last cent, and begins again with the month', () => {
    const b = book(read(P())), s = { asked }; for (let i = 0; i < 10; i++) b.ask(Q(), s, NOW).done(0.1)
    assert.deepEqual(b.may(Q({ most: 0 }), s, NOW), no('money', 'page')); assert.equal(b.spent(NOW).unknown, 0)
    const later = at('2027-02-01T00:00Z'), p = read(P({ until: '2027-03-01T00:00Z' })), c = book(p, b.entries()); assert.equal(c.may(Q(), s, NOW).yes, false); assert.equal(c.may(Q(), { asked: '2027-02-01T00:00Z' }, later).yes, true)
})
test('two questions at once cannot both use the last of the money', () => {
    const b = book(read(P())), s = { asked }, one = b.ask(Q({ most: 0.6 }), s, NOW); assert.deepEqual(b.ask(Q({ most: 0.6 }), s, NOW), no('money', 'page'))
    one.done(0.1); one.done(0.9); assert.equal(b.spent(NOW).usd, 0.1); assert.equal(b.ask(Q({ most: 0.6 }), s, NOW).yes, true)
    const c = book(read(P({ money: { usd: 5 } }))), t = FULL({ money: { limit: 5, left: 1, resets: null } }); assert.equal(c.ask(Q({ most: 0.6 }), t, NOW).yes, true); assert.deepEqual(c.ask(Q({ most: 0.6 }), t, NOW), no('money', 'service'))
})
test('a cost that nobody knows stops a page that holds the money alone', () => {
    const p = read(P()), s = { asked }; assert.deepEqual(book(p).may(Q({ most: null }), s, NOW), no('cost', 'page')); assert.equal(book(p).may(Q({ most: null }), FULL(), NOW).yes, true)
    for (const x of [undefined, null, NaN, -1, '0.1']) { const b = book(p); b.ask(Q(), s, NOW).done(x); assert.equal(b.spent(NOW).unknown, 1); assert.deepEqual(b.may(Q(), s, NOW), no('cost', 'page')); assert.equal(b.may(Q(), FULL(), NOW).yes, true) }
})
test('what was kept is read again, and something odd in it counts as unknown', () => {
    const p = read(P()), b = book(p, [{ at: NOW, usd: 0.4 }, { at: NOW, usd: null }]); assert.deepEqual(b.spent(NOW), { usd: 0.4, unknown: 1, open: 0 }); assert.deepEqual(book(p, JSON.parse(JSON.stringify(b.entries()))).spent(NOW), b.spent(NOW))
    for (const k of [[{ at: 'x', usd: 0 }], [{ at: NOW, usd: -5 }], [7], 'x', {}]) { const c = book(p, k); assert.equal(c.spent(NOW).unknown, 1); assert.equal(book(p, JSON.parse(JSON.stringify(c.entries()))).spent(NOW).unknown, 1) }
})
test('a day, a week and a month begin at midnight UTC', () => { const f = (e, x) => new Date(began(e, at(x))).toISOString().slice(0, 16); assert.equal(f('day', '2027-01-13T23:59Z'), '2027-01-13T00:00'); assert.equal(f('week', '2027-01-17T10:00Z'), '2027-01-11T00:00'); assert.equal(f('week', '2027-01-11T00:00Z'), '2027-01-11T00:00'); assert.equal(f('week', '2027-01-02T00:00Z'), '2026-12-28T00:00'); assert.equal(f('month', '2027-01-31T10:00Z'), '2027-01-01T00:00'); assert.equal(began(null, NOW), 0) })

test('the four faces: what the page says of a limit is what happens when the key is used elsewhere', () => {
    const p = read(P()), want = { all: 'service service service', key: 'service service page', none: 'page page page', wider: 'page page page' }
    for (const face of Object.keys(FACES)) {
        const s = pretend(face, p, () => NOW), h = Object.fromEntries(holds(p, s.says()).map(x => [x.what, x.held])); assert.equal(`${h.money} ${h.day} ${h.models}`, want[face], face)
        assert.equal(s.answer({ model: 'made-up/giant' }).no === 'models', h.models === 'service', `${face} models`)
        const e = pretend(face, p, () => at(p.until)); assert.equal(e.answer({ model: 'made-up/small' }).no === 'day', h.day === 'service', `${face} day`)
        const m = pretend(face, p, () => NOW); for (let i = 0; i < 4; i++) m.answer({ model: 'made-up/painter' }); assert.equal(m.used <= p.money.usd, h.money === 'service', `${face} money`)
    }
})
