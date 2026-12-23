/* message-card.mjs: the picture of a message for one person, with a drawing (issue 300). It takes the place of drawMessage in
 * papers.mjs and takes the same things, and one more:
 *
 *   artwork    { paintArtwork, design, mood } from the picker of artwork.mjs. Nothing chosen: Saturn
 *
 * What the envelope said stays: for whom, that everybody can open what a test agent gets, the key, how to open it, and until when.
 * The sender's own name for a contact is never on it. */
import { drawStrip } from './strip.mjs'
import * as drawings from './artwork.mjs'

const SANS = 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif', SERIF = 'Georgia, "Times New Roman", "DejaVu Serif", serif', MONO = 'ui-monospace, Menlo, Consolas, "DejaVu Sans Mono", monospace'
const W = 1080, H = 1350, PAD = 72, WIDE = W - 2 * PAD, BOX = { x: 40, y: 772, width: 1000, height: 550 }
/** ground, words, quiet words, the arrows and what to do, a warning */
const DARK = (ground, glow) => ({ ground, ink: '#FFFFFF', soft: '#D3E0E7', glow, warn: '#FFC45C' }), LIGHT = (ground, glow) => ({ ground, ink: '#16213E', soft: '#454C63', glow, warn: '#9A2B12' })
const PAPERS = [DARK('#0B1A33', '#F2B06A'), LIGHT('#FDF1D6', '#A82A49'), LIGHT('#FBF3E4', '#A3480E'), DARK('#0E2433', '#8FD3E8'), DARK('#062430', '#5CD6C4'), LIGHT('#FBF0D9', '#B23A12')]

export function drawMessage(canvas, { bytes, print, name = '', until, artwork = {} }) {
    const { paintArtwork = drawings.paintArtwork, design = 0, mood = 0 } = artwork
    const c = mood === 1 ? LIGHT('#F7F4EC', '#0B7570') : mood === 2 ? DARK('#0A1326', '#5CD6C4') : PAPERS[design]
    canvas.width = W; canvas.height = H
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = c.ground; ctx.fillRect(0, 0, W, H); ctx.textBaseline = 'alphabetic'
    /** One line of text, at the largest size that fits in `wide`. */
    const line = (text, x, y, wide, size, colour, weight = 400, font = SANS) => {
        do ctx.font = `${weight} ${size}px ${font}`; while (ctx.measureText(text).width > wide && --size > 14)
        ctx.fillStyle = colour; ctx.fillText(text, x, y)
    }
    ctx.fillStyle = c.glow                                                       // the two arrows of the first cards
    for (const x of [PAD, PAD + 30]) { ctx.beginPath(); for (const [a, b] of [[0, 0], [20, 0], [40, 22], [20, 44], [0, 44], [20, 22]]) ctx.lineTo(x + a, 38 + b); ctx.fill() }
    line('SGit Send', PAD + 86, 73, 300, 36, c.ink, 700)
    ctx.textAlign = 'right'; line('send.sgit.ai', W - PAD, 72, 300, 30, c.soft); ctx.textAlign = 'left'

    line('An encrypted message', PAD, 156, WIDE, 68, c.ink, 700, SERIF)
    if (name) line(`For ${name}, a test agent. Everybody can open it.`, PAD, 210, WIDE, 34, c.warn, 700)
    else line('For one person. Only their own key opens it.', PAD, 210, WIDE, 34, c.soft)

    const art = { x: PAD, y: 236, width: WIDE, height: 372 }
    ctx.save(); ctx.beginPath(); ctx.roundRect(art.x, art.y, art.width, art.height, 18); ctx.clip()
    paintArtwork(ctx, art, design, mood, bytes.subarray(-1024)); ctx.restore()     // a drawing takes 1,024 bytes at most, and only the strip is read

    line('Choose this picture at send.sgit.ai/open/', PAD, 662, WIDE, 42, c.glow, 700)
    line(`${until.replace(/\.$/, "")}. Beta.`, PAD, 706, WIDE, 28, c.ink)
    line(`Locked for the key ${print}`, PAD, 745, WIDE, 25, c.soft, 400, MONO)

    let best                                                                     // the strip with the largest cells that fit, on whole pixels
    for (let aspect = 1.25; aspect <= 5; aspect += .25) {
        let s
        try { s = drawStrip(bytes, { width: BOX.width, aspect }) } catch { continue }
        if (s.height <= BOX.height && !(best?.cell >= s.cell)) best = s
    }
    if (!best) throw Object.assign(new Error('This does not fit in a picture.'), { code: 'ESIZE' })
    ctx.putImageData(new ImageData(best.data, best.width, best.height), Math.round(BOX.x + (BOX.width - best.width) / 2), Math.round(BOX.y + (BOX.height - best.height) / 2))
}
