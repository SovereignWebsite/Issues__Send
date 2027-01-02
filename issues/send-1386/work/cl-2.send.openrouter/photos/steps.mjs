/* steps.mjs: the steps for photos, and how the answer of a model is read. The answer is data. When one thing in it does not fit, the whole of it is dropped. */
import { clean, unlike } from '../trial/names.mjs'
export const MOST = { answer: 2000, parts: 5, text: 40, side: 8000, least: 100, question: 500, dots: 16777216 }
const only = (o, keys) => o !== null && typeof o === 'object' && !Array.isArray(o) && Object.getPrototypeOf(o) === Object.prototype && Object.keys(o).sort().join() === [...keys].sort().join()
const PART = { text: p => only(p, ['part', 'is']) && typeof p.is === 'string' && p.is.trim().length > 0 && p.is.length <= MOST.text, date: p => only(p, ['part', 'as']) && ['day', 'month', 'year'].includes(p.as), number: p => only(p, ['part', 'each']) && ['all', 'day'].includes(p.each), old: p => only(p, ['part']) }
const own = (o, k) => typeof k === 'string' && Object.hasOwn(o, k) ? o[k] : null
const FORM = {
    order: s => only(s, ['do', 'by']) && ['date', 'name', 'chosen'].includes(s.by),
    name: s => only(s, ['do', 'parts']) && Array.isArray(s.parts) && s.parts.length > 0 && s.parts.length <= MOST.parts && s.parts.every(p => own(PART, p?.part)?.(p)) && ['text', 'date', 'number', 'old'].every(k => s.parts.filter(p => p.part === k).length < 2),
    size: s => only(s, ['do', 'longest']) && Number.isInteger(s.longest) && s.longest >= MOST.least && s.longest <= MOST.side,
    format: s => only(s, ['do', 'as']) && ['jpeg', 'webp', 'png'].includes(s.as),
}
export const fits = steps => Array.isArray(steps) && steps.length > 0 && steps.length <= 4 && steps.every(s => own(FORM, s?.do)?.(s)) && new Set(steps.map(s => s.do)).size === steps.length ? steps : null
export function read(answer) { if (typeof answer !== 'string' || answer.length > MOST.answer) return null; let o; try { o = JSON.parse(answer) } catch { return null } return only(o, ['steps']) ? fits(o.steps) : null }
/** What the model is asked: the question, and nothing about the photos. No name of a file, no date, not even how many. */
export const asking = question => `You choose steps for renaming and resizing photos. Answer with JSON only, in exactly this form, and nothing else:
{"steps":[…]}
The steps, each at most once. Leave out what the question does not ask for:
{"do":"order","by":"date", "name" or "chosen"}
{"do":"name","parts":[…]}: the parts of the new name, each kind at most once: {"part":"text","is":"<at most ${MOST.text} letters>"}, {"part":"date","as":"day", "month" or "year"}, {"part":"number","each":"all" or "day"}, {"part":"old"} for the old name
{"do":"size","longest":<${MOST.least} to ${MOST.side}, the longest side>}. 1600 is small enough for a mail.
{"do":"format","as":"jpeg", "webp" or "png"}
The question: ${JSON.stringify(question)}`

const LONG = { day: 10, month: 7, year: 4 }, END = { jpeg: 'jpg', png: 'png', webp: 'webp' }
/** What will come out, before anything is made. photos: [{ name, at, width, height, kind }]; at: '2026-08-03 10:12:00' or null. Gives [{ photo, name, width, height, kind }] in the new order. */
export function will(photos, steps, word = 'photo', noDate = 'no-date') {
    const step = k => steps.find(s => s.do === k), by = step('order')?.by ?? 'chosen', list = [...photos], names = new Intl.Collator('en', { numeric: true }); if (by === 'name') list.sort((a, b) => names.compare(a.name, b.name)); if (by === 'date') list.sort((a, b) => a.at && b.at ? a.at < b.at ? -1 : a.at > b.at ? 1 : 0 : a.at ? -1 : b.at ? 1 : 0)
    const parts = step('name')?.parts ?? [{ part: 'old' }], most = step('size')?.longest ?? Infinity, given = new Set(), count = new Map(), total = new Map(), group = p => parts.some(x => x.part === 'number' && x.each === 'day') ? p.at?.slice(0, 10) ?? '' : ''; for (const p of list) total.set(group(p), (total.get(group(p)) ?? 0) + 1)
    return list.map(p => {
        const g = group(p), n = (count.get(g) ?? 0) + 1; count.set(g, n); const name = clean(parts.map(x => x.part === 'text' ? clean(x.is, '') : x.part === 'date' ? p.at?.slice(0, LONG[x.as]) ?? noDate : x.part === 'number' ? String(n).padStart(Math.max(2, String(total.get(g)).length), '0') : clean([...p.name.replace(/\.[^.]{1,5}$/, '')].slice(0, 30).join(''), '')).filter(Boolean).join('-'), word)
        const small = Math.min(1, most / Math.max(p.width, p.height), Math.sqrt(MOST.dots / (p.width * p.height))), kind = step('format')?.as ?? (p.kind === 'gif' ? 'png' : p.kind); return { photo: p, kind, name: unlike(name, END[kind], given), width: Math.max(1, Math.floor(p.width * small + 1e-6)), height: Math.max(1, Math.floor(p.height * small + 1e-6)) }
    })
}
