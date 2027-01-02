/* shop.mjs: a product photo on white, in three sizes, with no model. It takes away a background that is plain: one colour, or a soft change from light to dark. It begins at the
 * edge of the photo and goes on until the picture is steep, which is where a thing begins. What it cannot do it says, with a code, and then the photo stays as it is. */
export const SIZES = [{ id: 'shop', width: 2000, height: 2000, fill: .85 }, { id: 'post', width: 1080, height: 1350, fill: .85 }, { id: 'small', width: 600, height: 600, fill: .9 }]

/** The same picture a little softer, only to decide with: the grain of a photo is no edge. */
function soft(d, w, h, by = 2) {
    let from = Float32Array.from(d), to = new Float32Array(d.length); const pass = (long, across, step, other) => { for (let a = 0; a < across; a++) for (let c = 0; c < 3; c++) { const at = i => from[(a * other + Math.min(long - 1, Math.max(0, i)) * step) * 4 + c]; let sum = 0; for (let i = -by; i <= by; i++) sum += at(i); for (let i = 0; i < long; i++) { to[(a * other + i * step) * 4 + c] = sum / (2 * by + 1); sum += at(i + by + 1) - at(i - by) } } [from, to] = [to, from] }
    for (let n = 0; n < 2; n++) { pass(w, h, 1, w); pass(h, w, w, 1) } return from
}
/** What the empty background looks like at each place: its light often falls off to one side. Three curved planes through the edge of the photo, without the places where a thing touches it. */
function ground(d, w, h) {
    const edge = [], step = Math.max(1, Math.round((w + h) / 1200)); for (let m = 3; m < 12; m += 4) { for (let x = m; x < w - m; x += step) edge.push((m * w) + x, (h - 1 - m) * w + x); for (let y = m; y < h - m; y += step) edge.push(y * w + m, y * w + w - 1 - m) }
    const at = p => { const x = p % w / w * 2 - 1, y = Math.floor(p / w) / h * 2 - 1; return [1, x, y, x * x, x * y, y * y] }, rows = edge.map(at), mid = a => a.sort((p, q) => p - q)[a.length >> 1]
    let use = edge.map((_, i) => i), all; const off = i => Math.max(...[0, 1, 2].map(c => Math.abs(d[edge[i] * 4 + c] - rows[i].reduce((n, v, k) => n + v * all[c][k], 0)))); all = [0, 1, 2].map(c => [mid(edge.map(p => d[p * 4 + c])), 0, 0, 0, 0, 0])
    for (const near of [70, 45, 30, 20, 20]) { use = edge.map((_, i) => i).filter(i => off(i) <= near); if (use.length < edge.length * .4) break; all = [0, 1, 2].map(c => solve(use.map(i => rows[i]), use.map(i => d[edge[i] * 4 + c]))) }
    const plain = edge.filter((_, i) => off(i) <= 20).length / edge.length; return { all, plain }
}
/** The best numbers for so many equations, six unknown. */
function solve(rows, want) {
    const m = Array.from({ length: 6 }, () => new Float64Array(7)); rows.forEach((r, i) => { for (let a = 0; a < 6; a++) { for (let b = 0; b < 6; b++) m[a][b] += r[a] * r[b]; m[a][6] += r[a] * want[i] } }); for (let a = 0; a < 6; a++) m[a][a] += 1e-3
    for (let a = 0; a < 6; a++) { let p = a; for (let b = a + 1; b < 6; b++) if (Math.abs(m[b][a]) > Math.abs(m[p][a])) p = b; [m[a], m[p]] = [m[p], m[a]]; for (let b = 0; b < 6; b++) if (b !== a) { const f = m[b][a] / m[a][a]; for (let c = a; c < 7; c++) m[b][c] -= f * m[a][c] } } return m.map((r, a) => r[6] / r[a])
}
/** How far one may go: step by step on a small copy. First until the edge of the photo is clean, and then no further than the last step before a piece goes at once, because that is
 * where it runs into the thing. -> 0 to 100 */
