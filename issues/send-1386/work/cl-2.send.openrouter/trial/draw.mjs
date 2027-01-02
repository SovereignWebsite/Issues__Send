/* draw.mjs: a chart from the rows. First a list of shapes, then the same list on the page (SVG, with text only as text) and in the picture (PNG). The length of each bar is reckoned here, and not painted by a model. */
export const LIGHT = { back: '#ffffff', ink: '#191919', low: '#5c5c5c', line: '#dcdfe4', series: ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#008a17', '#6a4ce2', '#ec4647'] }
export const DARK = { back: '#191919', ink: '#efefef', low: '#a8a8a8', line: '#3a3d44', series: ['#338ced', '#e76624', '#00a888', '#d28e05', '#e24d8b', '#0aac23', '#9887ef', '#eb6263'] }
const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif', pen = typeof document === 'undefined' ? null : document.createElement('canvas').getContext('2d')
const long = (text, size, weight = 400) => { pen.font = `${weight} ${size}px ${FONT}`; return pen.measureText(text).width }
const short = (text, room, size) => { if (long(text, size) <= room) return text; const c = [...text]; let lo = 0, hi = c.length; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (long(c.slice(0, m).join('') + '…', size) <= room) lo = m; else hi = m - 1 } return c.slice(0, lo).join('').trimEnd() + '…' }
const folded = (text, room, size, weight, most) => { const out = ['']; for (const w of text.split(' ')) { const t = out.at(-1) ? `${out.at(-1)} ${w}` : w; if (long(t, size, weight) <= room || !out.at(-1)) out[out.length - 1] = t; else if (out.length < most) out.push(w); else { out[out.length - 1] = short(t, room, size); break } } return out.map(l => short(l, room, size)) }
/** Clean numbers for the axis, with nought always on it: a bar that does not begin at nought tells a lie. */
export function ticks(low, high, about = 5) {
    low = Math.min(0, low); high = Math.max(0, high); if (low === high) high = 1; const raw = (high - low) / about, ten = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 2.5, 5, 10].find(n => n * ten >= raw * 0.999) * ten, out = []
    for (let i = Math.floor(low / step + 1e-9); i <= Math.ceil(high / step - 1e-9); i++) out.push(Number((i * step).toPrecision(12))); return out
}
/** How many digits stand after the sign: two at most, and the same for each number of a chart. */
export const digits = data => data.series.some(s => s.values.some(v => v !== null && !Number.isInteger(v))) ? data.series.every(s => s.values.every(v => v === null || Number.isInteger(Number((v * 10).toPrecision(12))))) && !data.series.some(s => s.values.some(v => Math.abs(v) >= 100)) ? 1 : 2 : 0
export const numbers = (lang, short, after) => { const f = new Intl.NumberFormat(lang === 'pt' ? 'pt-PT' : 'en-GB', short ? { notation: 'compact', maximumFractionDigits: 1 } : { minimumFractionDigits: after ?? 0, maximumFractionDigits: after ?? 2, useGrouping: 'always' }); return n => f.format(n) }

