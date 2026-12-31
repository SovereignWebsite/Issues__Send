/* pretend.mjs: a Pollinations that does not exist, for tests only and for trying a page. It answers as their documentation of 31 December 2026 says, draws a few stripes, and takes no money. Apache 2.0.
 *   const box = pretendPollinations({ redirects: [address] });  pollinations({ token: box.token, fetch: box.fetch });  box.make = { offline: true } and so on, until it is taken back */
const url64 = b => btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), random = n => url64(crypto.getRandomValues(new Uint8Array(n)))
const one = (name, title, publisher, price, more = {}) => ({ name, title, publisher, category: 'image', community: false, pricing: { currency: 'pollen', completionImageTokens: String(price) }, description: 'Made up for the tests.', input_modalities: ['text'], output_modalities: ['image'], required_safety: [], supported_endpoints: ['/v1/images/generations', '/image/{prompt}'], paid_only: false, flat_rate: true, health: { status: 'healthy' }, ...more })
/** Names and prices as in their list on 31 December 2026, and four entries that a page must not offer. */
export const MODELS = [one('tongyi-mai/z-image-turbo', 'Z-Image Turbo', 'Alibaba', 0.004), one('black-forest-labs/flux.1-schnell', 'FLUX.1 schnell', 'Black Forest Labs', 0.002), one('black-forest-labs/flux.1.1-pro', 'FLUX 1.1 pro', 'Black Forest Labs', 0.03),
    one('made/paid-only', 'Paid only', 'Nobody', 0.01, { paid_only: true }), one('community/someone/model', 'Of somebody', 'Somebody', 0.001, { community: true }), one('made/by-the-word', 'No one price', 'Nobody', 0.00002, { flat_rate: false }), one('made/checked', 'With a check that costs more', 'Nobody', 0.001, { required_safety: ['sexual'] })]

/** A small PNG with stripes, the colours by the seed. */
export async function drawing(seed, w = 256, h = 256) {
    const raw = new Uint8Array(h * (1 + w * 3)); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const k = ((x + y) >> 5) % 3, at = y * (1 + w * 3) + 1 + x * 3; raw[at] = (seed * 37 + k * 90) & 255; raw[at + 1] = (seed * 91 + k * 60) & 255; raw[at + 2] = (seed * 17 + k * 120) & 255 }
    const z = new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer()), table = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ c >>> 1 : c >>> 1; return c >>> 0 }), crc = b => { let c = ~0; for (const x of b) c = table[(c ^ x) & 255] ^ c >>> 8; return ~c >>> 0 }, u32 = n => [n >>> 24, n >>> 16 & 255, n >>> 8 & 255, n & 255]
    const part = (name, data) => { const b = new Uint8Array([...new TextEncoder().encode(name), ...data]); return [...u32(data.length), ...b, ...u32(crc(b))] }; return new Uint8Array([0x89, 0x50, 0x4e, 0x47, 13, 10, 26, 10, ...part('IHDR', [...u32(w), ...u32(h), 8, 2, 0, 0, 0]), ...part('IDAT', z), ...part('IEND', [])])
}

