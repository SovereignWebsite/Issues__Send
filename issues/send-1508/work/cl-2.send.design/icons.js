/* icons.mjs: an icon for a persona, drawn by a program from its key (Issues__Send #967). The same key gives the same icon, on every device, for its owner and for everybody who has the card.
 *
 *   icon(id, { family })      the icon as SVG text. id: the 16 bytes by which a card is named (key-card.mjs, readCard().id), or their 32 hex characters
 *   traits(id, { family })    what was chosen for it, in words
 *   drawing(id, { family })   only what is drawn: two icons look the same when it is the same
 *   FAMILIES, COLOURS         the kinds of drawing, and the colours, the seven that a persona has on the site
 *
 * It is a help to find somebody in a list, and never a proof of who it is: a look-alike is found in moments (see README.md). Nothing here comes from a name, or from any text of a stranger:
 * the bytes only choose from lists, so no icon can hold a word, an address or a picture that somebody sent. No random numbers, no network, nothing kept. */
const ACCENTS = { gold: ['#F4BC52', '#C77A00'], coral: ['#F59A78', '#D4512A'], mint: ['#6FD6C6', '#0F8C80'], sky: ['#8EC5FF', '#2378C9'], lilac: ['#CDB4FF', '#8454D6'], pink: ['#FF9DBB', '#C93A6E'] }          // on a dark ground, and on a pale one
export const COLOURS = {          // the colour itself (--sg-persona-… of themes.css), deep, light, pale, and the three accents that stand out on it
    teal: ['#0B7570', '#064F4C', '#57BDB2', '#DDF3EF', ['gold', 'coral', 'lilac']], amber: ['#93500A', '#623405', '#E5A04A', '#FCEBD2', ['mint', 'sky', 'pink']], violet: ['#6B3FB8', '#45237F', '#AF93E8', '#ECE4FB', ['gold', 'mint', 'coral']],
    blue: ['#1D5FB4', '#113E79', '#75ABEC', '#DFEBFB', ['gold', 'coral', 'mint']], rose: ['#AD2A5C', '#74173B', '#EC89AC', '#FCE2EA', ['gold', 'sky', 'mint']], green: ['#3C6B22', '#264715', '#93C268', '#E6F3D9', ['gold', 'coral', 'sky']], slate: ['#4A5A70', '#303C4D', '#9AABC2', '#E5EBF2', ['coral', 'gold', 'mint']] }
const NAMES = Object.keys(COLOURS), n = v => String(Math.round(v * 100) / 100), C = 32, TAU = Math.PI * 2
const at = (r, a, x = C, y = C) => `${n(x + r * Math.sin(a))} ${n(y - r * Math.cos(a))}`          // a: from the top, clockwise
const path = (d, fill, more = '') => `<path d="${d}" fill="${fill}"${more}/>`, circle = (x, y, r, fill, more = '') => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}"${more}/>`
const poly = (points, fill) => path(`M${points.join('L')}Z`, fill)

