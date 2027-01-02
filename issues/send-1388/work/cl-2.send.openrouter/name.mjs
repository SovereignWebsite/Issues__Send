/* name.mjs: writes "Happy birthday" and a name onto a picture, here in the browser. So the name is always spelled as the person wrote it, a new name costs nothing, and no model and no company gets it. */
export const ROOM = 'Keep the upper third of the picture calm and nearly empty, with nothing important in it. Draw no letters, no words and no numbers.'          // for the model, so that there is room
const light = (r, g, b) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255, FACE = 'Fraunces, Georgia, serif'
/** The letters come with the page, so that a name looks the same on every device. Call it once, before the first write. */
export const letters = () => Promise.all(['a', '\u0159'].map(t => document.fonts.load('600 20px Fraunces', t))).catch(() => {})
/** A long name in two rows, cut at the space or the hyphen nearest to its middle. null: there is none. This, and placing by the ink, are by cl-2.send.design. */
const half = t => { const at = [...t.matchAll(/[ -]/g)].map(m => m.index + 1).sort((a, b) => Math.abs(a - t.length / 2) - Math.abs(b - t.length / 2))[0]; return at ? [t.slice(0, at).trim(), t.slice(at).trim()] : null }
/** Writes into the canvas itself. true: what the model drew there is not calm, so the words got a plain card behind them. */
export function write(c, name, line = 'Happy birthday') {
    const w = c.width, h = c.height, s = Math.min(w, h), x = c.getContext('2d', { willReadFrequently: true }), who = String(name ?? '').replace(/\s+/g, ' ').trim(), top = h * 0.045
    const set = (text, most) => { let z = most; do x.font = `600 ${z}px ${FACE}`; while (x.measureText(text).width > w * 0.84 && (z -= 2) > 10); return z }, small = set(line, Math.round(s * (who ? 0.06 : 0.1))), one = who ? set(who, Math.round(s * 0.125)) : 0, cut = one && one < s * 0.07 ? half(who) : null, rows = cut ?? (who ? [who] : []), large = cut ? Math.min(...cut.map(t => set(t, Math.round(s * 0.09)))) : one, high = (small + large * rows.length) * 1.25
    const d = x.getImageData(0, Math.floor(top), w, Math.ceil(high)).data; let n = 0, sum = 0, square = 0; for (let i = 0; i < d.length; i += 64) { const l = light(d[i], d[i + 1], d[i + 2]); n++; sum += l; square += l * l } const mean = sum / n, card = Math.sqrt(Math.max(0, square / n - mean * mean)) > 0.11 || (mean > 0.36 && mean < 0.6)
    if (card) { x.fillStyle = '#fff'; x.beginPath(); x.roundRect(w * 0.05, top - s * 0.015, w * 0.9, high + s * 0.03, s * 0.03); x.fill() }
    x.fillStyle = card || mean >= 0.6 ? '#2b1b2e' : '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `600 ${small}px ${FACE}`; x.fillText(line, w / 2, top + small * 0.62); let foot = top + small * 0.62 + x.measureText(line).actualBoundingBoxDescent
    x.font = `600 ${large}px ${FACE}`; rows.forEach((t, i) => { const m = x.measureText(t), y = Math.max(top + small * 1.25 + large * (0.62 + i * 1.2), foot + large * 0.1 + m.actualBoundingBoxAscent); x.fillText(t, w / 2, y); foot = y + m.actualBoundingBoxDescent })          // by its ink, so that no accent and no Arabic letter touches what is above it
    return card
}
