/* page.mjs: one press, one voice. Nothing is loaded before the first press, and the words go only to the worker of this page. */
import { wav } from './voice.mjs'
const $ = id => document.getElementById(id), show = (id, yes) => { $(id).hidden = !yes }, say = t => { $('say').textContent = t }
let worker = null, busy = false, address = '', loaded = false
const rest = () => { busy = false; show('stop', false); show('bar', false); $('go').disabled = false }
function end(text) { worker?.terminate(); worker = null; loaded = false; rest(); say(text) }
$('make').onsubmit = e => {
    e.preventDefault(); if (busy) return; const text = $('words').value.trim(); if (!text) { say('Write first what it should say.'); return $('words').focus() }
    busy = true; $('go').disabled = true; show('stop', true); show('result', false); say(loaded ? 'The voice is being made.' : 'Loading the voice.'); const parts = []
    worker ??= new Worker(new URL('./worker.mjs', import.meta.url), { type: 'module' }); worker.onerror = () => end('This browser could not start the voice.')
    worker.onmessage = ({ data: d }) => {
        if (d.loading) { show('bar', true); $('bar').max = d.all || 1; if (d.all) $('bar').value = d.loading; if (d.loading === d.all) say('Loaded. The voice is being made.') }
        else if (d.sound) { loaded = true; show('bar', false); show('first', false); parts.push(d.sound); if (d.of > 1) say(`Part ${d.done} of ${d.of} is made.`) }
        else if (d.fault) end(d.fault === 'missing' ? 'The files of the voice are not here. The README says how to get them.' : 'The voice could not be made. This computer may not have enough memory.')
        else if ('end' in d) { rest(); if (!parts.length) return say('There is nothing in these words that the voice can say.'); if (address) URL.revokeObjectURL(address); address = URL.createObjectURL(wav(parts)); $('sound').src = $('save').href = address; show('result', true); document.documentElement.dataset.ms = d.end; say('The voice is ready.') }
    }
    worker.postMessage({ text, voice: $('voice').value, speed: Number($('speed').value) })
}
$('stop').onclick = () => { end('Stopped.'); $('go').focus() }
