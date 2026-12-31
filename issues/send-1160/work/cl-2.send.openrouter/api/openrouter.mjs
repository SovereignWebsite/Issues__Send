/* openrouter.mjs: asks a language model at OpenRouter, with a key that the caller hands in for each call. One file, no page, no other code.
 *
 * It does not touch the document, storage or a window, writes no log, and sends no event. The key is used for the one header of the one request: it is not kept,
 * not in a result, and not in a fault, also when the server or the browser repeats it. The only address is HOST.
 * There is no model chosen here. What a model or a tool says is passed on as text: to show it, to believe it or to act on it is the work of the caller. */
export const HOST = 'https://openrouter.ai/api/v1'
const MOST = 16 * 1024 * 1024          // bytes of one answer; no text of a model is near it

/** What went wrong. code: 'key' (missing, wrong, ended), 'credit', 'refused', 'request' (we asked wrongly, or no such model), 'rate', 'late', 'down', 'network', 'cut' (the answer stopped in the middle), 'answer' (it cannot be read).
 *  status: the number of the server, if there was one. wait: the seconds after which the server says one may try again.
 *  cost, id: as in the answer of chat, when OpenRouter had said them before the fault; null when not known, which is not the same as nothing. */
export class Fault extends Error { constructor(code, message, { status = null, wait = null } = {}) { super(message); this.name = 'Fault'; this.code = code; this.status = status; this.wait = wait; this.cost = null; this.id = null } }
const CODES = { 401: 'key', 402: 'credit', 403: 'refused', 408: 'late', 429: 'rate', 504: 'late' }
const isObject = x => !!x && typeof x === 'object' && !Array.isArray(x)
/** A fault of the server in our form: its words are cut short, and the key is taken out of them. */
function told(key, error, status, wait) {
    const n = Number(isObject(error) ? error.code : NaN) || status || null, words = isObject(error) ? error.message : error
    return new Fault(CODES[n] ?? (n >= 500 || n === null ? 'down' : 'request'), clean(key, typeof words === 'string' && words ? words : 'OpenRouter gave no reason'), { status: n, wait })
}
const clean = (key, text) => (key ? text.split(key).join('[key]') : text).slice(0, 300)

/** One request. It answers with the Response, or throws a Fault; when `signal` is what ended it, with null. */
async function ask(path, { key, body, signal, fetch: get = globalThis.fetch }) {
    // The browser puts a header that it cannot send, whole, into its error: so a key that is no key never gets that far.
    if (key !== undefined && (typeof key !== 'string' || !/^[\x21-\x7e]+$/.test(key))) throw new Fault('key', 'There is no key, or it has a sign in it that no key has')
    if (signal?.aborted) return null
    let r; try {
        r = await get(HOST + path, { method: body ? 'POST' : 'GET', headers: { ...key && { Authorization: `Bearer ${key}` }, ...body && { 'Content-Type': 'application/json' } }, ...body && { body: JSON.stringify(body) }, signal,
            credentials: 'omit', cache: 'no-store', redirect: 'error', referrerPolicy: 'no-referrer' })
    } catch { if (signal?.aborted) return null; throw new Fault('network', 'OpenRouter could not be reached') }
    if (r.ok) return r
    let error; try { error = JSON.parse(await r.text()).error } catch { /* the number says enough */ }
    const wait = Number(r.headers.get('retry-after')); throw told(key, error, r.status, wait > 0 ? wait : null)
}
async function json(r, signal) { try { return await r.json() } catch { if (signal?.aborted) return null; throw new Fault('answer', 'The answer cannot be read') } }

/** Asks a model, and answers when the whole answer is there.
 *
 *  key, model, messages: needed. messages as OpenRouter wants them; `content` is a text, or a list of parts: { type: 'text', text }, { type: 'image_url', image_url: { url } }, { type: 'input_audio', input_audio: { data, format } }.
 *  tools: the list of tools, or none. maxTokens, temperature: or none. more: other fields of the request, such as { provider: { data_collection: 'deny' } }.
 *  onText(piece, all): each new piece of the answer. signal: an AbortSignal that stops. quiet: after so many milliseconds without a sign from the server it is a fault 'late'. fetch: another one, for tests.
 *
 *  Answers with { text, calls, finish, usage, cost, id, model, stopped, fault }:
 *  calls: [{ id, name, input, raw }], the tools that the model asks for. Only of an answer that ended well, so that half a call never runs. input is null when what the model wrote is no JSON object: then answer it with a fault, and run nothing.
 *  cost: { usd, estimated: false } as OpenRouter reports it, or null. stopped: `signal` ended it; text is what had come. fault: a Fault in the middle, when some text had come already. With no text it is thrown. */
