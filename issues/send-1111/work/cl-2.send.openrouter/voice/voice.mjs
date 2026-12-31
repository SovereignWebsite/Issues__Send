/* voice.mjs: the parts of the voice that need no model: sentences, the numbers for the model, and the file. No network, no page. Apache 2.0. */
export const LIMITS = Object.freeze({ words: 2000, piece: 300, ids: 510 }), RATE = 24_000
/** The text in pieces of whole sentences, each short enough for the model. A sentence that is too long is cut between two words. */
export function pieces(text, max = LIMITS.piece) {
    const out = []; let now = ''
    const add = s => { if (now && now.length + s.length + 1 > max) { out.push(now); now = '' } now = now ? `${now} ${s}` : s }
    for (const s of text.replace(/\s+/g, ' ').trim().match(/[^.!?…]+[.!?…]*["”’')]*\s*|[.!?…]+/g) ?? []) { const t = s.trim(); if (t.length <= max) { if (t) add(t); continue } for (const w of t.split(' ')) for (let i = 0; i < w.length; i += max) add(w.slice(i, i + max)) }
    if (now) out.push(now); return out
}
/** Letters to sounds, with the marks kept, because the model breathes at them. phonemize: of the phonemizer, (text, language) => [sounds]. */
export async function sounds(text, language, phonemize) {
    let s = ''; for (const part of text.replace(/[‘’]/g, "'").split(/(\s*[;:,.!?¡¿—…"“”()]+\s*)/)) if (part) s += /^\s*[;:,.!?¡¿—…"“”()]+\s*$/.test(part) ? part : (await phonemize(part, language)).join(' ')
    return s.replace(/ʲ/g, 'j').replace(/r/g, 'ɹ').replace(/x/g, 'k').replace(/ɬ/g, 'l').trim()
}
/** Sounds to the numbers of the model. What it does not know is left out. */
export const numbers = (s, vocab) => [0, ...[...s].map(c => vocab[c]).filter(n => n !== undefined).slice(0, LIMITS.ids - 2), 0]
/** The sound as a WAV file, 16 bit, one channel. */
export function wav(parts, rate = RATE) {
    const n = parts.reduce((k, p) => k + p.length, 0), v = new DataView(new ArrayBuffer(44 + n * 2)), word = (at, t) => [...t].forEach((c, i) => v.setUint8(at + i, c.charCodeAt(0)))
    word(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); word(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); word(36, 'data'); v.setUint32(40, n * 2, true)
    let at = 44; for (const p of parts) for (const x of p) { v.setInt16(at, Math.max(-1, Math.min(1, x)) * 32767, true); at += 2 } return new Blob([v], { type: 'audio/wav' })
}
