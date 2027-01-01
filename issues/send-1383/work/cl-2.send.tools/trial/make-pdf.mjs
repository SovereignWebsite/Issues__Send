/* make-pdf.mjs: Markdown that is read already (the tokens of marked) becomes a PDF with real text and with its structure: headings, lists, tables, links, pictures
   with their description. It runs in a browser or in Node, asks nobody for anything, and never makes HTML of what came in. */
import * as kit from './vendor/pdfkit.standalone.js'
const PDFDocument = kit.default ?? globalThis.PDFDocument          // the file as its makers publish it: no module, so in a browser it leaves one name

export const LOOKS = {
    letter: { name: 'Letter', body: 'serif', head: 'serif', size: 11, lead: 1.5, margin: [72, 76, 76, 76] },
    report: { name: 'Report', body: 'sans', head: 'sans', size: 11, lead: 1.5, margin: [72, 64, 72, 64], band: true },
    article: { name: 'Article', body: 'serif', head: 'sans', size: 10.5, lead: 1.55, margin: [72, 113, 76, 113] },
}
export const SETS = ['latin', 'latin-ext', 'greek', 'cyrillic'], FAMILY = { serif: 'page-serif', sans: 'page-sans', code: 'page-code' }
const STYLES = { '': '400-normal', b: '700-normal', i: '400-italic', bi: '700-italic' }
/** Which files of letters a text may need, so that only those are fetched. */
export const setsFor = text => SETS.filter(s => s === 'latin' || { 'latin-ext': /[\u0100-\u02ff\u1e00-\u1eff\u20a0-\u20c0\u2c60-\u2c7f]/, greek: /[\u0370-\u03ff]/, cyrillic: /[\u0400-\u04ff]/ }[s].test(text))

