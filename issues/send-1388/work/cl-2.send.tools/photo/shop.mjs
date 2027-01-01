/* shop.mjs: a product photo on white, in three sizes, with no model. It takes away a background that is plain: one colour, or a soft change from light to dark. It begins at the
 * edge of the photo and goes on until the picture is steep, which is where a thing begins. What it cannot do it says, with a code, and then the photo stays as it is. */
export const SIZES = [{ id: 'shop', width: 2000, height: 2000, fill: .85 }, { id: 'post', width: 1080, height: 1350, fill: .85 }, { id: 'small', width: 600, height: 600, fill: .9 }]

/** The same picture a little softer, only to decide with: the grain of a photo is no edge. */
function soft(d, w, h, by = 2) {
    let from = Float32Array.from(d), to = new Float32Array(d.length); const pass = (long, across, step, other) => { for (let a = 0; a < across; a++) for (let c = 0; c < 3; c++) { const at = i => from[(a * other + Math.min(long - 1, Math.max(0, i)) * step) * 4 + c]; let sum = 0; for (let i = -by; i <= by; i++) sum += at(i); for (let i = 0; i < long; i++) { to[(a * other + i * step) * 4 + c] = sum / (2 * by + 1); sum += at(i + by + 1) - at(i - by) } } [from, to] = [to, from] }
    for (let n = 0; n < 2; n++) { pass(w, h, 1, w); pass(h, w, w, 1) } return from
}
/** gaps: also what lies inside the thing and has the colour of the background, such as in the handle of a mug. image: ImageData. strength 0 to 100. -> { alpha: Uint8Array, box: { x, y, width, height }, taken: share of the photo } or { no: 'mixed' | 'nothing' | 'all' } */
export function clear({ data, width: w, height: h }, strength = 50, gaps = false) {
    const d = soft(data, w, h)
    const edge = []; for (let x = 0; x < w; x++) edge.push(x, (h - 1) * w + x); for (let y = 1; y < h - 1; y++) edge.push(y * w, y * w + w - 1)
    const median = c => edge.map(p => d[p * 4 + c]).sort((a, b) => a - b)[edge.length >> 1], ground = [0, 1, 2].map(median), far = (p, r, g, b) => Math.max(Math.abs(d[p * 4] - r), Math.abs(d[p * 4 + 1] - g), Math.abs(d[p * 4 + 2] - b))
    const wide = 30 + strength * 1.1, most = 6 + strength * .16          // how far from the colour of the edge in all, and how steep the picture may be across seven dots: a soft shadow is not steep, the edge of a thing is
    const steep = p => { const x = p % w, y = (p - x) / w, l = y * w + Math.max(0, x - 3), o = y * w + Math.min(w - 1, x + 3), a = Math.max(0, y - 3) * w + x, b = Math.min(h - 1, y + 3) * w + x; let n = 0; for (let c = 0; c < 3; c++) n = Math.max(n, Math.abs(d[l * 4 + c] - d[o * 4 + c]), Math.abs(d[a * 4 + c] - d[b * 4 + c])); return n > most }
    if (edge.filter(p => far(p, ...ground) <= Math.max(60, wide * .8)).length < edge.length * .6) return { no: 'mixed' }
    const out = new Uint8Array(w * h), queue = new Int32Array(w * h); let n = 0, at = 0; for (const p of edge) if (!out[p] && far(p, ...ground) <= wide && !steep(p)) { out[p] = 1; queue[n++] = p }
    const go = (_, q) => { if (!out[q] && far(q, ...ground) <= wide && !steep(q)) { out[q] = 1; queue[n++] = q } }
    while (at < n) { const p = queue[at++], x = p % w; if (x) go(p, p - 1); if (x < w - 1) go(p, p + 1); if (p >= w) go(p, p - w); if (p < w * (h - 1)) go(p, p + w) }
    if (gaps) for (let p = 0; p < out.length; p++) {          // a place inside that is the background, and not just a speck of its colour
        if (out[p] || far(p, ...ground) > 30 || steep(p)) continue; const from = n; out[p] = 1; queue[n++] = p; at = from; while (at < n) { const q = queue[at++], x = q % w; if (x) go(q, q - 1); if (x < w - 1) go(q, q + 1); if (q >= w) go(q, q - w); if (q < w * (h - 1)) go(q, q + w) }
        if (n - from < w * h * .0008) { for (let i = from; i < n; i++) out[queue[i]] = 2; n = from }
    }
    for (let p = 0; p < out.length; p++) if (out[p] === 2) out[p] = 0
    // the softer copy stops a little before the edge: five dots more, and then the line is made even
    for (let round = 0; round < 5; round++) { const was = out.slice(); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const p = y * w + x; if (!was[p] && ((x && was[p - 1]) || (x < w - 1 && was[p + 1]) || (y && was[p - w]) || (y < h - 1 && was[p + w]))) out[p] = 1 } }
    for (let round = 0; round < 4; round++) { const was = out.slice(); for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const p = y * w + x, n8 = was[p - 1] + was[p + 1] + was[p - w] + was[p + w] + was[p - w - 1] + was[p - w + 1] + was[p + w - 1] + was[p + w + 1]; if (n8 > 4) out[p] = 1; else if (n8 < 4) out[p] = 0 } }
    const kept = largest(out, w, h); let taken = 0; for (let p = 0; p < out.length; p++) taken += out[p]; taken /= w * h; if (taken < .05) return { no: 'nothing' }; if (taken > .985 || !kept) return { no: 'all' }
    const alpha = new Uint8Array(w * h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let s = 0, c = 0; for (let b = Math.max(0, y - 1); b <= Math.min(h - 1, y + 1); b++) for (let a = Math.max(0, x - 1); a <= Math.min(w - 1, x + 1); a++) { c++; s += 1 - out[b * w + a] } alpha[y * w + x] = out[y * w + x] ? 0 : Math.round(255 * Math.min(1, s / c * 1.15)) }          // a soft edge, one dot wide
    return { alpha, box: kept, taken }
}
/** The box around what stays. Small specks far from it do not count, and are taken away. */
function largest(out, w, h) {
    const mark = new Int32Array(w * h), queue = new Int32Array(w * h), all = []
    for (let p0 = 0; p0 < out.length; p0++) { if (out[p0] || mark[p0]) continue; const id = all.length + 1; let n = 0, at = 0, x0 = w, y0 = h, x1 = 0, y1 = 0; queue[n++] = p0; mark[p0] = id; while (at < n) { const p = queue[at++], x = p % w, y = (p - x) / w; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; for (const q of [x ? p - 1 : -1, x < w - 1 ? p + 1 : -1, p - w, p + w]) if (q >= 0 && q < out.length && !out[q] && !mark[q]) { mark[q] = id; queue[n++] = q } } all.push({ n, x0, y0, x1, y1 }) }
    const most = Math.max(0, ...all.map(a => a.n)), stay = all.map(a => a.n >= most * .01); for (let p = 0; p < out.length; p++) if (mark[p] && !stay[mark[p] - 1]) out[p] = 1
    const s = all.filter((_, i) => stay[i]); if (!s.length) return null; const x = Math.min(...s.map(a => a.x0)), y = Math.min(...s.map(a => a.y0)); return { x, y, width: Math.max(...s.map(a => a.x1)) - x + 1, height: Math.max(...s.map(a => a.y1)) - y + 1 }
}

