/* scenes.mjs: three ready birthday pictures, drawn by code: a garden, the sea, the stars. Each in three colours.
 * Source: drawn for #1388 by cl-2.send.design@dinis, an AI agent, 1 January 2027. No model for pictures, no photo and no picture of anybody else was used.
 * The upper third is calm, so a name fits there. Nothing is loaded and nothing is random: the same call gives the same picture. */
export const LOVES = ['garden', 'sea', 'stars'], TINTS = ['Rose', 'Green', 'Violet']
const SIDE = 1024, CAKE = [
    { base: '#e0657f', side: '#b9435f', cream: '#fff6ee', shade: '#f0d9cd', cloth: '#f7c9cf', line: '#e38a9b' },
    { base: '#4fa58c', side: '#2f7c67', cream: '#fdf8ea', shade: '#e2dcc4', cloth: '#c6e6d8', line: '#74b9a2' },
    { base: '#8a67c9', side: '#6645a3', cream: '#fbf4ff', shade: '#ddd0ee', cloth: '#dccff2', line: '#a68ad8' }]
const dice = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647
const fade = (x, a, b, c, d, stops) => { const g = x.createLinearGradient(a, b, c, d); stops.forEach(([at, colour]) => g.addColorStop(at, colour)); return g }
const glow = (x, a, b, r, colour) => { const g = x.createRadialGradient(a, b, 0, a, b, r); g.addColorStop(0, colour + 'cc'); g.addColorStop(0.35, colour + '55'); g.addColorStop(1, colour + '00'); x.fillStyle = g; x.fillRect(a - r, b - r, r * 2, r * 2) }
const oval = (x, a, b, rx, ry, fill, turn = 0) => { x.fillStyle = fill; x.beginPath(); x.ellipse(a, b, rx, ry, turn, 0, 7); x.fill() }
const shape = (x, fill, draw) => { x.fillStyle = fill; x.beginPath(); draw(x); x.closePath(); x.fill() }
const stroke = (x, colour, width, draw) => { x.strokeStyle = colour; x.lineWidth = width; x.lineCap = x.lineJoin = 'round'; x.beginPath(); draw(x); x.stroke() }
/** A hill from edge to edge. */
const hill = (x, fill, left, middle, right, bend = 0.5) => shape(x, fill, () => { x.moveTo(0, left); x.quadraticCurveTo(SIDE * bend, middle, SIDE, right); x.lineTo(SIDE, SIDE); x.lineTo(0, SIDE) })

