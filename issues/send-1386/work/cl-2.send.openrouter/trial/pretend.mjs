/* pretend.mjs: a made-up model. No model is behind it: it looks for a few words in the question. It gets the same words as a real one would, and nothing else, so it cannot know a row. asked keeps them, for the tests. */
export const asked = [], WAIT = 700
/** Answers that are not in the form, or that try something. Each one has to be dropped whole. */
export const BAD = {
    code: '{"steps":[{"do":"chart","kind":"bars","along":0,"up":2,"each":null,"how":"sum","run":"fetch(\'https://example.org\')"}]}', step: '{"steps":[{"do":"send","to":"https://example.org"},{"do":"chart","kind":"bars","along":0,"up":2,"each":null,"how":"sum"}]}',
    words: 'Here is your chart! {"steps":[{"do":"chart","kind":"bars","along":0,"up":2,"each":null,"how":"sum"}]}', column: '{"steps":[{"do":"chart","kind":"bars","along":0,"up":99,"each":null,"how":"sum"}]}', page: '{"steps":[{"do":"chart","kind":"<img src=x onerror=alert(1)>","along":0,"up":2,"each":null,"how":"sum"}]}',
}
export async function pretend(text, { bad = '', signal } = {}) {
    asked.push(text); await new Promise((done, no) => { const t = setTimeout(done, WAIT); signal?.addEventListener('abort', () => { clearTimeout(t); no(new DOMException('stopped', 'AbortError')) }, { once: true }) }); if (bad) return BAD[bad]
    const q = JSON.parse(text.match(/The question: (".*")$/)[1]).toLowerCase(), plain = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase(), columns = [...text.matchAll(/^(\d+): (".*") \((numbers|dates|words)\)$/gm)].map(m => ({ i: +m[1], name: plain(JSON.parse(m[2])), kind: m[3] })), p = plain(q)
    const at = c => { const word = c.name.replace(/[^\p{L}\p{N}]+/gu, ' ').trim(), m = word && p.match(new RegExp(`(?<![\\p{L}\\p{N}])${word.replace(/s$/, '')}(s|es)?(?![\\p{L}\\p{N}])`, 'u')); return m ? m.index : -1 }
    const named = columns.filter(c => at(c) >= 0).sort((a, b) => at(a) - at(b)), each = named.find(c => c.kind !== 'numbers' && /(each|every|per|cada)\s+(one\s+)?$/.test(p.slice(0, at(c)))), rest = named.filter(c => c !== each && c.kind !== 'numbers'), count = /how many|quant[oa]s/.test(p)
    const along = rest[0] ?? columns.find(c => c.kind === 'dates' && c !== each) ?? columns.find(c => c.kind === 'words' && c !== each) ?? each ?? columns[0], up = count ? null : (named.find(c => c.kind === 'numbers' && c !== along) ?? columns.find(c => c.kind === 'numbers' && c !== along))?.i ?? null, steps = []
    const only = q.match(/(?:only|just|só|apenas)\s+(?:the\s+|a\s+|o\s+)?["“]?([\p{L}\p{N}]+)["”]?/u); if (only) { const c = columns.find(c => c.kind === 'words' && c !== along) ?? along; steps.push({ do: 'keep', column: c.i, is: [only[1]] }) }
    const first = p.match(/(?:top|best|biggest|first|melhores|maiores|primeir[oa]s)\s+(\d+)|(\d+)\s+(?:best|biggest|first|melhores|maiores|primeir[oa]s)/); if (first || /biggest|largest|sorted|by size|maior|ordem/.test(p)) steps.push({ do: 'order', by: 'size' }); if (first) steps.push({ do: 'first', n: Math.min(50, Math.max(1, +(first[1] ?? first[2]))) })
    steps.push({ do: 'chart', kind: /\bline|linha/.test(p) ? 'line' : 'bars', along: along.i, up, each: each && each !== along ? each.i : null, how: up === null ? 'count' : /average|mean|media/.test(p) ? 'average' : 'sum' }); return JSON.stringify({ steps })
}
