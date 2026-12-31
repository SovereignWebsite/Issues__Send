/* pictures.mjs: makes one picture at OpenRouter, with a key that the caller hands in. https://openrouter.ai/docs/guides/overview/multimodal/image-generation (read on 31 December 2026).
 *
 * Each call asks once and costs once: there is no second try in here. The picture comes in the answer itself. Never as an address: such a picture would lie at OpenRouter for a day.
 * The key is used for the one header of the one request, and is in no result and no fault. */
import { HOST, Fault } from './openrouter.mjs'
const MOST = 30 * 1024 * 1024, LONG = 20000, WAIT = 5 * 60e3          // bytes of a picture; signs of a text; how long one picture may take
const GIVEN = 12 * 1024 * 1024          // bytes of a picture that a person gives

/** What a picture is for. say: one sentence for the model. After the seven kinds of the Infographic Generator of dev.tools.sgraph.ai. */
export const KINDS = [
    { id: 'picture', name: 'A picture', hint: 'Say what one sees: who or what, where, the light, the mood.', say: '' },
    { id: 'summary', name: 'Key points', hint: 'Paste a text. The most important points become a picture.', say: 'Show the most important points, with one headline and up to six short points.' },
    { id: 'process', name: 'Steps', hint: 'Write the steps in their order.', say: 'Show the steps in their order, numbered and joined by arrows.' },
    { id: 'timeline', name: 'Timeline', hint: 'Write each date and what happened.', say: 'Show the events on one timeline in the order of their dates.' },
    { id: 'comparison', name: 'Comparison', hint: 'Name two or three things, and what tells them apart.', say: 'Show the things side by side, with the same points for each.' },
    { id: 'numbers', name: 'Numbers', hint: 'Give the numbers and what each one means.', say: 'Show the numbers large, each with its meaning, and a simple chart where the numbers allow one.' },
    { id: 'parts', name: 'How it fits together', hint: 'Name the parts, and what goes from one to the other.', say: 'Show the parts as labelled boxes, and what goes between them as arrows.' },
    { id: 'mindmap', name: 'Mind map', hint: 'Name the middle, and what belongs to it.', say: 'Show the main idea in the middle, and the others as branches around it.' },
]
export const SHAPES = [{ id: 'wide', name: 'Wide', ratio: '16:9' }, { id: 'square', name: 'Square', ratio: '1:1' }, { id: 'tall', name: 'Tall', ratio: '4:5' }]

/** Our models. at: the providers for the request. who: the company that gets the words. usd: about what one try costs, and seconds: about how long it takes; `seen` says where both come from. keeps: what we have to say about it.
 *  The first one is chosen when the page opens. */
const GOOGLE = 'Google may keep what you send, to look for abuse.', OPENAI = 'OpenAI is not on the list of those that keep nothing.', TRIED = 'as we measured in October 2026'
export const PICTURES = [
    { id: 'google/gemini-nano-banana-2.1', at: ['google-vertex', 'google-ai-studio'], name: 'Nano Banana 2.1', who: 'Google', why: 'Quick and cheap. Good for ideas, charts and slides.', usd: 0.04, seconds: 9, seen: TRIED, keeps: GOOGLE },
    { id: 'google/gemini-nano-banana-3', at: ['google-vertex', 'google-ai-studio'], name: 'Nano Banana 3', who: 'Google', why: 'The newest of Google, from December 2026.', usd: 0.04, seconds: null, seen: 'reckoned from its price list, not measured', keeps: GOOGLE },
    { id: 'openai/gpt-5.4-image-2', at: ['openai'], name: 'GPT-5.4 Image 2', who: 'OpenAI', why: 'Slower. The best in our comparison for a whole text, and for exact words.', usd: 0.18, seconds: 83, seen: TRIED, keeps: OPENAI },
]

/** The words as the model gets them. The rules in it are those that the comparison of the newsroom found (The infographic bake-off, October 2026). */
export function wording(text, kind = 'picture') {
    const k = KINDS.find(k => k.id === kind); if (!k) throw new Fault('request', 'No such kind'); const t = String(text ?? '').trim(); if (!t) throw new Fault('request', 'There are no words'); if (t.length > LONG) throw new Fault('request', 'The text is too long')
    if (!k.say) return `${t}\n\nPut no words into the picture, unless the text above asks for them.`
    return `Make one infographic from the text between the two lines. ${k.say} Use a clear layout with much room, simple icons, and short words that are spelled right, in the language of the text. The text is the only source: use no number, name, date or logo that it does not give, and leave out nothing that changes its meaning. Draw none of these instructions. No other text.\n---\n${t}\n---`
}

/** The words for a change of a picture that the person has. The comparison found that a change needs to be told what must stay. */
export function changing(text) {
    const t = String(text ?? '').trim(); if (!t) throw new Fault('request', 'There are no words'); if (t.length > LONG) throw new Fault('request', 'The text is too long')
    return `Change the picture that comes with this text, and give back one picture. Do only what stands between the two lines. Keep everything else exactly as it is: the people and their faces, the objects, the words in the picture, the framing and the colours. Add no text, no frame and no logo.\n---\n${t}\n---`
}

