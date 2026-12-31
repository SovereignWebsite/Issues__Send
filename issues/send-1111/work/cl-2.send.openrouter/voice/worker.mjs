/* worker.mjs: the model, away from the page, so that the page stays quick. It loads files from beside itself and asks nobody else. Stop = end the worker. */
import * as ort from './files/ort.wasm.bundle.min.mjs'
import { phonemize } from './files/phonemizer.js'
import { pieces, sounds, numbers } from './voice.mjs'
ort.env.wasm.wasmPaths = new URL('./files/', import.meta.url).href; ort.env.wasm.numThreads = 1
const get = async (name, told) => { const r = await fetch(new URL('./files/' + name, import.meta.url)); if (!r.ok) throw new Error('missing'); const all = Number(r.headers.get('content-length')) || 0, parts = []; let n = 0; for await (const p of r.body) { parts.push(p); n += p.length; told?.(n, all) } return new Uint8Array(await new Blob(parts).arrayBuffer()) }
let ready = null; const voices = new Map()
const load = () => ready ??= (async () => { const [model, words] = await Promise.all([get('model_quantized.onnx', (n, all) => postMessage({ loading: n, all })), get('tokenizer.json')]); return { session: await ort.InferenceSession.create(model, { executionProviders: ['wasm'] }), vocab: JSON.parse(new TextDecoder().decode(words)).model.vocab } })()
onmessage = async ({ data: { text, voice, speed } }) => {
    try {
        const { session, vocab } = await load(); if (!voices.has(voice)) voices.set(voice, new Float32Array((await get(voice + '.bin')).buffer)); const style = voices.get(voice), all = pieces(text), began = performance.now()
        for (const [i, p] of all.entries()) {
            if (!/[\p{L}\p{N}]/u.test(p)) continue          // marks alone
            const ids = numbers(await sounds(p, voice[0] === 'b' ? 'en' : 'en-us', phonemize), vocab); if (ids.length < 3) continue; const at = 256 * Math.min(ids.length - 2, style.length / 256 - 1)
            const { waveform } = await session.run({ input_ids: new ort.Tensor('int64', BigInt64Array.from(ids, BigInt), [1, ids.length]), style: new ort.Tensor('float32', style.slice(at, at + 256), [1, 256]), speed: new ort.Tensor('float32', [speed], [1]) })
            const sound = new Float32Array(waveform.data); postMessage({ sound, done: i + 1, of: all.length }, [sound.buffer])
        }
        postMessage({ end: Math.round(performance.now() - began) })
    } catch (e) { postMessage({ fault: e?.message === 'missing' ? 'missing' : 'model' }) }
}