export async function chat({ key, model, messages, tools, maxTokens, temperature, more, onText, signal, quiet = 60000, fetch } = {}) {
    if (key === undefined) key = null; if (typeof model !== 'string' || !model) throw new Fault('request', 'No model was chosen'); if (!Array.isArray(messages) || !messages.length) throw new Fault('request', 'There are no messages')
    const out = { text: '', calls: [], finish: null, usage: null, cost: null, id: null, model, stopped: false, fault: null }, calls = new Map(), ours = new AbortController(), stop = () => ours.abort()
    let timer, late = false, ended = false, whole = false, reader; const heard = () => { clearTimeout(timer); timer = setTimeout(() => { late = true; stop() }, quiet) }
    const aborted = new Promise(ok => ours.signal.addEventListener('abort', () => ok(null), { once: true })), or = p => { p.catch(() => {}); return Promise.race([p, aborted]) }          // so it ends at once, also when what we wait for does not
    const take = j => {
        if (!isObject(j)) throw new Fault('answer', 'The answer cannot be read');
        if (typeof j.id === 'string') out.id = j.id; if (typeof j.model === 'string') out.model = j.model
        if (isObject(j.usage)) { out.usage = j.usage; if (typeof j.usage.cost === 'number') out.cost = { usd: j.usage.cost, estimated: false } }
        if (j.error) throw told(key, j.error, null, null)          // after the cost: what came before it may have cost something
        const c = j.choices?.[0]; if (!isObject(c)) return; const part = c.delta ?? c.message ?? {}
        if (typeof part.content === 'string' && part.content) { out.text += part.content; onText?.(part.content, out.text) }
        if (Array.isArray(part.tool_calls)) part.tool_calls.forEach((t, i) => { const at = t?.index ?? i, call = calls.get(at) ?? { id: '', name: '', raw: '' }; if (typeof t?.id === 'string' && t.id) call.id = t.id; call.name += t?.function?.name ?? ''; call.raw += t?.function?.arguments ?? ''; calls.set(at, call) })
        if (typeof c.finish_reason === 'string') { out.finish = c.finish_reason; ended = true; if (c.finish_reason === 'error') throw new Fault('down', 'The model stopped with a fault') }
    }
    const line = l => { l = l.trim(); if (!l.startsWith('data:')) return; l = l.slice(5).trim(); if (l === '[DONE]') { whole = true; return } let j; try { j = JSON.parse(l) } catch { throw new Fault('answer', 'A part of the answer cannot be read') } take(j) }          // a line that starts with ':' only says that somebody is still there
    if (signal?.aborted) stop(); else signal?.addEventListener('abort', stop, { once: true })
    try {
        heard(); const r = await or(ask('/chat/completions', { key, signal: ours.signal, fetch, body: { ...more, model, messages, stream: true, ...tools?.length && { tools }, ...maxTokens && { max_tokens: maxTokens }, ...temperature != null && { temperature } } }))
        if (r && !/text\/event-stream/i.test(r.headers.get('content-type') ?? '')) { const j = await or(json(r, ours.signal)); if (j) { take(j); whole = true } }
        else if (r) {
            reader = r.body.getReader(); const letters = new TextDecoder(); let rest = '', size = 0
            while (!whole) {
                const got = await or(reader.read().catch(() => { throw new Fault('cut', 'The connection broke in the middle of the answer') })); if (!got) break
                heard(); if (!got.done && (size += got.value.length) > MOST) throw new Fault('answer', 'The answer is too large'); rest += got.done ? letters.decode() : letters.decode(got.value, { stream: true })
                const lines = rest.split('\n'); rest = lines.pop(); for (const l of lines) { if (ours.signal.aborted) break; line(l) }          // after a stop nothing more comes, also when it is here already
                if (got.done) { if (rest.trim()) try { line(rest) } catch (e) { if (e.code !== 'answer') throw e } break }          // the last line may come without its end; half a line is a cut, below
            }
            if (!ours.signal.aborted && !whole && !ended) throw new Fault('cut', 'The answer stopped in the middle')
        }
        if (late) throw new Fault('late', 'OpenRouter did not answer in time')
    } catch (e) { if (!(e instanceof Fault)) throw e; e.cost = out.cost; e.id = out.id; if (!out.text) throw e; out.fault = e } finally { clearTimeout(timer); signal?.removeEventListener('abort', stop); reader?.cancel().catch(() => {}); stop() }
    out.stopped = !late && !out.fault && !!signal?.aborted && !whole
    if (!out.stopped && !out.fault && (out.finish === 'tool_calls' || out.finish === 'stop')) out.calls = [...calls].sort(([a], [b]) => a - b).map(([, c], i) => { let input = null; try { input = JSON.parse(c.raw || '{}') } catch { /* null says it */ } return { id: c.id || `call_${i}`, name: c.name, input: isObject(input) ? input : null, raw: c.raw } }).filter(c => c.name)
    return out
}