const lum = hex => { const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2] }
export const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05) }
const darker = hex => '#' + [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * .88).toString(16).padStart(2, '0')).join('')
/** The colour for words on white: the one that was chosen, or darker until one can read it (4.5 to 1). */
export const readable = hex => { let c = hex; for (let i = 0; i < 30 && contrast(c, '#ffffff') < 4.5; i++) c = darker(c); return c }
const safe = href => { try { const u = new URL(href); return /^(https?|mailto):$/.test(u.protocol) ? u.href : null } catch { return null } }
const plain = s => String(s ?? '').replace(/&(amp|lt|gt|quot|#39);/g, (_, e) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'" })[e])
export const textOf = tokens => (tokens ?? []).map(t => t.tokens ? textOf(t.tokens) : t.type === 'br' ? ' ' : t.type === 'image' ? t.text : plain(t.text ?? '')).join('')

/**
 * tokens: marked.lexer(text). fontFile(name): the bytes of one file of letters. picture(href): { bytes, width, height } or null.
 * words: the few words that the page itself puts in, in the language of the document.
 * contents: the heading of a table of contents ("Contents"), or null. It needs the numbers of the pages, so the text is set twice.
 */
export async function makePdf(o) { const list = o.contents && o.look !== 'letter' ? chapters(o.tokens) : []; return list.length < 2 ? set(o, null) : set(o, { list, on: (await set(o, { list, on: [] })).on }) }
/** The headings that a table of contents names: all but the first, which is the title. id: the same in the PDF and in the web page. */
export const chapters = tokens => { let level = 0; const all = tokens.filter(t => t.type === 'heading').map((t, i) => ({ t, id: `part-${i + 1}`, depth: level = Math.min(t.depth, level + 1) })); return all.slice(1).filter(c => c.depth < 4) }
async function set({ contents, tokens, title, lang = 'en-GB', look = 'report', colour = '#1f5f8b', size = 'A4', logo = null, fontFile, picture = () => null, words = { picture: 'Picture', done: 'done', open: 'not done' }, date = new Date() }, toc) {
    const L = LOOKS[look], [top, right, bottom, left] = L.margin, ink = '#1b1b1b', grey = '#595959', main = look === 'letter' ? ink : readable(colour), onColour = contrast(colour, '#ffffff') >= 4.5 ? '#ffffff' : contrast(colour, ink) >= 4.5 ? ink : '#ffffff', fill = onColour === '#ffffff' && contrast(colour, '#ffffff') < 4.5 ? main : colour
    const firstHeading = tokens.find(t => t.type === 'heading'), name = title || textOf(firstHeading?.tokens) || 'Document'
    const doc = new PDFDocument({ size, margins: { top: 0, right: 0, bottom: 0, left: 0 }, autoFirstPage: false, bufferPages: true, pdfVersion: '1.7', subset: 'PDF/UA', tagged: true, lang, displayTitle: true, info: { Title: name, CreationDate: date, Producer: 'Send', Creator: 'Send' } })
    const parts = [], done = new Promise((ok, no) => { doc.on('data', c => parts.push(c)); doc.on('end', ok); doc.on('error', no) })
    const all = JSON.stringify(tokens) + name, sets = setsFor(all), signs = /[\u2070-\u209c\u2100-\u27bf\u27f0-\u27ff\u2b00-\u2bff]/.test(all), lost = new Set()
    for (const family of Object.keys(FAMILY)) for (const [style, file] of Object.entries(STYLES)) { if (family === 'code' && style.includes('i')) continue; if (family !== 'code' && family !== L.body && family !== L.head) continue; for (const set of sets) doc.registerFont(`${family}/${style}/${set}`, await fontFile(`${FAMILY[family]}-${set}-${file}.ttf`)) }
    if (signs) for (const w of ['400', '700']) doc.registerFont(`signs/${w}`, await fontFile(`page-signs-${w}.ttf`))
    const has = new Map(), holds = (font, cp) => { let f = has.get(font); if (!f) { doc.font(font); has.set(font, f = doc._font.font) } return f.hasGlyphForCodePoint(cp) }
    /** A text in pieces of one font each. A sign that no font has becomes a question mark, and the caller is told. */
    const inFonts = (text, family, style) => {
        const out = []; if (family === 'code') style = style.replace('i', '')
        for (let ch of text.normalize('NFC')) {
            const cp = ch.codePointAt(0); if (cp === 0xfe0f || cp === 0x200b || cp === 0x200d || cp < 32) continue; if (cp === 0xa0) ch = ' '
            let font = [...sets.map(s => `${family}/${style}/${s}`), ...signs ? [`signs/${style.includes('b') ? 700 : 400}`] : []].find(f => holds(f, ch.codePointAt(0))); if (!font) { lost.add(ch); ch = '?'; font = `${family}/${style}/latin` }
            const last = out.at(-1); if (last?.font === font) last.text += ch; else out.push({ text: ch, font })
        }
        return out
    }
    /* Everything that is drawn goes through these, and is written down too, so that a page can show just what the PDF holds. */
    const pages = []; let on = -1
    const note = op => pages[on].ops.push(op), put = (p, x, y, colour) => { doc.font(p.font).fontSize(p.size).fillColor(colour).text(p.text, x, y, { lineBreak: false }); note(['text', p.font, p.size, colour, p.text, x, y + up(p), p.w]) }
    const box = (x, y, w, h, colour, round = 0) => { (round ? doc.roundedRect(x, y, w, h, round) : doc.rect(x, y, w, h)).fill(colour); note(['box', x, y, w, h, colour, round]) }
    const stroke = (points, width, colour, closed = false) => { points.forEach(([x, y], i) => i ? doc.lineTo(x, y) : doc.moveTo(x, y)); if (closed) doc.closePath(); doc.lineWidth(width).strokeColor(colour).stroke(); note(['line', points, width, colour, closed]) }
    const paint = (p, x, y, w, h) => { doc.image(p.bytes, x, y, { width: w, height: h }); note(['picture', p, x, y, w, h]) }
    const turnTo = i => { doc.switchToPage(i); on = i }
    const W = () => doc.page.width - left - right, floor = () => doc.page.height - bottom; let y = 0
    const art = (f, type = 'Layout') => { doc.markContent('Artifact', { type }); doc.save(); f(); doc.restore(); doc.endMarkedContent() }
    const newPage = () => { doc.addPage(); pages.push({ width: doc.page.width, height: doc.page.height, ops: [] }); on = pages.length - 1; y = top }
    const room = h => { if (y + h > floor() && y > top) { newPage(); return true } return false }

    /** What stands in a line of Markdown, as pieces with a style. */
    const inline = (tokens, now = { style: '', family: L.body }) => (tokens ?? []).flatMap(t => {
        const add = s => [...new Set([...now.style, s])].sort().join('')
        if (t.type === 'strong') return inline(t.tokens, { ...now, style: add('b') })
        if (t.type === 'em') return inline(t.tokens, { ...now, style: add('i') })
        if (t.type === 'del') return inline(t.tokens, { ...now, strike: true })
        if (t.type === 'codespan') return [{ ...now, family: 'code', text: plain(t.text) }]
        if (t.type === 'br') return [{ ...now, text: '\n' }]
        if (t.type === 'link') { const href = safe(t.href); return inline(t.tokens, { ...now, href }) }
        if (t.type === 'image') return [{ ...now, style: add('i'), text: `[${words.picture}: ${t.text || t.href}]` }]
        if (t.tokens) return inline(t.tokens, now)
        return [{ ...now, text: plain(t.text ?? t.raw).replace(/\s*\n\s*/g, now.hard ? '\n' : ' ') }]
    })
    /** Pieces become lines that fit a width. Each line is a list of { text, font, size, x, w, href, strike }. */
    const lay = (pieces, width, size, keep = false) => {
        const lines = [[]]; let x = 0
        const set = (text, p) => { for (const f of inFonts(text, p.family, p.style)) { const s = p.family === 'code' ? size * .92 : size, w = doc.font(f.font).fontSize(s).widthOfString(f.text), line = lines.at(-1), last = line.at(-1); if (last && last.font === f.font && last.size === s && last.href === p.href && last.strike === p.strike) { last.text += f.text; last.w += w } else line.push({ ...f, size: s, x, w, href: p.href, strike: p.strike }); x += w } }
        const wide = (text, p) => inFonts(text, p.family, p.style).reduce((n, f) => n + doc.font(f.font).fontSize(p.family === 'code' ? size * .92 : size).widthOfString(f.text), 0), next = () => { lines.push([]); x = 0 }
        // a word can be of several pieces ("**bold**ly"), so what belongs together is measured together
        const units = []; for (const p of pieces) for (const bit of p.text.split(keep ? /(\n)/ : /(\n|[ \t]+)/)) { if (!bit) continue; const kind = bit === '\n' ? 'end' : !keep && /^[ \t]+$/.test(bit) ? 'space' : 'word'; const last = units.at(-1); if (kind === 'word' && last?.kind === 'word') last.bits.push([bit, p]); else units.push({ kind, bits: [[kind === 'space' ? ' ' : bit, p]] }) }
        for (const u of units) {
            if (u.kind === 'end') { next(); continue } const w = u.bits.reduce((n, [b, p]) => n + wide(b, p), 0)
            if (u.kind === 'space') { if (x) set(' ', u.bits[0][1]); continue }
            if (x + w > width + .01 && x && !keep) next()
            if (w <= width - x + .01) { for (const [b, p] of u.bits) set(b, p); continue }
            for (const [b, p] of u.bits) for (const ch of b) { if (x + wide(ch, p) > width && x) next(); set(ch, p) }          // longer than a whole line: an address, or code
        }
        return lines
    }
    /** A heading of two lines or more, with lines of about the same length, and no single word below. */
    const even = (runs, width, size) => { let best = lay(runs, width, size); const n = best.length; if (n > 1) for (let w = width * .95; w > width * .5; w -= width * .05) { const next = lay(runs, w, size); if (next.length > n) break; best = next } return best }
    /** One line at a place. Each link is an element of its own, with what it says and where it goes. */
    const drawLine = (el, line, x, at, colour = ink) => {
        for (let i = 0; i < line.length;) {
            let j = i; while (j < line.length && line[j].href === line[i].href) j++; const some = line.slice(i, j), href = line[i].href; i = j
            const draw = () => { for (const p of some) put(p, x + p.x, at + base(line) - up(p), href ? main : colour) }
            const rules = () => { for (const p of some) if (p.strike || href) { const ly = at + base(line) + (p.strike ? -p.size * .28 : p.size * .14); art(() => stroke([[x + p.x, ly], [x + p.x + p.w, ly]], .5, href ? main : colour)) } }
            if (href) { const first = some[0], last = some.at(-1), link = doc.struct('Link', { alt: some.map(p => p.text).join('').trim() }); el.add(link); link.add(draw); doc.link(x + first.x, at, last.x + last.w - first.x, base(line) + first.size * .3, href, { structParent: link, Contents: new String(some.map(p => p.text).join('').trim() || href) }); link.end() } else el.add(draw)
            rules()
        }
    }
    const up = p => { doc.font(p.font).fontSize(p.size); return doc._font.ascender / 1000 * p.size }, base = line => Math.max(0, ...line.map(up))
    const flow = (el, lines, x, size, lead, colour, before) => lines.forEach((line, i) => { const h = size * lead; if (i === 0 && lines.length > 1 ? room(h * 2) : i === lines.length - 2 && lines.length > 3 ? room(h * 2) : room(h)) before?.(); drawLine(el, line, x, y + (h - size * 1.3) / 2, colour); y += h })

    const root = doc.struct('Document'); doc.addStructure(root); let level = 0, marks = [], titled = false; const found = [], idOf = new Map(toc?.list.map(c => [c.t, c.id]))
    const at = (parent, type, options) => { const e = doc.struct(type, options); parent.add(e); return e }
    const gap = L.size * .75
    /** How much of the next block has to stand on the same page as a heading: a heading is never alone at the foot of a page. */
    const begins = (next, w) => {
        const line = L.size * L.lead, t = next[0]; if (!t) return 0
        if (t.type === 'space') return begins(next.slice(1), w); if (t.type === 'heading') return L.size * 2.6 + begins(next.slice(1), w)
        if (t.type === 'table') { const row = L.size * .92 * 1.4 + 12, lines = [t.header, ...t.rows].reduce((n, r) => n + Math.max(...r.map(c => Math.ceil(c.text.length * L.size * .5 / (w / r.length)))), 0), whole = lines * row; return whole < (floor() - top) * .45 ? whole + 8 : row * 2.5 }
        const only = t.type === 'paragraph' && t.tokens?.find(k => k.type === 'image'), p = only && picture(only.href); if (p) return Math.min(Math.min(w, p.width * .75) * p.height / p.width, 430, floor() - top - 120) + 8
        return line * 2.2
    }
    const blocks = { heading(t, parent, x, w, o) {
        const depth = level = Math.min(t.depth, level + 1), letter = look === 'letter', size = L.size * (letter ? [1.12, 1.06, 1, 1, 1, 1] : [2.25, 1.55, 1.22, 1.05, 1, 1])[depth - 1], runs = inline(t.tokens, { style: 'b', family: L.head }), first = depth === 1 && !titled, h = size * 1.22
        const lines = even(runs, first && look === 'article' ? w + 56 : first && L.band && logo ? w - 130 : w, size)
        const text = textOf(t.tokens), here = () => { if (idOf.has(t)) { doc.addNamedDestination(idOf.get(t), 'XYZ', null, Math.max(0, y - 12), null); found.push(on + 1) } }; if (!first || (letter && y > top)) { y += letter ? size * .6 : depth === 1 ? size * .9 : size * (y > top ? 1 : 0); room(h * lines.length + size * .35 + begins(o?.next ?? [], w)) } here()
        if (first && L.band && doc.bufferedPageRange().count === 1 && y === top && parent === root) { const high = Math.max(88, h * lines.length + 56); art(() => box(0, 0, doc.page.width, high, fill)); mark(high / 2); y = (high - h * lines.length) / 2; const e = at(parent, 'H1'); for (const line of lines) { drawLine(e, line, x, y, onColour); y += h } e.end(); y = high + 26 }
        else { const e = at(parent, `H${depth}`); if (first && !letter) mark(); for (const line of lines) { drawLine(e, line, x, y, depth < 3 ? main : ink); y += h } e.end(); if (first && !letter) { art(() => stroke([[x, y + 7], [x + (look === 'article' ? 44 : w), y + 7]], look === 'article' ? 3 : .8, main)); y += 20 } else y += size * (letter ? 1 : .35) }
        titled ||= depth === 1; while (marks.length >= depth) marks.pop(); marks.push((marks.at(-1) ?? doc.outline).addItem(text || name)); if (toc && first && parent === root && t === firstHeading) index()
    }, paragraph(t, parent, x, w, o = {}) {
        const only = t.tokens?.filter(k => !(k.type === 'text' && !k.text.trim())); if (only?.length && only.every(k => k.type === 'image')) { for (const k of only) blocks.picture(k, parent, x, w); return }
        const e = at(parent, 'P'); flow(e, lay(inline(t.tokens ?? [t], o.hard ? { style: '', family: L.body, hard: true } : undefined), w, L.size).map(l => o.right && l.length ? l.map(q => ({ ...q, x: q.x + w - l.at(-1).x - l.at(-1).w })) : l), x, L.size, L.lead, o.colour, o.before); e.end(); y += o.tight ? L.size * .15 : gap
    }, text(t, parent, x, w, o) { blocks.paragraph(t, parent, x, w, { ...o, tight: true }) }, picture(t, parent, x, w) {
        const p = picture(t.href); if (!p) return blocks.paragraph({ tokens: [{ type: 'em', tokens: [{ type: 'text', text: `[${words.picture}: ${t.text || t.href}]` }] }] }, parent, x, w)
        let pw = Math.min(w, p.width * .75), ph = pw * p.height / p.width; const most = Math.min(430, floor() - top); if (ph > most) { pw *= most / ph; ph = most } if (y > top) y += gap * .9; room(ph + 4)
        const e = at(parent, 'Figure', { alt: t.text || words.picture, bbox: [x, y, x + pw, y + ph], placement: 'Block' }); e.add(() => paint(p, x, y, pw, ph)); e.end(); y += ph + gap * 1.9
    }, list(t, parent, x, w, o = {}) {
        const e = at(parent, 'L'), n = t.ordered ? Number(t.start) || 1 : 0, size = L.size, step = t.ordered ? doc.font(`${L.body}//latin`).fontSize(size).widthOfString(`${n + t.items.length - 1}.`) + 8 : 16
        t.items.forEach((item, i) => {
            const li = at(e, 'LI'), lbl = at(li, 'Lbl', item.task ? { actual: item.checked ? words.done : words.open } : {}), h = size * L.lead; if (room(h * 1.5)) o.before?.(); const tick = item.task; const top = y
            if (tick) lbl.add(() => { const m = top + h / 2; stroke([[x + 1, m - 4], [x + 9, m - 4], [x + 9, m + 4], [x + 1, m + 4]], .8, ink, true); if (item.checked) stroke([[x + 2.5, m], [x + 4.5, m + 2.3], [x + 8, m - 2.5]], 1.3, ink) })
            else drawLine(lbl, lay([{ text: t.ordered ? `${n + i}.` : '•', style: '', family: L.body }], 99, size)[0], x + (t.ordered ? 0 : 3), y + (h - size * 1.3) / 2, t.ordered ? ink : main)
            lbl.end(); const body = at(li, 'LBody'); each(item.tokens.filter(k => k.type !== 'checkbox'), body, x + step, w - step, o); body.end(); li.end(); if (!t.loose) y += size * .12
        }); e.end(); y += o.deep ? 0 : gap * .8
    }, blockquote(t, parent, x, w) {
        const e = at(parent, 'BlockQuote'); let from = y; const bar = (a, b) => { if (b > a) art(() => box(x, a, 3, b - a, main)) }, before = () => { from = top }
        for (const k of t.tokens) { const was = doc.bufferedPageRange().count, start = y; each([k], e, x + 16, w - 16, { colour: '#3d3d3d', before }); const now = doc.bufferedPageRange().count; if (now > was) { turnTo(was - 1); bar(from === top && start !== from ? start : from, floor()); turnTo(now - 1); from = top } } bar(from, y - gap * .6); e.end(); y += gap * .4
    }, code(t, parent, x, w) {
        const size = L.size * .86, lines = lay([{ text: t.text.replace(/\t/g, '    '), style: '', family: 'code' }], w - 20, size, true), h = size * 1.45, e = at(parent, 'P'), c = at(e, 'Code'); room(h * Math.min(lines.length, 3) + 16)
        for (let i = 0; i < lines.length;) { const n = Math.max(1, Math.min(lines.length - i, Math.floor((floor() - y - 16) / h))), some = lines.slice(i, i + n); art(() => box(x, y, w, n * h + 14, '#f3f3f1', 4)); y += 7; for (const line of some) { drawLine(c, line, x + 10, y, ink); y += h } y += 7; i += n; if (i < lines.length) newPage() }
        c.end(); e.end(); y += gap
    }, table(t, parent, x, w) {
        const size = L.size * .92, pad = 6, n = t.header.length, cells = [t.header, ...t.rows].map((r, k) => r.map(c => inline(c.tokens, { style: k ? '' : 'b', family: L.body })))
        const wide = (p, whole) => Math.max(8, ...(whole ? lay(p, 1e6, size) : lay(p.flatMap(q => q.text.split(/\s+/).map(s => ({ ...q, text: s + '\n' }))), 1e6, size)).map(l => l.reduce((m, q) => m + q.w, 0))) + 2 * pad + .5
        const least = Array.from({ length: n }, (_, c) => Math.max(...cells.map(r => wide(r[c] ?? [], false)))), most = Array.from({ length: n }, (_, c) => Math.max(...cells.map(r => wide(r[c] ?? [], true)))), sum = a => a.reduce((p, q) => p + q, 0)
        let cols; if (sum(most) <= w) cols = most.map(m => m + (w - sum(most)) * m / sum(most)); else if (sum(least) < w) { const more = sum(most) - sum(least); cols = least.map((l, c) => l + (w - sum(least)) * (most[c] - l) / more) } else cols = least.map(l => l * w / sum(least))
        const e = at(parent, 'Table'), h = size * 1.4, laid = cells.map(r => cols.map((c, i) => lay(r[i] ?? [], c - 2 * pad, size))), high = r => Math.max(...r.map(l => l.length)) * h + 2 * pad, X = i => x + sum(cols.slice(0, i))
        const line = (l, i, x0) => { const wl = l.reduce((m, q) => m + q.w, 0), a = t.align?.[i]; return x0 + pad + (a === 'right' ? cols[i] - 2 * pad - wl : a === 'center' ? (cols[i] - 2 * pad - wl) / 2 : 0) }
        const ground = (hh, head, odd) => art(() => { if (head && L.band) box(x, y, w, hh, fill); else if (odd && L.band) box(x, y, w, hh, '#f5f6f7'); stroke([[x, y + hh], [x + w, y + hh]], head && !L.band ? 1.2 : .5, head ? main : '#c9c9c9') }), headInk = L.band ? onColour : main
        const headAgain = () => { const hh = high(laid[0]); if (hh > 200) return; ground(hh, true); art(() => laid[0].forEach((ls, i) => ls.forEach((l, k) => { for (const q of l) put(q, line(l, i, X(i)) + q.x, y + pad + k * h + base(l) - up(q), headInk) }))); y += hh }
        const thead = at(e, 'THead'); let tbody = null; { const whole = laid.reduce((n, r) => n + high(r), 0); room(whole < (floor() - top) * .45 ? whole : high(laid[0]) + (laid[1] ? Math.min(high(laid[1]), 120) : 0)) }          // a short table stays in one piece
        laid.forEach((row, r) => {
            if (r === 1) { thead.end(); tbody = at(e, 'TBody') } if (r && y + Math.min(high(row), 160) > floor()) { newPage(); headAgain() }
            const tr = at(r ? tbody : thead, 'TR'), els = row.map(() => at(tr, r ? 'TD' : 'TH', r ? {} : { scope: 'Column' })), total = Math.max(...row.map(l => l.length))
            for (let k = 0; k < total;) { const fit = Math.max(1, Math.min(total - k, Math.floor((floor() - y - 2 * pad) / h))), hh = fit * h + 2 * pad; ground(hh, !r, r % 2 === 0); row.forEach((ls, i) => ls.slice(k, k + fit).forEach((l, m) => drawLine(els[i], l, line(l, i, X(i)), y + pad + m * h, r ? ink : headInk))); y += hh; k += fit; if (k < total) { newPage(); if (r) headAgain() } }
            els.forEach(c => c.end()); tr.end()
        }); if (!tbody) thead.end(); tbody?.end(); e.end(); y += gap * 1.4
    }, hr(t, parent, x, w) { room(20); y += 6; art(() => stroke([[x, y], [x + w, y]], .6, '#b5b5b5')); y += 14 }, html(t, parent, x, w) { const text = plain(t.text).trim(); if (text && !/^<!--[\s\S]*-->$/.test(text)) blocks.paragraph({ tokens: [{ type: 'codespan', text }] }, parent, x, w) }, space() {}, def() {} }
    /** The table of contents: each line leads to its heading, and the number of the page stands on the right. */
    const index = () => {
        const x = left, w = W(), size = L.size, h = size * L.lead; y += gap * .4; room(h * 4); const p = at(root, 'P'); drawLine(p, lay([{ text: contents, style: 'b', family: L.head }], w, size * 1.05)[0], x, y, main); p.end(); y += h * 1.25; const e = at(root, 'TOC')
        toc.list.forEach(({ t, id, depth }, i) => {
            const item = at(e, 'TOCI'), ref = at(item, 'Reference'), says = textOf(t.tokens), n = String(toc.on[i] ?? 0), link = doc.struct('Link', { alt: `${says}, ${n}` }), in_ = depth > 2 ? 16 : 0, lines = lay([{ text: says, style: '', family: L.body }], w - 40 - in_, size); room(h * lines.length); const from = y; ref.add(link)
            lines.forEach((line, k) => { link.add(() => { for (const q of line) put(q, x + in_ + q.x, y + base(line) - up(q), ink); if (k === lines.length - 1) { const [d] = lay([{ text: n, style: '', family: L.body }], 99, size), long = d.reduce((m, q) => m + q.w, 0); for (const q of d) put(q, x + w - long + q.x, y + base(d) - up(q), ink) } }); y += h })
            doc.goTo(x, from, w, y - from, id, { structParent: link, Contents: new String(`${says}, ${n}`) }); link.end(); ref.end(); item.end()
        }); e.end(); y += gap * 1.6
    }
    const each = (tokens, parent, x, w, o) => { tokens.forEach((t, i) => (blocks[t.type] ?? blocks.paragraph)(t, parent, x, w, t.type === 'heading' ? { ...o, next: tokens.slice(i + 1, i + 6) } : t.type === 'list' && parent !== root ? { ...o, deep: true } : o)) }
    /** The logo, once, at the top of the first page. It is a picture with a description like any other. */
    const mark = middle => { if (!logo) return; const most = middle ? [110, 44] : [150, 48], k = Math.min(most[0] / logo.width, most[1] / logo.height), lw = logo.width * k, lh = logo.height * k, x = middle ? doc.page.width - right - lw : left, t = middle ? 28 : 36; if (middle) art(() => box(x - 8, t - 8, lw + 16, lh + 16, '#ffffff', 5)); const e = at(root, 'Figure', { alt: logo.alt || 'Logo', bbox: [x, t, x + lw, t + lh], placement: 'Block' }); e.add(() => paint(logo, x, t, lw, lh)); e.end() }

    /** A letter: what stands above its subject is who writes, and then, on the right, the place and the date. With nothing there, the room stays free. Above the name at the end is room to sign. */
    const letter = all => {
        const some = all.filter(t => t.type !== 'space' && t.type !== 'def'), at = some.findIndex(t => t.type === 'heading'), above = at > 0 && some.slice(0, at).every(t => t.type === 'paragraph') ? some.slice(0, at) : [], rest = some.slice(above.length), w = W()
        above.forEach((t, i) => { if (i === 1) y += L.size * 1.5; blocks.paragraph(t, root, left, w, { hard: true, right: i > 0 }) }); y += above.length ? L.size * 2 : at === 0 ? 96 : 0
        const end = rest.at(-1), before = rest.at(-2), signs = end?.type === 'paragraph' && before?.type === 'paragraph' && textOf(end.tokens).length < 80 && /,\s*$/.test(textOf(before.tokens)); each(signs ? rest.slice(0, -2) : rest, root, left, w)
        if (signs) { room(L.size * L.lead * 3 + gap + 44); blocks.paragraph(before, root, left, w); y += 40; blocks.paragraph(end, root, left, w, { hard: true }) }
    }
    newPage(); if (logo && !L.band) y = top + 28
    if (!firstHeading || look === 'letter') { if (!firstHeading) level = 1; if (logo) mark() }          // a page with no heading: the title is in the file, and no heading is made up
    if (look === 'letter') letter(tokens); else each(tokens, root, left, W()); root.end()
    const { count } = doc.bufferedPageRange()
    const foot = (text, atRight) => { const pieces = inFonts(text, L.head, '').map(p => ({ ...p, size: 8.5, w: doc.font(p.font).fontSize(8.5).widthOfString(p.text) })); let x = atRight ? doc.page.width - right - pieces.reduce((n, p) => n + p.w, 0) : left; for (const p of pieces) { put(p, x, doc.page.height - 44, grey); x += p.w } }
    for (let i = 0; i < count; i++) { turnTo(i); art(() => { if (i) foot(name.length > 70 ? name.slice(0, 68) + '...' : name); if (count > 1 || look !== 'letter') foot(`${i + 1} / ${count}`, true) }, 'Pagination') }
    // PDFKit 0.21 writes a list of the letters in each font that is not complete, and a strict reader minds. The list may be left out, so it is (0.22 does that itself).
    const part = doc.subset; doc.subset = null; for (const f of Object.values(doc._fontFamilies)) f.finalize(); doc.subset = part
    doc.end(); await done
    return { bytes: new Uint8Array(await new Blob(parts).arrayBuffer()), pages, title: name, lost: [...lost], on: found }
}
