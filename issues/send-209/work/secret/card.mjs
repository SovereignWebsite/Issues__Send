/* card.mjs: the picture that is sent, drawn on a canvas. Only the drawing is here, so a designer can replace this file
 * (issue 167). What has to stay: the size, the address, until when, and room for the code at the bottom, on white.
 *
 *   title      what it is. From templates.mjs, because everyone who sees the picture reads it
 *   address    the plain address of the page that opens it, without https://
 *   until      a line of text
 *   locked     does it need a passphrase?
 *   bytes      the sealed secret, and kind: a module from kinds/ that draws it
 */
export const WIDTH = 1080, HEIGHT = 1350
const PAD = 72, CODE = { x: PAD, y: 646, width: WIDTH - 2 * PAD, height: 640 }
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
const INK = '#0F1424', SOFT = '#4B5468', TEAL = '#0B7570'

export async function drawCard(canvas, { title, address, until, locked, bytes, kind }) {
    canvas.width = WIDTH; canvas.height = HEIGHT
    const ctx = canvas.getContext('2d'), wide = WIDTH - 2 * PAD
    const type = (size, weight = 400) => { ctx.font = `${weight} ${size}px ${FONT}` }
    const write = (text, y, colour, x = PAD) => { ctx.fillStyle = colour; ctx.fillText(text, x, y) }
    /** The largest size, down to `least`, at which the text fits on one line. */
    const fit = (text, most, least, weight) => { let s = most; type(s, weight); while (s > least && ctx.measureText(text).width > wide) type(--s, weight); return s }
    ctx.textBaseline = 'alphabetic'

    ctx.fillStyle = '#E6F4F2'; ctx.fillRect(0, 0, WIDTH, HEIGHT)
    ctx.fillStyle = TEAL; ctx.fillRect(0, 0, WIDTH, 14)

    type(36, 700); write('send', 88, INK); write('.sgit.ai', 88, TEAL, PAD + ctx.measureText('send').width)
    type(30); write('Trial version', 88, SOFT, WIDTH - PAD - ctx.measureText('Trial version').width)

    fit(title, 86, 40, 700); write(title, 204, INK)
    type(36); write('It is sealed inside this picture.', 262, SOFT)

    type(36); write('Open it at', 340, SOFT)
    let y = 394
    const lines = fold(address, text => { type(46, 700); return ctx.measureText(text).width <= wide })
    const size = lines.length > 2 ? 34 : 46
    for (const line of size === 46 ? lines : fold(address, text => { type(34, 700); return ctx.measureText(text).width <= wide })) { type(size, 700); write(line, y, TEAL); y += size * 1.18 }

    y = 526
    for (const line of [locked ? 'Choose this picture there. Then type the passphrase.' : 'Choose this picture there. Anyone who has it can open it.', until]) { fit(line, 36, 24); write(line, y, INK); y += 52 }

    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(CODE.x, CODE.y, CODE.width, CODE.height, 28); ctx.fill()
    await kind.draw(ctx, bytes, { x: CODE.x, y: CODE.y + 4, width: CODE.width, height: CODE.height - 8 })
}

/** An address over several lines, broken after a slash where it can be. */
function fold(text, fits) {
    const lines = ['']
    for (const part of text.match(/[^/]*\/|[^/]+$/g) ?? []) {
        if (fits(lines.at(-1) + part)) { lines[lines.length - 1] += part; continue }
        if (lines.at(-1)) lines.push('')
        for (const letter of part) if (fits(lines.at(-1) + letter)) lines[lines.length - 1] += letter; else lines.push(letter)
    }
    return lines
}
