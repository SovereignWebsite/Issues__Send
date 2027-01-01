/** Looks at one sentence and its translation with plain code, and says what does not fit. No model, no network. By cl-2.send.llm@dinis, #1384.
 *
 *   check(source, result, { from, to, keep }) gives a list of { kind, was, is }:
 *     'empty'    there is no translation                 'number'  a number is missing, or another one came
 *     'day'      a day of the week or a month            'hour'    5 became 17, or the other way round
 *     'clock'    a time with no word for morning or afternoon: some languages count to 24. Nothing is wrong yet, a person looks
 *     'name'     a word that should stay as it is does not stand there
 *
 * It finds what it knows: numbers up to 999,999 in digits or words, days and months, in English, Portuguese and French. An empty list does NOT mean that the
 * translation is right. "One", "um" and "un" are left out, because they are also "a"; so are words with two meanings, such as "neuf". */
export const LANGUAGES = { en: 'English', pt: 'Portuguese', fr: 'French' }
const list = s => s.split(' ')
const COUNT = {
    en: ['zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen', 'twenty thirty forty fifty sixty seventy eighty ninety'],
    pt: ['zero um dois três quatro cinco seis sete oito nove dez onze doze treze catorze quinze dezasseis dezassete dezoito dezanove', 'vinte trinta quarenta cinquenta sessenta setenta oitenta noventa'],
    fr: ['zéro un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dix-sept dix-huit dix-neuf', 'vingt trente quarante cinquante soixante'],
}
const MORE = {
    en: { first: 1, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7, eighth: 8, ninth: 9, tenth: 10, eleventh: 11, twelfth: 12, twentieth: 20, thirtieth: 30, hundred: 100, thousand: 1000 },
    pt: { uma: 1, duas: 2, dezesseis: 16, dezessete: 17, dezenove: 19, quatorze: 14, primeiro: 1, terceiro: 3, quarto: 4, quinto: 5, sexto: 6, sétimo: 7, oitavo: 8, nono: 9, décimo: 10, cem: 100, cento: 100, duzentos: 200, duzentas: 200, trezentos: 300, trezentas: 300, quatrocentos: 400, quinhentos: 500, seiscentos: 600, setecentos: 700, oitocentos: 800, novecentos: 900, mil: 1000 },
    fr: { une: 1, premier: 1, troisième: 3, quatrième: 4, cinquième: 5, sixième: 6, septième: 7, huitième: 8, neuvième: 9, dixième: 10, vingts: 20, cent: 100, cents: 100, mille: 1000 },
}
const WORDS = Object.fromEntries(Object.keys(COUNT).map(l => [l, new Map([...list(COUNT[l][0]).map((w, i) => [w, i]), ...list(COUNT[l][1]).map((w, i) => [w, 20 + 10 * i]), ...Object.entries(MORE[l])])]))
const MAYBE = { en: [], pt: ['quarto', 'sexto'], fr: ['neuf'] }, AND = { en: 'and', pt: 'e', fr: 'et' }, HALF = { en: 'half', pt: 'meia', fr: 'demie' }
const DAYS = {
    en: list('monday tuesday wednesday thursday friday saturday sunday'), pt: ['segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado', 'domingo'], fr: list('lundi mardi mercredi jeudi vendredi samedi dimanche'),
}
const MONTHS = {
    en: list('january february march april may june july august september october november december'), pt: list('janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro'),
    fr: list('janvier février mars avril mai juin juillet août septembre octobre novembre décembre'),
}
const PARTS = { en: /\b(a\.?m|p\.?m|morning|afternoon|evening|night|noon)\b/i, pt: /(manhã|tarde|noite|meio-dia)/i, fr: /(matin|après-midi|soir|nuit|midi)/i }
const SPLIT = /\d{1,3}(?:[ \u00a0\u202f.,]\d{3})+(?:[.,]\d{1,2})?(?!\d)|\d+(?:[.,]\d+)?|[\p{L}]+(?:-[\p{L}]+)*/gu

/** 1,200 and 1 200 and 1.200 are the same; 3,5 is 3.5. */
const digits = w => { const m = /^(\d{1,3}(?:[ \u00a0\u202f.,]\d{3})+)(?:[.,](\d{1,2}))?$/.exec(w); return m ? +`${m[1].replace(/\D/g, '')}.${m[2] ?? 0}` : +w.replace(',', '.') }

