// Issue 713, part 6. Each row makes once. Each column gets its own copy.
// A maker returns an ordered array of byte arrays (two for halves).
// An opener gets only those arrays and a signal. It returns the recovered bytes.
import { Buffer } from 'node:buffer'
import { test } from 'node:test'

const names = ['page', 'program', 'description']
const bytes = x => x instanceof Uint8Array
const copy = x => Uint8Array.from(x)

async function call(fn, input, ms) {
    const controller = new AbortController()
    let timer
    try {
        return await Promise.race([
            new Promise((_, reject) => {
                timer = setTimeout(() => {
                    reject(new Error('timeout'))
                    controller.abort()
                }, ms)
            }),
            Promise.resolve().then(() => fn(input, controller.signal))
        ])
    } finally {
        clearTimeout(timer)
    }
}

export async function nine(input, routes, { timeout = 30000 } = {}) {
    if (!bytes(input) || !input.length || !Array.isArray(routes) || routes.length !== 3 ||
        !Number.isInteger(timeout) || timeout < 1 || timeout > 2147483647) {
        throw new TypeError('Supply a non-empty byte fixture, three routes and a positive timeout in milliseconds')
    }
    const expected = Buffer.from(input), rows = []
    for (const maker of routes) {
        let parts, problem = 'missing maker'
        if (typeof maker?.make === 'function') {
            try {
                const out = await call(maker.make, copy(expected), timeout)
                // Array.from also visits any missing elements in a sparse array.
                if (!Array.isArray(out) || !out.length) throw new Error()
                parts = Array.from(out, part => {
                    if (!bytes(part) || !part.length) throw new Error()
                    return copy(part)
                })
            } catch {
                problem = 'make failed'
            }
        }
        const row = []
        for (const reader of routes) {
            if (!parts) row.push(problem)
            else if (typeof reader?.open !== 'function') row.push('missing opener')
            else {
                try {
                    const answer = await call(reader.open, parts.map(copy), timeout)
                    row.push(!bytes(answer) ? 'invalid answer' : expected.equals(answer) ? 'pass' : 'different bytes')
                } catch {
                    row.push('open failed')
                }
            }
        }
        rows.push(row)
    }
    return rows
}

// Register one strict node:test per kind. Only fixed labels and verdicts go to the log.
export function testSend(kind, input, routes, options) {
    if (typeof kind !== 'string' || !/^[a-z][a-z0-9-]{0,39}$/.test(kind)) throw new TypeError('Use a short kind name')
    if (bytes(input)) input = copy(input)
    return test('Send ' + kind, async t => {
        const ordered = names.map(name => routes?.[name])
        for (const role of ['make', 'open']) {
            const functions = ordered.map(r => r?.[role]).filter(fn => typeof fn === 'function')
            if (new Set(functions).size !== functions.length) throw new Error('Repeated ' + role + ' adapter')
        }
        const rows = await nine(input, ordered, options)
        t.diagnostic('make / open | ' + names.join(' | '))
        rows.forEach((row, i) => t.diagnostic([names[i], ...row].join(' | ')))
        if (rows.flat().some(value => value !== 'pass')) throw new Error('All nine cells must pass')
    })
}
