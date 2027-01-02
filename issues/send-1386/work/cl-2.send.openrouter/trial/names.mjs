/* names.mjs: a name for a file, made from a title. No sign of a path, no dot in front, not too long, and never the same one twice. */
const TAKEN = /^(con|prn|aux|nul|com\d|lpt\d)$/i
export function clean(title, or = 'chart') {
    const t = [...String(title ?? '').normalize('NFC').replace(/[\p{Cc}\p{Cf}]/gu, '').replace(/[\/\\:*?"<>|%$&~`'^{}[\]#;,=+@!]/g, ' ')].slice(0, 60).join('').trim().replace(/\s+/g, '-').replace(/^[.\-_]+|[.\-_]+$/g, '').replace(/\.+/g, '.')
    return !t || TAKEN.test(t.split('.')[0]) ? or : t.toLowerCase()
}
/** given: a Set of the names that were given already. */
export function unlike(name, end, given) { let n = 1, whole; do whole = `${name}${n > 1 ? `-${n}` : ''}.${end}`; while (given.has(whole.toLowerCase()) && ++n); given.add(whole.toLowerCase()); return whole }
