/* table.mjs: a pasted table or a CSV file, read here in the browser. Nothing of it is put right, and what cannot be read is counted and said. */
/** Counted before the work begins. */
export const MOST = { bytes: 2_000_000, rows: 20_000, columns: 40, name: 80 }
/** What one can say about a table: { code, … }. page.mjs has the words. */
export class Fault extends Error { constructor(code, more = {}) { super(code); Object.assign(this, { code, more }) } }

/** Rows of cells. Quotes may hold the sign between the cells, and a new line. */
function cells(text, by, most = Infinity) {
    const rows = [[]]; let cell = '', inside = false, quoted = false
    const end = () => { rows.at(-1).push(quoted ? cell : cell.trim()); cell = ''; quoted = false }
    for (let i = 0; i < text.length; i++) {
        const c = text[i]
        if (inside) { if (c !== '"') cell += c; else if (text[i + 1] === '"') { cell += '"'; i++ } else inside = false }
        else if (c === '"' && !cell.trim()) { cell = ''; inside = quoted = true }
        else if (c === by) end()
        else if (c === '\n') { end(); if (rows.length >= most) return rows; rows.push([]) }
        else if (!quoted || c.trim()) cell += c
    }
    end(); return rows
}
const full = row => row.some(c => c.trim())
/** The sign between the cells: the one that gives the same number of cells in the most of the first rows. */
function between(text) {
    let best = null
    for (const by of ['\t', ';', ',', '|']) { const rows = cells(text, by, 20).filter(full), n = rows[0]?.length ?? 1; if (n < 2) continue; const same = rows.filter(r => r.length === n).length / rows.length; if (!best || same > best.same + 0.2) best = { by, same } }
    return best?.by ?? null
}

/** A comma can stand between two cells, or before the cents: 12,50. When the rows do not show which, these are the ways to read them: [{ at, row }]. at: after which cells the comma belongs to the number. row: the first row that has one, read in this way. */
function ways(all) {
    const most = Math.max(...all.map(r => r.length)), long = all.filter(r => r.length === most); if (all.some(r => r.length < most - 1)) return []; if (all.every(r => r.length === most) && !all[0].some(c => /\d/.test(c))) return []
    const pair = (r, i) => /(^|[\s$€£])[-+−]?\d+$/.test(r[i]) && /^\d{1,3}\s*(?:[€%]|EUR)?$/.test(r[i + 1]), one = Array.from({ length: most - 1 }, (_, i) => i).filter(i => long.every(r => pair(r, i))); if (!one.length) return []
    const far = one.reduce((a, i) => a.length && i === a.at(-1) + 1 ? a : [...a, i], []), even = long.length === all.length, list = [...even && far.length > 1 ? [far] : [], ...one.map(i => [i]), []]; return list.slice(0, 5).map(at => ({ at, row: glue([long[0]], at, most)[0].join('  |  ') }))
}
const glue = (all, at, most) => all.map(r => r.length < most ? r : r.reduce((out, c, i) => { if (at.includes(i - 1)) out[out.length - 1] += `,${c}`; else out.push(c); return out }, []))

/** { columns: [{ name, kind, … }], rows, odd, bare }. odd: rows with more or fewer cells than the first. bare: the first row was no row of names. lang: decides what 1,200 means when the column itself does not say it. */
export function table(text, lang = 'en', readings = {}, at = null) {
    if (text.length > MOST.bytes || new Blob([text]).size > MOST.bytes) throw new Fault('bytes')
    let t = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n'); if (!t.trim()) throw new Fault('empty')
    let lines = 1; for (let i = 0; i < t.length; i++) if (t[i] === '\n' && ++lines > MOST.rows * 2) throw new Fault('rows')
    const by = between(t); if (!by) throw new Fault('one'); let all = cells(t, by).filter(full)
    if (all.length < 2) throw new Fault('short'); if (all.length > MOST.rows + 1) throw new Fault('rows'); let counted = false
    if (by === ',') { const list = ways(all); if (list.length && !list.some(w => String(w.at) === String(at))) throw new Fault('ask', { ways: list }); if (at?.length) { all = glue(all, at, Math.max(...all.map(r => r.length))); if (all.every(r => r.length === 1)) { const two = all.map(r => r[0].match(/^(.*\S)\s+(\S+)$/)?.slice(1)); counted = !two.every(Boolean); all = counted ? all.map((r, i) => [String(i + 1), r[0]]) : two } } }
    const wide = all[0].length; if (wide > MOST.columns) throw new Fault('columns')
    const number = c => /\d/.test(c) && /^[^\p{L}]*$/u.test(c), bare = all[0].some((c, i) => number(c) && !/^(19|20)\d\d$/.test(c.trim()) && all.slice(1, 6).every(r => number(r[i] ?? ''))), odd = all.filter(r => r.length !== wide).length
    const rows = (bare ? all : all.slice(1)).map(r => Array.from({ length: wide }, (_, i) => r[i] ?? '')), seen = new Map()
    const names = Array.from({ length: wide }, (_, i) => { let n = bare ? '' : all[0][i].replace(/\s+/g, ' ').trim().slice(0, MOST.name); n ||= `${lang === 'pt' ? 'Coluna' : 'Column'} ${i + 1}`; if (counted && !i) n = lang === 'pt' ? 'Linha' : 'Row'; const k = seen.get(n) ?? 0; seen.set(n, k + 1); return k ? `${n} (${k + 1})` : n })
    return { rows, odd, bare, columns: names.map((name, i) => ({ name, ...counted && !i ? { kind: 'text' } : kind(rows.map(r => r[i]), lang, readings[i]) })) }
}

