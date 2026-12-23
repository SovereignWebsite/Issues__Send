/* ring.mjs: a card where the drawing IS the message (issue 300). Saturn's ring is made of the locked bytes, and there is no code beside it.
 *
 *   drawRing(canvas, { bytes, words })    draws the card. words = { title, who, how, note, until }, as cardWords() of message-card.mjs gives them
 *   readRing(picture)                     { width, height, data } as ImageData. Gives { bytes, fixed, tracks }, or null
 *
 * THE FORMULA, which stands in the picture too:
 *   1. The four small moons say where everything is. The four colours of the key say what each colour means: 00, 01, 10, 11.
 *   2. Begin behind the planet and go round clockwise, one track after the other, from the inside to the outside. Four marks make a byte.
 *   3. The bytes have a repair code, so that a chat may make the picture smaller: coded.mjs takes it off, and says if anything is wrong.
 *
 * The drawing of the planet is adapted from SGit Send Studio (ChatGPT, 21 December 2026). This is not encryption: the bytes are locked already. */
import { pack, unpack, blocksFor, lightness, difference } from './coded.mjs'

export const W = 1600, H = 2000, SCALE = .75                                                        // the plan. The picture is 1200 x 1500, and the reader takes any size
export const COLOURS = ['#11152F', '#8062BD', '#FFB563', '#FFF3D6']                                 // 00, 01, 10, 11
const [DARK, HUE, GOLD, PEARL] = COLOURS, TAU = 2 * Math.PI
const X = 800, Y = 1000, TILT = -.32, FLAT = .64, IN = 392, OUT = 738, PLANET = 296                 // the ring, seen from above, and the planet in it
const MOONS = [[120, 420], [1480, 420], [1480, 1580], [120, 1580]], UNIT = 11                       // a moon is 7 units wide: 1 light, 1 dark, 3 light, 1 dark, 1 light
const KEY = { y: 1764, x: [150, 316, 482, 648], size: 64 }
/** How many tracks the ring can have. The fewest that hold the message are taken, so a short message has large marks. */
export const TRACKS = [8, 10, 12, 14, 17, 20, 24, 28, 33, 39]

const C = Math.cos(TILT), S = Math.sin(TILT)
const at = (x, y) => [X + x * C - y * S, Y + x * S + y * C], ring = (r, t) => at(r * Math.cos(t), FLAT * r * Math.sin(t))

/** Every mark, in reading order: its track, and where it begins and ends. A part of a track that is behind the planet has no marks. */
export function marks(tracks) {
    const all = [], high = (OUT - IN) / tracks
    for (let i = 0; i < tracks; i++) {
        const r = IN + i * high, s = Math.sqrt((1 - ((PLANET + 10) / r) ** 2) / (1 - FLAT ** 2)), hidden = s >= 1 ? 0 : Math.PI / 2 - Math.asin(s)
        const from = -Math.PI / 2 + hidden, whole = TAU - 2 * hidden, n = Math.round(whole * (r + high / 2) / high)
        for (let j = 0; j < n; j++) all.push({ r, high, from: from + whole * j / n, to: from + whole * (j + 1) / n })
    }
    return all
}
const coded = tracks => Math.floor(marks(tracks).length / 4), room = tracks => blocksFor(coded(tracks)).room - 6
export const holds = Object.fromEntries(TRACKS.map(t => [t, room(t)]))

// --- drawing -----------------------------------------------------------------------------------------------------------------------

const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('')
const SANS = 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif', SERIF = 'Georgia, "Times New Roman", "DejaVu Serif", serif', MONO = 'ui-monospace, Menlo, Consolas, "DejaVu Sans Mono", monospace'

