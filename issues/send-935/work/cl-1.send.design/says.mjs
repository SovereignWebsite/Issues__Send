/* says.mjs: a picture that says what is inside (Issues__Send #935). A drawing, by cl-1.send.design, an AI agent. The marks fill the shape of the thing itself: a film, photos, a report,
 * a password, a person. It is a card that says itself where its marks are (THE BAND in marks.mjs), so the reader of today opens it. */
import { rowsOf, howMany, writeArea, patchesOf, GRID, BAND, BAND_SIZES } from '/assets/secret/drawn/marks.mjs'
import { pack, blocksFor } from '/assets/secret/drawn/coded.mjs'
import { drawLogo, CORNERS, SIZES } from '/assets/secret/drawn/engine.mjs'
const W = 1600, H = 2000, T = 2 * Math.PI, F = 'Inter, system-ui, "Segoe UI", Roboto, Arial, sans-serif'
/** ground, then the four colours of the marks: dark, two, light. One of these is taken from the locked bytes, so two files are never in the same dress. */
export const DRESS = {
    red: ['#a3231f', '#1d0f1c', '#e2573a', '#ffc24b', '#fff3dc'], teal: ['#0a5b63', '#071f2b', '#1c9c95', '#ffb74a', '#f3fbf4'], violet: ['#46309a', '#150f38', '#8a63e0', '#4fe0c4', '#fff2fd'],
    green: ['#1c5b38', '#0b2117', '#3f9e5b', '#f2cf57', '#f7fbe9'], blue: ['#153f8f', '#0a1836', '#4a7be0', '#ff9a5c', '#f4f7ff'], plum: ['#7a2158', '#210c23', '#c94b8c', '#ffbe6b', '#fff1f4'] }
