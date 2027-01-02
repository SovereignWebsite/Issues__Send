/* pretend.mjs: a made-up model, which looks for a few words in the question, and three made-up texts. */
export const asked = [], WAIT = 700
export const BAD = { code: '{"steps":[{"do":"title","is":"Report","run":"fetch(\'https://example.org\')"}]}', step: '{"steps":[{"do":"rewrite","text":1,"is":"Better words"}]}', words: 'Sure! {"steps":[{"do":"contents","show":true}]}', order: '{"steps":[{"do":"order","as":[1,1,2]}]}', long: JSON.stringify({ steps: [{ do: 'title', is: 'x'.repeat(200) }] }) }
export async function pretend(text, { bad = '', signal } = {}) {
    asked.push(text); await new Promise((done, no) => { const t = setTimeout(done, WAIT); signal?.addEventListener('abort', () => { clearTimeout(t); no(new DOMException('stopped', 'AbortError')) }, { once: true }) }); if (bad) return BAD[bad]
    const [, titles, q] = text.match(/to you: (\[.*\])\nThe question: (".*")$/).map((x, i) => i ? JSON.parse(x) : x), flat = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase(), p = flat(q.replace(/["“][^"”]*["”]/g, '')), steps = [], said = q.match(/["“]([^"”]{1,120})["”]/)?.[1], n = +(p.match(/(?:text|texto) (\d+)/)?.[1] ?? 0)
    if (said) steps.push(n ? { do: 'name', text: n, is: said } : { do: 'title', is: said }); const at = /first|primeiro/.test(p) ? titles.findIndex(t => flat(t).split(/\W+/).some(w => w.length > 3 && p.includes(w))) : -1; if (at >= 0) steps.push({ do: 'order', as: [at + 1, ...titles.map((_, i) => i + 1).filter(i => i !== at + 1)] })
    if (/contents|indice/.test(p)) steps.push({ do: 'contents', show: !/without|no contents|\bsem\b/.test(p) }); if (/article|artigo/.test(p)) steps.push({ do: 'look', as: 'article' }); return JSON.stringify({ steps: steps.length ? steps : [{ do: 'contents', show: true }] })
}
/** Three made-up texts: a table without any sign, one with headings, and a short one. */
export const THREE = {
    en: [['costs.txt', `What the garden cost

We spent less than we had planned. The water was the largest part, because June was dry.

What\tPlanned\tSpent
Water\t240\t310
Seeds\t120\t95
Tools\t200\t118
Together\t560\t523

What we can save next year

- Collect rain from the roof of the shed
- Share the large tools with the school
- Swap seeds in February
`], ['harvest.md', `# What grew in 2026

The beds gave **412 kilos**, a third more than the year before.

## The best beds

1. Beans, 96 kilos
2. Pumpkins, 88 kilos
3. Tomatoes, 71 kilos

## What did not work

The carrots had too little sand. The lettuce was eaten by snails in May, and again in June.

### What we try next

Carrots in a raised bed, and a small pond for the frogs.
`], ['summary.txt', `Summary

Thirty-one neighbours worked in the garden in 2026. It gave more than ever, and it cost less than planned. For 2027 we ask for two things: a tank for the rain, and a second gate.
`]],
    pt: [['custos.txt', `Quanto custou a horta

Gastámos menos do que tínhamos previsto. A água foi a maior parte, porque junho foi seco.

O quê\tPrevisto\tGasto
Água\t240\t310
Sementes\t120\t95
Ferramentas\t200\t118
No total\t560\t523

O que podemos poupar no próximo ano

- Recolher a chuva do telhado da arrecadação
- Partilhar as ferramentas grandes com a escola
- Trocar sementes em fevereiro
`], ['colheita.md', `# O que cresceu em 2026

Os canteiros deram **412 quilos**, mais um terço do que no ano anterior.

## Os melhores canteiros

1. Feijão, 96 quilos
2. Abóboras, 88 quilos
3. Tomates, 71 quilos

## O que não resultou

As cenouras tinham pouca areia. Os caracóis comeram as alfaces em maio, e outra vez em junho.

### O que vamos tentar

Cenouras num canteiro elevado, e um pequeno lago para as rãs.
`], ['resumo.txt', `Resumo

Trinta e um vizinhos trabalharam na horta em 2026. Deu mais do que nunca, e custou menos do que o previsto. Para 2027 pedimos duas coisas: um depósito para a chuva e um segundo portão.
`]],
}
