/* join.mjs: several texts become one report. Their words stay as they are: a text gives its first heading as its title, and its other headings move below that. The PDF and the table of contents are made by make-pdf.mjs of cl-2.send.tools. */
import { marked } from '../../../../send-1383/work/cl-2.send.tools/trial/vendor/marked.esm.js'
import { textOf } from '../../../../send-1383/work/cl-2.send.tools/trial/make-pdf.mjs'
import { withSigns } from '../../../../send-1383/work/cl-2.send.tools/trial/plain-text.mjs'
export const MOST = { texts: 20, bytes: 1e6, letters: 300000, title: 120 }
const line = s => String(s).replace(/[\p{Cc}\p{Cf}\s]+/gu, ' ').trim(), short = s => [...line(s)].slice(0, MOST.title).join('').trim()
const each = (tokens, f) => { for (const t of tokens ?? []) { f(t); each(t.tokens, f); each(t.items, f); for (const c of [...t.header ?? [], ...(t.rows ?? []).flat()]) each(c.tokens, f) } }

/** One text: { title, tokens, words, heads, pictures, found }. found: the text had no signs, so its headings, lists and tables were found by plain rules. plainly: do not look for them. */
export function part(name, text, plainly = false) {
    const t = String(text).replace(/\r\n?/g, '\n'), detected = withSigns(t), signs = plainly ? null : detected
    // The first detected heading is the section title in both modes. Leave every later line untouched in plain mode.
    const firstLine = plainly && detected?.startsWith('# ') ? detected.split('\n', 1)[0] : null
    const source = firstLine ? t.replace(/^\s*[^\n]+/, () => firstLine) : signs ?? t
    let tokens = marked.lexer(source), title = ''; const first = tokens.findIndex(x => x.type !== 'space')
    if (tokens[first]?.type === 'heading') { title = short(textOf(tokens[first].tokens)); if (title) tokens = tokens.slice(first + 1) }
    let heads = 0, pictures = 0, least = 6; each(tokens, x => { if (x.type === 'heading') { heads++; least = Math.min(least, x.depth) } if (x.type === 'image') pictures++ }); const down = list => list?.map(x => ({ ...x, ...x.type === 'heading' && { depth: Math.min(6, x.depth - least + 3) }, ...x.tokens && x.type !== 'heading' && { tokens: down(x.tokens) }, ...x.items && { items: down(x.items) } }))
    const all = signs ?? t; return { title: title || short(name.replace(/\.[^.]{1,8}$/, '')) || name, tokens: down(tokens), words: all.match(/[\p{L}\p{N}][\p{L}\p{N}'’.,-]*/gu)?.length ?? 0, heads, pictures, found: signs !== null && tokens.some(x => ['heading', 'list', 'table'].includes(x.type)) }
}
const heading = (depth, text) => { const safe = line(text).replace(/&/g, '&amp;'); return { type: 'heading', depth, raw: safe, text: safe, tokens: [{ type: 'text', raw: safe, text: safe }] } }
/** The whole report, as the tokens that make-pdf.mjs and web-page.mjs take. */
export const whole = (title, parts) => [heading(1, title), ...parts.flatMap(p => [heading(2, p.title), ...p.tokens])]