export function reach({ data, width, height }) {
    const k = Math.max(1, Math.round(Math.max(width, height) / 800)), w = Math.floor(width / k), h = Math.floor(height / k), small = new Uint8ClampedArray(w * h * 4); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (let c = 0; c < 4; c++) { let n = 0; for (let b = 0; b < k; b++) for (let a = 0; a < k; a++) n += data[((y * k + b) * width + x * k + a) * 4 + c]; small[(y * w + x) * 4 + c] = n / k / k }
    let good = 0, was = null, more = 2; for (let s = 0; s <= 100; s += 10) {
        const got = clear({ data: small, width: w, height: h }, s); if (got.no) { if (got.no === 'all') break; continue } const step = was ? got.taken - was.taken : 0, rim = was ? got.rim - was.rim : 1
        if (step > .012 && (was.rim > .985 || rim < step / 4)) break; was = got; good = s; if ((got.rim > .995 || rim < .01) && !more--) break          // clean: two steps more, for the shadows
    } return good
}
/** gaps: also what lies inside the thing and has the colour of the background, such as in the handle of a mug. image: ImageData. strength 0 to 100. -> { alpha: Uint8Array, box: { x, y, width, height }, taken: share of the photo, rim: share of its edge that went, unsure: a part of the thing may be gone, or some background is left } or { no: 'mixed' | 'nothing' | 'all' } */
export function clear({ data, width: w, height: h }, strength = 50, gaps = false) {
    const by3 = Math.max(3, Math.round(Math.max(w, h) / 800 * 3)), d = soft(data, w, h), { all: g, plain } = ground(d, w, h); if (plain < .7) return { no: 'mixed' }
    // a shadow is darker than the background and has its tint; what is brighter than it, or has another tint, is a thing
    const dark = 14 + strength * 1.1, bright = 8 + strength * .3, tint = 7 + strength * .18, most = 6 + strength * .16, off = p => { const X = p % w / w * 2 - 1, Y = Math.floor(p / w) / h * 2 - 1; let n = 0; for (let c = 0; c < 3; c++) { const a = g[c]; n = Math.max(n, Math.abs(d[p * 4 + c] - (a[0] + a[1] * X + a[2] * Y + a[3] * X * X + a[4] * X * Y + a[5] * Y * Y))) } return n }, like = (p, by = 1) => { const X = p % w / w * 2 - 1, Y = Math.floor(p / w) / h * 2 - 1, o = [0, 1, 2].map(c => { const a = g[c]; return d[p * 4 + c] - (a[0] + a[1] * X + a[2] * Y + a[3] * X * X + a[4] * X * Y + a[5] * Y * Y) }), m = (o[0] + o[1] + o[2]) / 3; return m <= bright * by && m >= -dark * by && Math.max(Math.abs(o[0] - m), Math.abs(o[1] - m), Math.abs(o[2] - m)) <= tint * by }
    const steep = p => { const x = p % w, y = (p - x) / w; if (x < by3 * 2 || y < by3 * 2 || x >= w - by3 * 2 || y >= h - by3 * 2) return false; const l = p - by3, o = p + by3, a = p - by3 * w, b = p + by3 * w; let n = 0; for (let c = 0; c < 3; c++) n = Math.max(n, Math.abs(d[l * 4 + c] - d[o * 4 + c]), Math.abs(d[a * 4 + c] - d[b * 4 + c])); return n > most }
    const edge = []; for (let x = 0; x < w; x++) edge.push(x, (h - 1) * w + x); for (let y = 1; y < h - 1; y++) edge.push(y * w, y * w + w - 1)
    const out = new Uint8Array(w * h), queue = new Int32Array(w * h); let n = 0, at = 0; for (const p of edge) if (!out[p] && like(p)) { out[p] = 1; queue[n++] = p }
    const go = (_, q) => { if (!out[q] && like(q) && !steep(q)) { out[q] = 1; queue[n++] = q } }
    while (at < n) { const p = queue[at++], x = p % w; if (x) go(p, p - 1); if (x < w - 1) go(p, p + 1); if (p >= w) go(p, p - w); if (p < w * (h - 1)) go(p, p + w) }
    if (gaps) for (let p = 0; p < out.length; p++) {          // a place inside that is the background, and not just a speck of its colour
        if (out[p] || !like(p, .5) || steep(p)) continue; const from = n; out[p] = 1; queue[n++] = p; at = from; while (at < n) { const q = queue[at++], x = q % w; if (x) go(q, q - 1); if (x < w - 1) go(q, q + 1); if (q >= w) go(q, q - w); if (q < w * (h - 1)) go(q, q + w) }
        if (n - from < w * h * .0008) { for (let i = from; i < n; i++) out[queue[i]] = 2; n = from }
    }
    for (let p = 0; p < out.length; p++) if (out[p] === 2) out[p] = 0
    const frame = Math.round(Math.min(w, h) * .04); let rim = 0, whole = 0; for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) if (x < frame || y < frame || x >= w - frame || y >= h - frame) { whole++; rim += out[y * w + x] }
    // the softer copy stops a little before the edge: some dots more, and then the line is made even
    for (let round = 0; round < by3 + 2; round++) { const was = out.slice(); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const p = y * w + x; if (!was[p] && ((x && was[p - 1]) || (x < w - 1 && was[p + 1]) || (y && was[p - w]) || (y < h - 1 && was[p + w]))) out[p] = 1 } }
    for (let round = 0; round < 4; round++) { const was = out.slice(); for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const p = y * w + x, n8 = was[p - 1] + was[p + 1] + was[p - w] + was[p + w] + was[p - w - 1] + was[p - w + 1] + was[p + w - 1] + was[p + w + 1]; if (n8 > 4) out[p] = 1; else if (n8 < 4) out[p] = 0 } }
    const kept = largest(out, w, h); let taken = 0; for (let p = 0; p < out.length; p++) taken += out[p]; taken /= w * h; if (taken < .05) return { no: 'nothing' }; if (taken > .985 || !kept) return { no: 'all' }
    // does the cut end at something? A little way in, the thing should look different from the background. Where it does not, the cut ran into it
    const far = by3 * 2; let border = 0, weak = 0; for (let y = far; y < h - far; y++) for (let x = far; x < w - far; x++) { const p = y * w + x; if (out[p]) continue; for (const k of [1, -1, w, -w]) if (out[p + k]) { const q = p - k * far; if (out[q]) continue; border++; if (off(q) < 24) weak++ } }
    const alpha = new Uint8Array(w * h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let s = 0, c = 0; for (let b = Math.max(0, y - 1); b <= Math.min(h - 1, y + 1); b++) for (let a = Math.max(0, x - 1); a <= Math.min(w - 1, x + 1); a++) { c++; s += 1 - out[b * w + a] } alpha[y * w + x] = out[y * w + x] ? 0 : Math.round(255 * Math.min(1, s / c * 1.15)) }          // a soft edge, one dot wide
    return { alpha, box: kept, taken, rim: rim / whole, unsure: weak > border * .12 }
}
/** The box around what stays. Small specks far from it do not count, and are taken away. */
function largest(out, w, h) {
    const mark = new Int32Array(w * h), queue = new Int32Array(w * h), all = []
    for (let p0 = 0; p0 < out.length; p0++) { if (out[p0] || mark[p0]) continue; const id = all.length + 1; let n = 0, at = 0, x0 = w, y0 = h, x1 = 0, y1 = 0; queue[n++] = p0; mark[p0] = id; while (at < n) { const p = queue[at++], x = p % w, y = (p - x) / w; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; for (const q of [x ? p - 1 : -1, x < w - 1 ? p + 1 : -1, p - w, p + w]) if (q >= 0 && q < out.length && !out[q] && !mark[q]) { mark[q] = id; queue[n++] = q } } all.push({ n, x0, y0, x1, y1 }) }
    const most = Math.max(0, ...all.map(a => a.n)), stay = all.map(a => a.n >= most * (Math.min(a.x0, a.y0, w - 1 - a.x1, h - 1 - a.y1) <= Math.max(w, h) / 130 ? .08 : .01)); for (let p = 0; p < out.length; p++) if (mark[p] && !stay[mark[p] - 1]) out[p] = 1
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
