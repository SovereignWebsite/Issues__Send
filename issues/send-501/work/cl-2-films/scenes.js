// Four scenes that explain Send, each drawn from the time alone: scene(name, t, tall) gives an SVG. t goes from 0 to 8 seconds, and the end is the beginning.
// By cl-2.send.conductor@dinis (Claude), issue 372. Shapes and words are code. The two cards are real: made on send.sgit.ai on 24 December 2026, with the made-up secret and the
// words that the scenes show. The one of the agents is locked for our test agent Crumb. The marks in the log are the first 112 of that card.
import { HIDDEN } from './hidden.js'
const NIGHT = '#0D2A40', DEEP = '#0A2032', TEAL = '#2A6F75', MINT = '#5CD6C4', GOLD = '#F6A623', CREAM = '#F6F1E8', CORAL = '#EF6F5E', INK = '#0A1F33', SECRET = 'tulip-ladder-42'
export const LONG = 8
let bare = false          // films.js writes the words of a film in the place of the title
export const noTitle = () => { bare = true }
const clamp = v => Math.min(1, Math.max(0, v)), ease = v => { v = clamp(v); return v * v * (3 - 2 * v) }, part = (t, a, b) => ease((t - a) / (b - a)), mix = (a, b, v) => a + (b - a) * v, f = v => +v.toFixed(2)
const at = (x, y, inside, { s = 1, sx = s, sy = s, r = 0, o = 1 } = {}) => o <= .003 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(r)}) scale(${f(sx)} ${f(sy)})" opacity="${f(o)}">${inside}</g>`
const rect = (x, y, w, h, r, c, more = '') => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${r}" fill="${c}" ${more}/>`, dot = (x, y, r, c) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${c}"/>`
const text = (x, y, s, size, c, { a = 'middle', w = 700, o = 1 } = {}) => `<text x="${f(x)}" y="${f(y)}" font-size="${size}" font-weight="${w}" fill="${c}" text-anchor="${a}" opacity="${f(o)}">${s.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`
/** A card and a note are two sides of one thing: turned = 0 shows the note, 1 the card. */
const thing = (turned, card, k = 1) => { const c = Math.cos(Math.PI * turned), side = Math.max(.04, Math.abs(c)); return `<g transform="scale(${f(side * k)} ${f(k)})">${c > 0 ? note() : picture(card)}</g>` }
const picture = card => `${rect(-90, -108, 188, 234, 16, '#04121f', 'opacity=".35"')}<image href="card-${card}.webp" x="-96" y="-120" width="192" height="240" clip-path="url(#card)"/>`
const note = () => `${rect(-128, -52, 264, 124, 16, '#04121f', 'opacity=".35"')}${rect(-134, -62, 268, 124, 16, CREAM)}${text(0, -20, 'the password', 22, '#5a6675', { w: 500 })}${text(0, 24, SECRET, 31, INK)}`
const person = (skin, hair, shirt, long) => `${long ? `<path d="M-62 -34C-66 -112 66 -112 62 -34C70 20 62 46 44 52H-44C-62 46 -70 20 -62 -34Z" fill="${hair}"/>` : ''}<path d="M-118 172C-118 84 -62 56 0 56S118 84 118 172Z" fill="${shirt}"/>${rect(-22, 22, 44, 56, 20, skin)}<path d="M-22 52Q0 70 22 52V44H-22Z" fill="#000" opacity=".12"/>${dot(0, -14, 52, skin)}${long ? `<path d="M-54 -14C-58 -76 -22 -84 4 -80C40 -80 58 -52 54 -10C40 -24 30 -40 24 -52C4 -34 -30 -26 -54 -14Z" fill="${hair}"/>` : `<path d="M-54 -20C-60 -84 60 -84 54 -20C46 -40 34 -46 20 -46H-20C-34 -46 -46 -40 -54 -20Z" fill="${hair}"/>`}${dot(-18, -8, 5.5, INK)}${dot(18, -8, 5.5, INK)}`
const smile = v => `<path d="M-15 13Q0 ${f(13 + 13 * v)} 15 13" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`
const robot = (c, blink, glad) => `<path d="M0 -92V-118" stroke="${c}" stroke-width="10"/>${dot(0, -124, 12, c)}${rect(-84, -92, 168, 122, 36, c)}${rect(-62, -66, 124, 66, 26, DEEP)}${[-28, 28].map(x => glad > .5 ? `<path d="M${x - 13} -28Q${x} -48 ${x + 13} -28" fill="none" stroke="${CREAM}" stroke-width="8" stroke-linecap="round"/>` : rect(x - 11, -33 - 11 * blink, 22, 22 * blink + 1, 11, CREAM)).join('')}${rect(-62, 42, 124, 96, 28, c)}${dot(0, 88, 17, DEEP)}${dot(0, 88, 9, CREAM)}`
const curve = (p, v) => { const [a, b, c, d] = p, u = 1 - v; return [0, 1].map(i => u ** 3 * a[i] + 3 * u * u * v * b[i] + 3 * u * v * v * c[i] + v ** 3 * d[i]) }
const road = (p, c, dash) => `<path d="M${p[0]}C${p[1]} ${p[2]} ${p[3]}" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${dash}" opacity=".55"/>`
const label = (x, y, s, c) => { const w = s.length * 15.5 + 52; return `${rect(x - w / 2, y - 31, w, 58, 29, c)}${text(x, y + 9, s, 29, INK)}` }
const ground = (w, h) => { let s = '', seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 46; i++) s += `<circle cx="${f(rnd() * w)}" cy="${f(rnd() * h * .62)}" r="${f(1.2 + rnd() ** 3 * 3.6)}" fill="${CREAM}" opacity="${f(.18 + .4 * rnd())}"/>`
  const hill = (y, a, c, p) => { let d = `M0 ${h}`; for (let i = 0; i <= 40; i++) d += `L${f(w * i / 40)} ${f(y + a * Math.sin(i / 40 * 6.4 + p) + a * .4 * Math.sin(i / 40 * 15 + p * 2))}`; return `<path d="${d}L${w} ${h}Z" fill="${c}"/>` }
  return `<rect width="${w}" height="${h}" fill="url(#sky)"/>${s}${hill(h * .82, h * .024, '#1C5560', 1)}${hill(h * .9, h * .018, '#123F50', 3)}` }

