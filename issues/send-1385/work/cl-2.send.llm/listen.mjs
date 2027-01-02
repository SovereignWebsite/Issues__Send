/** Looks at a sound and at what somebody wrote down from it, with plain code: no model, no network. By cl-2.send.llm@dinis, #1385.
 *
 *   loudness(samples, rate)     one number for each tenth of a second
 *   doubts(parts, loud)         parts: [{ from, to, text }] in seconds. Gives for each part a list, and the stretches with sound and no words:
 *                               { of: [[...], ...], silent: [{ from, to }] }
 *     'fast'   more words than anybody says in that time: a passage came twice, or was made up
 *     'slow'   a lot of sound and hardly a word: something may be missing
 *
 * An empty list does NOT mean that the words are right. */
export const FAST = 5.5, SLOW = 0.5, GAP = 2
const STEP = 0.1
export function loudness(samples, rate) {
    const n = Math.round(rate * STEP), out = new Float32Array(Math.ceil(samples.length / n))
    for (let i = 0; i < out.length; i++) { let sum = 0; const end = Math.min(samples.length, (i + 1) * n); for (let k = i * n; k < end; k++) sum += samples[k] * samples[k]; out[i] = Math.sqrt(sum / (end - i * n)) }
    return out
}
/** What counts as sound: a tenth of the loud parts, and never less than a whisper above nothing. */
const line = loud => { const s = Float32Array.from(loud).sort(); return Math.max(0.003, (s[Math.floor(s.length * 0.95)] ?? 0) * 0.1) }
const count = t => t.match(/[\p{L}\p{N}]+(?:['’.,:-][\p{L}\p{N}]+)*/gu)?.length ?? 0

export function doubts(parts, loud) {
    const least = line(loud), heard = (a, b) => { let n = 0; for (let i = Math.max(0, Math.round(a / STEP)); i < Math.min(loud.length, Math.round(b / STEP)); i++) if (loud[i] >= least) n++; return n * STEP }
    const of = parts.map(p => { const n = count(p.text), long = Math.max(STEP, p.to - p.from); return n > 3 && n / long > FAST ? ['fast'] : heard(p.from, p.to) > 6 && n / heard(p.from, p.to) < SLOW ? ['slow'] : [] })
    const silent = []; let at = 0
    for (const p of [...parts.filter(p => p.text.trim()).sort((a, b) => a.from - b.from), { from: loud.length * STEP, to: 0 }]) { if (heard(at, p.from) >= GAP) silent.push({ from: at, to: p.from }); at = Math.max(at, p.to) }
    return { of, silent }
}
/** What a service says about the times, made safe: numbers inside the sound, in order, and texts on one line. */
export const tidy = (parts, long) => (Array.isArray(parts) ? parts : []).filter(p => typeof p?.text === 'string' && p.text.trim() && Number.isFinite(p.from)).map(p => { const from = Math.min(Math.max(0, p.from), long), to = Number.isFinite(p.to) ? Math.min(Math.max(from, p.to), long) : long; return { from, to, text: p.text.replace(/\s+/g, ' ').trim() } }).sort((a, b) => a.from - b.from)
export const clock = s => { const t = Math.floor(s); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}` }
/** One channel of 16-bit sound that every browser plays and can jump in. */
export function wav(samples, rate) {
    const b = new DataView(new ArrayBuffer(44 + samples.length * 2)), put = (at, s) => [...s].forEach((c, i) => b.setUint8(at + i, c.charCodeAt(0)))
    put(0, 'RIFF'); b.setUint32(4, 36 + samples.length * 2, true); put(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, rate, true); b.setUint32(28, rate * 2, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); put(36, 'data'); b.setUint32(40, samples.length * 2, true)
    for (let i = 0; i < samples.length; i++) b.setInt16(44 + i * 2, Math.max(-1, Math.min(1, samples[i])) * 32767, true); return new Blob([b], { type: 'audio/wav' })
}