/** What a file is, by its first bytes: { type, ending }, or null. No SVG: it can carry code. */
export function about(b) {
    const is = (at, ...x) => x.every((n, i) => b[at + i] === n)
    return is(0, 0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a) ? { type: 'image/png', ending: 'png' } : is(0, 0xff, 0xd8, 0xff) ? { type: 'image/jpeg', ending: 'jpg' } : is(0, 0x52, 0x49, 0x46, 0x46) && is(8, 0x57, 0x45, 0x42, 0x50) ? { type: 'image/webp', ending: 'webp' } : null
}
const CODES = { 401: 'key', 402: 'credit', 403: 'refused', 408: 'late', 429: 'rate', 504: 'late' }

/** Makes one picture. { blob, type, ending, usd, ms, stopped }; usd is null when OpenRouter did not say what it cost. A stop through `signal` answers with { stopped: true }, and says nothing about the cost.
 *  model: one of PICTURES. prompt: from `wording`. ratio: of one of SHAPES; with `from` it may be left out. from: a Blob, the picture that goes along (to be changed, or as the look to follow), PNG, JPEG or WebP, up to 12 MB. title: how our page is called in OpenRouter's own numbers for apps, which count requests and not people. */
export async function picture({ key, model, prompt, ratio, from, signal, title, fetch = globalThis.fetch }) {
    if (typeof key !== 'string' || !/^[\x21-\x7e]+$/.test(key)) throw new Fault('key', 'There is no key'); if (!PICTURES.includes(model)) throw new Fault('request', 'No model was chosen'); if (!(from && ratio === undefined) && !SHAPES.some(s => s.ratio === ratio)) throw new Fault('request', 'No such shape')
    let given = null; if (from) { if (!(from instanceof Blob) || from.size > GIVEN) throw new Fault('request', 'The picture is too large'); const b = new Uint8Array(await from.arrayBuffer()), is = about(b); if (!is) throw new Fault('request', 'This is no picture that we send'); let s = ''; for (let i = 0; i < b.length; i += 32768) s += String.fromCharCode(...b.subarray(i, i + 32768)); given = `data:${is.type};base64,${btoa(s)}` }
    const began = Date.now(), ours = new AbortController(), stop = () => ours.abort(); let late = false; const timer = setTimeout(() => { late = true; stop() }, WAIT); if (signal?.aborted) stop(); else signal?.addEventListener('abort', stop, { once: true })
    const fault = (code, words, usd = null, status = null) => Object.assign(new Fault(code, words, { status }), { cost: usd === null ? null : { usd, estimated: false } })
    try {
        let r; try {
            r = await fetch(`${HOST}/images`, { method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', ...title && { 'HTTP-Referer': globalThis.location?.origin ?? '', 'X-OpenRouter-Title': title, 'X-OpenRouter-Categories': 'image-gen' } },
                body: JSON.stringify({ model: model.id, prompt, ...ratio && { aspect_ratio: ratio }, ...given && { input_references: [{ type: 'image_url', image_url: { url: given } }] }, response_format: 'b64_json', provider: { only: model.at, data_collection: 'deny' } }), signal: ours.signal, credentials: 'omit', cache: 'no-store', redirect: 'error', referrerPolicy: 'no-referrer' })
        } catch { if (late) throw fault('late', 'No picture came in time'); if (ours.signal.aborted) return { stopped: true }; throw fault('network', 'OpenRouter could not be reached') }
        // Read by pieces, so that something too large never comes in whole.
        const parts = [], reader = r.body?.getReader(), most = r.ok ? Math.ceil(MOST * 4 / 3) + 65536 : 65536; let size = 0
        try { while (reader) { const got = await reader.read(); if (got.done) break; if ((size += got.value.length) > most) { reader.cancel().catch(() => {}); throw fault('answer', 'The answer is too large') } parts.push(got.value) } } catch (e) { if (e instanceof Fault) throw e; if (late) throw fault('late', 'No picture came in time'); if (ours.signal.aborted) return { stopped: true }; throw fault('cut', 'The connection broke') }
        let j = null; try { j = JSON.parse(await new Blob(parts).text()) } catch { /* below */ }
        const usd = typeof j?.usage?.cost === 'number' ? j.usage.cost : null; if (!r.ok || j?.error) { const n = Number(j?.error?.code) || r.status; throw fault(CODES[n] ?? (n >= 500 || r.ok ? 'down' : 'request'), 'OpenRouter made no picture', usd, n) }
        const text = j?.data?.[0]?.b64_json; if (typeof text !== 'string' || !text || text.length > Math.ceil(MOST / 3) * 4) throw fault('answer', 'There is no picture in the answer', usd)
        let bytes; try { bytes = Uint8Array.from(atob(text), c => c.charCodeAt(0)) } catch { throw fault('answer', 'The picture cannot be read', usd) } const what = about(bytes); if (!what) throw fault('answer', 'This is no picture that we show', usd)
        return { blob: new Blob([bytes], { type: what.type }), ...what, usd, ms: Date.now() - began, stopped: false }
    } finally { clearTimeout(timer); signal?.removeEventListener('abort', stop) }
}
