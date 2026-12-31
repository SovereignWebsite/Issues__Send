/** A small tune from words, reckoned in this browser (Issues__Send #1104). No service, no model, no recording, and nobody's voice: it hums, and it does not sing the words.
 *  The words give the rhythm (one tone for each group of vowels, a rest at the end of a line), and `turn` gives another tune for the same words. The same input gives the same bytes. */
export const RATE = 22050
export const KINDS = { gentle: { name: 'Gentle', beat: .42, steps: [0, 2, 4, 7, 9], root: 57, soft: .9 }, cheerful: { name: 'Cheerful', beat: .26, steps: [0, 2, 4, 5, 7, 9], root: 62, soft: .35 }, waltz: { name: 'A slow waltz', beat: .5, steps: [0, 2, 3, 5, 7, 8], root: 55, soft: 1.1 } }

/** 0 is a rest. */
export const beats = words => words.split('\n').flatMap(line => { const n = (line.normalize('NFD').match(/[aeiouy\u3040-\u30ff\u4e00-\u9fff]+/gi) ?? []).length; return n ? [...Array(Math.min(n, 60)).fill(1), 0] : [] })
const chance = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 2 ** 32 }

/** The bytes of a WAV: 16 bits, one channel. seconds: how long, about. */
export function tune({ words, kind, turn = 1, seconds = 10 }) {
    const k = KINDS[kind], own = beats(words); if (!k || !own.length || !(seconds > 0 && seconds <= 300)) throw new RangeError('no tune')
    let seed = turn * 7919; for (const c of words) seed = Math.imul(seed, 31) + c.codePointAt(0) | 0
    const next = chance(seed), n = Math.round(seconds * RATE), wave = new Float32Array(n), step = Math.round(k.beat * RATE), pitch = i => 440 * 2 ** ((k.root + 12 * Math.floor(i / k.steps.length) + k.steps[(i % k.steps.length + k.steps.length) % k.steps.length] - 69) / 12)
    const tone = (at, hz, long, loud) => { const end = Math.min(n, at + Math.round(long * RATE)); for (let i = at; i < end; i++) { const t = (i - at) / RATE, a = Math.min(1, t / .015) * Math.exp(-3 * t / long) * Math.min(1, (end - i) / 200) * loud; wave[i] += a * (Math.sin(2 * Math.PI * hz * t) + .3 * Math.sin(4 * Math.PI * hz * t) + .1 * Math.sin(6 * Math.PI * hz * t)) } }
    for (let b = 0, at = 0, i = 3; at < n; b++, at += step) {
        if (b % 4 === 0) for (const x of [0, 2, 4]) tone(at, pitch(x + [0, 3, 1, 0][(b >> 2) % 4]) / 2, k.beat * 4, .1)
        if (own[b % own.length]) { i = Math.max(0, Math.min(9, i + Math.floor(next() * 5) - 2)); tone(at, pitch(i), k.beat + k.soft, .3) }
    }
    const top = wave.reduce((m, x) => Math.max(m, Math.abs(x)), 0) || 1, out = new DataView(new ArrayBuffer(44 + n * 2)), put = (at, s) => { for (let i = 0; i < s.length; i++) out.setUint8(at + i, s.charCodeAt(i)) }
    put(0, 'RIFF'); out.setUint32(4, 36 + n * 2, true); put(8, 'WAVEfmt '); out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, 1, true); out.setUint32(24, RATE, true); out.setUint32(28, RATE * 2, true); out.setUint16(32, 2, true); out.setUint16(34, 16, true); put(36, 'data'); out.setUint32(40, n * 2, true)
    for (let i = 0; i < n; i++) out.setInt16(44 + i * 2, Math.round(wave[i] / top * 28000), true)
    return new Uint8Array(out.buffer)
}
