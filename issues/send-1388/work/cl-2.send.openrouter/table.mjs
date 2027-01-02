/* table.mjs: a table from a spreadsheet, as lines that one can read: "January: 48". Here in the browser. Nothing is counted, left out or put right. */
const cells = (line, by) => { const out = ['']; let inside = false; for (let i = 0; i < line.length; i++) { const c = line[i]; if (c === '"' && inside && line[i + 1] === '"') { out[out.length - 1] += c; i++ } else if (c === '"') inside = !inside; else if (c === by && !inside) out.push(''); else out[out.length - 1] += c } return out.map(x => x.trim()) }
/** The sign between the cells: a tab (pasted), a semicolon or a comma (a file). A comma only when each line has as many of them, because a comma also stands in sentences. null: these are lines already. */
function between(lines) { for (const by of ['\t', ';', ',']) { const n = lines.map(l => cells(l, by).length); if (n[0] > 1 && n.every(x => x === n[0])) return by } return null }
export function lines(text) {
    const all = String(text ?? '').split(/\r\n?|\n/).filter(l => l.trim()), by = all.length ? between(all) : null; if (!by) return all.join('\n')
    return all.map(l => cells(l, by)).filter(c => c.some(Boolean)).map((c, i) => i === 0 && !c.slice(1).some(x => /\d/.test(x)) ? c.filter(Boolean).join(', ') : `${c[0]}: ${c.slice(1).join(', ')}`).join('\n')
}
/** A text file, also one that an older program wrote. null: this is no text. */
export function read(bytes) { let t; try { t = new TextDecoder('utf-8', { fatal: true }).decode(bytes) } catch { t = new TextDecoder('windows-1252').decode(bytes) } return /[\0-\x08\x0e-\x1a\x1c-\x1f]/.test(t) ? null : t.replace(/^\uFEFF/, '') }