export function drawRing(canvas, { bytes, words }) {
    const tracks = TRACKS.find(t => holds[t] >= bytes.length)
    if (!tracks) throw Object.assign(new Error(`This card holds ${holds[TRACKS.at(-1)]} bytes at most.`), { code: 'ESIZE' })
    canvas.width = W * SCALE; canvas.height = H * SCALE
    const ctx = canvas.getContext('2d'); ctx.scale(SCALE, SCALE)
    let seed = 649; const rand = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296
    const dot = (x, y, r, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill() }
    const path = (points, c) => { ctx.fillStyle = c; ctx.beginPath(); points.forEach(p => ctx.lineTo(...p)); ctx.closePath(); ctx.fill() }
    const steps = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n)), stops = (g, all) => { for (const [t, c] of all) g.addColorStop(t, c); return g }
    const line = (text, x, y, wide, size, c, weight = 400, font = SANS) => { do ctx.font = `${weight} ${size}px ${font}`; while (ctx.measureText(text).width > wide && --size > 18); ctx.fillStyle = c; ctx.fillText(text, x, y) }

    ctx.fillStyle = stops(ctx.createRadialGradient(X, Y - 60, 120, X, Y, 1150), [[0, mix(DARK, HUE, .5)], [.5, mix(DARK, HUE, .16)], [1, '#0B0E22']]); ctx.fillRect(0, 0, W, H)
    const clear = (x, y) => MOONS.every(([a, b]) => Math.hypot(x - a, y - b) > 70)                   // no star too near a moon
    for (let i = 0; i < 620; i++) { const x = rand() * W, y = 310 + rand() * 1370, r = .8 + rand() ** 4 * 3.6; if (clear(x, y)) dot(x, y, r, mix(DARK, i % 4 ? PEARL : GOLD, .2 + .6 * rand())) }
    for (const [x, y, r] of [[330, 372, 20], [1240, 1640, 22], [610, 395, 13], [260, 1500, 15], [1330, 480, 15], [980, 1655, 12]]) path(steps(8, i => [x + Math.cos(i * TAU) * r * (i * 8 % 2 ? .17 : 1), y + Math.sin(i * TAU) * r * (i * 8 % 2 ? .19 : 1.37)]), mix(PEARL, GOLD, .4))

    const band = (lo, hi, a, b, c) => path([...steps(160, z => ring(hi, a + (b - a) * z)), ...steps(160, z => ring(lo, b + (a - b) * z))], c)
    const dust = (a, b) => { band(IN - 34, IN - 10, a, b, mix(DARK, HUE, .55)); band(IN - 11, OUT + 8, a, b, '#0E1128'); band(OUT + 14, OUT + 20, a, b, mix(GOLD, HUE, .4)) }
    dust(Math.PI, TAU)

    // The planet: bands of cloud, light from the left, and a shadow on the right.
    ctx.save(); ctx.translate(X, Y); ctx.rotate(TILT); dot(0, 0, PLANET + 4, stops(ctx.createLinearGradient(-PLANET, -80, PLANET, 80), [[0, mix(GOLD, PEARL, .66)], [.55, mix(GOLD, HUE, .3)], [.85, mix(DARK, HUE, .5)], [1, mix(DARK, HUE, .4)]])); dot(0, 0, PLANET, GOLD); ctx.beginPath(); ctx.arc(0, 0, PLANET, 0, TAU); ctx.clip()
    const cloud = (x, y) => [x, y + FLAT * .55 * Math.sqrt(Math.max(0, PLANET ** 2 - y * y - x * x))], stripe = (y, h, c) => path([...steps(90, z => cloud((2 * z - 1) * PLANET, y)), ...steps(90, z => cloud((1 - 2 * z) * PLANET, y + h))], c)
    const cream = mix(GOLD, PEARL, .64), amber = mix(HUE, GOLD, .74), ochre = mix(HUE, GOLD, .48), z = PLANET / 332
    for (const [y, h, c] of [[-420, 160, amber], [-300, 105, cream], [-232, 8, PEARL], [-202, 15, mix(cream, GOLD, .28)], [-160, 19, amber], [-120, 80, mix(cream, GOLD, .33)], [-95, 12, PEARL], [-62, 24, amber], [-34, 60, cream], [34, 67, amber], [70, 17, ochre], [111, 74, cream], [199, 66, amber], [255, 85, ochre]]) stripe(y * z, h * z, c)
    for (let i = 0; i < 114; i++) stripe(rand() * 640 - 360, rand() * 6 + .5, (i % 2 ? PEARL : HUE) + (i % 3 ? '32' : '54'))
    ctx.fillStyle = stops(ctx.createRadialGradient(-220, -95, 4, -220, -95, 535), [[0, PEARL + '65'], [.34, GOLD + '00'], [.52, HUE + '50'], [.64, HUE + '9c'], [.65, DARK + '82'], [.88, DARK + 'e8'], [1, DARK + 'fa']]); ctx.fillRect(-PLANET, -PLANET, 2 * PLANET, 2 * PLANET)
    ctx.restore()
    dust(0, Math.PI)

    // The message.
    const data = pack(bytes, coded(tracks))
    marks(tracks).forEach((m, i) => {
        const v = i >> 2 < data.length ? data[i >> 2] >> (6 - 2 * (i % 4)) & 3 : i & 3, gap = m.high * .05, turn = (m.to - m.from) * .05
        path([ring(m.r + gap, m.from + turn), ring(m.r + gap, m.to - turn), ring(m.r + m.high - gap, m.to - turn), ring(m.r + m.high - gap, m.from + turn)], COLOURS[v])
    })
    for (const [x, y] of MOONS) for (const [r, c] of [[5, DARK], [3.5, PEARL], [2.5, DARK], [1.5, GOLD]]) dot(x, y, r * UNIT, c)

    // The words.
    const L = 100, WIDE = W - 2 * L; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left'; ctx.fillStyle = GOLD
    for (const x of [L, L + 42]) { ctx.beginPath(); for (const [a, b] of [[0, 0], [28, 0], [56, 31], [28, 62], [0, 62], [28, 31]]) ctx.lineTo(x + a, 66 + b); ctx.fill() }
    line('SGit Send', L + 122, 114, 440, 50, '#FFFFFF', 700); ctx.textAlign = 'right'; line('send.sgit.ai', W - L, 113, 440, 42, '#D3E0E7'); ctx.textAlign = 'left'
    line(words.title, L, 240, WIDE, 104, '#FFFFFF', 700, SERIF); line(words.who, L, 308, WIDE, 48, words.alarm ? '#FFC45C' : '#D3E0E7', words.alarm ? 700 : 400)
    const { y, size } = KEY
    KEY.x.forEach((x, i) => { ctx.fillStyle = PEARL; ctx.beginPath(); ctx.roundRect(x - size / 2 - 4, y - size / 2 - 4, size + 8, size + 8, 14); ctx.fill(); ctx.fillStyle = COLOURS[i]; ctx.beginPath(); ctx.roundRect(x - size / 2, y - size / 2, size, size, 10); ctx.fill(); line(['00', '01', '10', '11'][i], x + size / 2 + 14, y + 13, 80, 38, '#FFFFFF', 700, MONO) })
    line('The ring is the message. Start behind the', 790, y - 14, 720, 34, '#FFFFFF'); line('planet, go clockwise, inside to outside.', 790, y + 30, 720, 34, '#FFFFFF')
    line(words.how, L, 1866, WIDE, 54, GOLD, 700); line(words.note, L, 1918, WIDE, 34, '#D3E0E7', 400, MONO); line(words.until, L, 1964, WIDE, 34, '#FFFFFF')
    const all = ctx.getImageData(0, 0, canvas.width, canvas.height)                                    // steps of 8 in each colour: nobody sees them, and the file is much smaller
    for (let i = 0; i < all.data.length; i++) if (i % 4 < 3) all.data[i] = Math.round(all.data[i] / 8) * 8
    ctx.putImageData(all, 0, 0)
    return { tracks, marks: marks(tracks).length }
}

