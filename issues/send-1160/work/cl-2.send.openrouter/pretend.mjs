/* pretend.mjs: a made-up OpenRouter for this trial. It has the shape of the real one (one request, one picture in the answer, and what it cost), and it is a drawing by this file. Nothing leaves the browser.
 * To try what goes wrong, write one of these on a line of a page: "pretend: refused", "pretend: down", "pretend: no credit", "pretend: full corner" (the model does not keep the corner free). */
import { LOOKS } from './deck.mjs'
import { SHAPES } from './api/pictures.mjs'
const SIZE = { '16:9': [1376, 768], '1:1': [1024, 1024], '4:5': [928, 1152] }, WAIT = 1200
const INK = { plain: ['#ffffff', '#20242a'], dark: ['#14181f', '#eef1f5'], hand: ['#f6eedc', '#3a3027'], bold: ['#f2b632', '#1d1d1b'] }, COLOUR = { red: '#c62f2f', orange: '#e07b1c', brown: '#7a4e2a', yellow: '#c9a400', green: '#2f8f4e', teal: '#1d8a8a', blue: '#2563c9', purple: '#7040b8', pink: '#c93f86' }
export const asked = []          // what the page asked for, so that one can read it
export async function pretend(url, { body, signal }) {
    const q = JSON.parse(body), words = q.prompt.split('\n---\n')[1] ?? q.prompt, lines = words.split('\n').map(l => l.trim()).filter(l => l && l !== '---'), says = lines.map(l => l.match(/^pretend: (.+)$/)?.[1]).find(Boolean); asked.push({ url, ...q })
    await new Promise((ok, no) => { const t = setTimeout(ok, WAIT); signal?.addEventListener('abort', () => { clearTimeout(t); no(new DOMException('stopped', 'AbortError')) }, { once: true }) })
    const no = { refused: 403, down: 502, 'no credit': 402 }[says]; if (no) return Response.json({ error: { code: no, message: 'made up' } }, { status: no })
    const usd = (q.model.startsWith('openai/') ? 0.18 : 0.039) + (q.input_references ? 0.002 : 0)
    return Response.json({ data: [{ b64_json: draw(q, lines.filter(l => !l.startsWith('pretend:')), says === 'full corner') }], usage: { cost: usd } })
}
/** A plain drawing in the shape, the look and the kind that were asked for. */
function draw(q, lines, full) {
    const [w, h] = SIZE[q.aspect_ratio] ?? SIZE[SHAPES[0].ratio], look = LOOKS.find(l => q.prompt.includes(l.say))?.id ?? 'plain', [bg, ink] = INK[look], named = q.prompt.match(/mainly these colours: (.+)\./)?.[1].split(' and ')[0].split(' ').at(-1), act = COLOUR[named] ?? (look === 'bold' ? '#b3261e' : '#2563c9')
    const c = Object.assign(document.createElement('canvas'), { width: w, height: h }), x = c.getContext('2d'), font = (n, b = '') => { x.font = `${b} ${n}px ${look === 'hand' ? 'Georgia, serif' : 'system-ui, sans-serif'}` }, m = w * 0.055
    const fit = (t, max) => { while (t.length > 3 && x.measureText(t).width > max) t = `${t.slice(0, -2).trimEnd()}…`; return t }
    x.fillStyle = bg; x.fillRect(0, 0, w, h); x.fillStyle = act; x.fillRect(0, 0, w * 0.012, h); x.fillStyle = ink; x.textBaseline = 'middle'; font(w * 0.036, 'bold'); x.fillText(fit(lines[0] ?? '', w * 0.72), m, h * 0.12)
    const rest = lines.slice(1, 7), items = rest.length ? rest : [lines[0] ?? ''], kind = /numbered/.test(q.prompt) ? 'row' : /timeline/.test(q.prompt) ? 'line' : /side by side/.test(q.prompt) ? 'row' : /numbers large/.test(q.prompt) ? 'big' : /branches/.test(q.prompt) ? 'round' : 'list', top = h * 0.24, room = h * 0.62
    items.forEach((t, i) => {
        const n = items.length, across = ['row', 'line'].includes(kind) && w >= h && n < 5, bw = across ? (w - 2 * m) / n - w * 0.015 : w - 2 * m, bh = across ? room * 0.7 : room / n - h * 0.018, bx = across ? m + i * (bw + w * 0.015) : m, by = across ? top + room * 0.12 : top + i * (bh + h * 0.018)
        x.strokeStyle = act; x.lineWidth = 3; x.beginPath(); x.roundRect(bx, by, bw, bh, 14); x.stroke(); const r = Math.min(bh, bw) * (across ? 0.13 : 0.28), cx = bx + r * 1.7, cy = across ? by + r * 1.7 : by + bh / 2; x.fillStyle = act; x.beginPath(); kind === 'big' ? x.rect(cx - r, cy - r, r * 2, r * 2) : x.arc(cx, cy, r, 0, 7); x.fill(); x.fillStyle = bg; font(r * 1.1, 'bold'); x.textAlign = 'center'; x.fillText(String(i + 1), cx, cy); x.textAlign = 'left'; x.fillStyle = ink; font(w * 0.019)
        const max = across ? bw - r * 1.4 : bw - r * 4, out = []; let line = ''; for (const word of t.split(' ')) { if (line && x.measureText(`${line} ${word}`).width > max) { out.push(line); line = word } else line = line ? `${line} ${word}` : word } out.push(line); const fits = across ? 5 : Math.max(1, Math.floor(bh / (w * 0.026))); out.slice(0, fits).forEach((l, k) => x.fillText(fit(l, max), across ? bx + r * 0.7 : cx + r * 1.8, across ? cy + r * 2 + k * w * 0.026 : cy + (k - (Math.min(out.length, fits) - 1) / 2) * w * 0.026))
    })
    if (full) { x.fillStyle = act; for (let i = 0; i < 9; i++) x.fillRect(w * (0.8 + i * 0.022), h * 0.02, w * 0.011, h * 0.17) }
    x.fillStyle = ink; x.globalAlpha = 0.75; font(w * 0.013); x.fillText('A made-up picture for a trial, drawn by the page and by no model', m, h * 0.945)
    return c.toDataURL('image/png').split(',')[1]
}