function words(t, tall) {
  const [w, h] = tall ? [1080, 1920] : [1920, 1080], A = tall ? [540, 480] : [290, 590], B = tall ? [540, 1590] : [1630, 590], P = tall ? 1.32 : 1.55
  const chat = tall ? [[300, 640], [110, 800], [110, 1300], [300, 1480]] : [[440, 440], [720, 325], [1200, 325], [1480, 440]], call = tall ? [[780, 640], [970, 800], [970, 1300], [780, 1480]] : [[440, 810], [720, 1030], [1200, 1030], [1480, 810]]
  const show = 1 - part(t, 7.35, 7.95), lock = part(t, .7, 1.4), go = part(t, 1.5, 3.3), open = part(t, 5.5, 6.2) * (t < 7.96 ? 1 : 0), list = ['maple', 'river', 'candle', 'orbit', 'velvet', 'stone']
  const start = tall ? [540, 830] : [660, 600], end = tall ? [540, 1270] : [1262, 600], pick = go <= 0 ? start : go >= 1 ? end : null
  let p; if (pick) p = pick; else { const q = curve(chat, go), e = Math.min(go, 1 - go) * 6, from = go < .5 ? start : end; p = e < 1 ? [mix(from[0], q[0], ease(e)), mix(from[1], q[1], ease(e))] : q }
  const puzzled = part(t, 3.4, 3.7) * (1 - part(t, 4.9, 5.4)), fresh = part(t, 7.55, 8), size = tall ? 1.4 : 1.5
  let s = ground(w, h)
  if (!bare) s += tall ? text(540, 150, 'The picture in the chat.', 72, CREAM) + text(540, 236, 'The words on a call.', 72, MINT) : text(960, 112, 'The picture in the chat.  The words on a call.', 66, CREAM)
  s += road(chat, MINT, '2 18') + road(call, GOLD, '2 18') + (tall ? label(300, 1060, 'chat', MINT) + label(780, 1060, 'call', GOLD) : label(960, 432, 'in the chat', MINT) + label(960, 896, 'on a call', GOLD))
  s += at(...A, person('#E8B48F', '#3A2A33', CORAL, true) + smile(.7), { s: P }) + at(...B, person('#B97F5B', '#1E1A22', TEAL, false) + smile(open > .5 ? 1 : .15) + `<g opacity="${f(puzzled)}">${text(tall ? 104 : 88, tall ? -22 : -60, '?', 74, GOLD)}</g>`, { s: P })
  s += tall ? '' : text(290, 912, 'You', 42, CREAM) + text(1630, 912, 'Your friend', 42, CREAM)
  // the words: one after the other along the call
  list.forEach((word, i) => { const v = part(t, 3.7 + i * .2, 5 + i * .2); if (v > 0 && v < 1) { const [x, y] = curve(call, v), wide = word.length * 20 + 52; s += at(x, y, rect(-wide / 2, -32, wide, 62, 31, GOLD) + text(0, 12, word, 35, INK), { o: Math.min(1, v * 9, (1 - v) * 9) }) } })
  const jump = 1 + .07 * Math.sin(Math.PI * part(t, 3.2, 3.6)) + .1 * Math.sin(Math.PI * part(t, 6.1, 6.6))
  s += at(...p, thing(open > 0 ? 1 - open : lock, 'words', size * jump), { o: show, r: 4 * Math.sin(Math.PI * go) })
  if (fresh > 0) s += at(...start, thing(0, 'words', size), { o: fresh })
  return [w, h, s]
}