function floor(x, cx, y, r, high, flat, c, drips) {                // one floor of the cake; y is its foot
    const up = y - high, e = r * flat
    shape(x, fade(x, cx - r, 0, cx + r, 0, [[0, c.side], [0.3, c.base], [0.62, c.base], [1, c.side]]), () => { x.moveTo(cx - r, up); x.lineTo(cx - r, y); x.ellipse(cx, y, r, e, 0, Math.PI, 0, true); x.lineTo(cx + r, up) })
    for (let i = 0; i <= 22; i++) { const a = Math.PI * i / 22, px = cx - Math.cos(a) * r, py = y + Math.sin(a) * e; oval(x, px, py - 5, r * 0.052, r * 0.047, i % 2 ? c.cream : c.shade) }          // pearls at the foot
    shape(x, c.cream, () => { x.moveTo(cx - r - 3, up); const n = drips.length; for (let i = 0; i < n; i++) { const at = k => { const a = Math.PI * k / n; return [cx - Math.cos(a) * (r + 3), up + Math.sin(a) * (e + 3)] }, [a, b] = at(i), [d, f] = at(i + 1), deep = drips[i] * high; x.bezierCurveTo(a, b + deep * 1.25, d, f + deep * 1.25, d, f + 5) } x.ellipse(cx, up, r + 3, e + 3, 0, 0, Math.PI, true) })
    oval(x, cx, up, r + 3, e + 3, c.cream); oval(x, cx, up + 2, r * 0.9, e * 0.84, c.shade + '88')
}
function cake(x, cx, foot, c, candles, night) {
    oval(x, cx, foot + 20, 268, 34, night ? '#0b0d2c88' : '#3a2a2030'); oval(x, cx, foot + 8, 252, 32, '#cfd6dc'); oval(x, cx, foot + 2, 252, 31, '#ffffff'); oval(x, cx, foot, 226, 25, '#e8edf0')
    floor(x, cx, foot - 4, 192, 122, 0.13, c, [0.42, 0.7, 0.4, 0.62, 0.36, 0.74, 0.44, 0.6, 0.4]); floor(x, cx, foot - 130, 132, 104, 0.13, c, [0.4, 0.66, 0.38, 0.7, 0.42, 0.6, 0.38]); floor(x, cx, foot - 238, 80, 82, 0.14, c, [0.44, 0.7, 0.4, 0.64, 0.42])
    const top = foot - 320, n = Math.max(1, Math.min(candles, 24)), rows = n > 9 ? 2 : 1, per = Math.ceil(n / rows)
    for (let i = 0; i < n; i++) { const row = rows === 1 ? 0 : i < per ? -1 : 1, k = row === 1 ? i - per : i, many = row === 1 ? n - per : per, a = cx + (many === 1 ? 0 : (k / (many - 1) - 0.5) * (rows === 1 ? 124 : 112)) + row * 28 / Math.max(1, per - 1), b = top + row * 9 + 3, high = 54
        x.fillStyle = fade(x, a - 5, 0, a + 5, 0, [[0, '#fff'], [0.5, '#fff'], [1, '#dcd6e0']]); x.beginPath(); x.roundRect(a - 4.5, b - high, 9, high, 3); x.fill(); for (let s = 0; s < 4; s++) stroke(x, c.base, 3.2, () => { x.moveTo(a - 4, b - 8 - s * 12); x.lineTo(a + 4, b - 14 - s * 12) })
        glow(x, a, b - high - 17, night ? 62 : 34, '#ffc55e'); stroke(x, '#5b4636', 2, () => { x.moveTo(a, b - high); x.lineTo(a, b - high - 6) })
        shape(x, '#ff9d2e', () => { x.moveTo(a, b - high - 32); x.bezierCurveTo(a + 10, b - high - 18, a + 9, b - high - 4, a, b - high - 4); x.bezierCurveTo(a - 9, b - high - 4, a - 10, b - high - 18, a, b - high - 32) }); oval(x, a, b - high - 11, 3.4, 6.4, '#fff3b8') }
}
const leaf = (x, a, b, long, wide, turn, fill) => { x.save(); x.translate(a, b); x.rotate(turn); shape(x, fill, () => { x.moveTo(0, 0); x.quadraticCurveTo(wide, -long * 0.5, 0, -long); x.quadraticCurveTo(-wide, -long * 0.5, 0, 0) }); x.restore() }
function daisy(x, a, b, r, petal, heart, turn = 0) { for (let i = 0; i < 9; i++) { const t = turn + i * Math.PI * 2 / 9; oval(x, a + Math.cos(t) * r * 0.62, b + Math.sin(t) * r * 0.62, r * 0.42, r * 0.2, petal, t) } oval(x, a, b, r * 0.3, r * 0.3, heart) }
function tulip(x, a, foot, high, size, colour, deep, lean) {
    const b = foot - high, tx = a + lean; stroke(x, '#4c8a4a', 6, () => { x.moveTo(a, foot); x.quadraticCurveTo(a, b + high * 0.4, tx, b) }); leaf(x, a, foot, high * 0.72, 26, -0.32, '#5b9c55'); leaf(x, a, foot, high * 0.6, 24, 0.36, '#467f47')
    shape(x, deep, () => { x.moveTo(tx - size * 0.5, b - size * 0.9); x.quadraticCurveTo(tx, b - size * 1.5, tx + size * 0.5, b - size * 0.9); x.lineTo(tx, b) }); for (const k of [-1, 1]) shape(x, colour, () => { x.moveTo(tx, b + 3); x.bezierCurveTo(tx + k * size * 0.85, b, tx + k * size * 0.75, b - size * 0.8, tx + k * size * 0.52, b - size * 1.18); x.quadraticCurveTo(tx + k * size * 0.1, b - size * 0.8, tx, b - size * 0.35) })
}
function table(x, y, c, night) {                                   // a table with a cloth, seen from the front
    x.fillStyle = fade(x, 0, y, 0, SIDE, night ? [[0, '#4b4f8c'], [1, '#2c2f63']] : [[0, '#ffffff'], [1, '#f3ece4']]); x.fillRect(0, y, SIDE, SIDE - y); x.fillStyle = night ? '#8d90c833' : c.cloth; for (let i = 0; i < 17; i++) x.fillRect(i * 64 - 16, y, 32, SIDE - y); for (let i = 0; i < 3; i++) x.fillRect(0, y + 22 + i * 58, SIDE, 29); x.fillStyle = night ? '#ffffff18' : '#ffffffaa'; x.fillRect(0, y, SIDE, 5)
}
function garden(x, c, candles) {
    x.fillStyle = fade(x, 0, 0, 0, 640, [[0, '#fff8ea'], [0.5, '#fdf0d6'], [1, '#f6e3bd']]); x.fillRect(0, 0, SIDE, SIDE); glow(x, 800, 430, 250, '#fff3c4'); oval(x, 800, 430, 46, 46, '#fffbe6')
    hill(x, '#cfe0b8', 520, 400, 500, 0.3); hill(x, '#b4d09c', 580, 470, 540, 0.72)
    for (const [a, b, r, f] of [[96, 486, 62, '#9dc088'], [150, 500, 50, '#8fb57c'], [900, 496, 56, '#96bb82'], [958, 486, 70, '#88af77'], [330, 500, 34, '#a6c792'], [372, 508, 28, '#9dc088']]) { stroke(x, '#8a6b4f', r * 0.16, () => { x.moveTo(a, b + r * 1.5); x.lineTo(a, b) }); oval(x, a, b, r, r * 1.06, f); oval(x, a - r * 0.25, b - r * 0.3, r * 0.5, r * 0.45, '#ffffff22') }
    hill(x, '#94bd7c', 640, 580, 620, 0.4); const r = dice(11); for (let i = 0; i < 90; i++) { const b = 655 + r() * 150, k = (b - 600) / 200; daisy(x, r() * SIDE, b, 5 + 7 * k, ['#ffffff', '#f7d774', c.line, '#f2a3a0'][i % 4], i % 4 === 1 ? '#c98a2b' : '#f3b93b', r() * 3) }
    table(x, 838, c)
    const a = [c.base, '#f2b03d', '#f08a72', '#ffffff'], d = [c.side, '#cf8a1d', '#cf6350', '#e5dfd2'];[[52, 250, 46, -14], [118, 190, 40, 8], [186, 128, 34, 12], [972, 244, 46, 14], [906, 184, 40, -8], [838, 124, 34, -12]].forEach(([at, high, size, lean], i) => tulip(x, at, 850, high, size, a[i % 4], d[i % 4], lean)); x.save(); x.beginPath(); x.rect(0, 838, SIDE, 186); x.clip(); table(x, 838, c); x.restore()
    for (const [p, q, s] of [[120, 930, 24], [196, 972, 17], [890, 946, 24], [824, 986, 16]]) daisy(x, p, q, s, '#ffffff', '#f3b93b', p); cake(x, 512, 920, c, candles)
}
function sea(x, c, candles) {
    x.fillStyle = fade(x, 0, 0, 0, 560, [[0, '#f1f9fc'], [0.5, '#dff1f7'], [1, '#fde9d2']]); x.fillRect(0, 0, SIDE, SIDE); glow(x, 250, 470, 260, '#ffe2a8'); oval(x, 250, 470, 48, 48, '#fff6dc')
    for (const [a, b, s] of [[690, 372, 1], [120, 356, 0.7]]) for (const [p, q, r] of [[0, 0, 30], [36, -14, 36], [76, -2, 28], [36, 10, 52]]) oval(x, a + p * s, b + q * s, r * s * 1.25, r * s * 0.5, '#ffffffcc')
    x.fillStyle = fade(x, 0, 540, 0, 760, [[0, '#8fcbdc'], [0.45, '#4fa3c4'], [1, '#63bcc9']]); x.fillRect(0, 540, SIDE, 230); const r = dice(5); for (let i = 0; i < 80; i++) { const b = 548 + Math.pow(r(), 1.4) * 190, w = 10 + (b - 540) * 0.3 * (0.5 + r()), a = r() * SIDE; x.fillStyle = Math.abs(a - 250) < 46 + (b - 540) * 0.3 ? '#fff3cfdd' : '#ffffff55'; x.beginPath(); x.roundRect(a - w / 2, b, w, 2.5 + (b - 540) / 90, 3); x.fill() }
    shape(x, '#8fae86', () => { x.moveTo(760, 556); x.quadraticCurveTo(820, 500, 900, 498); x.quadraticCurveTo(980, 494, SIDE, 480); x.lineTo(SIDE, 566); x.quadraticCurveTo(880, 572, 760, 556) }); shape(x, '#c9b48f', () => { x.moveTo(760, 556); x.quadraticCurveTo(880, 560, SIDE, 540); x.lineTo(SIDE, 572); x.quadraticCurveTo(880, 578, 760, 556) })
    shape(x, '#fdfaf5', () => { x.moveTo(886, 502); x.lineTo(897, 374); x.lineTo(931, 374); x.lineTo(942, 502) }); shape(x, c.base, () => { x.moveTo(889.5, 462); x.lineTo(892.5, 428); x.lineTo(935.5, 428); x.lineTo(938.5, 462) }); glow(x, 914, 360, 54, '#ffe08a'); x.fillStyle = '#44505e'; x.fillRect(890, 370, 48, 7); x.fillStyle = '#ffe9a6'; x.fillRect(901, 350, 26, 20); shape(x, c.side, () => { x.moveTo(894, 350); x.lineTo(914, 326); x.lineTo(934, 350) })
    shape(x, '#ffffff', () => { x.moveTo(166, 606); x.lineTo(166, 500); x.quadraticCurveTo(226, 560, 232, 606) }); shape(x, c.line, () => { x.moveTo(158, 606); x.lineTo(158, 522); x.quadraticCurveTo(122, 570, 112, 606) }); stroke(x, '#6b4a31', 4, () => { x.moveTo(162, 494); x.lineTo(162, 614) }); shape(x, '#8a5a3c', () => { x.moveTo(104, 614); x.lineTo(240, 614); x.quadraticCurveTo(222, 642, 200, 642); x.lineTo(134, 642); x.quadraticCurveTo(112, 636, 104, 614) })
    for (const [a, b, s] of [[420, 400, 15], [474, 424, 11], [600, 438, 9]]) stroke(x, '#5d7382', 3, () => { x.moveTo(a - s * 1.6, b - s * 0.4); x.quadraticCurveTo(a - s * 0.7, b - s, a, b); x.quadraticCurveTo(a + s * 0.7, b - s, a + s * 1.6, b - s * 0.4) })
    hill(x, '#ffffffcc', 738, 700, 752, 0.55); hill(x, '#f4dfb4', 752, 716, 768, 0.55); hill(x, '#ecd09a', 860, 810, 850, 0.5); for (let i = 0; i < 130; i++) oval(x, r() * SIDE, 790 + r() * 234, 2, 1.6, i % 2 ? '#d3b276' : '#fff3d6')
    shape(x, c.cloth, () => { x.moveTo(214, 866); x.lineTo(810, 866); x.lineTo(900, 1000); x.lineTo(124, 1000) }); for (let i = 0; i < 7; i++) shape(x, '#ffffffbb', () => { const p = i * 2 / 14 + 0.035, q = p + 0.07; x.moveTo(214 + 596 * p, 866); x.lineTo(214 + 596 * q, 866); x.lineTo(124 + 776 * q, 1000); x.lineTo(124 + 776 * p, 1000) })
    const star = (a, b, s, f) => { shape(x, f, () => { for (let i = 0; i < 10; i++) { const t = i * Math.PI / 5 - 1.2, k = i % 2 ? s * 0.42 : s; x.lineTo(a + Math.cos(t) * k, b + Math.sin(t) * k) } }); stroke(x, f, s * 0.3, () => { for (let i = 0; i <= 10; i++) { const t = i * Math.PI / 5 - 1.2, k = i % 2 ? s * 0.42 : s; x.lineTo(a + Math.cos(t) * k, b + Math.sin(t) * k) } }); for (let i = 0; i < 5; i++) { const t = i * Math.PI * 2 / 5 - 1.2; oval(x, a + Math.cos(t) * s * 0.5, b + Math.sin(t) * s * 0.5, s * 0.07, s * 0.07, '#ffffffaa') } }
    const shell = (a, b, s, turn) => { x.save(); x.translate(a, b); x.rotate(turn); shape(x, '#fbe3d6', () => { x.moveTo(0, s * 0.7); x.bezierCurveTo(-s * 1.3, 0, -s * 0.8, -s, 0, -s); x.bezierCurveTo(s * 0.8, -s, s * 1.3, 0, 0, s * 0.7) }); for (const k of [-0.6, -0.3, 0, 0.3, 0.6]) stroke(x, '#dfae97', 2.4, () => { x.moveTo(0, s * 0.6); x.quadraticCurveTo(k * s, 0, k * s * 1.1, -s * 0.78) }); x.restore() }
    star(96, 888, 32, '#f0906a'); shell(934, 880, 28, 0.3); shell(66, 966, 20, -0.5); star(966, 964, 20, '#f2b254'); cake(x, 512, 926, c, candles)
}
function stars(x, c, candles) {
    x.fillStyle = fade(x, 0, 0, 0, 780, [[0, '#14173f'], [0.4, '#1f2559'], [0.75, '#44428a'], [1, '#8a6aa8']]); x.fillRect(0, 0, SIDE, SIDE); const r = dice(23)
    x.save(); x.translate(512, 430); x.rotate(-0.32); for (let i = 0; i < 7; i++) { const g = x.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, '#b9b4f01a'); g.addColorStop(1, '#b9b4f000'); x.save(); x.translate(-540 + i * 180, (i % 2) * 24 - 12); x.scale(210, 74); x.fillStyle = g; x.fillRect(-1, -1, 2, 2); x.restore() } x.restore()
    for (let i = 0; i < 210; i++) { const a = r() * SIDE, b = Math.pow(r(), 0.8) * 640, name = b < 300 && a > 70 && a < 954, s = name ? 0.9 : 0.8 + r() * 2; oval(x, a, b, s, s, name ? '#ffffff55' : ['#ffffff', '#ffeec2', '#cfdcff'][i % 3]) }
    for (const [a, b, s] of [[190, 372, 13], [352, 330, 8], [690, 342, 10], [300, 470, 9], [748, 486, 11], [60, 520, 9], [958, 560, 9], [40, 120, 8], [984, 210, 8]]) { glow(x, a, b, s * 3, '#ffeec2'); shape(x, '#fff8de', () => { for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4, k = i % 2 ? s * 0.24 : s; x.lineTo(a + Math.cos(t) * k, b + Math.sin(t) * k) } }) }
    glow(x, 862, 396, 170, '#fff0c0'); oval(x, 862, 396, 56, 56, '#fff3cf'); for (const [a, b, s] of [[842, 380, 11], [880, 414, 14], [874, 374, 6], [846, 420, 7]]) oval(x, a, b, s, s, '#f0dca6'); stroke(x, fade(x, 120, 440, 260, 380, [[0, '#ffffff00'], [1, '#ffffffdd']]), 4, () => { x.moveTo(100, 470); x.lineTo(236, 412) })
    hill(x, '#3a3878', 600, 520, 620, 0.25); hill(x, '#2a2b62', 690, 560, 640, 0.75)
    const pine = (a, foot, s, f) => { for (let i = 0; i < 4; i++) shape(x, f, () => { const y = foot - i * s * 0.42, w = s * (0.62 - i * 0.12); x.moveTo(a - w, y); x.lineTo(a, y - s * 0.78); x.lineTo(a + w, y) }); x.fillStyle = f; x.fillRect(a - s * 0.07, foot - 2, s * 0.14, s * 0.3) }
    for (const [a, b, s] of [[250, 690, 46], [316, 684, 38], [700, 680, 40], [762, 684, 50]]) pine(a, b, s, '#23245a'); hill(x, '#1c1e4c', 760, 690, 750, 0.5); for (const [a, b, s] of [[40, 800, 118], [128, 812, 88], [196, 800, 62], [992, 806, 122], [900, 812, 90], [836, 802, 60]]) pine(a, b, s, '#151740')
    glow(x, 512, 540, 270, '#e58f86'); table(x, 838, c, true); glow(x, 512, 880, 420, '#ffb765')
    for (let i = 0; i < 16; i++) { const a = i < 8 ? 60 + r() * 220 : 744 + r() * 220, b = 560 + r() * 250; glow(x, a, b, 15, '#ffe88a'); oval(x, a, b, 2.6, 2.6, '#fffbd0') }
    cake(x, 512, 920, c, candles, true)
}
/** Draws one picture. loves: one of LOVES. tint: 0, 1 or 2, as in TINTS. side: its width and its height in dots. Gives a canvas. */
export function scene(loves = 'garden', tint = 0, { side = SIDE, candles = 5 } = {}) {
    const c = Object.assign(document.createElement('canvas'), { width: side, height: side }), x = c.getContext('2d', { willReadFrequently: true }); x.scale(side / SIDE, side / SIDE); ({ garden, sea, stars })[loves](x, CAKE[tint], candles); x.resetTransform(); return c
}
