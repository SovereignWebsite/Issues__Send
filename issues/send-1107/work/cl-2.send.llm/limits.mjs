/** Limits for a model: which ones, how much money, until when. #1107, v0.1.0. By cl-2.send.llm@dinis.
 *
 * No network, no storage and no page in here. Three things go in: a policy (what somebody wrote down), what the service itself says about
 * the key, and the time. A policy is a wish. Who holds a limit is read from what the service says, and never from the policy.
 *
 * What the service says, one plain object:
 *   { money: { limit, left, resets }, ends, models, asked }
 *   limit and left in dollars; resets: 'day', 'week', 'month' or null; ends and asked: a time; models: a list of names.
 *   null: the service says that it holds no such limit. Left out: it did not say. Both mean that the service does not hold it.
 */
export const SCHEMA = 'limits/0.1'
export const KINDS = ['text', 'picture', 'sound'], EACH = ['day', 'week', 'month']
/** So long what the service said may be used, in milliseconds. After that it is asked again. */
export const FRESH = 600000
const DUST = 1e-9          // 0.1 + 0.2 is a little more than 0.3 for a computer

export class Unreadable extends Error { constructor(field, why) { super(`${field}: ${why}`); this.name = 'Unreadable'; this.field = field } }

const own = x => x !== null && typeof x === 'object' && !Array.isArray(x)
const dollars = x => typeof x === 'number' && Number.isFinite(x) && x >= 0
const ID = /^[A-Za-z0-9][A-Za-z0-9._:/-]{0,99}$/
const ODD = /[\p{Cc}\p{Cf}\p{Zl}\p{Zp}\p{Co}\p{Cn}]/u          // signs that one does not see, or that turn the text around
const TIME = /^\d{4}-\d\d-\d\dT\d\d:\d\d(:\d\d(\.\d{1,3})?)?Z$/

/** A time in milliseconds, or NaN. Only UTC, and only a day that there is: 30 February is none. */
export const time = x => { if (typeof x !== 'string' || !TIME.test(x)) return NaN; const t = Date.parse(x); return t >= 0 && new Date(t).toISOString().slice(0, 16) === x.slice(0, 16) ? t : NaN }

const only = (o, names, where) => { for (const k of Object.keys(o)) if (!names.includes(k)) throw new Unreadable(where ? `${where}.${k}` : k, 'not known here') }
const words = (x, field, most) => { if (typeof x !== 'string' || !x.trim() || x.length > most || ODD.test(x)) throw new Unreadable(field, `a text of 1 to ${most} letters`); return x.trim() }

/** Reads a policy, as a text or as an object, and gives back a new one that cannot be changed. It refuses what it does not understand:
 *  a limit that a page silently leaves out is worse than a page that does not open. */
export function read(policy) {
    let p = policy
    if (typeof p === 'string') { if (p.length > 20000) throw new Unreadable('policy', 'too long'); try { p = JSON.parse(p) } catch { throw new Unreadable('policy', 'not JSON') } }
    if (!own(p)) throw new Unreadable('policy', 'not an object')
    only(p, ['schema', 'set_by', 'for', 'until', 'money', 'models', 'kinds', 'about'])
    if (p.schema !== SCHEMA) throw new Unreadable('schema', `only ${SCHEMA}`)
    if (!Number.isFinite(time(p.until))) throw new Unreadable('until', 'a time in UTC, such as 2027-01-31T18:00Z')
    if (!own(p.money)) throw new Unreadable('money', 'missing'); only(p.money, ['usd', 'each'], 'money')
    if (!dollars(p.money.usd) || p.money.usd === 0 || p.money.usd > 100000) throw new Unreadable('money.usd', 'dollars, more than 0')
    const each = p.money.each ?? null; if (each !== null && !EACH.includes(each)) throw new Unreadable('money.each', EACH.join(', ') + ' or null')
    if (!Array.isArray(p.models) || !p.models.length || p.models.length > 20) throw new Unreadable('models', 'a list of 1 to 20')
    const models = p.models.map((m, i) => { const w = `models.${i}`; if (!own(m)) throw new Unreadable(w, 'not an object'); only(m, ['id', 'name'], w); if (typeof m.id !== 'string' || !ID.test(m.id)) throw new Unreadable(`${w}.id`, 'not a name of a model'); return Object.freeze({ id: m.id, name: words(m.name ?? m.id, `${w}.name`, 100) }) })
    if (new Set(models.map(m => m.id)).size !== models.length) throw new Unreadable('models', 'one stands there twice')
    if (!Array.isArray(p.kinds) || !p.kinds.length || p.kinds.some(k => !KINDS.includes(k)) || new Set(p.kinds).size !== p.kinds.length) throw new Unreadable('kinds', KINDS.join(', '))
    return Object.freeze({
        schema: SCHEMA, set_by: words(p.set_by, 'set_by', 80), for: words(p.for, 'for', 80), until: new Date(time(p.until)).toISOString(),
        money: Object.freeze({ usd: p.money.usd, each }), models: Object.freeze(models), kinds: Object.freeze([...p.kinds]),
        about: p.about === undefined || p.about === null ? null : words(p.about, 'about', 300),
    })
}

/** Is a limit of the service that begins again each `theirs` at least as strict as one for each `ours`? A day lies inside one week and one
 *  month. A week can lie in two months, and then it would have the money of both. */