const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r) }, poly = (c, p) => { c.beginPath(); p.forEach(q => c.lineTo(...q)); c.closePath() }
/** Each thing: body(c) is what the marks fill, holes(c) is cut out of it, over(c, k) is painted there. */
const THINGS = {
    film: { body(c) { rr(c, 104, 500, 1392, 1020, 60); c.fill() },
        holes(c, g, s) { for (let i = 0; i < 9; i++) for (const y of [532, 1412]) { rr(c, 158 + i * 147 - g, y - g, 108 + 2 * g, 76 + 2 * g, 18 + g); c.fill() }
            if (s.stills) { rr(c, 150 - g, 742 - g, 1300 + 2 * g, 420 + 2 * g, 26); c.fill() } else { c.beginPath(); c.arc(800, 1010, 262 + g, 0, T); c.fill() }
            if (s.length) { rr(c, 1130 - g, 1242 - g, 316 + 2 * g, 122 + 2 * g, 30); c.fill() } },
        over(c, k, s) { c.fillStyle = k[0]; for (let i = 0; i < 9; i++) for (const y of [532, 1412]) { rr(c, 158 + i * 147, y, 108, 76, 18); c.fill() }
            const play = (x, y, r) => { c.fillStyle = k[3]; c.beginPath(); c.arc(x, y, r, 0, T); c.fill(); c.fillStyle = k[1]; c.lineJoin = 'round'; c.strokeStyle = k[1]; c.lineWidth = r * .14; poly(c, [[x - r * .3, y - r * .44], [x - r * .3, y + r * .44], [x + r * .5, y]]); c.fill(); c.stroke() }
            if (s.stills) { s.stills.forEach((f, i) => { c.save(); rr(c, 150 + i * 440, 742, 420, 420, 20); c.clip(); c.translate(150 + i * 440, 742); f(c); c.restore() }); play(800, 952, 96) } else play(800, 1010, 250)
            if (s.length) tag(c, s.length, 1130, 1242, 316, 122, k) } },
    photos: { body(c) { rr(c, 330, 496, 1160, 760, 44); c.fill(); rr(c, 110, 690, 1200, 830, 44); c.fill() },
        holes(c, g, s) { c.lineWidth = 30 + 2 * g; rr(c, 110, 690, 1200, 830, 44); c.stroke(); c.beginPath(); c.arc(1040, 890, 96 + g, 0, T); c.fill(); poly(c, [[190 - g, 1440 + g], [500, 960 - g * 1.4], [700, 1240 - g], [830, 1080 - g * 1.4], [1130 + g, 1440 + g]]); c.fill() },
        over(c, k) { c.lineWidth = 26; c.strokeStyle = k[4]; rr(c, 110, 690, 1200, 830, 44); c.stroke(); c.fillStyle = k[3]; c.beginPath(); c.arc(1040, 890, 88, 0, T); c.fill(); c.fillStyle = k[4]; poly(c, [[520, 1440], [830, 1080], [1130, 1440]]); c.fill(); c.fillStyle = k[2]; poly(c, [[190, 1440], [500, 960], [820, 1440]]); c.fill() } },
    report: { body(c) { poly(c, [[300, 496], [1040, 496], [1300, 756], [1300, 1520], [300, 1520]]); c.fill() },
        holes(c, g) { poly(c, [[1010 - g, 480], [1010 - g, 786 + g], [1320, 786 + g], [1320, 480]]); c.fill(); for (const [y, w] of [[610, 480], [700, 380]]) { rr(c, 390 - g, y - g, w + 2 * g, 40 + 2 * g, 20); c.fill() } for (let i = 0; i < 4; i++) { const h = [150, 260, 210, 380][i]; rr(c, 410 + i * 210 - g, 1420 - h - g, 130 + 2 * g, h + 2 * g, 12); c.fill() } },
        over(c, k) { c.fillStyle = k[4]; poly(c, [[1040, 496], [1300, 756], [1040, 756]]); c.fill(); for (const [y, w] of [[610, 480], [700, 380]]) { rr(c, 390, y, w, 40, 20); c.fill() } for (let i = 0; i < 4; i++) { const h = [150, 260, 210, 380][i]; c.fillStyle = k[i === 3 ? 3 : 4]; rr(c, 410 + i * 210, 1420 - h, 130, h, 12); c.fill() } } },
    password: { body(c) { rr(c, 330, 860, 940, 660, 70); c.fill(); c.lineWidth = 150; c.beginPath(); c.arc(800, 790, 236, Math.PI, 0); c.stroke(); c.fillRect(489, 788, 150, 90); c.fillRect(961, 788, 150, 90) },
        holes(c, g) { c.beginPath(); c.arc(800, 1120, 100 + g, 0, T); c.fill(); poly(c, [[760 - g, 1150], [840 + g, 1150], [880 + g, 1390 + g], [720 - g, 1390 + g]]); c.fill() },
        over(c, k) { c.fillStyle = k[3]; c.beginPath(); c.arc(800, 1120, 100, 0, T); c.fill(); poly(c, [[760, 1150], [840, 1150], [880, 1390], [720, 1390]]); c.fill() } },
    person: { body(c) { c.beginPath(); c.arc(800, 740, 244, 0, T); c.fill(); c.beginPath(); c.moveTo(250, 1520); c.bezierCurveTo(250, 1130, 520, 1020, 800, 1020); c.bezierCurveTo(1080, 1020, 1350, 1130, 1350, 1520); c.closePath(); c.fill() },
        holes(c, g) { rr(c, 655 - g, 1240 - g, 290 + 2 * g, 220 + 2 * g, 34); c.fill(); c.lineWidth = 40 + 2 * g; c.beginPath(); c.arc(800, 1240, 86, Math.PI, 0); c.stroke(); c.fill() },
        over(c, k) { c.strokeStyle = c.fillStyle = k[3]; rr(c, 655, 1240, 290, 220, 34); c.fill(); c.lineWidth = 40; c.beginPath(); c.arc(800, 1242, 86, Math.PI, 0); c.stroke(); c.fillStyle = k[1]; c.beginPath(); c.arc(800, 1340, 30, 0, T); c.fill(); c.fillRect(788, 1345, 24, 62) } } }
