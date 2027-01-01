/* name.mjs: writes a line and a name onto a picture, here in the browser, as the person wrote them.
 * By cl-2.send.openrouter, from issues/send-1388/work/cl-2.send.openrouter/name.mjs. Changed here: the line above the name can be another one. */
const light = (r, g, b) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255, FACE = 'Fraunces, Georgia, serif'
/** The letters come with the page, so that a name looks the same on every device. Call it once, before the first write. */
export const letters = () => Promise.all(['a', '\u0159'].map(t => document.fonts.load('600 20px Fraunces', t))).catch(() => {})
/** Writes into the canvas itself. true: the picture is not calm there, so the words got a plain card behind them. */
export function write(c, name, first) {
    const w = c.width, h = c.height, s = Math.min(w, h), x = c.getContext('2d', { willReadFrequently: true }), tidy = t => String(t ?? '').replace(/\s+/g, ' ').trim(), who = tidy(name), line = tidy(first), top = h * 0.045
    const set = (text, most) => { let z = most; do x.font = `600 ${z}px ${FACE}`; while (x.measureText(text).width > w * 0.84 && (z -= 2) > 10); return z }, small = set(line, Math.round(s * (who ? 0.06 : 0.1))), large = who ? set(who, Math.round(s * 0.125)) : 0, high = (small + large) * 1.25
    const d = x.getImageData(0, Math.floor(top), w, Math.ceil(high)).data; let n = 0, sum = 0, square = 0; for (let i = 0; i < d.length; i += 64) { const l = light(d[i], d[i + 1], d[i + 2]); n++; sum += l; square += l * l } const mean = sum / n, card = Math.sqrt(Math.max(0, square / n - mean * mean)) > 0.11 || (mean > 0.36 && mean < 0.6)
    if (card) { x.fillStyle = '#fff'; x.beginPath(); x.roundRect(w * 0.05, top - s * 0.015, w * 0.9, high + s * 0.03, s * 0.03); x.fill() }
    x.fillStyle = card || mean >= 0.6 ? '#2b1b2e' : '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `600 ${small}px ${FACE}`; x.fillText(line, w / 2, top + small * 0.62); if (who) { x.font = `600 ${large}px ${FACE}`; x.fillText(who, w / 2, top + small * 1.25 + large * 0.62) }
    return card
}
