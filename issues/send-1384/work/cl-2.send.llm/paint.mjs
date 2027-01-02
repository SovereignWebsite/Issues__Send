/** Opens a picture safely, and puts other words over the words in it, with plain code: no model, no network. By cl-2.send.llm@dinis, #1384.
 *
 *   head(bytes)                     { type, w, h, moving } from the first bytes of a PNG, JPEG or WebP, or null. The name of the file is not asked
 *   open(file)                      { canvas, moving }, turned as the camera held it. Throws 'large', 'kind', 'pixels', 'broken' or 'late'
 *   places(raw, w, h)               what a reader found, made safe: { list: [{ text, x, y, w, h }] in pixels, left: how many were left out }
 *   ground(ctx, place)              { ground, ink, busy }: the colour around it, the colour of the letters, and if the ground is not calm
 *   fits(ctx, place, text)          { size, lines }, or null when it does not fit at a size that one can read
 *   paint(ctx, jobs)                first all patches, then all words, so that no patch lies on new words
 *
 * The picture is painted anew. Nothing of the old file goes along, such as the place where a photo was taken. Where it was see-through, it is white. */
export const MOST = { bytes: 10 * 2 ** 20, pixels: 16e6, texts: 200, letters: 500 }, WAIT = 15000
const fault = why => new Error(why), FONT = size => `600 ${size}px system-ui, sans-serif`, LINE = 1.15

export function head(b) {
    const v = new DataView(b.buffer, b.byteOffset, b.byteLength), word = (at, n = 4) => String.fromCharCode(...b.subarray(at, at + n))
    if (b.length > 32 && v.getUint32(0) === 0x89504e47 && word(12) === 'IHDR') {
        let moving = false; for (let at = 8; at + 8 <= b.length && word(at + 4) !== 'IDAT'; at += 12 + v.getUint32(at)) if (word(at + 4) === 'acTL') moving = true
        return { type: 'image/png', w: v.getUint32(16), h: v.getUint32(20), moving }
    }
    if (b.length > 4 && v.getUint16(0) === 0xffd8) {
        for (let at = 2; at + 9 <= b.length && b[at] === 0xff;) { const m = b[at + 1]; if (m === 0xff) { at++; continue } if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return { type: 'image/jpeg', w: v.getUint16(at + 7), h: v.getUint16(at + 5), moving: false }; at += 2 + v.getUint16(at + 2) }
        return null
    }
    if (b.length > 30 && word(0) === 'RIFF' && word(8) === 'WEBP') {
        const is = { 'VP8X': () => ({ w: 1 + (v.getUint32(24, true) & 0xffffff), h: 1 + (v.getUint32(26, true) >>> 8), moving: !!(b[20] & 2) }), 'VP8 ': () => ({ w: v.getUint16(26, true) & 0x3fff, h: v.getUint16(28, true) & 0x3fff, moving: false }), 'VP8L': () => { const n = v.getUint32(21, true); return { w: 1 + (n & 0x3fff), h: 1 + (n >>> 14 & 0x3fff), moving: false } } }[word(12)]
        return is ? { type: 'image/webp', ...is() } : null
    }
    return null
}

export async function open(file) {
    if (file.size > MOST.bytes) throw fault('large')
    const bytes = new Uint8Array(await file.arrayBuffer()), h = head(bytes); if (!h || !h.w || !h.h) throw fault('kind'); if (h.w * h.h > MOST.pixels) throw fault('pixels')
    let clock, late = false; const opening = createImageBitmap(new Blob([bytes], { type: h.type }), { imageOrientation: 'from-image' }); opening.then(p => { if (late) p.close() }, () => {})
    const p = await Promise.race([opening.catch(() => { throw fault('broken') }), new Promise((_, no) => { clock = setTimeout(() => { late = true; no(fault('late')) }, WAIT) })]).finally(() => clearTimeout(clock))
    try {
        if (p.width * p.height > MOST.pixels) throw fault('pixels')
        const canvas = Object.assign(document.createElement('canvas'), { width: p.width, height: p.height }), ctx = canvas.getContext('2d', { willReadFrequently: true }); if (!ctx) throw fault('broken')
        ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, p.width, p.height); ctx.drawImage(p, 0, 0); return { canvas, moving: h.moving }
    } finally { p.close() }
}

/** raw: [{ text, x, y, w, h }], where 0 is the left or upper edge of the picture and 1 the other one. */
export function places(raw, W, H) {
    const list = [], all = Array.isArray(raw) ? raw : []
    for (const r of all) {
        if (list.length === MOST.texts) break
        const text = typeof r?.text === 'string' ? r.text.replace(/[\0-\x1f\x7f-\x9f\s]+/g, ' ').trim() : ''; if (!text || text.length > MOST.letters || ![r.x, r.y, r.w, r.h].every(Number.isFinite)) continue
        const cut = (v, most) => Math.round(Math.min(1, Math.max(0, v)) * most), x = cut(r.x, W), y = cut(r.y, H), w = cut(r.x + r.w, W) - x, h = cut(r.y + r.h, H) - y; if (w >= 4 && h >= 4) list.push({ text, x, y, w, h })
    }
    return { list, left: all.length - list.length }
}
/** The patch is a little wider than the words, or the old letters show at its edges. */
export function patch({ x, y, w, h }, W, H) { const more = Math.max(3, Math.round(Math.min(w, h) * 0.12)), l = Math.max(0, x - more), t = Math.max(0, y - more); return { x: l, y: t, w: Math.min(W, x + w + more) - l, h: Math.min(H, y + h + more) - t } }

