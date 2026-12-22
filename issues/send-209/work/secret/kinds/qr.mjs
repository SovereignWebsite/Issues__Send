/* kinds/qr.mjs: a QR code. It holds the text form of the bytes, "s." and base64url, and never a link.
 * Drawn with the QR code of the Send API, read with jsQR (both are copies in this folder). */
import { modules } from '../send-api-v0.1.1/send/send-qr.js'
import { toText, fromText } from '../label.mjs'
import '../vendor/jsqr/1.4.0/jsQR.js'                    // sets self.jsQR

const QUIET = 4                                          // the white border that readers expect, in modules
const SIZES = [1600, 1000, 4096, 700, 500]                    // the longest side, in pixels. The usual ones first
const fail = code => { throw Object.assign(new Error('This QR code was not read.'), { code }) }

/** Always black on white, on whole pixels. More error correction (Q) when the squares stay large enough. */
function draw(ctx, bytes, box) {
    const side = Math.min(box.width, box.height), text = toText(bytes)
    let code, cell
    for (const ecc of ['Q', 'M']) { code = modules(text, { ecc }); cell = Math.floor(side / (code.size + 2 * QUIET)); if (cell >= 9) break }
    if (cell < 4) fail('ESIZE')
    const all = cell * (code.size + 2 * QUIET), x = Math.round(box.x + (box.width - all) / 2), y = Math.round(box.y + (box.height - all) / 2)
    ctx.fillStyle = '#fff'; ctx.fillRect(x, y, all, all)
    ctx.fillStyle = '#000'
    for (let r = 0; r < code.size; r++) for (let c = 0; c < code.size; c++) if (code.dark(r, c)) ctx.fillRect(x + (c + QUIET) * cell, y + (r + QUIET) * cell, cell, cell)
}

function read(picture) {
    let tried = 0
    for (const size of SIZES) {
        const image = picture.pixels(size), longest = Math.max(image.width, image.height)
        if (longest === tried) continue                  // a small picture gives the same pixels again
        tried = longest
        const got = self.jsQR(image.data, image.width, image.height, { inversionAttempts: 'dontInvert' })
        if (!got?.data) continue
        try { return fromText(got.data) } catch (e) { fail(e.code === 'EMARK' ? 'EFOREIGN' : 'EDAMAGED') }      // an old code with a link opens too
    }
    if (corners(picture.pixels(1000)) >= 2) fail('EDAMAGED')
    return null
}

/** How many of the three big corner squares of a QR code are in the picture. Only to choose the right message. */
function corners({ data, width, height }) {
    const dark = (x, y) => { const i = (y * width + x) * 4; return data[i] * .3 + data[i + 1] * .59 + data[i + 2] * .11 < 128 }
    const alike = (runs, unit) => [1, 1, 3, 1, 1].every((n, i) => Math.abs(runs[i] - n * unit) <= unit * .5 * Math.max(1, n / 2) + .5)
    /** The same pattern up and down through this point? */
    const across = (x, y, unit) => {
        const runs = [0, 0, 0, 0, 0]; let up = y, down = y
        while (up >= 0 && dark(x, up)) { runs[2]++; up-- }
        while (++down < height && dark(x, down)) runs[2]++
        for (const [i, want] of [[1, false], [0, true]]) while (up >= 0 && dark(x, up) === want && runs[i] < 9 * unit) { runs[i]++; up-- }
        for (const [i, want] of [[3, false], [4, true]]) while (down < height && dark(x, down) === want && runs[i] < 9 * unit) { runs[i]++; down++ }
        return alike(runs, unit)
    }
    const found = []
    for (let y = 0; y < height; y++) {
        let runs = [], from = 0
        for (let x = 1; x <= width; x++) {
            if (x < width && dark(x, y) === dark(x - 1, y)) continue
            runs = [...runs.slice(-4), x - from]; from = x
            const unit = runs.reduce((a, b) => a + b, 0) / 7
            if (runs.length < 5 || !dark(x - 1, y) || unit < 1.5 || !alike(runs, unit)) continue
            const middle = Math.round(x - 3.5 * unit)
            if (across(middle, y, unit) && !found.some(f => Math.hypot(f.x - middle, f.y - y) < 7 * unit)) found.push({ x: middle, y })
        }
    }
    return found.length
}

export default { id: 'qr', draw, read }
