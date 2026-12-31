// A made-up OpenRouter, in this browser. Every number is invented. The names of the models are real; what they "cost" here is not their price.
import { HOST, PARTS } from './spent.mjs'
export const asked = []; let slow = 250; export const quick = () => { slow = 0 }
const DAY = 864e5, day = i => new Date(Math.floor(Date.now() / DAY) * DAY - i * DAY).toISOString().slice(0, 10), later = d => new Date(Date.now() + d * DAY).toISOString()
const budget = (scope, limit, spent, reset = null) => ({ budget_id: null, guardrail_id: null, include_byok: false, limit_usd: limit, spend_usd: spent, remaining_usd: limit - spent, reset_interval: reset, resets_at: null, scope })
const own = { usage: 1.3127, usage_daily: .1552, usage_weekly: .6204, usage_monthly: 1.0891, byok_usage: 0, limit: 2, limit_remaining: .6873, limit_reset: null, expires_at: later(6), is_management_key: false, is_provisioning_key: false, organization_id: null, workspace_id: 'made-up', data_policy: {}, effective_budget: budget('key_limit', 2, 1.3127) }
const admin = { ...own, usage: 0, usage_daily: 0, usage_weekly: 0, usage_monthly: 0, limit: null, limit_remaining: null, effective_budget: null, is_management_key: true, is_provisioning_key: true, expires_at: later(6.9), data_policy: null }
const every = [...PARTS.map(p => p[0]), '/workspaces/made-up/budgets', '/activity', '/credits'], read = ['/activity', '/credits']
/** The made-up keys: what each says of itself, and what it may read. */
export const KEYS = {
    own: [own, ['/credits']], spent: [{ ...own, usage: 2, usage_daily: .9, usage_weekly: 2, usage_monthly: 2, limit_remaining: 0, effective_budget: budget('key_limit', 2, 2) }, ['/credits']],
    team: [{ ...own, organization_id: 'org', effective_budget: budget('workspace', 50, 49.62, 'monthly') }, []], open: [{ ...own, limit: null, limit_remaining: null, expires_at: null, effective_budget: null }, ['/credits']],
    good: [admin, read], none: [admin, read], reader: [{ ...admin, data_policy: {} }, every], full: [{ ...admin, data_policy: {} }, every], lists: [admin, [...read, '/keys']], endless: [{ ...admin, expires_at: null }, read], office: [{ ...admin, organization_id: 'org' }, read], ordinary: [own, ['/credits']]
}
const MODELS = [['google/gemini-3.1-flash-image', .041, 5], ['openai/gpt-5.4-image-2', .178, 1.2], ['anthropic/claude-haiku-5.5', .0034, 14], ['google/gemini-3.1-flash-lite', .0006, 9], ['deepgram/nova-3', .0043, 1]]
const rows = () => MODELS.flatMap(([model, usd, often], m) => Array.from({ length: 30 }, (_, i) => { const times = Math.max(0, Math.round(often * (1 + Math.sin(i * 1.7 + m * 2.3)) * ((i + m) % 7 < 2 ? .2 : 1) - .4)); return { date: day(i + 1), model, usage: times * usd, requests: times, byok_usage_inference: 0 } }).filter(r => r.requests))
export async function fetch(url, { method, headers, signal }) {
    const path = url.slice(HOST.length), name = headers.Authorization.replace('Bearer made-up-', ''); asked.push({ method, path, name }); await new Promise(ok => setTimeout(ok, name === 'team' ? slow * 3 : slow))          // a slow one, so that an old answer can come late
    if (signal?.aborted) throw new DOMException('', 'AbortError')
    if (name === 'down') return new Response('', { status: 500 }); const k = KEYS[name], no = s => Response.json({ error: { code: s, message: 'made up' } }, { status: s }); if (!k) return no(401)
    if (path === '/key') return Response.json({ data: k[0] }); if (!k[1].includes(path)) return no(403)
    return Response.json({ data: path === '/credits' ? { total_credits: 25, total_usage: 9.4127 } : path === '/activity' ? name === 'none' ? [] : rows() : [] })
}