/** Each family: list(), what one can choose from, as [word, how many or the words]; and draw(what, colours). The bytes choose, one byte for each thing, so that every choice is about as frequent as the others. */
export const FAMILIES = {
    flower: {
        title: 'Flowers', list: { petals: [5, 6, 7, 8], shape: ['round', 'pointed', 'drop', 'broad'], second: ['none', 'between', 'inside', 'between and inside'], heart: ['dot', 'ring', 'large'] },
        draw({ petals, shape, second, heart }, [, deep, light, pale, accent]) {
            const petal = (R, a, wide) => { const w = wide * Math.PI / petals, tip = at(R, a), base = at(4, a), l = at(R * .72, a - w), r = at(R * .72, a + w); return shape === 'pointed' ? `M${base}Q${l} ${tip}Q${r} ${base}Z` : shape === 'drop' ? `M${base}C${at(R * .5, a - w * .3)} ${at(R * 1.05, a - w * 1.35)} ${tip}C${at(R * 1.05, a + w * 1.35)} ${at(R * .5, a + w * .3)} ${base}Z` : shape === 'broad' ? `M${base}L${at(R * .86, a - w * .8)}Q${at(R * 1.12, a)} ${at(R * .86, a + w * .8)}Z` : `M${base}C${at(R * .55, a - w * 1.5)} ${at(R * 1.12, a - w * .85)} ${tip}C${at(R * 1.12, a + w * .85)} ${at(R * .55, a + w * 1.5)} ${base}Z` }
            const ring = (R, off, wide, fill) => Array.from({ length: petals }, (_, i) => path(petal(R, (i + off) * TAU / petals, wide), fill)).join('')
            return (/between/.test(second) ? ring(27, .5, .8, light) : '') + ring(second.startsWith('between') ? 23 : 27, 0, .92, pale) + (/inside/.test(second) ? ring(15, 0, .8, light) : '') + (heart === 'ring' ? circle(C, C, 7, deep) + circle(C, C, 3.6, accent) : circle(C, C, heart === 'large' ? 8.4 : 5.2, accent))
        } },
    star: {
        title: 'Folded paper', list: { points: [4, 5, 6, 8], turn: ['straight', 'pinwheel'], waist: ['thin', 'middle', 'full'], under: ['none', 'star', 'disc'], heart: ['none', 'dot'] },
        draw({ points, turn, waist, under, heart }, [, deep, light, pale, accent]) {
            const r = { thin: 8.5, middle: 13, full: 18 }[waist], step = TAU / points, twist = turn === 'pinwheel' ? step * .28 : 0, one = (R, q, off, a, b) => Array.from({ length: points }, (_, i) => { const t = (i + off) * step; return poly([`${C} ${C}`, at(q, t - step / 2 + twist), at(R, t)], a) + poly([`${C} ${C}`, at(R, t), at(q, t + step / 2 + twist)], b) }).join('')
            return (under === 'disc' ? circle(C, C, 21, deep) : under === 'star' ? one(24, r * .9, .5, deep, deep) : '') + one(28, r, 0, pale, light) + (heart === 'dot' ? circle(C, C, 4.6, accent) : '')
        } },
    rings: {
        title: 'Rings', list: { outer: [1, 2, 3, 4], outerAt: [0, 1, 2, 3], middle: [1, 2, 3, 4], middleAt: [0, 1, 2, 3], heart: ['dot', 'ring', 'half', 'square'] },
        draw({ outer, outerAt, middle, middleAt, heart }, [, , light, pale, accent]) {
            const arcs = (R, parts, turn, w, stroke) => { const step = TAU / parts, gap = 14 / R, from = turn * step / 4; return Array.from({ length: parts }, (_, i) => { const a = from + i * step + gap / 2, b = from + (i + 1) * step - gap / 2; return `<path d="M${at(R, a)}A${R} ${R} 0 ${b - a > Math.PI ? 1 : 0} 1 ${at(R, b)}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"/>` }).join('') }
            return arcs(24.5, outer, outerAt, 5.6, pale) + arcs(15.2, middle, middleAt, 5.6, light) + { dot: circle(C, C, 5.6, accent), ring: circle(C, C, 7, accent) + circle(C, C, 3, 'var(--ground)'), half: `<path d="M${at(7, 0)}A7 7 0 0 1 ${at(7, Math.PI)}Z" fill="${accent}"/>`, square: `<rect x="26.6" y="26.6" width="10.8" height="10.8" rx="2" transform="rotate(45 32 32)" fill="${accent}"/>` }[heart]
        } },
    tiles: {
        title: 'Tiles', list: Object.fromEntries(['a', 'b', 'c', 'd', 'e', 'f'].map(k => [k, ['empty', 'full', 'round out', 'round in', 'corner']])),
        draw(w, [, , light, pale, accent]) {
            const s = 16, o = 8, cell = (kind, x, y, right, fill) => { const X = o + x * s, Y = o + y * s, l = right ? X + s : X, m = right ? X : X + s, f = right ? 0 : 1; return { empty: '', full: path(`M${X} ${Y}h${s}v${s}h-${s}Z`, fill), 'round out': path(`M${m} ${Y}A${s} ${s} 0 0 ${1 - f} ${l} ${Y + s}H${m}Z`, fill), 'round in': path(`M${l} ${Y}A${s} ${s} 0 0 ${f} ${m} ${Y + s}H${l}Z`, fill), corner: poly([`${l} ${Y}`, `${m} ${Y}`, `${m} ${Y + s}`], fill) }[kind] }
            const side = ['a', 'b', 'c'].map((k, y) => cell(w[k], 0, y, false, y === 1 ? light : pale) + cell(w[k], 2, y, true, y === 1 ? light : pale)).join(''), mid = { empty: () => '', full: Y => path(`M24 ${Y}h16v16h-16Z`, accent), 'round out': Y => circle(C, Y + 8, 7.4, accent), 'round in': Y => path(`M24 ${Y}h16a8 16 0 0 1-8 16a8 16 0 0 1-8-16Z`, accent), corner: Y => poly([`32 ${Y}`, `40 ${Y + 8}`, `32 ${Y + 16}`, `24 ${Y + 8}`], accent) }
            return side + ['d', 'e', 'f'].map((k, y) => mid[w[k]](o + y * s).replace(accent, y === 1 ? accent : light)).join('')
        } },
    hills: {
        title: 'Hills', list: { sky: ['sun', 'moon', 'ring', 'two'], where: ['left', 'middle', 'right'], back: ['peak left', 'peak right', 'two peaks', 'dome'], front: ['rises', 'falls', 'valley', 'waves'], more: ['none', 'birds', 'stars', 'tree'] },
        draw({ sky, where, back, front, more }, [, , light, pale, accent, , near]) {
            const x = { left: 18, middle: 32, right: 46 }[where], sun = { sun: circle(x, 19, 8, accent), moon: path(`M${x + 2} 10.5A8.6 8.6 0 1 0 ${x + 8} 23A7.4 7.4 0 0 1 ${x + 2} 10.5Z`, pale), ring: circle(x, 19, 8.4, accent) + circle(x, 19, 4.6, 'var(--ground)'), two: circle(x, 17, 6.4, accent) + circle(x > 40 ? x - 14 : x + 14, 23, 3.4, pale) }[sky]
            const far = { 'peak left': 'M-2 50L20 24L46 52V66H-2Z', 'peak right': 'M66 50L44 24L18 52V66H66Z', 'two peaks': 'M-2 46L15 28L31 46L48 26L66 46V66H-2Z', dome: 'M-2 54C8 24 56 24 66 54V66H-2Z' }[back], front_ = { rises: 'M-2 56C16 56 38 50 66 36V66H-2Z', falls: 'M66 56C48 56 26 50-2 36V66H66Z', valley: 'M-2 40C14 60 50 60 66 40V66H-2Z', waves: 'M-2 50C8 42 16 42 24 50S42 58 50 50S62 44 66 46V66H-2Z' }[front]
            const extra = { none: '', birds: (x > 40 ? [[12, 13], [25, 8]] : x < 24 ? [[40, 9], [53, 14]] : [[11, 12], [53, 12]]).map(([a, b]) => `<path d="M${a - 5} ${b - 2}q3-2 5 1.6q2-3.6 5-1.6" fill="none" stroke="${pale}" stroke-width="2" stroke-linecap="round"/>`).join(''), stars: [[10, 10], [31, 7], [54, 11]].map(([a, b]) => circle(a, b, 1.7, pale)).join(''), tree: path('M40 58V52H36L42 38L48 52H44V58Z', pale) }[more]
            return sun + (more === 'tree' ? '' : extra) + path(far, light) + path(front_, near) + (more === 'tree' ? extra : '')
        } },
    creature: {
        title: 'Little creatures', list: { body: ['round', 'square', 'egg', 'ghost'], ears: ['none', 'round', 'pointed', 'long', 'feelers', 'horn'], eyes: ['dots', 'one', 'sleepy', 'wide'], mouth: ['smile', 'open', 'beak', 'teeth'], mark: ['none', 'cheeks', 'belly', 'patch'] },
        draw({ body, ears, eyes, mouth, mark }, [, deep, light, pale, accent, ink]) {
            const top = { round: 17, square: 18, egg: 15, ghost: 16 }[body], shape = { round: 'M32 17C45 17 51 26 51 37S43 55 32 55S13 47 13 37S19 17 32 17Z', square: 'M22 18H42A9 9 0 0 1 51 27V46A9 9 0 0 1 42 55H22A9 9 0 0 1 13 46V27A9 9 0 0 1 22 18Z', egg: 'M32 15C42 15 50 32 50 41S42 56 32 56S14 50 14 41S22 15 32 15Z', ghost: 'M32 16C44 16 50 25 50 36V56L44 51L38 56L32 51L26 56L20 51L14 56V36C14 25 20 16 32 16Z' }[body]
            const both = f => f(-1) + f(1), e = { none: '', round: both(s => circle(C + s * 14, top + 4, 7, pale) + circle(C + s * 14, top + 4, 3.4, light)), pointed: both(s => poly([`${C + s * 18} ${top - 8}`, `${C + s * 5} ${top + 3}`, `${C + s * 19} ${top + 13}`], pale)), long: both(s => `<ellipse cx="${C + s * 9}" cy="${top - 2}" rx="4.6" ry="11" transform="rotate(${s * 12} ${C + s * 9} ${top})" fill="${pale}"/><ellipse cx="${C + s * 9}" cy="${top - 2}" rx="2" ry="7.5" transform="rotate(${s * 12} ${C + s * 9} ${top})" fill="${light}"/>`), feelers: both(s => `<path d="M${C + s * 6} ${top + 3}Q${C + s * 7} ${top - 5} ${C + s * 13} ${top - 7}" fill="none" stroke="${pale}" stroke-width="2.6"/>` + circle(C + s * 13, top - 7.5, 3.4, accent)), horn: poly([`${C - 5} ${top + 3}`, `${C} ${top - 13}`, `${C + 5} ${top + 3}`], accent) }[ears]
            const look = { dots: both(s => circle(C + s * 7.5, 34, 3, deep)), one: circle(C, 33, 7.4, 'white') + circle(C, 33, 3.8, ink), sleepy: both(s => `<path d="M${C + s * 8 - 4} 33q4 4 8 0" fill="none" stroke="${deep}" stroke-width="2.6" stroke-linecap="round"/>`), wide: both(s => circle(C + s * 7.5, 33, 5.6, 'white') + circle(C + s * 7.5, 33.8, 2.8, ink)) }[eyes]
            const says = { smile: `<path d="M27 42.5q5 5.4 10 0" fill="none" stroke="${deep}" stroke-width="2.6" stroke-linecap="round"/>`, open: path('M26.5 41.5H37.5A5.5 6 0 0 1 26.5 41.5Z', deep), beak: poly(['27.6 40.6', '36.4 40.6', '32 47.4'], accent), teeth: path('M25.5 41.5H38.5V46H25.5Z', deep) + path('M27.5 41.5H31.2V44.6H27.5ZM32.8 41.5H36.5V44.6H32.8Z', pale) }[mouth]
            const on = { none: '', cheeks: both(s => circle(C + s * 14, 41, 3.2, accent, ' opacity=".75"')), belly: `<ellipse cx="32" cy="52" rx="8.4" ry="2.9" fill="${light}"/>`, patch: circle(C + 8, 32, 9.4, light) }[mark]
            return e + path(shape, pale) + on + look + says
        } },
}
const bytesOf = id => { const b = typeof id === 'string' ? Uint8Array.from(/^[0-9a-f]{32}$/.test(id) ? id.match(/../g) : [], x => parseInt(x, 16)) : id; if (!(b instanceof Uint8Array) || b.length !== 16) throw new TypeError('An icon is made from the 16 bytes of a card.'); return b }
const list = (b, i, from) => from[b[i] % from.length], KINDS = Object.keys(FAMILIES)
/** The kind of drawing that a key has by itself, when no family is asked for. */
export const familyOf = id => list(bytesOf(id), 15, KINDS)
/** What one can see: the kind, the colour, a dark or a pale ground, the accent, and then one byte for each thing that this kind can vary. */
export function traits(id, { family = familyOf(id) } = {}) {
    const b = bytesOf(id), f = Object.hasOwn(FAMILIES, family) ? FAMILIES[family] : null; if (!f) throw new TypeError('There is no such family.')
    const colour = list(b, 0, NAMES); return { family, colour, ground: list(b, 1, ['dark', 'pale']), accent: list(b, 2, COLOURS[colour][4]), ...Object.fromEntries(Object.entries(f.list).map(([k, from], i) => [k, list(b, i + 3, from)])) }
}
/** Only what is drawn: two icons look the same when this is the same. Not every choice shows, for example an accent where nothing has that colour. */
export function drawing(id, { family } = {}) {
    const what = traits(id, { family }), [own, deep, light, pale] = COLOURS[what.colour], dark = what.ground === 'dark', ground = dark ? own : pale, accent = ACCENTS[what.accent][dark ? 0 : 1]
    return `<rect width="64" height="64" fill="${ground}"/>${FAMILIES[what.family].draw(what, dark ? [own, deep, light, pale, accent, deep, deep] : [pale, '#FFFFFF', light, own, accent, deep, own]).replaceAll('var(--ground)', ground)}`
}
/** round: a circle in place of the square with round corners. It is not read out, because the name always stands beside it. */
export function icon(id, { family, round = false, size = null } = {}) {
    const clip = `i${[...bytesOf(id)].slice(0, 6).map(x => x.toString(16).padStart(2, '0')).join('')}${family ?? ''}${round ? 'r' : ''}`          // the same for the same icon, so it may stand on a page twice
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"${size ? ` width="${Number(size)}" height="${Number(size)}"` : ''} aria-hidden="true"><clipPath id="${clip}"><rect width="64" height="64" rx="${round ? 32 : 18}"/></clipPath><g clip-path="url(#${clip})">${drawing(id, { family })}</g></svg>`
}
