/* page.mjs: one press, one voice. Nothing is loaded before the first press, and the words go only to the workers of this page. Two makers of voices, to compare. */
import { wav } from './voice.mjs'
const $ = id => document.getElementById(id), show = (id, yes) => { $(id).hidden = !yes }, say = t => { $('say').textContent = t }
const MB = { kokoro: 106, phonon: 71 }, maker = () => $('voice').selectedOptions[0].parentElement.id
let busy = false, address = '', kokoro = null, phonon = null, turn = 0; const loaded = new Set()
/** Kokoro: our own worker. on.part(sound, done, of) for each piece. */
const byKokoro = (o, on) => new Promise((yes, no) => {
    kokoro ??= new Worker(new URL('./worker.mjs', import.meta.url), { type: 'module' }); kokoro.onerror = () => no(new Error('start'))
    kokoro.onmessage = ({ data: d }) => { if (d.loading) on.loading(d.loading, d.all); else if (d.sound) on.part(d.sound, d.done, d.of); else if (d.fault) no(new Error(d.fault)); else if ('end' in d) yes(d.end) }; kokoro.postMessage(o)
})
/** Phonon: the worker of its package, with the files from beside this page. */
async function byPhonon({ text, voice }, on) {
    if (!/[\p{L}\p{N}]/u.test(text)) return 0
    const { PhononTTS } = await import('./files/phonon/index.js'), at = f => new URL('./files/phonon/' + f, import.meta.url).href
    phonon ??= await PhononTTS.load({ lang: 'en', threads: 1, device: 'cpu', model: { weights: { q8: at('model.q8.gguf') }, tokenizer: at('tokenizer.json'), config: at('config.json'), voices: { Imogen: at('Imogen.safetensors'), Hugh: at('Hugh.safetensors') }, defaultVoice: 'Imogen' }, onProgress: p => { if (/weights/.test(p.file) || p.total > 1e7) on.loading(p.loaded, p.total) } })
    const began = performance.now(); for await (const s of phonon.stream(text, { voice })) on.part(s, 0, 0); return Math.round(performance.now() - began)
}
const rest = () => { busy = false; show('stop', false); show('bar', false); $('go').disabled = false }
function end(text) { turn++; kokoro?.terminate(); phonon?.dispose(); kokoro = phonon = null; rest(); say(text) }
const choose = () => { const m = maker(); show('fast', m === 'kokoro'); show('first', !loaded.has(m)); $('first').textContent = `The first time, the browser loads this voice: about ${MB[m]} MB. Better not on mobile data. English only.` }
$('voice').onchange = choose; choose()
$('make').onsubmit = async e => {
    e.preventDefault(); if (busy) return; const text = $('words').value.trim(); if (!text) { say('Write first what it should say.'); return $('words').focus() }
    const m = maker(), mine = ++turn, now = f => (...a) => { if (mine === turn) f(...a) }, parts = []; busy = true; $('go').disabled = true; show('stop', true); show('result', false); say(loaded.has(m) ? 'The voice is being made.' : 'Loading the voice.')
    const on = { loading: now((n, all) => { show('bar', true); $('bar').max = all || 1; if (all) $('bar').value = n; if (n === all) say('Loaded. The voice is being made.') }), part: now((s, done, of) => { loaded.add(m); show('bar', false); show('first', false); parts.push(s); if (of > 1) say(`Part ${done} of ${of} is made.`) }) }
    try {
        const ms = await (m === 'phonon' ? byPhonon : byKokoro)({ text, voice: $('voice').value, speed: Number($('speed').value) }, on); if (mine !== turn) return
        rest(); if (!parts.length) return say('There is nothing in these words that the voice can say.'); if (address) URL.revokeObjectURL(address); address = URL.createObjectURL(wav(parts)); $('sound').src = $('save').href = address; show('result', true); document.documentElement.dataset.ms = ms; say('The voice is ready.')
    } catch (x) { if (mine === turn) end(/missing|HTTP 404|dynamically imported/.test(x.message) ? 'The files of the voice are not here. The README says how to get them.' : /^start$|could not start/.test(x.message) ? 'This browser could not start the voice.' : 'The voice could not be made. This computer may not have enough memory.') }
}
$('stop').onclick = () => { end('Stopped.'); $('go').focus() }
