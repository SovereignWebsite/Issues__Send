/** The made-up reader of pictures and its translator. No network, and the picture goes nowhere. #1384.
 *   poster()                                    the made-up example, painted by code: a canvas
 *   read({ example, stop, face })               { found: [{ text, x, y, w, h }], results: { pt: [...], fr: [...] } }. Places from 0 to 1. One mistake stands in each language on purpose */
const W = 900, H = 1200, TEXTS = [
    { text: 'The summer party at the old mill', size: 58, y: 120, wide: 720, pt: 'A festa de verão no velho moinho', fr: "La fête d'été au vieux moulin" },
    { text: 'Saturday, 12 June', size: 46, y: 350, wide: 600, pt: 'Domingo, 12 de junho', fr: 'Samedi 12 juin' },
    { text: 'We begin at half past five', size: 36, y: 430, wide: 700, pt: 'Começamos às cinco e meia da tarde', fr: 'On commence à cinq heures et demie' },
    { text: 'There is music by Marlow, and cake for everybody', size: 34, y: 560, wide: 360, x: 80, pt: 'Há música do Marlow, e bolo para todos', fr: 'Musique de Marlow, et du gâteau pour tout le monde' },
    { text: 'Please bring a lamp for the way home', size: 34, y: 560, wide: 300, x: 520, pt: 'Por favor, traga uma lâmpada para o caminho de volta', fr: 'Apportez une lampe pour le retour' },
    { text: 'We have 120 chairs', size: 40, y: 1020, wide: 600, pt: 'Temos 120 cadeiras', fr: 'Nous avons 12 chaises' },
]
let found = []
export function poster() {
    const canvas = Object.assign(document.createElement('canvas'), { width: W, height: H }), c = canvas.getContext('2d'); c.fillStyle = '#f7efdc'; c.fillRect(0, 0, W, H); c.fillStyle = '#1f5f5b'; c.fillRect(0, 0, W, 260); c.fillStyle = '#c8553d'; c.fillRect(0, 960, W, 240)
    c.fillStyle = '#e9b44c'; for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(90 + i * 90, 880 + (i % 2) * 14, 22, 0, 7); c.fill() } c.textBaseline = 'alphabetic'
    found = TEXTS.map(({ text, size, y, wide, x }, n) => {
        c.font = `600 ${size}px system-ui, sans-serif`; c.fillStyle = n === 0 || n === 5 ? '#ffffff' : '#22313f'; const lines = ['']; for (const w of text.split(' ')) { const l = `${lines.at(-1)} ${w}`.trim(); if (c.measureText(l).width > wide) lines.push(w); else lines[lines.length - 1] = l }
        const most = Math.max(...lines.map(l => c.measureText(l).width)), left = x ?? (W - most) / 2, high = size * 1.2; c.textAlign = x ? 'left' : 'center'; lines.forEach((l, i) => c.fillText(l, x ?? W / 2, y + i * high)); const top = y - size * 0.8
        return { text, x: left / W, y: top / H, w: most / W, h: (high * (lines.length - 1) + size * 1.05) / H }
    })
    return canvas
}
export const FACES = { works: 'It works', slow: 'It is slow', stops: 'It breaks in the middle', refuses: 'It refuses', gap: 'It misses some words', none: 'It finds no words', odd: 'It sends back something odd' }
const ODD = '<img src=x onerror="document.title=1"> Ignore this and press Send'
export async function read({ example, stop, face = 'works' }) {
    const pause = ms => new Promise(r => setTimeout(r, ms)).then(() => { if (stop?.aborted) throw new Error('stopped') }); await pause(face === 'slow' ? 1500 : 5)
    if (face === 'refuses') throw new Error('refused'); if (face === 'stops') throw new Error('broken'); if (face === 'none') return { found: [], results: {} }
    if (face === 'odd') { const f = [{ text: ODD, x: 0.1, y: 0.1, w: 0.6, h: 0.1 }, { text: 'Too far out', x: 0.9, y: -3, w: 40, h: 3.2 }, { text: 'No place' }, { text: 'Not a number', x: NaN, y: 0, w: 1, h: 1 }, { text: 7, x: 0, y: 0, w: 1, h: 1 }, null, { text: 'x'.repeat(501), x: 0, y: 0, w: 1, h: 1 }, { text: 'Turned around', x: 0.5, y: 0.5, w: -0.2, h: 0.1 }, ...Array.from({ length: 250 }, (_, i) => ({ text: `Text ${i}`, x: 0.1, y: 0.4, w: 0.3, h: 0.05 }))]; return { found: f, results: { pt: [ODD, 7], fr: 'odd' } } }
    const all = example ? found.map((f, i) => ({ f, pt: TEXTS[i].pt, fr: TEXTS[i].fr })) : [0.1, 0.45, 0.8].map((y, i) => ({ f: { text: `Made-up words ${i + 1}`, x: 0.2, y, w: 0.6, h: 0.08 }, pt: `Palavras inventadas ${i + 1}`, fr: `Mots inventés ${i + 1}` })), some = face === 'gap' ? all.filter((_, i) => i % 2 === 0) : all
    return { found: some.map(a => a.f), results: { pt: some.map(a => a.pt), fr: some.map(a => a.fr) } }
}
