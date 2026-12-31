/* spent.mjs: what was spent at OpenRouter, read with a key that the caller hands in for each call. It only reads: every request is a GET.
 * It keeps nothing, writes no log, and touches no page. The only address is HOST. Written from the documentation of 31 December 2026; never tried with a real key. */
export const HOST = 'https://openrouter.ai/api/v1'
const DAY = 864e5, isObject = x => !!x && typeof x === 'object' && !Array.isArray(x), number = x => typeof x === 'number' && Number.isFinite(x) ? x : null, text = x => typeof x === 'string' && x ? x : null

/** code: 'key' (wrong or ended), 'refused' (this key may not read it), 'rate', 'down', 'network', 'answer' (it cannot be read). It never holds the key or the words of the server. */
export class Fault extends Error { constructor(code) { super(code); this.name = 'Fault'; this.code = code } }
const CODES = { 401: 'key', 403: 'refused', 429: 'rate' }

async function get(path, { key, fetch = globalThis.fetch, signal }) {
    if (typeof key !== 'string' || !/^[\x21-\x7e]+$/.test(key)) throw new Fault('key')
    let r; try { r = await fetch(HOST + path, { method: 'GET', headers: { Authorization: `Bearer ${key}` }, signal, credentials: 'omit', cache: 'no-store', redirect: 'error', referrerPolicy: 'no-referrer' }) } catch { throw new Fault('network') }
    if (!r.ok) throw new Fault(CODES[r.status] ?? 'down'); let j; try { j = await r.json() } catch { throw new Fault('answer') } if (j?.data === undefined) throw new Fault('answer'); return j.data
}
const RESETS = { daily: 'day', weekly: 'week', monthly: 'month' }, WHOSE = { key_limit: 'key', api_key: 'key', workspace_default_key: 'key', member: 'person', workspace_default_member: 'person', workspace: 'workspace' }

/** What a key says of itself, in dollars: { today, week, month, all, limit, left, resets, ends, stops }. Its day, week (from Monday) and month begin at 00:00 UTC.
 *  stops: the limit that stops it first, { whose: 'key' | 'person' | 'workspace', limit, left, resets }, or null when nothing stops it. It can be a budget that others use up too. */
export async function ofKey(o) {
    const d = await get('/key', o); if (!isObject(d)) throw new Fault('answer'); const b = d.effective_budget
    return { today: number(d.usage_daily), week: number(d.usage_weekly), month: number(d.usage_monthly), all: number(d.usage), own: number(d.byok_usage), limit: number(d.limit), left: number(d.limit_remaining), resets: RESETS[d.limit_reset] ?? null, ends: text(d.expires_at),
        stops: isObject(b) && number(b.limit_usd) !== null && number(b.remaining_usd) !== null ? { whose: WHOSE[b.scope] ?? 'other', limit: b.limit_usd, left: Math.max(0, b.remaining_usd), resets: RESETS[b.reset_interval] ?? null } : null }
}
/** The whole account: { bought, used, left }, left is reckoned here. gift: what is left of credit that was given, or null. A fault 'refused' for a member of an organisation who is no admin. */
export async function ofAccount(o) {
    const d = await get('/credits', o), bought = number(d?.total_credits), used = number(d?.total_usage); if (bought === null || used === null) throw new Fault('answer')
    const given = number(d.grant_credits); return { bought, used, left: bought - used, gift: given === null ? null : given - (number(d.grant_usage) ?? 0) }
}

/** Each part of an account where something can be changed, and an address that only reads it. OpenRouter: "Read & Write includes Read Only". So who may not read a part cannot change it. */
export const PARTS = [['/keys', 'your keys'], ['/api-key-tags', 'the tags of your keys'], ['/guardrails', 'your rules'], ['/workspaces', 'your workspaces'], ['/byok', 'your keys of other companies'], ['/observability/destinations', 'where records are sent'], ['/presets', 'your presets'], ['/skills', 'your skills']]
export const LONGEST = 31          // days

/** Is this a key that can only read what was spent? null when it is. Otherwise { why, part? }, and then the caller has to forget it:
 *  'wrong', 'ordinary' (one for asking models), 'team' (of an organisation: it has more parts than PARTS), 'endless', 'long', 'can' (it may read a part, so perhaps change it), 'little' (it cannot read what was spent), 'unsure'.
 *  It asks only by reading, and it takes no answer but a clear refusal (403) as a refusal. One thing stays unproven: Billing may be Read & Write. OpenRouter then allows a purchase only to a key with no other right, and this one has Activity. */
export async function onlyReads({ now = Date.now(), ...o }) {
    let d; try { d = await get('/key', o) } catch (e) { return { why: e.code === 'key' ? 'wrong' : e.code === 'refused' ? 'little' : 'unsure' } }
    if (!isObject(d)) return { why: 'unsure' }; if (d.is_management_key !== true) return { why: d.is_management_key === false ? 'ordinary' : 'unsure' }; if (d.organization_id !== null) return { why: d.organization_id ? 'team' : 'unsure' }
    if (d.expires_at === null) return { why: 'endless' }; const ends = Date.parse(d.expires_at); if (!(ends > now)) return { why: 'unsure' }; if (ends > now + LONGEST * DAY + 36e5) return { why: 'long' }
    if (d.data_policy !== null) return { why: d.data_policy ? 'can' : 'unsure', part: 'your rules' }          // null only for a key that cannot read the rules
    if (!/^[\w-]{1,64}$/.test(d.workspace_id ?? '')) return { why: 'unsure' }
    for (const [path, part] of [...PARTS, [`/workspaces/${d.workspace_id}/budgets`, 'your budgets']]) { try { await get(path, o); return { why: 'can', part } } catch (e) { if (e.code !== 'refused') return { why: e.code === 'answer' ? 'can' : 'unsure', part } } }
    try { await get('/activity', o) } catch (e) { return { why: e.code === 'refused' ? 'little' : 'unsure' } } return null
}

/** The last 30 whole days in UTC, without today: { from, to, all, models: [{ id, usd, times }], days: [{ day, usd, times }] }. Models with the dearest first; each of the 30 days is there, also one with nothing.
 *  own: what was paid to another company with a key of one's own. It is not in the other numbers. */
export async function ofModels({ now = Date.now(), ...o }) {
    const rows = await get('/activity', o); if (!Array.isArray(rows)) throw new Fault('answer')
    const last = Math.floor(now / DAY) * DAY - DAY, name = i => new Date(last - i * DAY).toISOString().slice(0, 10), days = new Map(Array.from({ length: 30 }, (_, i) => [name(29 - i), { usd: 0, times: 0 }])), models = new Map(); let all = 0, own = 0
    for (const r of rows) {
        const usd = number(r?.usage), times = number(r?.requests), id = text(r?.model), day = days.get(String(r?.date).slice(0, 10)); if (usd === null || times === null || id === null) throw new Fault('answer'); if (!day) continue          // a day that ended while we asked
        const m = models.get(id) ?? { usd: 0, times: 0 }; for (const x of [m, day]) { x.usd += usd; x.times += times } models.set(id, m); all += usd; own += number(r.byok_usage_inference) ?? 0
    }
    return { from: name(29), to: name(0), all, own, models: [...models].map(([id, m]) => ({ id, ...m })).sort((a, b) => b.usd - a.usd || (a.id < b.id ? -1 : 1)), days: [...days].map(([day, d]) => ({ day, ...d })) }
}
