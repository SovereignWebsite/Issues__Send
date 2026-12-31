/* pollinations.mjs: makes a picture on the person's own Pollinations account. Apache 2.0.
 *
 *   const service = pollinations({ token: session.token })
 *   const list = await service.models()                              with the price of one picture, before anybody signs in
 *   const { left, until } = await service.limits()                   asked of Pollinations, which holds both
 *   const { blob } = await service.picture({ words, model: list[0].id })
 *
 * blob comes with stands: the public address of the same picture at Pollinations, or null when the answer did not name it.
 * What a page has to say: the words and the picture go to Pollinations and to the maker of the model, NOT encrypted, and the picture stays there at a public address for at least 30 days (STAYS), and longer if somebody opens it again.
 * After a fault with why 'it may be paid', ask again with the same words, model, size and the seed of the fault: then they give the picture that was begun, and do not begin a second one. */
import { MakeFault } from './fault.mjs'
export { MakeFault }

/** bytes: of a picture. wait: milliseconds without a sign of life, for a question and for a picture. */
export const LIMITS = Object.freeze({ words: 4000, bytes: 30 * 1024 * 1024, list: 8 * 1024 * 1024, wait: 30_000, draw: 240_000 })
/** The FEWEST days for which a made picture stands at a public address of theirs: whoever opens it after 15 days begins the 30 anew. Nobody lists it, and whoever has the address can open it. Neither a page nor its key can take it away before. */
export const STAYS = 30
const GEN = 'https://gen.pollinations.ai/', SIZES = ['1024x1024', '1024x768', '768x1024']
const KINDS = [['image/png', [0x89, 0x50, 0x4e, 0x47]], ['image/jpeg', [0xff, 0xd8, 0xff]], ['image/webp', [0x52, 0x49, 0x46, 0x46, , , , , 0x57, 0x45, 0x42, 0x50]]]          // RIFF alone would also be a sound

/** The signal of the caller and an end of our own in one. more(): something came, so the time begins anew. late(): it ended because nothing came. */
function limited(ms, signal) { const c = new AbortController(); let t, late = false; const stop = () => c.abort(), more = () => { clearTimeout(t); t = setTimeout(() => { late = true; c.abort() }, ms) }; if (signal?.aborted) c.abort(); signal?.addEventListener('abort', stop, { once: true }); more(); return { signal: c.signal, more, late: () => late, end() { clearTimeout(t); signal?.removeEventListener('abort', stop) } } }
/** The whole answer as text, and never more than max bytes of it. */
async function textOf(r, max, more) { if (!r.body) return ''; const parts = [], reader = r.body.getReader(); let n = 0; for (;;) { const { done, value } = await reader.read(); if (done) break; more(); n += value.length; if (n > max) { reader.cancel().catch(() => {}); throw new MakeFault('ETOOLARGE') } parts.push(value) } return new Blob(parts).text() }

