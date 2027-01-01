/* with-voice.mjs: the words and the voice in one file, a page that plays a passage when one presses its time. It asks nobody for anything: its policy lets only its own
 * sound and this one script in, by its hash. Everything that was said or written goes in as text. */
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), SCRIPT = `const a=document.querySelector('audio');let end=null;document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;a.currentTime=+b.dataset.from;end=+b.dataset.to;a.play()});a.addEventListener('timeupdate',()=>{if(end!==null&&a.currentTime>=end){a.pause();end=null}})`
const base64 = bytes => { const parts = []; for (let i = 0; i < bytes.length; i += 30000) parts.push(btoa(String.fromCharCode(...bytes.subarray(i, i + 30000)))); return parts.join('') }          // 30000 is a multiple of 3, so the pieces fit together
/** lines: [{ text, from, to }], from and to only where a time is known. */
export async function withVoice({ title, lines, sound, lang, langText, hear, clock }) {
    const hash = base64(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(SCRIPT)))), type = /^audio\/[\w.+-]+$/.test(sound.type) ? sound.type : 'audio/wav'
    return new Blob([`<!DOCTYPE html>
<html lang="${esc(lang)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; media-src data:; style-src 'unsafe-inline'; script-src 'sha256-${hash}'; base-uri 'none'; form-action 'none'"><title>${esc(title)}</title>
<style>:root{color-scheme:light dark}body{font:18px/1.5 system-ui,sans-serif;max-width:42rem;margin:1.5rem auto;padding:0 1rem}h1{font-size:1.4rem}audio{width:100%;position:sticky;top:.5rem}ul{list-style:none;padding:0}li{display:flex;gap:.75rem;align-items:start;margin:.6rem 0}button{font:inherit;min-width:4.5rem;min-height:44px;border:1px solid;border-radius:.5rem;background:none;color:inherit;cursor:pointer}li p{margin:.5rem 0;overflow-wrap:anywhere}</style></head>
<body><main><h1>${esc(title)}</h1><audio controls src="data:${type};base64,`, base64(new Uint8Array(await sound.arrayBuffer())), `"></audio><ul lang="${esc(langText)}">${lines.map(l => `<li>${l.from === undefined ? '' : `<button type="button" data-from="${Number(l.from)}" data-to="${Number(l.to)}" aria-label="${esc(hear.replace('{}', clock(l.from)))}">${clock(l.from)}</button>`}<p>${esc(l.text)}</p></li>`).join('\n')}</ul></main><script>${SCRIPT}</script></body></html>
`], { type: 'text/html' })
}
