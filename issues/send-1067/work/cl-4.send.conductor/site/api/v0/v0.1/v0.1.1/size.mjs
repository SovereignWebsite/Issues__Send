/* size.mjs: says how large a file is, for a person: 2 MB, 340 KB, 12 bytes. Data in, words out; it knows no page.
 * The words of the units can be given in another language as an option. */
export const LIMITS = { bytes: Number.MAX_SAFE_INTEGER }
export const UNITS = { bytes: 'bytes', byte: 'byte', KB: 'KB', MB: 'MB', GB: 'GB', TB: 'TB' }
export class SizeFault extends Error { constructor(code) { super(`size: ${code}`); this.code = code } }

/** say(1536) is '1.5 KB'. Steps of 1024. One decimal under 10, none from 10 on. */
export function say(bytes, words = UNITS) {
    if (typeof bytes !== 'number' || !Number.isInteger(bytes)) throw new SizeFault('kind')
    if (bytes < 0) throw new SizeFault('negative')
    if (bytes > LIMITS.bytes) throw new SizeFault('large')
    if (bytes < 1024) return `${bytes} ${bytes === 1 ? words.byte : words.bytes}`
    const steps = ['KB', 'MB', 'GB', 'TB']
    let n = bytes / 1024, i = 0
    const shown = x => x < 10 ? Math.round(x * 10) / 10 : Math.round(x)
    while (shown(n) >= 1024 && i < steps.length - 1) { n /= 1024; i++ }          // v0.1.1: 1 048 575 bytes is 1 MB, and not 1024 KB
    return `${shown(n)} ${words[steps[i]]}`
}