// --- reading ------------------------------------------------------------------------------------------------------------------------

function sampler({ width, height, data }) {
    const pixel = (x, y, c) => data[(Math.min(height - 1, Math.max(0, y)) * width + Math.min(width - 1, Math.max(0, x))) * 4 + c]
    return (x, y) => { const l = Math.floor(x - .5), t = Math.floor(y - .5), a = x - .5 - l, b = y - .5 - t; return [0, 1, 2].map(c => (pixel(l, t, c) * (1 - a) + pixel(l + 1, t, c) * a) * (1 - b) + (pixel(l, t + 1, c) * (1 - a) + pixel(l + 1, t + 1, c) * a) * b) }
}
/** Places that look like a moon along a row, and along the column through its middle too. */
function moons({ width, height, data }) {
    const light = new Uint8Array(width * height)
    for (let i = 0; i < light.length; i++) light[i] = lightness([data[4 * i], data[4 * i + 1], data[4 * i + 2]]) > 118 ? 1 : 0
    const fits = n => { const u = (n[0] + n[1] + n[2] + n[3] + n[4]) / 7; return u >= 1.2 && [1, 1, 3, 1, 1].every((k, i) => Math.abs(n[i] - k * u) < Math.max(.62 * u, .9) * (k === 3 ? 1.3 : 1)) ? u : 0 }
    const along = (x, y, dx, dy) => {                                          // the five runs around a point in the middle one
        const go = s => { const n = [0, 0, 0]; let a = x, b = y, k = 0, want = 1; while (a >= 0 && b >= 0 && a < width && b < height && k < 3) { if (light[b * width + a] === want) { n[k]++; a += s * dx; b += s * dy } else { k++; want ^= 1 } } return n }
        const p = go(1), m = go(-1); return { runs: [m[2], m[1], m[0] + p[0] - 1, p[1], p[2]], middle: (p[0] - m[0]) / 2 }
    }
    const found = []
    for (let y = 0; y < height; y++) for (let x = 1, from = 0, runs = [], ends = []; x <= width; x++) {
        const i = y * width + x; if (x < width && light[i] === light[i - 1]) continue
        runs.push(x - from); ends.push(x); from = x
        if (runs.length < 5 || !light[i - 1] || !fits(runs.slice(-5))) continue
        const cx = Math.round(ends.at(-3) - runs.at(-3) / 2 - .5)
        const v = along(cx, y, 0, 1), u = fits(v.runs); if (!u) continue
        const cy = y + v.middle, h = along(cx, Math.round(cy), 1, 0), w = fits(h.runs); if (!w || Math.abs(Math.log(u / w)) > .35) continue
        const p = { x: cx + h.middle + .5, y: cy + .5, u: (u + w) / 2, n: 1 }, old = found.find(q => Math.hypot(p.x - q.x, p.y - q.y) < 3 * p.u)
        if (old) { old.x = (old.x * old.n + p.x) / (old.n + 1); old.y = (old.y * old.n + p.y) / (old.n + 1); old.u = (old.u * old.n + p.u) / (old.n + 1); old.n++ } else found.push(p)
    }
    return found.sort((a, b) => b.n - a.n).slice(0, 24)
}
/** The projection that takes the four moons of the plan to four points of the picture. */
function projection(to) {
    const rows = MOONS.flatMap(([x, y], i) => { const [a, b] = to[i]; return [[x, y, 1, 0, 0, 0, -a * x, -a * y, a], [0, 0, 0, x, y, 1, -b * x, -b * y, b]] })
    for (let c = 0; c < 8; c++) { let p = c; for (let r = c; r < 8; r++) if (Math.abs(rows[r][c]) > Math.abs(rows[p][c])) p = r; if (Math.abs(rows[p][c]) < 1e-9) return null;[rows[c], rows[p]] = [rows[p], rows[c]]; for (let r = 0; r < 8; r++) if (r !== c) { const f = rows[r][c] / rows[c][c]; for (let k = c; k < 9; k++) rows[r][k] -= f * rows[c][k] } }
    const h = rows.map((r, i) => r[8] / r[i]); return (x, y) => { const w = h[6] * x + h[7] * y + 1; return [(h[0] * x + h[1] * y + h[2]) / w, (h[3] * x + h[4] * y + h[5]) / w] }
}
/** Four moons in the shape of the plan, turned or not, the best first. */
function* frames(found) {
    const wide = MOONS[1][0] - MOONS[0][0], high = MOONS[2][1] - MOONS[1][1], all = []
    for (const a of found) for (const b of found) {
        if (a === b) continue
        const ux = (b.x - a.x) / wide, uy = (b.y - a.y) / wide, scale = Math.hypot(ux, uy); if (Math.abs(a.u / (UNIT * scale) - 1) > .35) continue
        const near = (x, y) => found.find(q => Math.hypot(q.x - x, q.y - y) < 60 * scale), c = near(b.x - uy * high, b.y + ux * high), d = near(a.x - uy * high, a.y + ux * high)
        if (c && d) all.push({ to: [a, b, c, d].map(p => [p.x, p.y]), n: a.n + b.n + c.n + d.n })
    }
    yield* all.sort((a, b) => b.n - a.n).slice(0, 8)
}
export function readRing(picture) {
    const colour = sampler(picture)
    for (const { to } of frames(moons(picture))) {
        const place = projection(to); if (!place) continue
        const spot = (x, y, reach) => { const s = [0, 0, 0]; for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) colour(...place(x + a * reach, y + b * reach)).forEach((v, i) => { s[i] += v / 9 }); return s }
        const key = KEY.x.map(x => spot(x, KEY.y, KEY.size * .2)); if (key.some((a, i) => key.some((b, j) => j < i && difference(a, b) < 25))) continue
        for (const tracks of TRACKS) {
            const all = marks(tracks), seen = all.map(m => { const r = m.r + m.high / 2, t = (m.from + m.to) / 2, s = [0, 0, 0]; for (const [a, b] of [[0, 0], [.2, 0], [-.2, 0], [0, .2], [0, -.2]]) colour(...place(...ring(r + a * m.high, t + b * (m.to - m.from)))).forEach((v, i) => { s[i] += v / 5 }); return s })
            let means = key
            for (let turn = 0; turn < 3; turn++) {                             // the key first, and then what the marks themselves look like: small ones lose some of their colour
                const values = seen.map(c => { let best = 0, least = Infinity; means.forEach((k, i) => { const d = difference(c, k); if (d < least) { least = d; best = i } }); return best })
                const got = unpack(Uint8Array.from({ length: Math.floor(all.length / 4) }, (_, i) => values[4 * i] << 6 | values[4 * i + 1] << 4 | values[4 * i + 2] << 2 | values[4 * i + 3]))
                if (got) return { ...got, tracks }
                const sums = means.map(() => [0, 0, 0, 0]); seen.forEach((c, i) => { const s = sums[values[i]]; c.forEach((v, j) => { s[j] += v }); s[3]++ }); means = sums.map((s, i) => s[3] ? s.slice(0, 3).map(v => v / s[3]) : means[i])
            }
        }
    }
    return null
}