const light = c => { const [r, g, b] = c.map(v => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
export const contrast = (a, b) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }
const apart = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2])

export function ground(ctx, place) {
    const { width: W, height: H } = ctx.canvas, p = patch(place, W, H), l = Math.max(0, p.x - 4), t = Math.max(0, p.y - 4), w = Math.min(W, p.x + p.w + 4) - l, h = Math.min(H, p.y + p.h + 4) - t, { data } = ctx.getImageData(l, t, w, h)
    const at = (x, y) => { const i = (y * w + x) * 4; return [data[i], data[i + 1], data[i + 2]] }, ring = [], inside = [], step = Math.max(1, Math.floor(Math.sqrt(w * h / 20000)))
    const out = (x, y) => x + l < p.x || y + t < p.y || x + l >= p.x + p.w || y + t >= p.y + p.h
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (out(x, y)) ring.push(at(x, y)); else if (x % step === 0 && y % step === 0) inside.push(at(x, y))
    const from = ring.length ? ring : inside, middle = i => from.map(c => c[i]).sort((a, b) => a - b)[from.length >> 1], g = [0, 1, 2].map(middle), off = from.reduce((s, c) => s + apart(c, g), 0) / from.length
    const far = inside.sort((a, b) => apart(b, g) - apart(a, g)).slice(0, Math.max(1, Math.floor(inside.length * 0.04))), ink = [0, 1, 2].map(i => Math.round(far.reduce((s, c) => s + c[i], 0) / far.length))
    return { ground: g, ink: contrast(g, ink) >= 3 ? ink : contrast(g, [0, 0, 0]) > contrast(g, [255, 255, 255]) ? [0, 0, 0] : [255, 255, 255], busy: off > 24 }
}

function lines(ctx, text, size, w) {
    ctx.font = FONT(size); const got = ['']
    for (const word of text.split(' ')) { const longer = got.at(-1) ? `${got.at(-1)} ${word}` : word; if (ctx.measureText(longer).width <= w) got[got.length - 1] = longer; else { if (ctx.measureText(word).width > w) return null; got.push(word) } }
    return got
}
function largest(ctx, text, { w, h }, most, least) { for (let size = Math.floor(most); size >= least; size = Math.min(size - 1, Math.floor(size * 0.96))) { const l = lines(ctx, text, size, w); if (l && l.length * size * LINE <= h * 1.15) return { size, lines: l } } return null }
/** Never larger than the old words were, and never smaller than half of them or than one can read. */
export function fits(ctx, place, text) {
    const t = text.replace(/\s+/g, ' ').trim(); ctx.save(); const was = largest(ctx, place.text, place, place.h, 1)?.size ?? place.h, got = largest(ctx, t, place, was, Math.min(was, Math.max(9, ctx.canvas.height / 120, was / 2))); ctx.restore(); return got
}
/** jobs: [{ place, look (from ground), fit (from fits) }] */
export function paint(ctx, jobs) {
    const { width: W, height: H } = ctx.canvas, rgb = c => `rgb(${c.join(',')})`; ctx.save()
    for (const { place, look } of jobs) { const p = patch(place, W, H); ctx.fillStyle = rgb(look.ground); ctx.fillRect(p.x, p.y, p.w, p.h) }
    ctx.textBaseline = 'middle'
    for (const { place: p, look, fit } of jobs) {
        const middle = Math.abs(p.x + p.w / 2 - W / 2) < W * 0.03, high = fit.size * LINE, top = p.y + p.h / 2 - high * fit.lines.length / 2
        // nothing is painted outside its own patch
        const edge = patch(p, W, H); ctx.save(); ctx.beginPath(); ctx.rect(edge.x, edge.y, edge.w, edge.h); ctx.clip(); ctx.font = FONT(fit.size); ctx.fillStyle = rgb(look.ink); ctx.textAlign = middle ? 'center' : 'left'; fit.lines.forEach((l, i) => ctx.fillText(l, middle ? p.x + p.w / 2 : p.x, top + high * (i + 0.5))); ctx.restore()
    }
    ctx.restore()
}
/** A name for the new file: letters, numbers and a few signs, and nothing that a folder or a program could read as an order. */
export const nameFor = (name, to) => `${String(name ?? '').replace(/\.[^.]*$/, '').normalize('NFC').replace(/[^\p{L}\p{M}\p{N} _-]+/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, 60).trim() || 'picture'}-${to}.png`
