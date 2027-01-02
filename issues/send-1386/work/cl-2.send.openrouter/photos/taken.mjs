/* taken.mjs: what a photo says about itself: the day and hour when it was taken, if it says where, and if it lies on its side. Read from the Exif of a JPEG, here in the browser. The place itself is never read, only that there is one. */
export function taken(b) {
    const none = { at: null, place: false, side: false }; try {
        if (b[0] !== 0xff || b[1] !== 0xd8) return none; const v = new DataView(b.buffer, b.byteOffset, b.length)
        for (let p = 2; p + 10 < b.length && b[p] === 0xff && b[p + 1] !== 0xda; p += 2 + v.getUint16(p + 2)) {
            if (b[p + 1] !== 0xe1 || String.fromCharCode(...b.subarray(p + 4, p + 10)) !== 'Exif\0\0') continue
            const t = p + 10, little = b[t] === 0x49, two = o => v.getUint16(t + o, little), four = o => v.getUint32(t + o, little), find = (at, tag) => { for (let i = 0, n = Math.min(two(at), 500); i < n; i++) if (two(at + 2 + i * 12) === tag) return at + 2 + i * 12; return 0 }
            const first = four(4), lies = find(first, 0x0112), more = find(first, 0x8769), day = more && find(four(more + 8), 0x9003), text = day ? String.fromCharCode(...b.subarray(t + four(day + 8), t + four(day + 8) + 19)) : '', m = text.match(/^((?:19|20)\d\d):(0[1-9]|1[0-2]):(0[1-9]|[12]\d|3[01]) ([01]\d|2[0-3]):([0-5]\d):([0-5]\d)$/)
            return { at: m ? `${m[1]}-${m[2]}-${m[3]} ${m[4]}:${m[5]}:${m[6]}` : null, place: find(first, 0x8825) > 0, side: lies > 0 && two(lies + 8) >= 5 && two(lies + 8) <= 8 }
        }
    } catch { /* it ended too early: then it says nothing */ } return none
}