/** { sure, maybe, clock }: the numbers in a text. A time is two numbers, 5:30 is 5 and 30. */
export function numbers(text, l) {
    const sure = [], maybe = [], W = WORDS[l]; let clock = false, n = null, doubt = false, low = 0
    const end = () => { if (n !== null) (doubt ? maybe : sure).push(n); n = null; doubt = false; low = 0 }
    const parts = (text.normalize('NFC').toLowerCase().match(SPLIT) ?? []).flatMap(w => /\d/.test(w) || W.has(w) || !w.includes('-') || (l === 'pt' && w.endsWith('-feira')) ? [w] : w.split('-'))
    for (let i = 0; i < parts.length; i++) {
        const w = parts[i]
        if (/^\d/.test(w)) { end(); sure.push(digits(w)); continue }
        if (w === HALF[l]) { if (l === 'en' && parts[i + 1] === 'past') { clock = true; sure.push(30); i++ } else if (l !== 'en' && n !== null) { end(); clock = true; sure.push(30) } else end(); continue }
        if (n !== null && (w === AND[l] || (l === 'fr' && /^heures?$/.test(w) && parts[i + 2] === 'demie'))) continue
        const v = W.get(w); if (v === undefined) { end(); continue }
        if (n === null) { n = v; doubt = MAYBE[l].includes(w); low = v } else if (v === 1000) { n *= 1000; low = 1000 } else if (v === 100 && n < 10) { n = (n || 1) * 100; low = 100 } else if (v === 100 && n % 1000 === 0) { n += 100; low = 100 } else if (v === 100 && n > 1000 && low < 10) { n += low * 99; low = 100 }
        else if (l === 'fr' && low === 4 && v === 20) { n += 76; low = 80 } else if ((low >= 20 && low < 100 && v < ([60, 80].includes(low) && l === 'fr' ? 20 : 10) && v) || (low >= 100 && v && v < low) || (l === 'fr' && low === 10 && n > 69 && v > 6 && v < 10)) { n += v; low = v } else { end(); n = v; low = v; doubt = MAYBE[l].includes(w) }
        if (n !== v) doubt = false
    }
    end(); if (/\d{1,2}\s?[:h]\s?\d{2}\b/.test(text) || /\d\s?h\b/.test(text) || /\bo.clock\b/i.test(text) || (l === 'fr' && /\bheures?\b/i.test(text))) clock = true
    return { sure, maybe, clock }
}
const calendar = (text, l) => {
    const t = text.normalize('NFC'), sure = [], maybe = []
    for (const [set, big] of [[DAYS[l], 0], [MONTHS[l], 10]]) set.forEach((w, i) => { for (const m of t.matchAll(new RegExp(`(?<![\\p{L}-])${w}(-feira)?(?![\\p{L}-])`, 'giu'))) (l === 'pt' && !big && i < 5 && !m[1]) || (l === 'en' && /^(may|march)$/.test(m[0])) || (l === 'fr' && m[0] === 'Mars') ? maybe.push(big + i) : sure.push(big + i) })
    return { sure, maybe }
}
const called = (i, l) => { const w = i < 10 ? DAYS[l][i] : MONTHS[l][i - 10]; return l === 'en' ? w[0].toUpperCase() + w.slice(1) : w }
/** What is surely on one side and not on the other. 1 is left out. */
function apart(a, b) {
    const left = (x, y) => { const pool = [...y.sure, ...y.maybe]; return x.sure.filter(v => { const i = pool.indexOf(v); if (i >= 0) pool.splice(i, 1); return i < 0 }) }
    return { gone: left(a, b), came: left(b, a) }
}

export function check(source, result, { from, to, keep = [] }) {
    if (!result.trim()) return [{ kind: 'empty' }]
    const found = [], a = numbers(source, from), b = numbers(result, to), n = apart(a, b), one = x => x !== 1
    let gone = n.gone.filter(one), came = n.came.filter(one)
    for (const g of [...gone]) { const c = came.find(c => Math.abs(c - g) === 12 && (a.clock || b.clock)); if (c !== undefined) { found.push({ kind: 'hour', was: String(g), is: String(c) }); gone.splice(gone.indexOf(g), 1); came.splice(came.indexOf(c), 1) } }
    if (gone.length || came.length) found.push({ kind: 'number', was: gone.join(', '), is: came.join(', ') })
    const d = apart(calendar(source, from), calendar(result, to)); if (d.gone.length || d.came.length) found.push({ kind: 'day', was: d.gone.map(i => called(i, from)).join(', '), is: d.came.map(i => called(i, to)).join(', ') })
    if (a.clock && !PARTS[from].test(source) && !found.some(f => f.kind === 'hour')) found.push({ kind: 'clock' })
    const has = (t, w) => new RegExp(`(?<![\\p{L}\\p{N}])${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\p{N}])`, 'u').test(t.normalize('NFC'))
    for (const w of keep.map(w => w.normalize('NFC').trim()).filter(Boolean)) if (has(source, w) && !has(result, w)) found.push({ kind: 'name', was: w })
    return found
}
/** Words that look like names: a capital letter in the middle of a sentence, and no day, month or "I". A proposal, and the person changes it. */
export function names(sentences, l) {
    const no = new Set([...DAYS[l], ...MONTHS[l], 'i']), got = new Set()
    for (const s of sentences) for (const m of s.normalize('NFC').matchAll(/(?<=[\p{L}\p{N},;:)]\s)\p{Lu}[\p{L}'’-]*(?: \p{Lu}[\p{L}'’-]*)*/gu)) { const w = m[0].replace(/['’]s$/, ''); if (!no.has(w.toLowerCase()) && !/^I['’]/.test(w)) got.add(w) }
    return [...got]
}