/** One size: the thing in the middle, on white. Never more dots than the photo has: then the whole picture is smaller, in the same shape. */
export function place(source, box, size) {
    const by = Math.min(size.width * size.fill / box.width, size.height * size.fill / box.height), less = Math.min(1, 1 / by), width = Math.round(size.width * less), height = Math.round(size.height * less), k = by * less, c = Object.assign(document.createElement('canvas'), { width, height }), g = c.getContext('2d')
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, width, height); g.imageSmoothingQuality = 'high'; g.drawImage(source, box.x, box.y, box.width, box.height, (width - box.width * k) / 2, (height - box.height * k) / 2, box.width * k, box.height * k); return c
}

/** A ZIP with nothing pressed together, because a JPEG is that already. files: [{ name, bytes }] */
export function zip(files) {
    const table = Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? n >>> 1 ^ 0xedb88320 : n >>> 1; return n }), crc = b => { let c = ~0; for (const x of b) c = table[(c ^ x) & 255] ^ c >>> 8; return ~c >>> 0 }, parts = [], list = []; let at = 0
    for (const { name, bytes } of files) {
        const n = new TextEncoder().encode(name), sum = crc(bytes), set = (len, pairs) => { const v = new DataView(new ArrayBuffer(len)); for (const [o, x, two] of pairs) two ? v.setUint16(o, x, true) : v.setUint32(o, x, true); return new Uint8Array(v.buffer) }, both = o => [[o, 20, 1], [o + 2, 0x800, 1], [o + 4, 0, 1], [o + 6, 0, 1], [o + 8, 0x21, 1], [o + 10, sum], [o + 14, bytes.length], [o + 18, bytes.length], [o + 22, n.length, 1]]
        parts.push(set(30, [[0, 0x04034b50], ...both(4)]), n, bytes); list.push(set(46, [[0, 0x02014b50], [4, 20, 1], ...both(6), [42, at]]), n); at += 30 + n.length + bytes.length
    }
    const long = list.reduce((n, p) => n + p.length, 0), end = new DataView(new ArrayBuffer(22)); end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, long, true); end.setUint32(16, at, true); return new Blob([...parts, ...list, end.buffer], { type: 'application/zip' })
}
