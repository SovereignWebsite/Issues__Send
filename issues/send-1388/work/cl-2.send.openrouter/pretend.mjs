/* pretend.mjs: a made-up OpenRouter for this trial. It answers in the shape of the real one, and draws each picture itself. Nothing leaves the browser.
 * Infographics and pages of a deck are drawn by the pretend service of #1160. Cards, scenes and changed photos are drawn here. Each "model" draws a little differently, so that there is something to choose.
 * To try what goes wrong, write one of these on a line of its own: "pretend: refused", "pretend: down", "pretend: no credit". */
import { pretend as page, asked } from '../../../send-1160/work/cl-2.send.openrouter/pretend.mjs'
export { asked }
const SIZE = { '16:9': [1376, 768], '1:1': [1024, 1024], '4:5': [928, 1152] }, EXTRA = { 'google/gemini-nano-banana-2.1': 0, 'google/gemini-nano-banana-3': 600, 'openai/gpt-5.4-image-2': 1800 }, WAIT = 1000
const nth = q => Math.max(0, Object.keys(EXTRA).indexOf(q.model)), usd = q => nth(q) === 2 ? 0.18 : 0.039
const pause = (ms, signal) => new Promise((ok, no) => { if (signal?.aborted) return no(new DOMException('stopped', 'AbortError')); const t = setTimeout(ok, ms); signal?.addEventListener('abort', () => { clearTimeout(t); no(new DOMException('stopped', 'AbortError')) }, { once: true }) })
export async function pretend(url, { body, signal, ...more }) {
    const q = JSON.parse(body), n = nth(q), given = q.input_references?.[0].image_url.url; await pause(EXTRA[q.model], signal)
    if (/The text is the only source/.test(q.prompt)) { const own = /mainly these colours: /.test(q.prompt) ? q.prompt : `Use mainly these colours: ${['blue', 'teal', 'purple'][n]}.\n${q.prompt}`; return page(url, { ...more, signal, body: JSON.stringify({ ...q, prompt: own }) }) }
    asked.push({ url, ...q }); await pause(WAIT, signal); const no = { refused: 403, down: 502, 'no credit': 402 }[q.prompt.match(/^pretend: (.+)$/m)?.[1]]; if (no) return Response.json({ error: { code: no, message: 'made up' } }, { status: no })
    const words = given ? q.prompt.split('\n---\n')[1] ?? '' : q.prompt.split('\n\nPut no words')[0], c = given ? await changed(given, words, n) : drawn(words, SIZE[q.aspect_ratio] ?? SIZE['1:1'], n)
    return Response.json({ data: [{ b64_json: c.toDataURL('image/png').split(',')[1] }], usage: { cost: usd(q) + (given ? 0.002 : 0) } })
}
const canvas = (w, h) => { const c = Object.assign(document.createElement('canvas'), { width: w, height: h }); return [c, c.getContext('2d', { willReadFrequently: true })] }
const disc = (x, cx, cy, r, fill) => { x.fillStyle = fill; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill() }, box = (x, a, b, w, h, fill, r = 0) => { x.fillStyle = fill; x.beginPath(); x.roundRect(a, b, w, h, r); x.fill() }
const note = (x, w, h, ink = '#333') => { x.fillStyle = ink; x.textAlign = 'left'; x.textBaseline = 'alphabetic'; x.font = `${Math.round(Math.max(w, h) * 0.014)}px system-ui, sans-serif`; x.fillText('Made up for a trial. No model drew this', w * 0.03, h * 0.975) }
/** A cake when the words speak of a birthday, else hills with a house. Words in quotation marks are written on it. */
function drawn(words, [w, h], n) {
    const [c, x] = canvas(w, h), says = words.match(/["“]([^"”]{1,60})["”]/)?.[1] ?? '', sky = [['#fff1d6', '#f7c9a8'], ['#e7f3ec', '#a9d3c4'], ['#efe9fa', '#c9b6e8']][n], g = x.createLinearGradient(0, 0, 0, h); sky.forEach((s, i) => g.addColorStop(i, s)); x.fillStyle = g; x.fillRect(0, 0, w, h); const s = Math.min(w, h)
    if (/birthday|cake/i.test(words)) {
        const act = [['#d9567a', '#f4a6b8'], ['#2f8f7a', '#a8dccb'], ['#7040b8', '#d2bdf0']][n], cx = w / 2, by = h * 0.86; box(x, 0, by, w, h - by, '#b98a5e'); x.fillStyle = '#fff'; x.beginPath(); x.ellipse(cx, by, s * 0.34, s * 0.035, 0, 0, 7); x.fill()
        ;[0.5, 0.38, 0.26].slice(0, n === 1 ? 2 : 3).forEach((k, i) => { const y = by - s * 0.14 * (i + 1); box(x, cx - s * k / 2, y, s * k, s * 0.14, act[i % 2], 10); for (let j = 0; j < 7; j++) disc(x, cx - s * k / 2 + s * k * (j + 0.5) / 7, y + 4, s * k / 16, '#fff') }); const top = by - s * 0.14 * (n === 1 ? 2 : 3)
        for (let i = -2; i <= 2; i++) { box(x, cx + i * s * 0.045 - 4, top - s * 0.07, 8, s * 0.07, '#3b6fb5'); disc(x, cx + i * s * 0.045, top - s * 0.085, s * 0.012, '#ffb31a') }
        if (n !== 1) for (let i = 0; i < 6; i++) { const bx = w * (i % 2 ? 0.1 + i * 0.015 : 0.88 - i * 0.015), y = h * (0.3 + i * 0.07); disc(x, bx, y, s * 0.045, ['#e07b1c', '#2563c9', '#2f8f4e'][i % 3]); x.strokeStyle = '#777'; x.beginPath(); x.moveTo(bx, y + s * 0.045); x.lineTo(bx, y + s * 0.15); x.stroke() }
    } else {
        disc(x, w * (0.25 + n * 0.25), h * 0.25, s * 0.07, '#ffcf5c'); [['#9cc08a', 0.55], ['#6fa26a', 0.68], ['#4b7d4f', 0.82]].forEach(([f, y], i) => { x.fillStyle = f; x.beginPath(); x.moveTo(0, h); x.lineTo(0, h * y); x.bezierCurveTo(w * 0.3, h * (y - 0.14 + i * 0.05), w * 0.6, h * (y + 0.12 - i * 0.05), w, h * (y - 0.03)); x.lineTo(w, h); x.fill() })
        for (let i = 0; i < 4; i++) { const a = w * (0.14 + i * 0.2), b = h * 0.62; box(x, a, b, s * 0.17, s * 0.14, '#f6eedc', 4); x.fillStyle = ['#b3261e', '#2f8f4e', '#2563c9', '#e07b1c'][(i + n) % 4]; x.beginPath(); x.moveTo(a - 10, b); x.lineTo(a + s * 0.085, b - s * 0.08); x.lineTo(a + s * 0.17 + 10, b); x.fill() }
    }
    if (says) { let z = s * 0.085; const face = ['Georgia, serif', 'system-ui, sans-serif', 'Georgia, serif'][n]; x.textAlign = 'center'; x.textBaseline = 'middle'; do x.font = `${n === 2 ? 'italic ' : 'bold '}${z -= 2}px ${face}`; while (x.measureText(says).width > w * 0.88 && z > 12); x.fillStyle = '#3a2430'; x.fillText(says, w / 2, h * 0.13) }
    note(x, w, h, '#fff'); return c
}
/** The garden of the sample photo. What it shows is written into its first pixel, so that a change of it can be drawn as well. */
const SEASONS = ['summer', 'autumn', 'winter', 'evening'], GREEN = { summer: ['#4f9a4a', '#79b85f', '#bfe3f5'], autumn: ['#d0742a', '#b9a04e', '#dfe3e2'], winter: ['#dfe9ee', '#f4f8fa', '#cfdbe3'], evening: ['#4a6b3e', '#7f8a4c', '#f5b273'] }
export function garden({ season = 'summer', bag = true, plain = false, bench = '#8a5a34' } = {}, words = false) {
    const [c, x] = canvas(1200, 800), [leaf, grass, sky] = GREEN[season]; box(x, 0, 0, 1200, 800, plain ? '#eceae5' : sky)
    if (!plain) { if (season === 'evening') disc(x, 930, 300, 70, '#fff0c2'); box(x, 0, 430, 1200, 370, grass); box(x, 690, 230, 330, 220, '#efe6d6'); x.fillStyle = '#a4523a'; x.beginPath(); x.moveTo(660, 235); x.lineTo(855, 110); x.lineTo(1050, 235); x.fill(); box(x, 820, 330, 70, 120, '#5b4634'); for (const a of [725, 930]) box(x, a, 290, 60, 60, season === 'evening' ? '#ffd77a' : '#9fc3d6'); box(x, 195, 260, 50, 290, '#6b4a31'); for (const [a, b, r] of [[220, 200, 120], [130, 260, 85], [315, 255, 90]]) disc(x, a, b, r, leaf); if (season === 'autumn') for (let i = 0; i < 40; i++) disc(x, (i * 137) % 620 + 10, 560 + (i * 71) % 200, 7, i % 2 ? '#c65a1e' : '#dba63a') }
    for (const y of [480, 525, 590]) box(x, 430, y, 420, 30, bench, 6); for (const a of [455, 795]) box(x, a, 480, 26, 230, '#4b3a2a', 4)
    if (bag) { x.strokeStyle = '#8f1d1d'; x.lineWidth = 10; x.beginPath(); x.arc(690, 520, 34, Math.PI, 0); x.stroke(); box(x, 630, 520, 120, 82, '#c62f2f', 12) }
    if (words) note(x, 1200, 800, '#222'); x.fillStyle = `rgb(${SEASONS.indexOf(season) * 40 + 20} ${bag ? 200 : 20} ${plain ? 200 : 20})`; x.fillRect(0, 0, 1, 1); return c
}
/** A changed photo. Ours is drawn anew. Another one gets other colours, and a line that says so. The quick ones also change the bench, which nobody asked for: the newsroom saw that Google's models do such things. */
async function changed(address, words, n) {
    const raw = Uint8Array.from(atob(address.split(',')[1]), c => c.charCodeAt(0)), seen = await createImageBitmap(new Blob([raw])), [c, x] = canvas(seen.width, seen.height); x.drawImage(seen, 0, 0); const [a, b, d] = x.getImageData(0, 0, 1, 1).data
    const to = /autumn/i.test(words) ? 'autumn' : /winter|snow/i.test(words) ? 'winter' : /evening|warm/i.test(words) ? 'evening' : /summer|blue/i.test(words) ? 'summer' : null
    if (seen.width === 1200 && seen.height === 800 && [20, 200].includes(b) && [20, 200].includes(d) && (a - 20) % 40 === 0 && SEASONS[(a - 20) / 40]) return garden({ season: to ?? SEASONS[(a - 20) / 40], bag: b === 200 && !/\bbag\b/i.test(words), plain: d === 200 || /plain|background/i.test(words), bench: n === 2 ? '#8a5a34' : ['#4f6f8f', '#8a5a34'][n] }, true)
    x.filter = { autumn: 'sepia(.6) saturate(1.5)', winter: 'saturate(.3) brightness(1.15)', evening: 'sepia(.35) saturate(1.4) brightness(.92)' }[to] ?? 'saturate(1.5) contrast(1.05)'; x.drawImage(seen, 0, 0); x.filter = 'none'; box(x, 0, c.height * 0.94, c.width, c.height * 0.06, '#000a'); note(x, c.width, c.height, '#fff'); return c
}
/** What an example without a real picture looks like: [canvas, …]. */
export const sketch = id => id === 'birthday' ? [drawn('birthday "Happy birthday, Tilda"', SIZE['1:1'], 0)] : [garden(), garden({ season: 'autumn', bag: false })]