const bared = c => c.replace(/[\s\u00a0\u202f']/g, '').replace(/^\((.+)\)$/, '-$1').replace(/^([-+−]?)(?:R\$|[$€£])|(?:[$€£%]|EUR|USD|GBP)$/g, '$1').replace(/^(?:R\$|[$€£])/, '').replace('−', '-')
/** One number, or null. point: the sign before the cents. Groups have to have three digits, so that 1,5 is never fifteen. */
export function number(cell, point) {
    const s = bared(cell), group = point === ',' ? '.' : ','; if (!/^[-+]?[\d.,]*\d$/.test(s)) return null
    const [whole, cents, ...more] = s.replace(/^[-+]/, '').split(point); if (more.length || (cents !== undefined && !/^\d+$/.test(cents))) return null
    if (whole.includes(group) ? !new RegExp(`^\\d{1,3}(\\${group}\\d{3})+$`).test(whole) : !/^\d*$/.test(whole)) return null
    const n = Number(`${s[0] === '-' ? '-' : ''}${whole.replaceAll(group, '') || '0'}.${cents ?? 0}`); return Number.isFinite(n) ? n : null
}
/** What one cell says about the sign before the cents: ',' or '.', '?' when it can be both (1,200), or null. */
function says(cell) { const s = bared(cell).replace(/^[-+]/, ''), marks = s.match(/[.,]/g); if (!marks || !/^[\d.,]+$/.test(s)) return null; const last = marks.at(-1), other = last === ',' ? '.' : ','; if (marks.includes(other)) return last; if (marks.length > 1) return other; return /^[1-9]\d{0,2}[.,]\d{3}$/.test(s) ? '?' : last }
const day = c => { const m = c.trim().match(/^(\d{4})-(\d\d)(?:-(\d\d))?$/); if (!m) return null; const t = Date.UTC(+m[1], +m[2] - 1, +(m[3] ?? 1)), d = new Date(t); return d.getUTCMonth() === +m[2] - 1 && d.getUTCDate() === +(m[3] ?? 1) ? t : null }
/** kind: number (values holds them, null where there is none), date or text. unsure: an example of a number that can be read in two ways. */
function kind(list, lang, reading) {
    const there = list.filter(c => c.trim()); if (!there.length) return { kind: 'text' }; if (there.every(c => day(c) !== null)) return { kind: 'date', values: list.map(day) }
    const votes = there.map(says), sure = votes.filter(v => v === ',' || v === '.'), commas = sure.filter(v => v === ',').length, point = reading ?? (sure.length ? commas > sure.length / 2 ? ',' : '.' : lang === 'pt' ? ',' : '.'), values = list.map(c => number(c, point))
    if (values.filter(v => v !== null).length < there.length * 0.7) return { kind: 'text' }; const at = sure.length ? -1 : votes.indexOf('?')
    return { kind: 'number', values, point, ...at >= 0 && { unsure: there[at].trim() } }
}

/** What begins like a formula gets a ' in front, or the spreadsheet of somebody else would run it. Also in the middle of a cell, after a sign that another spreadsheet splits at. */
export const harmless = text => String(text ?? '').replace(/(^|[;,|\t\r\n])([\s\u200b\ufeff"]*)(?=[=+\-@\uFF1D\uFF0B\uFF0D\uFF20])/g, "$1$2'").replace(/^(?=[\t\r\n])/, "'")
/** A table for a spreadsheet. Numbers are numbers of ours, and stay. A Portuguese spreadsheet wants ; between the cells and a comma before the cents. */
export const csv = (rows, lang = 'en') => `\uFEFF${rows.map(r => r.map(c => { if (typeof c === 'number') return lang === 'pt' ? String(c).replace('.', ',') : String(c); const t = harmless(c); return /[",;|\t\n\r]/.test(t) ? `"${t.replaceAll('"', '""')}"` : t }).join(lang === 'pt' ? ';' : ',')).join('\r\n')}\r\n`
/** A text file, also one that an older program wrote. null: this is no text. */
export function read(bytes) { let t; try { t = new TextDecoder('utf-8', { fatal: true }).decode(bytes) } catch { t = new TextDecoder('windows-1252').decode(bytes) } return /[\0-\x08\x0e-\x1a\x1c-\x1f]/.test(t) ? null : t }
