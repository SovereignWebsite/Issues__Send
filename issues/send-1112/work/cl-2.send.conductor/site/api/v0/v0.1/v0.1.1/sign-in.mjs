/* sign-in.mjs: signs in with Dropbox from a page that has no server and no secret (OAuth with PKCE). Apache 2.0.
 *
 *   const signIn = dropboxSignIn({ appKey, redirect })
 *   location.assign(await signIn.begin())                 the page leaves for www.dropbox.com
 *   const session = await signIn.finish(location.href)    back again. null: this address brings no answer of Dropbox
 *   await session.token()                                 for dropboxPlace({ token: session.token })
 *   await session.signOut()                               Dropbox ends the token too
 *
 * The token lives in this module's memory and nowhere else. It is short: about four hours by Dropbox's example. No refresh token is asked for, so there is none to steal.
 * Between begin and finish two random words stand in sessionStorage; they open nothing by themselves, and finish takes them away. */
import { PlaceFault } from './fault.mjs'

/** The rights that we ask for. Nothing for sharing, and none for the account. */
export const RIGHTS = ['files.metadata.read', 'files.content.read', 'files.content.write']
export const ADDRESSES = { signIn: 'https://www.dropbox.com/oauth2/authorize', token: 'https://api.dropboxapi.com/oauth2/token', revoke: 'https://api.dropboxapi.com/2/auth/token/revoke' }
const KEEP = 'dropbox-sign-in', TEN_MINUTES = 600_000
const url64 = bytes => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
const random = () => url64(crypto.getRandomValues(new Uint8Array(32)))

export function dropboxSignIn({ appKey, redirect, storage = globalThis.sessionStorage, fetch = (...a) => globalThis.fetch(...a), now = Date.now }) {
    if (!/^[a-z0-9]{5,40}$/i.test(appKey ?? '')) throw new PlaceFault('ECANNOT', 'app key')
    /** The address at Dropbox to which the page goes. */
    async function begin() {
        const verifier = random(), state = random(), challenge = url64(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier))))
        storage.setItem(KEEP, JSON.stringify({ verifier, state, at: now() }))
        return `${ADDRESSES.signIn}?${new URLSearchParams({ client_id: appKey, redirect_uri: redirect, response_type: 'code', code_challenge: challenge, code_challenge_method: 'S256', token_access_type: 'online', scope: RIGHTS.join(' '), state })}`
    }
    /** What Dropbox sent back with the address. A session, or null when the address brings nothing for us. */
    async function finish(address) {
        const q = new URL(address).searchParams, code = q.get('code'), refused = q.get('error'); if (!code && !refused) return null
        let kept = null; try { kept = JSON.parse(storage.getItem(KEEP)) } catch { /* not ours */ }
        storage.removeItem(KEEP)          // once, whatever comes: an address that is opened again signs nobody in
        if (!kept || q.get('state') !== kept.state || now() - kept.at > TEN_MINUTES) throw new PlaceFault('ESIGNEDOUT', 'not asked here')
        if (refused) throw new PlaceFault('ESIGNEDOUT', 'refused')
        let r, answer; try { r = await fetch(ADDRESSES.token, { method: 'POST', body: new URLSearchParams({ grant_type: 'authorization_code', code, client_id: appKey, redirect_uri: redirect, code_verifier: kept.verifier }), signal: AbortSignal.timeout(30_000) }); answer = await r.json() } catch { throw new PlaceFault('EOFFLINE', 'sign-in') }
        if (!r.ok || typeof answer.access_token !== 'string') throw new PlaceFault('ESIGNEDOUT', 'no token')
        const has = String(answer.scope ?? '').split(/\s+/).filter(Boolean), more = has.filter(s => !RIGHTS.includes(s)), end = async t => { try { return (await fetch(ADDRESSES.revoke, { method: 'POST', headers: { authorization: `Bearer ${t}` }, signal: AbortSignal.timeout(30_000) })).ok } catch { return false } }
        const wrong = !has.length ? 'rights not named' : more.length ? 'more rights' : RIGHTS.some(s => !has.includes(s)) ? 'rights' : null
        if (wrong) { await end(answer.access_token); throw Object.assign(new PlaceFault('ECANNOT', wrong), { more }) }          // a token with other rights than ours is never used, and Dropbox is asked to end it
        let token = answer.access_token; const until = now() + (Number(answer.expires_in) || 0) * 1000
        return Object.freeze({
            until,                                                          // in milliseconds, for "signed in until 18:40"
            async token() { if (!token || now() >= until) { token = null; throw new PlaceFault('ESIGNEDOUT') } return token },
            /** Forgets the token here first, then asks Dropbox to end it. true: Dropbox said yes. */
            async signOut() { const t = token; token = null; return t ? end(t) : false }
        })
    }
    return { begin, finish }
}
/** The same address without what Dropbox put into it, for history.replaceState. */
export function cleaned(address) { const u = new URL(address); for (const k of ['code', 'state', 'error', 'error_description']) u.searchParams.delete(k); return u.href }
