/* mix.mjs: a voice over a tune, as one WAV file. No network, no page, no model. By cl-2.send.openrouter@dinis. Apache 2.0.
 * The tune begins alone, goes down before the first word, stays down until the last, comes up once more and fades away. */
import { tune, beats, RATE as THEIRS } from './tune.mjs'
export const RATE = 24000
/** How loud the tune is: alone, and under the voice. */
export const LOUD = Object.freeze({ none: null, quiet: [.2, .06], middle: [.35, .1], loud: [.5, .16] })
const BEFORE = 1.6, AFTER = 2.6, DOWN = .5, UP = .6, FADE = 1.6, VOICE = .8          // seconds, and the height of the voice

/** The height of the tune at t seconds, when the voice speaks from BEFORE for `long` seconds. */
export function height(t, long, [alone, under]) {
    const a = BEFORE - DOWN, b = BEFORE + long + .2, all = BEFORE + long + AFTER, go = (from, to, x) => from + (to - from) * Math.min(1, Math.max(0, x))
    return (t < BEFORE ? go(alone, under, (t - a) / DOWN) : go(under, alone, (t - b) / UP)) * Math.min(1, Math.max(0, (all - t) / FADE))
}
/** voice: a Float32Array with RATE numbers a second. words: the tune is reckoned from them. turn: another tune for the same words. It answers with the bytes of a WAV, 16 bit, one channel. */
export function mix({ voice, words, kind, loud, turn = 1 }) {
    if (!voice?.length) throw new RangeError('no voice'); if (!(loud in LOUD)) throw new RangeError('no such loudness')
    const way = LOUD[loud], top = voice.reduce((m, x) => Math.max(m, Math.abs(x)), 0) || 1, k = Math.min(6, VOICE / top), long = voice.length / RATE
    const from = Math.round((way ? BEFORE : .1) * RATE), n = from + voice.length + Math.round((way ? AFTER : .3) * RATE), out = new Float32Array(n)
    if (way) {
        const w = new DataView(tune({ words: beats(words).length ? words : 'la la la', kind, turn, seconds: n / RATE + .1 }).buffer), last = (w.byteLength - 44) / 2 - 1, step = THEIRS / RATE
        for (let i = 0; i < n; i++) { const x = i * step, j = Math.floor(x), a = w.getInt16(44 + 2 * Math.min(last, j), true), b = w.getInt16(44 + 2 * Math.min(last, j + 1), true); out[i] = (a + (b - a) * (x - j)) / 32768 * height(i / RATE, long, way) }
    }
    for (let i = 0; i < voice.length; i++) out[from + i] += voice[i] * k
    return wav(out)
}
function wav(x) {
    const v = new DataView(new ArrayBuffer(44 + x.length * 2)), put = (at, s) => { for (let i = 0; i < s.length; i++) v.setUint8(at + i, s.charCodeAt(i)) }
    put(0, 'RIFF'); v.setUint32(4, 36 + x.length * 2, true); put(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, RATE, true); v.setUint32(28, RATE * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); put(36, 'data'); v.setUint32(40, x.length * 2, true)
    for (let i = 0; i < x.length; i++) v.setInt16(44 + i * 2, Math.round(Math.max(-1, Math.min(1, x[i])) * 32767), true)
    return new Uint8Array(v.buffer)
}