/** The two messages that go on after a tool: what the model had asked for, and what each tool brought, in the order of the calls. */
export const after = (answer, brought) => [{ role: 'assistant', content: answer.text, tool_calls: answer.calls.map(c => ({ id: c.id, type: 'function', function: { name: c.name, arguments: c.raw || '{}' } })) }, ...answer.calls.map((c, i) => ({ role: 'tool', tool_call_id: c.id, content: typeof brought[i] === 'string' ? brought[i] : JSON.stringify(brought[i] ?? null) }))]

/** What OpenRouter says about the key itself: { limit, left, resets, ends, used, use }, in dollars; limit and left are null when the key has no limit, and ends is null when it never ends (or when nothing is said about it). It costs nothing. null when `signal` stopped it.
 *  use: true only when OpenRouter says that this is no management key. When it says nothing about it, use is false. Ask `unfit` before a page takes a key. */
export async function keyInfo({ key, signal, fetch } = {}) {
    const r = await ask('/key', { key: key ?? null, signal, fetch }), d = r && (await json(r, signal))?.data; if (!r || signal?.aborted) return null; if (!isObject(d)) throw new Fault('answer', 'The answer cannot be read')
    const number = x => typeof x === 'number' ? x : null, text = x => typeof x === 'string' ? x : null; return { limit: number(d.limit), left: number(d.limit_remaining), resets: text(d.limit_reset), ends: text(d.expires_at), used: number(d.usage), use: d.is_management_key === false && d.is_provisioning_key !== true }
}
/** Why a page takes no such key, or null when it may. info: from keyInfo. 'unknown': nothing is known of it. 'use': it is not made for asking models alone. 'limit': it has none. 'end': it has none, or it is over.
 *  most: dollars, and days: for a key that somebody else made. Then also 'renews' (the limit begins again each day, week or month, so the sum is larger than it looks), 'much' and 'long'. An hour is given for the time between two clocks. */
export function unfit(info, { most, days, now = Date.now() } = {}) {
    if (!isObject(info)) return 'unknown'; if (info.use !== true) return 'use'; if (!(info.limit > 0)) return 'limit'; const ends = Date.parse(info.ends); if (!(ends > now)) return 'end'
    if (most !== undefined) { if (info.resets !== null) return 'renews'; if (info.limit > most) return 'much' } return days !== undefined && ends > now + days * 864e5 + 36e5 ? 'long' : null
}

/** The models, without a key: [{ id, name, price: { prompt, completion } }], the price in dollars for one token, or null when it is not fixed. null when `signal` stopped it. */
export async function models({ signal, fetch } = {}) {
    const r = await ask('/models', { signal, fetch }), d = r && (await json(r, signal))?.data; if (!r || signal?.aborted) return null; if (!Array.isArray(d)) throw new Fault('answer', 'The answer cannot be read')
    const price = p => { const [prompt, completion] = [p?.prompt, p?.completion].map(x => x === undefined || x === '' ? NaN : Number(x)); return prompt >= 0 && completion >= 0 ? { prompt, completion } : null }
    return d.filter(m => typeof m?.id === 'string').map(m => ({ id: m.id, name: typeof m.name === 'string' ? m.name : m.id, price: price(m.pricing) }))
}
/** Our own reckoning, before OpenRouter has said what it cost: { usd, estimated: true }, or null. Never to be shown as a bill. Pictures, sound and what a provider keeps are not in it. */
export const estimate = (usage, price) => price && usage && Number.isFinite(usage.prompt_tokens) && Number.isFinite(usage.completion_tokens) ? { usd: usage.prompt_tokens * price.prompt + usage.completion_tokens * price.completion, estimated: true } : null