const tag = (c, text, x, y, w, h, k) => { c.fillStyle = k[4]; rr(c, x, y, w, h, 28); c.fill(); c.fillStyle = k[1]; c.textAlign = 'center'; c.font = `800 86px ${F}`; c.fillText(text, x + w / 2, y + h / 2 + 31, w - 30); c.textAlign = 'left' }
function cellsOf(t, s) {
    const c = Object.assign(document.createElement('canvas'), { width: W, height: H }).getContext('2d', { willReadFrequently: true }); t.body(c); c.globalCompositeOperation = 'destination-out'; t.holes(c, 10, s)
    const { data } = c.getImageData(0, 0, W, H), step = [1, 6, 11, 16, 21]
    return Uint8Array.from({ length: GRID.cols * GRID.rows }, (_, i) => { const x = GRID.x + i % GRID.cols * GRID.cell, y = GRID.y + Math.floor(i / GRID.cols) * GRID.cell; return step.every(b => step.every(a => data[((y + b) * W + x + a) * 4 + 3] > 127)) ? 1 : 0 })
}
const planOf = (patches, size) => { const rows = rowsOf(patches, size), coded = howMany(rows) >> 2; return { rows, coded, size, room: coded < 71 ? 0 : blocksFor(coded).room - 6 } }
function marks(c, patches, sizes, bytes, k) {
    const p = sizes.map(s => planOf(patches, s)).find(p => p.room >= bytes.length); if (!p) throw new Error('no room for ' + bytes.length)
    const data = pack(bytes, p.coded), g = p.size < 12 ? .025 : .055; let i = 0
    for (const { n, at } of p.rows) for (let j = 0; j < n; j++, i++) { const v = i >> 2 < p.coded ? data[i >> 2] >> (6 - 2 * (i % 4)) & 3 : i & 3; if (v) { c.fillStyle = k[1 + v]; poly(c, [[g, g], [1 - g, g], [1 - g, 1 - g], [g, 1 - g]].map(([a, s]) => at(j + a, s))); c.fill() } }
    return p.size
}
/** The mark of Google Drive as it stands in our pages is given as a function. s: { thing, dress, what, title, from, when, facts, place, drive, open, length, stills } */
export function paint(canvas, bytes, s) {
    const k = DRESS[s.dress], t = THINGS[s.thing], c = canvas.getContext('2d', { willReadFrequently: true }); canvas.width = 1200; canvas.height = 1500; c.scale(.75, .75)
    const line = (text, x, y, wide, size, colour, weight = 400) => { do c.font = `${weight} ${size}px ${F}`; while (c.measureText(text).width > wide && --size > 20); c.fillStyle = colour; c.fillText(text, x, y); return c.measureText(text).width }
    c.fillStyle = k[0]; c.fillRect(0, 0, W, H); c.save(); c.globalAlpha = .16; c.fillStyle = '#fff'; c.beginPath(); c.arc(1360, 1130, 620, 0, T); c.fill(); c.globalAlpha = .2; c.fillStyle = '#000'; c.beginPath(); c.arc(140, 1560, 560, 0, T); c.fill(); c.restore()
    // the words: what it is, then what tells it from the next one
    line(s.title ?? s.what, 100, 158, 1400, 122, '#fff', 800)
    const under = [s.title && s.what, s.from && `from ${s.from}`].filter(Boolean).join(' '); if (under) line(under, 100, 234, 1400, 62, k[4], 700); if (s.when) line(s.when, 100, under ? 302 : 240, 1400, 50, '#fff', 500)
    // the band, on a dark plate
    const cells = cellsOf(t, s), area = writeArea(cells), patches = area && patchesOf(cells); if (!patches) throw new Error('shape')
    c.fillStyle = k[1]; rr(c, 168, 330, 1264, 112, 18); c.fill(); const band = marks(c, BAND.patches, BAND_SIZES, area, k)
    c.save(); c.shadowColor = '#0007'; c.shadowBlur = 40; c.shadowOffsetY = 16; c.fillStyle = c.strokeStyle = k[1]; t.body(c); c.restore()
    const size = marks(c, patches, SIZES, bytes, k); t.over(c, k, s)
    for (const [x, y] of CORNERS) for (const [r, f] of [[4.7, k[1]], [3.5, k[4]], [2.5, k[1]], [1.5, k[3]]]) { c.fillStyle = f; c.beginPath(); c.arc(x, y, r * 11, 0, T); c.fill() }
    // how much and where, then how to open it; the four colours of the marks, small
    c.fillStyle = k[4]; rr(c, 76, 1690, 1448, 236, 40); c.fill()
    ;[140, 306, 472, 638].forEach((x, i) => { c.fillStyle = k[1]; rr(c, x - 36, 1706, 72, 72, 12); c.fill(); c.fillStyle = k[1 + i]; rr(c, x - 32, 1710, 64, 64, 9); c.fill() })
    if (s.facts) { c.textAlign = 'right'; line(s.facts, 1484, 1762, 780, 60, k[1], 800); c.textAlign = 'left' }
    let x = 108; if (s.drive) { s.drive(c, 108, 1797, 52); x = 182 } line(s.place, x, 1840, 1376 + 108 - x, 46, k[1], 600); line(s.open, 108, 1900, 1376, 46, k[1], 800)
    c.setTransform(1, 0, 0, 1, 0, 0); drawLogo(c, 75, 1454, .62, '#fff', k[3] ); c.fillStyle = '#fff'; c.font = `500 25px ${F}`; c.textAlign = 'right'; c.fillText('send.sgit.ai', 1125, 1481); c.textAlign = 'left'
    return { size, band, room: planOf(patches, SIZES.at(-1)).room, cells: cells.reduce((a, b) => a + b, 0) }
}