export function pretendPollinations({ redirects = [], balance = 5, alsoScopes = [], now = Date.now } = {}) {
    const keys = new Map(), codes = new Map(), calls = [], stored = [], json = (status, x, more = {}) => new Response(JSON.stringify(x), { status, headers: { 'content-type': 'application/json', ...more } }), no = (status, code) => json(status, { status, success: false, error: { code, message: 'made up' } })
    const mint = o => { const k = 'sk_pretend' + random(18).replace(/\W/g, 'x'); keys.set(k, o); return k }, own = mint({ budget: 1, until: now() + 86_400_000, models: ['image'], scope: [] })
    const box = { make: {}, calls, stored, keys, balance, token: async () => own }
    box.fetch = async (address, o = {}) => {
        const u = new URL(address); if (o.signal?.aborted) throw new DOMException('stopped', 'AbortError'); if (box.make.offline) throw new TypeError('Failed to fetch')
        if (box.make.slow) await new Promise((yes, stop) => { const t = setTimeout(yes, box.make.slow); o.signal?.addEventListener('abort', () => { clearTimeout(t); stop(new DOMException('stopped', 'AbortError')) }) })
        const auth = new Headers(o.headers).get('authorization'); calls.push({ to: u.host + u.pathname, method: o.method ?? 'GET', key: !!auth, body: typeof o.body === 'string' ? o.body : '' })
        if (u.href === 'https://enter.pollinations.ai/api/oauth/token') { const q = o.body instanceof URLSearchParams ? o.body : new URLSearchParams(await new Response(o.body).text()), c = codes.get(q.get('code')); codes.delete(q.get('code')); const proof = url64(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(q.get('code_verifier') ?? '')))); if (!c || c.back !== q.get('redirect_uri') || c.challenge !== proof) return json(400, { error: 'invalid_grant' }); return json(200, { access_token: mint({ ...c, until: now() + c.days * 86_400_000 }), token_type: 'bearer', expires_in: c.days * 86_400, scope: c.scope.join(' ') }) }
        if (u.host !== 'gen.pollinations.ai') return no(404, 'NOT_FOUND'); if (u.pathname === '/image/models') return json(200, MODELS)
        const k = keys.get((auth ?? '').replace(/^Bearer /, '')); if (!k || now() >= k.until || box.make.ended) return no(401, 'UNAUTHORIZED')
        if (u.pathname === '/account/key') return json(200, { id: 'made-up', valid: true, type: 'secret', name: null, expiresAt: new Date(k.until).toISOString(), expiresIn: (k.until - now()) / 1000, permissions: { models: k.models, account: k.scope.length ? k.scope : null }, pollenBudget: k.budget })
        if (u.pathname !== '/v1/images/generations' || o.method !== 'POST') return no(404, 'NOT_FOUND')
        const b = JSON.parse(o.body), m = MODELS.find(m => m.name === b.model); if (!m) return no(400, 'BAD_REQUEST'); if (k.models && !k.models.includes('image') && !k.models.includes(m.name)) return no(403, 'FORBIDDEN')
        if (box.make.huge) return new Response(new ReadableStream({ pull(c) { box.sent = (box.sent ?? 0) + 1; c.enqueue(new Uint8Array(1024 * 1024)) } }), { status: 200 }); if (box.make.busy) return no(429, 'RATE_LIMITED'); if (box.make.blocked) return no(422, 'content_policy_violation'); const price = Number(m.pricing.completionImageTokens); if (box.make.limit || k.budget !== null && k.budget < price) return no(402, 'KEY_BUDGET_EXHAUSTED'); if (box.make.empty || box.balance < price) return no(402, 'INSUFFICIENT_BALANCE')
        if (k.budget !== null) k.budget = Math.round((k.budget - price) * 1e6) / 1e6; box.balance -= price; const bytes = await drawing(b.seed); stored.push({ words: b.prompt, bytes }); if (box.make.cut) throw new TypeError('Failed to fetch')
        return json(200, { created: 1, data: [{ b64_json: box.make.strange ? btoa(box.make.strange === true ? '<svg onload=alert(1)>' : box.make.strange) : btoa(bytes.reduce((s, x) => s + String.fromCharCode(x), '')), media_type: 'image/png' }], usage: { input_tokens: 1, output_tokens: 1, total_tokens: 2, input_tokens_details: {} } }, { link: `<https://media.pollinations.ai/made-up-${stored.length}>; rel="enclosure"` })
    }
    /** The page on which a person says yes or no. yes({ budget, days }): they may change both, and budget null is no limit. */
    box.question = address => {
        const q = new URL(address).searchParams, back = q.get('redirect_uri'); if (!redirects.includes(back) || q.get('response_type') !== 'code' || q.get('code_challenge_method') !== 'S256' || !q.get('code_challenge')) throw new Error('Pollinations would not show its question')
        const to = more => `${back}${back.includes('?') ? '&' : '?'}${new URLSearchParams({ ...more, state: q.get('state') ?? '' })}`, asked = { budget: Number(q.get('budget') ?? 5), days: Number(q.get('expiry') ?? 7), models: q.get('models')?.split(',') ?? null, host: new URL(back).host, app: q.get('client_id') }
        return { ...asked, yes: (change = {}) => { const code = random(12); codes.set(code, { ...asked, ...change, challenge: q.get('code_challenge'), back, scope: [...(q.get('scope') ?? '').split(' ').filter(Boolean), ...alsoScopes] }); return to({ code }) }, no: () => to({ error: 'access_denied' }) }
    }
    return box
}