/** { w, h, shapes, spots }. spots: where each name of the axis stands, for the pointer and the arrow keys. */
export function plan(data, { width, title, names, look = LIGHT, lang = 'en', up = '' }) {
    const w = width, shapes = [], spots = [], pad = 16, text = (t, x, y, o = {}) => shapes.push({ text: t, x, y, size: 13, weight: 400, at: 'start', fill: look.low, ...o }), path = (d, o) => shapes.push({ d, ...o }), R = n => Math.round(n * 100) / 100
    const all = data.series.flatMap(s => s.values).filter(v => v !== null), n = data.names.length, many = data.series.length, say = numbers(lang, false, digits(data)); let low = 0, high = 0; for (const v of all) { if (v < low) low = v; if (v > high) high = v }
    let y = pad; for (const l of folded(title, w - pad * 2, 18, 650, 3)) { y += 20; text(l, pad, y, { size: 18, weight: 650, fill: look.ink }); y += 4 }
    if (many > 1) { let x = pad; y += 22; names.forEach((name, i) => { const t = short(name, w - pad * 2 - 18, 13), room = long(t, 13) + 34; if (x > pad && x + room - 16 > w - pad) { x = pad; y += 22 } path(data.kind === 'line' ? `M${x} ${y - 5}h12` : `M${x} ${y - 11}h12v12h-12z`, data.kind === 'line' ? { stroke: look.series[data.series[i].slot], width: 3 } : { fill: look.series[data.series[i].slot] }); text(t, x + 18, y); x += room }) }
    if (up) { y += 24; text(short(up, w - pad * 2, 12), pad, y, { size: 12 }) } y += 16
    const big = Math.max(-low, high) >= 10000, axis = numbers(lang, big)
    const labels = data.names.map(t => long(t, 12)), widest = labels.reduce((a, b) => Math.max(a, b), 0), marks = ticks(low, high), left = pad + marks.reduce((a, t) => Math.max(a, long(axis(t), 12)), 0) + 8, band = (w - left - pad) / n
    const bar = (x, y, bw, bh, r, end) => { r = Math.min(r, bw / 2, bh / 2, end === 'left' || end === 'right' ? bw : bh); const [a, b, c, d] = [x, y, x + bw, y + bh].map(R); r = R(r)
        return { up: `M${a} ${d}V${R(b + r)}Q${a} ${b} ${R(a + r)} ${b}H${R(c - r)}Q${c} ${b} ${c} ${R(b + r)}V${d}z`, down: `M${a} ${b}V${R(d - r)}Q${a} ${d} ${R(a + r)} ${d}H${R(c - r)}Q${c} ${d} ${c} ${R(d - r)}V${b}z`, right: `M${a} ${b}H${R(c - r)}Q${c} ${b} ${c} ${R(b + r)}V${R(d - r)}Q${c} ${d} ${R(c - r)} ${d}H${a}z`, left: `M${c} ${b}H${R(a + r)}Q${a} ${b} ${a} ${R(b + r)}V${R(d - r)}Q${a} ${d} ${R(a + r)} ${d}H${c}z` }[end] }

    if (data.kind === 'bars' && band < Math.max(widest + 10, many * 10 + 12)) { // lying bars: the names have room, also on a phone
        const room = Math.min(widest, w * 0.36), x0 = pad + room + 10, thick = many > 1 ? 12 : 20, row = many * (thick + 2) + 12, tail = many > 1 ? 24 : all.reduce((a, v) => Math.max(a, long(say(v), 12)), 0) + 10, few = ticks(low, high, Math.max(2, Math.floor((w - x0) / 110))), [a, b] = [few[0], few.at(-1)], from = x0 + (low < 0 ? tail : 0), to = w - pad - tail, X = v => from + (v - a) / (b - a) * (to - from), h = y + n * row
        for (const t of few) { path(`M${R(X(t))} ${y}V${h}`, { stroke: t === 0 ? look.low : look.line, width: 1 }); text(axis(t), R(X(t)), h + 18, { size: 12, at: 'middle' }) }
        data.names.forEach((name, g) => { const top = y + g * row + 6; text(short(name, room, 12), x0 - 10, top + (row - 12) / 2 + 4, { size: 12, at: 'end', fill: look.ink }); spots.push({ x: 0, y: top - 6, w, h: row })
            data.series.forEach((s, i) => { const v = s.values[g]; if (v === null) return; const x = Math.min(X(0), X(v)), long = Math.abs(X(v) - X(0)); if (long) path(bar(x, top + i * (thick + 2), long, thick, 4, v < 0 ? 'left' : 'right'), { fill: look.series[s.slot], bar: v }); if (many === 1) text(say(v), v < 0 ? x - 6 : x + long + 6, top + thick / 2 + 4, { size: 12, at: v < 0 ? 'end' : 'start', fill: look.ink }) }) })
        return { w, h: h + 32, shapes, spots, lying: true }
    }
    const tall = Math.min(340, Math.max(220, w * 0.5)), [a, b] = [marks[0], marks.at(-1)], top = y + 8, foot = top + tall, Y = v => foot - (v - a) / (b - a) * tall, span = data.times ? data.times.reduce((m, t) => [Math.min(m[0], t), Math.max(m[1], t)], [Infinity, -Infinity]) : null
    const X = g => data.kind === 'line' ? n === 1 ? left + (w - left - pad) / 2 : left + 10 + (span ? (data.times[g] - span[0]) / (span[1] - span[0]) : g / (n - 1)) * (w - left - pad - 40) : left + band * (g + 0.5)
    for (const t of marks) { path(`M${left} ${R(Y(t))}H${w - pad}`, { stroke: t === 0 ? look.low : look.line, width: 1 }); text(axis(t), left - 8, R(Y(t)) + 4, { size: 12, at: 'end' }) }
    let last = -Infinity; data.names.forEach((name, g) => { const t = short(name, data.kind === 'line' ? 120 : band - 6, 12), half = long(t, 12) / 2, x = Math.min(Math.max(X(g), half + 2), w - half - 2); if (x - half > last + 10) { text(t, R(x), foot + 20, { size: 12, at: 'middle' }); last = x + half } })
    if (data.kind === 'bars') {
        const thick = Math.min(24, (band - 10) / many - 2), whole = many * (thick + 2) - 2, fits = many === 1 && all.every(v => long(say(v), 12) < band - 4)
        data.names.forEach((_, g) => { spots.push({ x: left + band * g, y: top, w: band, h: tall }); data.series.forEach((s, i) => { const v = s.values[g]; if (v === null) return; const y = Math.min(Y(0), Y(v)), h = Math.abs(Y(v) - Y(0)); if (h) path(bar(X(g) - whole / 2 + i * (thick + 2), y, thick, h, 4, v < 0 ? 'down' : 'up'), { fill: look.series[s.slot], bar: v }); if (fits) text(say(v), R(X(g)), v < 0 ? y + h + 14 : y - 6, { size: 12, at: 'middle', fill: look.ink }) }) })
    } else {
        const dot = (x, y) => `M${R(x - 4)} ${R(y)}a4 4 0 1 0 8 0a4 4 0 1 0 -8 0z`
        data.series.forEach(s => { let d = '', on = false; const alone = []; s.values.forEach((v, g) => { if (v === null) { on = false; return } d += `${on ? 'L' : 'M'}${R(X(g))} ${R(Y(v))}`; if (!on && (s.values[g + 1] ?? null) === null) alone.push(g); on = true }); path(d, { stroke: look.series[s.slot], width: 2 }); s.values.forEach((v, g) => { if (v !== null && (n <= 24 || alone.includes(g))) path(dot(X(g), Y(v)), { fill: look.series[s.slot], stroke: look.back, width: 2, bar: v }) }) })
        const g = data.series[0]?.values.findLastIndex(v => v !== null) ?? -1; if (many === 1 && g >= 0) text(say(data.series[0].values[g]), R(X(g)) + 4, R(Y(data.series[0].values[g])) - 10, { size: 12, at: 'middle', fill: look.ink, weight: 600 })
        data.names.forEach((_, i) => { const x = X(i), l = i ? (x + X(i - 1)) / 2 : left, r = i < n - 1 ? (x + X(i + 1)) / 2 : w; spots.push({ x: l, y: top, w: r - l, h: tall, line: x }) })
    }
    return { w, h: foot + 36, shapes, spots }
}

