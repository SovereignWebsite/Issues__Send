/* logo.mjs: puts a logo on a picture that a model has made, here in the browser. The logo is drawn as it is, and goes to nobody.
 * A model that is given a logo draws it anew, and then it is no longer that logo. */
const canvas = (w, h) => Object.assign(document.createElement('canvas'), { width: Math.max(1, Math.round(w)), height: Math.max(1, Math.round(h)) })
const light = (r, g, b) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
const WIDE = 0.16, HIGH = 0.12, EDGE = 0.025          // of the width and the height of the picture: how large a logo may be, and how far it stands from the edge

/** The names of the one or two colours that a logo is made of, for the model. Names and no codes: codes get drawn. */
export function colours(logo) {
    const c = canvas(64, 64 * logo.height / logo.width), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(logo, 0, 0, c.width, c.height); const d = x.getImageData(0, 0, c.width, c.height).data, seen = new Map(); let all = 0
    for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 128) continue; all++; const name = called(d[i], d[i + 1], d[i + 2]); if (name) seen.set(name, (seen.get(name) ?? 0) + 1) }
    return [...seen].filter(([, n]) => n > all * 0.06).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([name]) => name)
}
/** 'dark blue', 'orange', or null for white, grey and black. */
export function called(r, g, b) {
    const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 510, s = max === min ? 0 : (max - min) / (255 * (1 - Math.abs(2 * l - 1))); if (s < 0.2 || l < 0.08 || l > 0.94) return null
    const h = 60 * (max === r ? ((g - b) / (max - min) + 6) % 6 : max === g ? (b - r) / (max - min) + 2 : (r - g) / (max - min) + 4)
    const name = h < 14 || h >= 345 ? 'red' : h < 42 ? (l < 0.36 ? 'brown' : 'orange') : h < 68 ? 'yellow' : h < 165 ? 'green' : h < 195 ? 'teal' : h < 255 ? 'blue' : h < 290 ? 'purple' : 'pink'
    return name === 'brown' ? name : l < 0.33 ? `dark ${name}` : l > 0.72 ? `light ${name}` : name
}

/** The finished page: { canvas, card }. mark: a short line below the picture, or ''. card: true when something stood in the corner, or the logo would not be seen there, so that it got a plain card behind it.
 *  The line gets a strip of its own below the picture, so it hides nothing. */
export function finish(picture, { logo = null, corner = 'top-right', mark = '' } = {}) {
    const w = picture.width, h = picture.height, strip = mark ? Math.round(Math.max(w, h) * 0.032) : 0, c = canvas(w, h + strip), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(picture, 0, 0); let card = false
    if (strip) {
        const [r, g, b] = mean(x.getImageData(0, h - 2, w, 1).data).rgb; x.fillStyle = `rgb(${r} ${g} ${b})`; x.fillRect(0, h, w, strip); x.fillStyle = light(r, g, b) > 0.45 ? '#222' : '#eee'; x.font = `${Math.round(strip * 0.56)}px system-ui, sans-serif`; x.textBaseline = 'middle'; x.fillText(mark, w * EDGE, h + strip / 2, w * (1 - 2 * EDGE))
    }
    if (logo) {
        const size = Math.min(w * WIDE / logo.width, h * HIGH / logo.height), lw = logo.width * size, lh = logo.height * size, e = Math.min(w, h) * EDGE * 1.4, left = corner.endsWith('left') ? e : w - e - lw, top = corner.startsWith('top') ? e : h - e - lh, pad = e * 0.45
        const under = mean(x.getImageData(Math.floor(left), Math.floor(top), Math.ceil(lw), Math.ceil(lh)).data), l = canvas(lw, lh), lx = l.getContext('2d', { willReadFrequently: true }); lx.imageSmoothingQuality = x.imageSmoothingQuality = 'high'; lx.drawImage(logo, 0, 0, l.width, l.height); const own = mean(lx.getImageData(0, 0, l.width, l.height).data)
        card = under.spread > 0.05 || Math.abs(under.light - own.light) < 0.22
        if (card) { x.fillStyle = own.light > 0.6 ? '#1b1b1b' : '#fff'; x.beginPath(); x.roundRect(left - pad, top - pad, lw + 2 * pad, lh + 2 * pad, pad); x.fill() }
        x.drawImage(logo, left, top, lw, lh)
    }
    return { canvas: c, card }
}
/** The mean colour, how light it is, and how much the lightness varies. What one can see through does not count. */
function mean(d) {
    let n = 0, r = 0, g = 0, b = 0, s = 0, q = 0; for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 128) continue; const l = light(d[i], d[i + 1], d[i + 2]); n++; r += d[i]; g += d[i + 1]; b += d[i + 2]; s += l; q += l * l }
    n ||= 1; return { rgb: [r, g, b].map(v => Math.round(v / n)), light: s / n, spread: Math.sqrt(Math.max(0, q / n - (s / n) ** 2)) }
}
