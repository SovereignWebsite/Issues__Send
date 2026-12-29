// Run with the original features.json and a patched copy. No network or browser needed.
import { readFileSync } from 'node:fs'

function check(before, after) {
    const ok = (condition, field) => { if (!condition) throw Error(field) }
    const edits = []
    function compare(a, b, path) {
        if (a === b) return
        if (typeof a === 'string') {
            ok(typeof b === 'string' && b.trim() && /\.(feature|short)$/.test(path), path)
            edits.push(path)
            return
        }
        ok(a && b && typeof a === 'object' && typeof b === 'object', path)
        ok(Array.isArray(a) === Array.isArray(b) && JSON.stringify(Object.keys(a)) === JSON.stringify(Object.keys(b)), path)
        for (const k of Object.keys(a)) compare(a[k], b[k], path + '.' + k)
    }
    compare(before, after, 'features')
    ok(edits.length === 12 && edits.filter(s => s.endsWith('.short')).length === 1, 'copy scope')
    const rows = after.sections.flatMap(s => (s.groups ?? [s]).flatMap(g => g.features ?? []))
    const byId = id => rows.find(f => f.id === id)
    const sender = ['file-in-picture', 'file-picture', 'secret-picture', 'google-drive-send', 'secret']
    for (const id of sender) {
        const { feature, short = '' } = byId(id)
        ok(!/six words|passphrase|random words/i.test(feature + short), id)
    }
    ok(byId('file-in-picture').feature.includes('20 MB'), 'picture limit')
    ok(byId('google-drive-send').feature.includes('100 MB'), 'Drive limit')
    ok(byId('secret-picture').feature.includes('1,500 bytes'), 'secret limit')
    ok(byId('secret-picture').short.length <= 90, 'summary length')
    ok(byId('secret').feature.includes('/secret/share/'), 'two halves route')
    ok(/older file.*passphrase/i.test(byId('who-passphrase').feature), 'earlier files')
    ok(byId('tool-hand-on-file-person').feature.includes('key travels in the file'), 'tool file')
    ok(rows.some(f => f.feature.includes('Older pictures made with words')), 'earlier pictures')
    ok(rows.some(f => f.feature.includes('/keys/access-card/') && f.feature.includes('passphrase')), 'access card')
    return '12 wording changes. Sender, reader, limits and access card checks passed.'
}

const read = file => JSON.parse(readFileSync(file, 'utf8'))
console.log(check(read(process.argv[2]), read(process.argv[3])))
