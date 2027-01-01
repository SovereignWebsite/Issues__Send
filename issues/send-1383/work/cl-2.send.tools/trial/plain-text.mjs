/* plain-text.mjs: a text that somebody pasted without any signs, from a letter program, a mail or a table, gets them here, by plain rules and no model. It gives the text with
 * its signs, or null when the text has signs of its own. What the rules are not sure of stays a paragraph. Nothing is taken away and no word is added. */
const OWN = /^#{1,6}[ \t]+\S|\*\*\S|^\s*\|.*\|\s*$|^>|\]\(|^```|^~~~|^\S.*\n(?:=+|-{3,})\s*$/m
const DOT = /^[•●▪■◦‣·*+-]\s+/, LINE = /^–\s+/, NUMBER = /^(\d{1,3})[.)]\s+/, DATE = /\b\d{4}\b|\d[/.:]\d|@|:\/\//
const safe = s => s.split(/(\S+:\/\/\S+)/).map((p, i) => i % 2 ? p : p.replace(/[\\<`]/g, '\\$&').replace(/(\d)\*(?=\d)/g, '$1\\*')).join('').replace(/^([#>+=~|-])/, '\\$1').replace(/^(\d+)([.)])/, '$1\\$2')
const short = (s, most) => s.length <= most && /^[\p{Lu}\p{N}«"'“‘¿¡]/u.test(s) && /\p{L}{2}/u.test(s) && !/[.,;:…]$/.test(s)

export function withSigns(text) {
    if (OWN.test(text)) return null
    const lines = text.split('\n'), blocks = []; let now = null
    const close = () => { now = null }, add = (kind, line) => { if (now?.kind !== kind) blocks.push(now = { kind, lines: [] }); now.lines.push(line) }, tabs = l => l === undefined || DOT.test(l.trim()) || LINE.test(l.trim()) || NUMBER.test(l.trim()) || !l.trim() ? 0 : l.split('\t').length - 1
    for (let i = 0; i < lines.length; i++) {
        const n = tabs(lines[i]); if (n && !/^\t/.test(lines[i]) && (tabs(lines[i + 1]) === n || (now?.kind === 'table' && now.n === n))) { if (now?.n !== n) close(); add('table', lines[i].split('\t').map(c => c.trim())); now.n = n; continue } if (now?.kind === 'table') close()
        const l = lines[i].trim().replace(/[\t\u00a0]+/g, ' '); if (!l) { close(); continue }
        if (DOT.test(l) || (LINE.test(l) && (LINE.test((lines[i + 1] ?? '').trim()) || now?.kind === 'dots'))) add('dots', l.replace(DOT, '').replace(LINE, '')); else if (NUMBER.test(l)) { if (now?.kind === 'numbers' && +NUMBER.exec(l)[1] !== +NUMBER.exec(now.lines.at(-1))[1] + 1) close(); add('numbers', l) } else add('words', l)
    }
    /* A letter program gives each paragraph as one long line, with no empty line between. A mail is broken at about the same width. An address has short lines. */
    const out = []; for (const b of blocks) {
        if (b.kind === 'numbers' && b.lines.length < 2) { const before = out.at(-1), k = +NUMBER.exec(b.lines[0])[1]; if (before?.kind === 'numbers' && k === +NUMBER.exec(before.lines.at(-1))[1] + 1) before.lines.push(b.lines[0]); else out.push(b); continue }
        if (b.kind === 'words' && b.lines.some(l => l.length > 100)) out.push(...b.lines.map(l => ({ kind: 'words', lines: [l] }))); else out.push(b)
    }
    const one = b => b && ['words', 'numbers'].includes(b.kind) && b.lines.length === 1 ? b.lines[0] : null, full = b => b && (b.kind === 'table' || b.kind === 'dots' || b.lines.length > 1 || b.lines[0].length > 70), greets = out.findIndex((b, i) => i < 8 && i < out.length - 1 && one(b) && /^\D{3,60},$/.test(one(b)))
    const level = (b, i) => { const l = one(b); if (!l || i === out.length - 1) return 0; if (greets >= 0) return i === greets - 1 && short(l, 90) && !DATE.test(l) ? 1 : 0; if (i === 0) return short(l, 90) && !DATE.test(l) ? 1 : 0; return short(l, 70) && !DATE.test(l) && full(out[i + 1]) ? 2 : 0 }
    const cell = c => safe(c).replace(/\|/g, '\\|'), row = r => `| ${r.map(cell).join(' | ')} |`
    return out.map((b, i) => {
        const h = level(b, i); if (h) return '#'.repeat(h) + ' ' + b.lines[0].replace(/[\\<`]/g, '\\$&')
        if (b.kind === 'dots') return b.lines.map(l => '- ' + safe(l)).join('\n'); if (b.kind === 'numbers' && b.lines.length > 1) return b.lines.map(l => `${NUMBER.exec(l)[1]}. ${safe(l.replace(NUMBER, ''))}`).join('\n')
        if (b.kind === 'table') { const right = b.lines[0].map((_, c) => b.lines.slice(1).every(r => /^[-+]?[£$€]?\s?\d[\d.,\s]*[%€£$]?$/.test(r[c]))); return [row(b.lines[0]), `|${right.map(r => r ? '--:' : '---').join('|')}|`, ...b.lines.slice(1).map(row)].join('\n') }
        const wide = Math.max(...b.lines.map(l => l.length)); return b.lines.map((l, k) => safe(l) + (k === b.lines.length - 1 ? '' : wide >= 50 && l.length >= wide * .6 ? '\n' : '  \n')).join('')
    }).join('\n\n') + '\n'
}