function agents(t, tall) {
  const [w, h] = tall ? [1080, 1920] : [1920, 1080], A = tall ? [540, 490] : [260, 580], B = tall ? [540, 1690] : [1660, 580], L = tall ? { x: 90, y: 940, w: 900, h: 400 } : { x: 730, y: 320, w: 460, h: 520 }, Z = tall ? 1.3 : 1.6
  const start = tall ? [540, 790] : [562, 600], mid = [L.x + L.w / 2, L.y + L.h * (tall ? .62 : .58)], end = tall ? [540, 1440] : [1358, 600]
  const lock = part(t, .7, 1.4), into = part(t, 1.5, 2.5), out = part(t, 3.7, 4.7), open = part(t, 4.9, 5.6), show = 1 - part(t, 7.35, 7.95), fresh = part(t, 7.55, 8), size = tall ? 1.15 : 1.08
  const x = into < 1 ? mix(start[0], mid[0], into) : mix(mid[0], end[0], out), y = into < 1 ? mix(start[1], mid[1], into) : mix(mid[1], end[1], out), k = size * (1 + (tall ? -.12 : .24) * (into - out))
  let s = ground(w, h)
  if (!bare) s += tall ? text(540, 150, 'Two agents, one secret.', 72, CREAM) + text(540, 236, 'The log holds only marks.', 72, MINT) : text(960, 112, 'Two agents, one secret.  The log holds only marks.', 66, CREAM)
  const road = tall ? `M540 690V930M540 1350V1540` : `M410 600H720M1200 600H1510`; s += `<path d="${road}" fill="none" stroke="${MINT}" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 18" opacity=".55"/>`
  // the log between them
  s += rect(L.x + 8, L.y + 12, L.w, L.h, 24, '#04121f', 'opacity=".4"') + rect(L.x, L.y, L.w, L.h, 24, '#071826') + `<path d="M${L.x} ${L.y + 64}V${L.y + 24}a24 24 0 0 1 24 -24H${L.x + L.w - 24}a24 24 0 0 1 24 24V${L.y + 64}Z" fill="#16405a"/>` + text(L.x + 28, L.y + 43, 'the log', 28, CREAM, { a: 'start' }) + [0, 1, 2].map(i => dot(L.x + L.w - 34 - 30 * i, L.y + 32, 8, [CORAL, GOLD, MINT][i])).join('')
  s += text(L.x + 30, L.y + 112, 'one: here is what you need', tall ? 31 : 29, '#9fc6cf', { a: 'start', w: 500, o: part(t, 1.7, 2) * show })
  // what stays in the log: a row of marks, the first of the same card
  const marks = '0101311330210302023102002311033021012313023002212201003011030203320121320112223322022323332113201302202132303300', long = marks.length / 4, left = part(t, 3.7, 4.2) * show, step = (L.w - 60) / long
  s += `<g opacity="${f(left)}">` + [...marks].map((m, i) => rect(L.x + 30 + (i % long) * step, L.y + 146 + Math.floor(i / long) * step, step - 2, step - 2, 2, ['#2c1d4d', '#8a63c9', '#ffb35c', '#fff1d3'][m])).join('') + '</g>'
  s += text(L.x + 30, L.y + (tall ? 316 : 268), 'two: opened', tall ? 31 : 29, '#9fc6cf', { a: 'start', w: 500, o: part(t, 5.6, 5.9) * show })
  const blink = v => { const q = (v % 3.1); return q < .16 ? Math.abs(q / .08 - 1) : 1 }
  s += at(...A, robot(GOLD, blink(t + .4), 0), { s: Z }) + at(B[0], B[1] - 10 * Math.sin(Math.PI * part(t, 5.6, 6.2)), robot(MINT, blink(t + 1.9), open * show), { s: Z })
  s += tall ? '' : text(260, 912, 'Agent one', 42, CREAM) + text(1660, 912, 'Agent two', 42, CREAM)
  s += at(x, y, thing(open > 0 ? 1 - open : lock, 'agents', k * (1 + .1 * Math.sin(Math.PI * part(t, 5.5, 6)))), { o: show })
  if (fresh > 0) s += at(...start, thing(0, 'agents', size), { o: fresh })
  return [w, h, s]
}
/** Idea 3. The marks of three real cards (hidden.js) leave the password and come together, one drawing after the other. */
const PAPER = { planet: '#11152f', butterfly: '#ffeecc', lake: '#112244' }, hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), blend = (a, b, v) => { const p = hex(a), q = hex(b); return `rgb(${p.map((x, i) => Math.round(mix(x, q[i], v)))})` }
const rnd = i => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v) }, MANY = Math.max(...Object.values(HIDDEN).map(d => d.marks.length))
const FLIGHTS = [[null, 'planet', .4, 2], ['planet', 'butterfly', 2.85, 3.95], ['butterfly', 'lake', 4.7, 5.8], ['lake', null, 6.55, 7.75]]
function hidden(t, tall, still) {
  const [w, h] = tall ? [1080, 1920] : [1920, 1080], N = tall ? [540, 440, 2.5] : [470, 610, 2.4], C = tall ? [540, 1220, 4.6] : [1370, 612, 3.55]
  const now = FLIGHTS.find(([, , a, b]) => t >= a && t < b), last = FLIGHTS.filter(([, , , b]) => t >= b).at(-1), rest = now ? null : last?.[1] ?? null
  let s = ground(w, h)
  if (!bare) s += tall ? text(540, 150, 'A password inside a picture.', 68, CREAM) + text(540, 236, 'The drawing is the message.', 68, MINT) : text(960, 112, 'A password inside a picture.  The drawing is the message.', 62, CREAM)
  const home = Math.sin(Math.PI * part(t, .3, .9)) + Math.sin(Math.PI * part(t, 7.2, 7.9)); s += at(N[0], N[1], note(), { s: N[2] * (1 + .035 * home) })
  const v = now ? (t - now[2]) / (now[3] - now[2]) : 0, sheet = (c, o) => rect(-96, -120, 192, 240, 14, c, `opacity="${f(o)}"`), card = (name, o) => o <= .003 ? '' : `<image href="card-${name}.webp" x="-96" y="-120" width="192" height="240" clip-path="url(#card)" opacity="${f(o)}"/>`
  let inside = rect(-90, -108, 188, 234, 16, '#04121f', 'opacity=".35"')
  if (now) { const [a, b] = now, pa = PAPER[a] ?? '#12344a', pb = PAPER[b] ?? '#12344a'; inside += sheet(blend(pa, pb, ease((v - .25) / .5)), 1) + (a ? card(a, 1 - ease(v / .22)) : '') + (b ? card(b, still ? 1 : ease((v - .72) / .28)) : '') } else inside += rest ? card(rest, 1) : sheet('#12344a', 1)
  s += at(C[0], C[1], inside, { s: C[2] })
  if (now) { const [a, b] = now, side = (name, i) => { if (!name) return [N[0] + (rnd(i) - .5) * 236 * N[2], N[1] + (8 + (rnd(i + 900) - .5) * 22) * N[2], INK, 4]; const d = HIDDEN[name], [x, y, c] = d.marks[i % d.marks.length]; return [C[0] + (x - 96) * C[2], C[1] + (y - 120) * C[2], d.colours[c], d.size * C[2] * .82] }
    for (let i = 0; i < MANY; i++) { const u = clamp((v - .3 * rnd(i + 333)) / .62), e = still ? .3 + .62 * rnd(i + 333) : ease(u); if (still && i % 4) continue; if ((!a && u <= 0) || (!b && u >= 1) || v > .985) continue
      const p = side(a, i), q = side(b, i), far = Math.hypot(q[0] - p[0], q[1] - p[1]), away = Math.sin(Math.PI * e) * (rnd(i + 71) - .5) * (a && b ? 260 : 360) + Math.sin(Math.PI * e) * (a && b ? 0 : (tall ? 90 : -150)), nx = far ? -(q[1] - p[1]) / far : 0, ny = far ? (q[0] - p[0]) / far : 0, k = mix(p[3], q[3], e) * (1 + .5 * Math.sin(Math.PI * e))
      s += `<rect x="${f(-k / 2)}" y="${f(-k / 2)}" width="${f(k)}" height="${f(k)}" rx="${f(k * .16)}" fill="${blend(p[2], q[2], ease(e * 1.6))}" transform="translate(${f(mix(p[0], q[0], e) + nx * away)} ${f(mix(p[1], q[1], e) + ny * away)}) rotate(${f(Math.sin(Math.PI * e) * 200 * (rnd(i + 5) - .5))})"/>` } }
  return [w, h, s]
}
/** Idea 5. A public key goes to a friend, the password comes back encrypted with it, and one key opens it. */
const key = `<g fill="none" stroke="${INK}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"><circle cx="-46" cy="0" r="27"/><path d="M-19 0H70M44 0V24M66 0V28"/></g><g fill="none" stroke="${GOLD}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"><circle cx="-46" cy="0" r="27"/><path d="M-19 0H70M44 0V24M66 0V28"/></g>`
const sides = (turned, a, b, k) => { const c = Math.cos(Math.PI * turned), side = Math.max(.04, Math.abs(c)); return `<g transform="scale(${f(side * k)} ${f(k)})">${c > 0 ? a : b}</g>` }
function mine(t, tall, still) {
  const [w, h] = tall ? [1080, 1920] : [1920, 1080], A = tall ? [540, 480] : [290, 590], B = tall ? [540, 1590] : [1630, 590], P = tall ? 1.32 : 1.55, size = tall ? 1.4 : 1.5
  const there = tall ? [[300, 640], [110, 800], [110, 1300], [300, 1480]] : [[440, 440], [720, 325], [1200, 325], [1480, 440]], back = tall ? [[780, 640], [970, 800], [970, 1300], [780, 1480]] : [[440, 770], [720, 905], [1200, 905], [1480, 770]]
  const start = tall ? [540, 830] : [660, 600], end = tall ? [540, 1270] : [1262, 600], ride = (road, v, from, to) => { if (v <= 0) return from; if (v >= 1) return to; const q = curve(road, from === start ? v : 1 - v), e = Math.min(v, 1 - v) * 6, o = v < .5 ? from : to; return e < 1 ? [mix(o[0], q[0], ease(e)), mix(o[1], q[1], ease(e))] : q }
  const go = part(t, .5, 2), put = part(t, 2.1, 2.75), close = part(t, 2.65, 3.25), home = part(t, 3.45, 4.95), turn = part(t, 5, 5.5), open = part(t, 5.6, 6.2), show = 1 - part(t, 7.35, 7.85), fresh = part(t, 7.5, 8)
  let s = ground(w, h)
  if (!bare) s += tall ? text(540, 150, 'You give your public key.', 72, CREAM) + text(540, 236, 'Only you can open the answer.', 66, MINT) : text(960, 112, 'You give your public key.  Only you can open the answer.', 62, CREAM)
  s += road(there, MINT, '2 18') + road(back, GOLD, '2 18') + (tall ? label(300, 1060, 'public key', MINT) + label(780, 1060, 'encrypted', GOLD) : label(960, 432, 'your public key', MINT) + label(960, 800, 'encrypted', GOLD))
  s += at(...A, person('#B97F5B', '#1E1A22', CORAL, false) + smile(open > .5 && t < 7.7 ? 1 : .5), { s: P }) + at(...B, person('#E8B48F', '#3A2A33', TEAL, true) + smile(.6), { s: P }) + (tall ? '' : text(290, 912, 'You', 42, CREAM) + text(1630, 912, 'Your friend', 42, CREAM))
  if (still) { const on = (road, v, card, r) => at(...curve(road, v), picture(card), { s: size * .94, r }); return [w, h, s + on(there, tall ? .42 : .24, 'lock', -4) + on(back, tall ? .5 : .79, 'mine', 4) + at(tall ? 740 : 470, tall ? 590 : 700, key, { s: 1.5, r: -35 })] }
  const p = t < 3.4 ? ride(there, go, start, end) : ride(back, home, end, start), K = tall ? [790, 560] : [430, 742], used = turn * (1 - part(t, 6.1, 6.6))
  const thing5 = t < 5.55 ? sides(close, picture('lock'), picture('mine'), size) : sides(open, picture('mine'), note(), size)
  s += at(...p, thing5, { o: show, s: 1 + .08 * Math.sin(Math.PI * part(t, 3, 3.4)) + .08 * Math.sin(Math.PI * part(t, 6.1, 6.6)), r: 4 * Math.sin(Math.PI * (t < 3.4 ? go : home)) })
  if (put > 0 && close < .5) s += at(mix(tall ? 540 : 1500, end[0], put), mix(tall ? 1560 : 760, end[1] + 30, put), note(), { s: mix(.9, .62, put), o: Math.min(1, put * 6) })
  if (fresh > 0) s += at(...start, sides(0, picture('lock'), '', size), { o: fresh })
  s += at(mix(K[0], start[0] + 20, used), mix(K[1], start[1] + (tall ? 30 : 40), used), key, { s: 1.15 + .35 * used, r: -35 + 35 * used + 90 * part(t, 5.45, 5.75) * (1 - part(t, 6.1, 6.6)) })
  return [w, h, s]
}
/** A file goes into a picture, through a chat, and comes out on a phone. The box, the picture and the page that opens it are real, from tools/examples/steps.mjs of the site. */
function file(t, tall) {
  const [w, h] = tall ? [1080, 1920] : [1920, 1080], A = tall ? [540, 610] : [430, 610], B = tall ? [540, 1420] : [1500, 610], Z = tall ? .95 : 1.05
  const road = tall ? [[800, 700], [990, 820], [990, 1080], [800, 1230]] : [[640, 500], [820, 360], [1120, 360], [1300, 500]]
  const drop = part(t, .5, 1.3), close = part(t, 1.6, 2.3), go = part(t, 2.7, 4.2), open = part(t, 5, 5.6), s0 = [A[0], A[1]], pic = `${rect(-84, -108, 176, 234, 14, '#04121f', 'opacity=".35"')}<image href="card-file.webp" x="-90" y="-120" width="180" height="240" clip-path="url(#file)"/>`
  const photo = `${rect(-118, -84, 240, 184, 12, '#04121f', 'opacity=".35"')}${rect(-122, -90, 244, 184, 12, '#fff')}<image href="photo.webp" x="-114" y="-82" width="228" height="152"/>${text(0, 90, 'harbour.jpg', 17, INK)}`
  let s = ground(w, h)
  s += `<path d="M${road[0]}C${road[1]} ${road[2]} ${road[3]}" fill="none" stroke="${MINT}" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 18" opacity=".55"/>` + (tall ? label(870, 960, 'in a chat', MINT) : label(970, 480, 'in a chat', MINT))
  s += at(...A, `${rect(-282, -232, 580, 490, 26, '#04121f', 'opacity=".35"')}${rect(-290, -240, 580, 490, 26, '#fff')}<image href="box.webp" x="-262" y="-212" width="524" height="406"/>${rect(-290, 192, 580, 58, 26, '#fff')}`, { s: Z, o: 1 - .62 * close })
  const H = tall ? 1.02 : 1.06          // the phone of the friend
  s += at(...B, `${rect(-212, -372, 440, 760, 58, '#04121f', 'opacity=".35"')}${rect(-220, -380, 440, 760, 58, INK)}${rect(-204, -364, 408, 728, 44, '#E8EFEE')}<g opacity="${f(1 - open)}">${rect(-184, -300, 340, 66, 24, '#fff')}${text(-158, -258, 'Can you send me the photo?', 22, INK, { a: 'start', w: 500 })}${rect(-180, -214, 210 * part(t, 3.9, 4.3), 290, 20, '#BFEFE6', `opacity="${f(part(t, 3.9, 4.3))}"`)}</g><g opacity="${f(open)}">${rect(-204, -364, 408, 728, 44, '#fff')}<image href="opened.webp" x="-172" y="-240" width="344" height="390"/>${text(0, -292, 'send.sgit.ai/open', 22, '#5a6675', { w: 500 })}</g>`, { s: H })
  const land = [B[0] - 75 * H, B[1] - 69 * H], q = curve(road, go), e = Math.min(go, 1 - go) * 5, o = go < .5 ? s0 : land, p = go <= 0 ? s0 : go >= 1 ? land : e < 1 ? [mix(o[0], q[0], ease(e)), mix(o[1], q[1], ease(e))] : q
  if (t < 1.6) s += at(mix(tall ? 860 : 120, A[0] + 90, drop), mix(tall ? 1000 : 960, A[1] + 70, drop), photo, { s: mix(1.35, 1.1, drop), r: mix(-9, -5, drop) })
  else s += at(mix(A[0] + 90, p[0], close), mix(A[1] + 70, p[1], close), sides(close, photo, pic, mix(1.1, mix(tall ? 1.9 : 2.1, 1.09, part(go, .4, 1)), close) * (1 + .06 * Math.sin(Math.PI * part(t, 2.2, 2.6)))), { r: mix(-5, 0, close), o: 1 - part(t, 4.95, 5.2) })
  return [w, h, s]
}
const SCENES = { words, agents, hidden, mine, file }
export function scene(name, t, tall, still) {      // still: the picture that stands there without movement, for `hidden` at 1 second and for `mine`
  const [w, h, s] = SCENES[name](((t % LONG) + LONG) % LONG, tall, still)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" font-family="DM, 'DM Sans', system-ui, sans-serif"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${DEEP}"/><stop offset=".62" stop-color="${NIGHT}"/><stop offset="1" stop-color="${TEAL}"/></linearGradient><clipPath id="file"><rect x="-90" y="-120" width="180" height="240" rx="12"/></clipPath><clipPath id="card"><rect x="-96" y="-120" width="192" height="240" rx="14"/></clipPath></defs>${s}</svg>`
}