export function pollinations({ token, fetch = (...a) => globalThis.fetch(...a), wait = LIMITS.wait, draw = LIMITS.draw }) {
    /** One call, and never a second one by itself: a picture that was made is paid, also when its answer got lost. */
    async function call(path, { body, signal, open = false, heard } = {}) {
        if (signal?.aborted) throw new MakeFault('EABORT')
        const headers = { ...(open ? {} : { authorization: `Bearer ${await token()}` }), ...(body ? { 'content-type': 'application/json' } : {}) }, lost = body ? 'it may be paid' : ''
        const until = limited(body ? draw : wait, signal); let r, text
        try { r = await fetch(GEN + path, { method: body ? 'POST' : 'GET', headers, body: body && JSON.stringify(body), signal: until.signal, credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store' }); text = await textOf(r, body ? LIMITS.bytes * 4 / 3 + 65_536 : LIMITS.list, until.more) } catch (e) { throw new MakeFault(e instanceof MakeFault ? e.code : signal?.aborted ? 'EABORT' : 'EOFFLINE', lost || (until.late() ? 'no answer' : '')) } finally { until.end() }
        let a; try { a = JSON.parse(text) } catch { if (r.ok) throw new MakeFault('EDAMAGED', lost) }
        if (r.ok) { heard?.(r.headers); return a } throw faultOf(r.status, a?.error?.code, lost)
    }
    return Object.freeze({
        /** Their own models with ONE price for a picture, the cheapest first, and none that is priced by the megapixel. Asked without the key. all: also those that ask for a paid balance. Models of others ("community") never: their makers have rules of their own for what they get. */
        async models({ all = false, signal } = {}) {
            const list = await call('image/models', { open: true, signal }); if (!Array.isArray(list)) throw new MakeFault('EDAMAGED', 'list')
            return list.filter(m => m?.community === false && m.category === 'image' && m.flat_rate === true && !m.pricing_units && !m.required_safety?.length && m.output_modalities?.includes('image') && m.input_modalities?.includes('text') && m.supported_endpoints?.includes('/v1/images/generations') && /^[\w.:/-]{1,120}$/.test(m.name) && Number(m.pricing?.completionImageTokens) > 0 && (all || m.paid_only === false))
                .map(m => ({ id: m.name, title: String(m.title ?? m.name).slice(0, 80), maker: String(m.publisher ?? '').slice(0, 80), about: String(m.description ?? '').slice(0, 200), price: Number(m.pricing.completionImageTokens), paidOnly: m.paid_only !== false, well: m.health?.status === 'healthy' })).sort((a, b) => a.price - b.price)
        },
        /** What the key may still do, as Pollinations says it. left: dollars, null for no limit. kinds: null for everything. account: rights on the account, which should be none. */
        async limits({ signal } = {}) { const k = await call('account/key', { signal }); if (k?.valid !== true) throw new MakeFault('ESIGNEDOUT'); return { left: k.pollenBudget ?? null, until: k.expiresAt ? Date.parse(k.expiresAt) : null, kinds: k.permissions?.models ?? null, account: k.permissions?.account ?? [] } },
        /** One picture. seed: the same number, words and model give the same picture, also to somebody else, from their store. Without it a new number is taken each time. Each fault after the question went out carries the seed. */
        async picture({ words, model, size = SIZES[0], seed = crypto.getRandomValues(new Uint32Array(1))[0] >>> 1, signal }) {
            if (typeof words !== 'string' || !words.trim() || words.length > LIMITS.words) throw new MakeFault('ECANNOT', 'words'); if (!SIZES.includes(size) || !/^[\w.:/-]{1,120}$/.test(model ?? '')) throw new MakeFault('ECANNOT', 'model or size')
            let link = ''; const a = await call('v1/images/generations', { heard: h => { link = h.get('link') ?? '' }, body: { prompt: words, model, size, n: 1, seed, response_format: 'b64_json' }, signal }).catch(e => { throw Object.assign(e, { seed }) }), text = a?.data?.[0]?.b64_json
            if (typeof text !== 'string') throw new MakeFault('EDAMAGED', 'it may be paid'); if (text.length > LIMITS.bytes * 4 / 3 + 4) throw new MakeFault('ETOOLARGE', 'it may be paid')
            let bytes; try { bytes = Uint8Array.from(atob(text), c => c.charCodeAt(0)) } catch { throw new MakeFault('EDAMAGED', 'it may be paid') }
            const kind = KINDS.find(([, first]) => first.every((b, i) => bytes[i] === b))?.[0]; if (!kind) throw new MakeFault('EDAMAGED', 'it may be paid')          // told by its bytes, and not by what the answer says
            return { blob: new Blob([bytes], { type: kind }), model, seed, size, stands: /<(https:\/\/media\.pollinations\.ai\/[\w.-]{1,200})>; *rel="?enclosure"?/.exec(link)?.[1] ?? null }
        }
    })
}
function faultOf(status, code, lost) {
    if (code === 'KEY_BUDGET_EXHAUSTED') return new MakeFault('ELIMIT'); if (status === 402) return new MakeFault('EBALANCE', code === 'QUEST_POLLEN_ONLY' || code === 'QUEST_POLLEN_RESTRICTED' ? 'free part' : '')
    if (code === 'content_blocked' || code === 'content_policy_violation') return new MakeFault('EBLOCKED'); if (status === 401) return new MakeFault('ESIGNEDOUT')
    if (status === 429) return new MakeFault('EBUSY'); if (status >= 500) return new MakeFault('EBUSY', lost)          // from 500 on it may have been begun
     return new MakeFault('ECANNOT', status === 403 ? 'rights' : `answer ${status}`)
}
