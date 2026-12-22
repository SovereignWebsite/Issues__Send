/* kinds/index.mjs: the kinds of code that a picture can carry. To add one, write a module and add it to KINDS.
 *
 * A kind is an object with a name and two functions:
 *
 *   id     a short name for us, such as 'qr'
 *   draw(ctx, bytes, box)    draws the bytes on a 2D canvas, inside box = { x, y, width, height }, on a white ground.
 *                            It throws when the bytes do not fit. It may be async
 *   read(picture)            gives the bytes back as a Uint8Array, or null when this picture has no code of this kind.
 *                            It may be async. picture = { width, height, pixels(longest) }, and pixels(longest) gives
 *                            an ImageData whose longest side is at most `longest`. It is never made larger
 *                            It throws { code: 'EDAMAGED' } when there is a code that it cannot read,
 *                            and { code: 'EFOREIGN' } when there is a code that is not ours
 *
 * The bytes are those of label.mjs, for every kind. So the passphrase, the end date and the checksum work the same.
 * All the kinds are tried when a picture is opened. The first in the list is the one that new pictures use.
 *
 * The colour strip goes here (issue 166):   import strip from './strip.mjs'   and then   KINDS = [strip, qr]
 */
import qr from './qr.mjs'

export const KINDS = [qr]

/** The bytes in a picture, or an error with a code: EDAMAGED, EFOREIGN or ENONE. */
export async function readPicture(picture, kinds = KINDS) {
    const found = new Set()
    for (const kind of kinds) {
        try { const bytes = await kind.read(picture); if (bytes) return bytes }
        catch (e) { found.add(e.code) }
    }
    const code = ['EDAMAGED', 'EFOREIGN'].find(c => found.has(c)) ?? 'ENONE'
    throw Object.assign(new Error('No secret was read from this picture.'), { code })
}
