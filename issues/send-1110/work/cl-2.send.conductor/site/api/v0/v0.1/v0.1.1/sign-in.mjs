/* sign-in.mjs: a person lets a page use their own Pollinations account, up to a sum and until a day (OAuth with PKCE, no server and no secret). Apache 2.0.
 *
 *   const signIn = pollinationsSignIn({ redirect, budget: 1, days: 1 })
 *   location.assign(await signIn.begin())                 the page leaves for enter.pollinations.ai, where the person can change the sum and the days
 *   const session = await signIn.finish(location.href)    back again. null: this address brings no answer
 *   session.forget()                                      forgets the key HERE. A key cannot end itself: the person does that at KEYS
 *
 * The key lives in this module's memory and nowhere else. It can make things of the kinds that were asked for, and nothing with the account: a key with more is refused, and so is one without an end. A refused key lives on at Pollinations: show the person KEYS. */
import { MakeFault } from './fault.mjs'

export const ADDRESSES = { signIn: 'https://enter.pollinations.ai/authorize', token: 'https://enter.pollinations.ai/api/oauth/token' }
/** Where a person ends a key, at once. */
export const KEYS = 'https://enter.pollinations.ai/keys'
/** The sum in dollars and the days. Pollinations takes at most 10 from a page; ours is less. */
export const LIMITS = Object.freeze({ budget: 5, days: 7 })
const KEEP = 'pollinations-sign-in', TEN_MINUTES = 600_000
const url64 = bytes => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
const random = () => url64(crypto.getRandomValues(new Uint8Array(32)))

/** kinds: what the key may make, 'image' alone if nothing is said. appKey: optional, pk_...; without it the person reads the name of our host. */
export function pollinationsSignIn({ redirect, budget = 1, days = 1, kinds = ['image'], appKey = '', storage = globalThis.sessionStorage, fetch = (...a) => globalThis.fetch(...a), now = Date.now }) {
    if (!(budget > 0 && budget <= LIMITS.budget) || !Number.isInteger(days) || days < 1 || days > LIMITS.days) throw new MakeFault('ECANNOT', 'limit')
    if (!Array.isArray(kinds) || !kinds.length || !kinds.every(k => ['image', 'audio', 'video', 'text'].includes(k)) || appKey && !/^pk_\w{1,200}$/.test(appKey)) throw new MakeFault('ECANNOT', 'kinds')
    const client = appKey ? { client_id: appKey } : {}
    async function begin() {
        const verifier = random(), state = random(), challenge = url64(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier))))
        storage.setItem(KEEP, JSON.stringify({ verifier, state, at: now() }))
        return `${ADDRESSES.signIn}?${new URLSearchParams({ response_type: 'code', ...client, redirect_uri: redirect, code_challenge: challenge, code_challenge_method: 'S256', models: kinds.join(','), budget, expiry: days, state })}`
    }
    async function finish(address) {
        const q = new URL(address).searchParams, code = q.get('code'), refused = q.get('error'); if (!code && !refused) return null
        let kept = null; try { kept = JSON.parse(storage.getItem(KEEP)) } catch { /* not ours */ }
        storage.removeItem(KEEP)          // once, whatever comes
        if (!kept || q.get('state') !== kept.state || now() - kept.at > TEN_MINUTES) throw new MakeFault('ESIGNEDOUT', 'not asked here')
        if (refused) throw new MakeFault('ESIGNEDOUT', 'refused')
        let r, a; try { r = await fetch(ADDRESSES.token, { method: 'POST', body: new URLSearchParams({ grant_type: 'authorization_code', code, ...client, redirect_uri: redirect, code_verifier: kept.verifier }), credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(30_000) }); a = await r.json() } catch { throw new MakeFault('EOFFLINE', 'sign-in') }
        if (!r.ok || !/^sk_\S{1,500}$/.test(a?.access_token)) throw new MakeFault('ESIGNEDOUT', 'no key')
        const more = String(a.scope ?? '').split(/[\s,]+/).filter(s => s && s !== 'generate')          // profile, usage, keys, machines: the account, and not making
        if (more.length) throw Object.assign(new MakeFault('ECANNOT', 'more rights'), { more })
        if (!(Number(a.expires_in) > 0)) throw new MakeFault('ECANNOT', 'no end')          // null, or not said: it may live for ever
        let key = a.access_token; const until = now() + Number(a.expires_in) * 1000
        return Object.freeze({ until, async token() { if (!key || now() >= until) { key = null; throw new MakeFault('ESIGNEDOUT') } return key }, forget() { key = null } })
    }
    return { begin, finish }
}
/** The same address without what Pollinations put into it, for history.replaceState. */
export function cleaned(address) { const u = new URL(address); for (const k of ['code', 'state', 'error', 'error_description']) u.searchParams.delete(k); return u.href }