const covers = (theirs, ours) => theirs === null || theirs === ours || (ours === 'day' && EACH.includes(theirs))

/** Who holds each limit. For each: { what, held, why }
 *  held: 'service', it refuses also when somebody takes the key elsewhere. 'page', a help and no protection. 'nobody', a request to the model.
 *  why: 'said', the service says so. 'none', it says that it has no such limit. 'silent', it did not say. 'wider', its limit lets through
 *  more than the policy. 'never', no service holds this one in a form that a page can check. */
export function holds(policy, says) {
    const s = own(says) ? says : {}, line = (what, why) => ({ what, held: why === 'said' ? 'service' : 'page', why })
    const m = s.money, end = time(s.ends), until = time(policy.until), allowed = new Set(policy.models.map(x => x.id))
    const money = m === null ? 'none' : !own(m) || !dollars(m.limit) || (m.resets !== null && !EACH.includes(m.resets)) ? 'silent' : m.limit <= policy.money.usd && covers(m.resets, policy.money.each) ? 'said' : 'wider'
    const day = s.ends === null ? 'none' : !Number.isFinite(end) ? 'silent' : end <= until ? 'said' : 'wider'
    const models = s.models === null ? 'none' : !Array.isArray(s.models) || s.models.some(x => typeof x !== 'string') ? 'silent' : s.models.every(x => allowed.has(x)) ? 'said' : 'wider'
    return [line('money', money), line('day', day), line('models', models), line('kinds', 'never'), ...policy.about === null ? [] : [{ what: 'about', held: 'nobody', why: 'never' }]]
}

/** When the time of a limit began: midnight UTC of that day, of Monday, or of the first of the month. 0 when it never begins again. */
export function began(each, now) {
    const d = new Date(now), at = n => Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), n)
    return each === 'day' ? at(d.getUTCDate()) : each === 'week' ? at(d.getUTCDate() - (d.getUTCDay() + 6) % 7) : each === 'month' ? at(1) : 0
}

/** What this page has asked, and what it cost. `kept` is what `entries()` gave before; an entry that cannot be read counts as a cost that is
 *  not known. It knows this browser only: what was spent with the same key elsewhere, only the service knows. */
export function book(policy, kept = []) {
    const good = e => own(e) && Number.isFinite(e.at) && (e.usd === null || dollars(e.usd))
    const list = (Array.isArray(kept) ? kept : [null]).map(e => good(e) ? { at: e.at, usd: e.usd } : { at: Infinity, usd: null }), open = new Set()

    /** { usd, unknown, open }: what is known, how many answers have no known cost, and what is held back for questions that still run. */
    const spent = now => {
        const since = began(policy.money.each, now), l = list.filter(e => e.at >= since)
        return { usd: l.reduce((n, e) => n + (e.usd ?? 0), 0), unknown: l.filter(e => e.usd === null).length, open: [...open].reduce((n, o) => n + o.usd, 0) }
    }

    /** May this be asked now? { yes: true } or { yes: false, by, held }. by: the limit that says no.
     *  most: the most that it can cost in dollars, or null when nobody can say. */
    function may({ model, kind, most = null }, says, now) {
        const no = (by, held) => ({ yes: false, by, held }), s = own(says) ? says : {}, asked = time(s.asked)
        if (!Number.isFinite(now)) return no('time', 'page')
        if (now >= time(policy.until)) return no('day', 'page')
        if (!policy.models.some(m => m.id === model)) return no('models', 'page')
        if (!policy.kinds.includes(kind)) return no('kinds', 'page')
        if (!(asked <= now + 60000 && now - asked <= FRESH)) return no('asked', 'page')
        if (typeof s.ends === 'string' && !(now < time(s.ends))) return no('day', 'service')
        if (Array.isArray(s.models) && !s.models.includes(model)) return no('models', 'service')
        const byService = holds(policy, s)[0].held === 'service', left = own(s.money) && dollars(s.money.left) ? s.money.left : null
        if (most !== null && !dollars(most)) return no('cost', 'page')
        if (own(s.money) && typeof s.money.left === 'number' && (s.money.left <= 0 || (left !== null && most !== null && most + spent(now).open > left + DUST))) return no('money', 'service')
        const x = spent(now)
        if (x.usd + x.open + (most ?? 0) > policy.money.usd + DUST || x.usd >= policy.money.usd - DUST) return no('money', 'page')
        if (!byService && (most === null || x.unknown)) return no('cost', 'page')          // the page cannot hold a sum that it does not know
        return { yes: true }
    }

    /** Asks for leave, and holds the money back until `done`. So two questions at once cannot both use the last dollar.
     *  done(usd): what it cost. Without a number the cost is not known, and that is written down too. Only the first one counts. */
    function ask(what, says, now) {
        const a = may(what, says, now); if (!a.yes) return a
        const hold = { usd: what.most ?? 0 }; open.add(hold); let over = false
        return { yes: true, done(usd, at = now) { if (over) return; over = true; open.delete(hold); list.push({ at, usd: dollars(usd) ? usd : null }) } }
    }
    return { may, ask, spent, entries: () => list.map(e => ({ at: Number.isFinite(e.at) ? e.at : null, usd: e.usd })) }
}