const NS = 'http://www.w3.org/2000/svg', node = (tag, given) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(given)) e.setAttribute(k, v); return e }
/** On the page. Each word goes in as text. */
export function svg({ w, h, shapes }) {
    const e = node('svg', { viewBox: `0 0 ${w} ${h}`, width: w, height: h, 'aria-hidden': 'true' })
    for (const s of shapes) { if (s.d !== undefined) { const p = node('path', { d: s.d, fill: s.fill ?? 'none', stroke: s.stroke ?? 'none', 'stroke-width': s.width ?? 0, 'stroke-linejoin': 'round', 'stroke-linecap': s.fill ? 'butt' : 'round' }); if (s.bar !== undefined) p.setAttribute('data-value', s.bar); e.append(p) } else { const t = node('text', { x: s.x, y: s.y, 'font-size': s.size, 'font-weight': s.weight, 'text-anchor': s.at, fill: s.fill, 'font-family': FONT }); t.textContent = s.text; e.append(t) } }
    return e
}
/** As a picture, twice as sharp. */
export async function png({ w, h, shapes }, look = LIGHT, times = 2) {
    const c = document.createElement('canvas'); c.width = w * times; c.height = h * times; const x = c.getContext('2d'); x.scale(times, times); x.fillStyle = look.back; x.fillRect(0, 0, w, h); x.lineJoin = x.lineCap = 'round'
    for (const s of shapes) { if (s.d !== undefined) { const p = new Path2D(s.d); if (s.fill) { x.fillStyle = s.fill; x.fill(p) } if (s.stroke) { x.strokeStyle = s.stroke; x.lineWidth = s.width; x.stroke(p) } } else { x.font = `${s.weight} ${s.size}px ${FONT}`; x.textAlign = s.at === 'middle' ? 'center' : s.at; x.fillStyle = s.fill; x.fillText(s.text, s.x, s.y) } }
    return new Promise((done, no) => c.toBlob(b => b ? done(b) : no(new Error('no picture')), 'image/png'))
}
