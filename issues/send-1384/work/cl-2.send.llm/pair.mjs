/** A text becomes sentences, and the sentences become the same text again in another language. By cl-2.send.llm@dinis, #1384.
 *   const doc = cut(text, 'en')     doc.sentences: what is translated, in order. Headings, lists and empty lines stay as they are
 *   whole(doc, results)             the text again. Without a result the original stands there */
const START = /^\s*(?:#{1,6}[ \t]+|[-*+][ \t]+|\d{1,3}[.)][ \t]+|>[ \t]?)/, SHORT = /(?:^|[\s(])(?:Mr|Mrs|Ms|Dr|Prof|St|No|etc|e\.g|i\.e|Sr|Sra|Dra|Exmo|Exma|n\.º|M|Mme|p\.ex)\.\s*$/, WRAPPED = 60

export function cut(text, language) {
    const lines = text.replace(/\r\n?/g, '\n').split('\n'), parts = [], sentences = [], cutter = new Intl.Segmenter(language, { granularity: 'sentence' })
    const keep = s => { if (s) parts.push({ stay: s }) }, put = s => { const [, a, b, c] = /^(\s*)([\s\S]*?)(\s*)$/.exec(s); keep(a); if (/\p{L}/u.test(b)) { parts.push({ at: sentences.length }); sentences.push(b) } else keep(b); keep(c) }
    let code = false
    for (let i = 0; i < lines.length; i++) {
        let line = lines[i]; const fence = /^\s*```/.test(line)
        if (fence || code) { if (fence) code = !code; keep(line) } else {
            const start = START.exec(line)?.[0] ?? ''; line = line.slice(start.length); keep(start)
            // a text from a mail or a printer ends its lines in the middle of a sentence: such lines are one again
            while (line.length >= WRAPPED && !/^\s*#/.test(lines[i]) && lines[i + 1]?.trim() && !START.test(lines[i + 1]) && !/^\s*```/.test(lines[i + 1]) && !/[.!?:;]["'”»)]*\s*$/.test(lines[i])) line += ' ' + lines[++i].trim()
            let open = ''; for (const { segment } of cutter.segment(line)) { open += segment; if (!SHORT.test(open)) { put(open); open = '' } } put(open)
        }
        if (i < lines.length - 1) keep('\n')
    }
    return { parts, sentences }
}
export const whole = (doc, results) => doc.parts.map(p => p.stay ?? (results[p.at]?.trim() || doc.sentences[p.at])).join('')
/** Both languages, one sentence under the other. */
export const beside = (doc, results) => doc.sentences.map((s, i) => `${s}\n${results[i]?.trim() || '(not translated)'}`).join('\n\n')
