/* voice.mjs: a voice in the browser (Phonon 31M). It gets six files from beside this page, compares each with a SHA-256 that is written here, keeps them for the next visit, and speaks. By cl-2.send.openrouter@dinis. Apache 2.0.
 *
 * Nothing is asked before `start`. The words go to a worker of this page and to no address. The programs of Phonon (files/*.js) come with the page, as this file does, and are not compared here. */
/** Phonon has two programs, and this asks which one the browser can run. The question is from its simd.js (MIT or Apache 2.0). */
const quick = () => { try { return WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 61, 1, 59, 0, 253, 12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 253, 12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 253, 12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 253, 133, 2, 11])) } catch { return false } }
const SIMD = quick() ? ['wasm/phonon_tts_bg.wasm', 5459837, 'dc707e6d8cb749a4361dbc5c793735c4e0d59aa5285bb779744dc0c22e241b48'] : ['wasm/phonon_tts_simd_bg.wasm', 5442878, 'aa9643e4980e3fa1315966caa3defaee90b02c1e1f2c235c10f44a393f1efd90']
/** [name, bytes, SHA-256]. The versions stand in get.mjs. */
export const FILES = Object.freeze([['model.q8.gguf', 64512352, 'a7d9aad2cd6dc66473f24a08bc6d2939030ef4d751ef82349361fbef3272dbae'], ['config.json', 4634, 'b5d0f88353638370d94035b7d73d7d6577c0554d78f8d7ecfd40490aae39ae85'], ['tokenizer.json', 277967, '691a00068fa7b989f2f3e5ae5daa2d1a5bb319f2d5360deafcfb19a8bb6e7936'],
    ['Imogen.safetensors', 256136, '1980ab3c35fa98a25b5f3b5e643fd852e14ca8a12a4a26b06aaf1abf2a8c68b1'], ['Hugh.safetensors', 256136, '3169d74b47a54d1eb15e4c243f56393abe9fe90c7e1c308ecf96ee67618b152a'], SIMD].map(Object.freeze))
export const VOICES = Object.freeze(['Imogen', 'Hugh']), RATE = 24000, BYTES = FILES.reduce((n, f) => n + f[1], 0), KEPT = 'greeting-voice-1'
/** code: 'missing' (a file is not there, or the connection broke), 'other' (a file is not the one that was tried), 'start' (this browser cannot), 'stopped'. */
export class Fault extends Error { constructor(code) { super(code); this.name = 'Fault'; this.code = code } }

const at = name => new URL('./files/' + name, import.meta.url).href, shelf = () => globalThis.caches?.open(KEPT).catch(() => null) ?? null
const right = async (bytes, [, , sha]) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))].map(b => b.toString(16).padStart(2, '0')).join('') === sha
/** The rule of the page for the browser (no other address) does not hold in a worker that is loaded from an address, because the server sends no rule with that file. It does hold in a worker that the page makes itself.
 *  So the page makes one that takes in the real one, keeps what comes in the meantime, and hands it on. The page allows no other kind of worker. */
const INSIDE = `const early = []; self.onmessage = e => early.push(e); import(URL_).then(() => early.forEach(e => self.onmessage(e)), () => setTimeout(() => { throw new Error('could not start') }))`
const inside = url => URL.createObjectURL(new Blob([INSIDE.replace('URL_', () => JSON.stringify(url))], { type: 'text/javascript' }))
/** Are all files kept from an earlier visit? It asks no address. */
export async function kept() { const s = await shelf(); if (!s) return false; for (const [name] of FILES) if (!await s.match(at(name))) return false; return true }

/** One file: from what was kept, if it is still the right one, or else from beside the page. What is not right is neither used nor kept. */
async function file(f, s, told, signal) {
    const [name, size] = f, url = at(name), old = await s?.match(url).catch(() => null)
    if (old) { const b = new Uint8Array(await old.arrayBuffer()); if (await right(b, f)) { told(size); return b } await s.delete(url) }
    let r; try { r = await fetch(url, { signal, credentials: 'omit', redirect: 'error' }) } catch { throw new Fault('missing') }
    if (!r.ok || !r.body) throw new Fault('missing')
    const b = new Uint8Array(size), reader = r.body.getReader(); let n = 0
    for (;;) { let got; try { got = await reader.read() } catch { throw new Fault('missing') } if (got.done) break; if (n + got.value.length > size) { reader.cancel().catch(() => {}); throw new Fault('other') } b.set(got.value, n); n += got.value.length; told(got.value.length) }
    if (n !== size || !await right(b, f)) throw new Fault('other')
    await s?.put(url, new Response(b)).catch(() => {})          // no room to keep it: then it is loaded again the next time
    return b
}

/** Loads and starts the voice. told(bytes, all) hears how much is there. It answers with { say, end }. */
export async function start(told = () => {}, signal = new AbortController().signal) {
    if (!globalThis.crypto?.subtle) throw new Fault('start')
    const s = await shelf(), own = new AbortController(), both = AbortSignal.any([signal, own.signal]), urls = []; let there = 0; const more = n => told(there += n, BYTES)
    try {
        const all = await Promise.all(FILES.map(f => file(f, s, more, both))), [model, config, tokenizer, Imogen, Hugh, wasm] = all.map((b, i) => { const u = URL.createObjectURL(new Blob([b], { type: i === 5 ? 'application/wasm' : 'application/octet-stream' })); urls.push(u); return u })
        const worker = inside(at('worker.js')); urls.push(worker); const { PhononTTS } = await import('./files/index.js'), going = PhononTTS.load({ workerUrl: worker, lang: 'en', threads: 1, device: 'cpu', cache: false, wasmUrl: wasm, simdWasmUrl: wasm, voices: [...VOICES], model: { weights: { q8: model }, config, tokenizer, voices: { Imogen, Hugh }, defaultVoice: 'Imogen' } }).catch(() => { throw new Fault('start') })
        const tts = await until(going, signal).catch(e => { going.then(t => t.dispose(), () => {}); throw e })
        return {
            /** The words as sound: a Float32Array with RATE numbers a second. Empty when there is nothing to say. */
            async say(text, who, stop = new AbortController().signal) {
                if (!VOICES.includes(who)) throw new RangeError('no such voice'); if (!/[\p{L}\p{N}]/u.test(text)) return new Float32Array(0)
                const parts = [], run = (async () => { for await (const p of tts.stream(text, { voice: who, signal: stop })) parts.push(p) })().catch(() => { throw new Fault(stop.aborted ? 'stopped' : 'start') }); await until(run, stop)
                const out = new Float32Array(parts.reduce((n, p) => n + p.length, 0)); let i = 0; for (const p of parts) { out.set(p, i); i += p.length } return out
            },
            end() { tts.dispose() },
        }
    } catch (e) { own.abort(); throw signal.aborted ? new Fault('stopped') : e instanceof Fault ? e : new Fault('start') } finally { for (const u of urls) URL.revokeObjectURL(u) }
}
/** Waits for p, and no longer when the signal comes. */
const until = (p, signal) => new Promise((ok, no) => { const stop = () => no(new Fault('stopped')); if (signal.aborted) { p.catch(() => {}); return stop() } signal.addEventListener('abort', stop, { once: true }); p.then(ok, no).finally(() => signal.removeEventListener('abort', stop)) })
