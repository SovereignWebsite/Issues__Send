/* data.js: made-up people, projects and files for the two drawings of #842. Nobody and nothing here is real. */
const TODAY = new Date(2026, 11, 29, 16, 0)
const PEOPLE = [
    { id: 'rui', name: 'Rui Prado', colour: 'amber' }, { id: 'ines', name: 'Inês Moura', colour: 'violet' },
    { id: 'tom', name: 'Tom Reed', colour: 'blue' }, { id: 'lena', name: 'Lena Okafor', colour: 'rose' }, { id: 'dora', name: 'Dora Lind', colour: 'green' },
]
const PROJECTS = [
    { id: 'move', name: 'House move', colour: 'amber', folders: ['Contracts', 'Rooms'] }, { id: 'film', name: 'Summer film', colour: 'violet', folders: ['Cuts', 'Sound'] },
    { id: 'board', name: 'Board papers', colour: 'blue', folders: ['October', 'December'] }, { id: 'choir', name: 'Choir', colour: 'green', folders: [] },
]
/* where: drive | server | vault | browser | picture (the file is whole in the picture, and nobody keeps it for us)
 * open: one (only the people named) | picture (whoever has the picture). dir: sent | received | kept. ends: days from today, or null. small: a preview exists */
const F = (name, kind, mb, daysAgo, hour, dir, people, open, where, project, folder, more = {}) =>
    ({ name, kind, size: mb * 1e6, at: new Date(2026, 11, 29 - daysAgo, hour, (name.length * 7) % 60), dir, people, open, where, project, folder, ends: null, state: 'works', small: true, ...more })
const TWENTY = [
    F('Evening on the pier, final cut.mp4', 'film', 84.9, 0, 14, 'sent', ['rui', 'ines'], 'picture', 'drive', 'film', 'Cuts'),
    F('Lease, signed.pdf', 'pdf', 1.4, 0, 11, 'sent', ['rui'], 'one', 'server', 'move', 'Contracts', { ends: 1 }),
    F('Budget 2027.xlsx', 'table', 0.3, 1, 17, 'sent', ['lena'], 'one', 'drive', 'board', 'December'),
    F('Living room, before.jpg', 'photo', 3.8, 1, 10, 'received', ['rui'], 'one', 'browser', 'move', 'Rooms'),
    F('Kitchen plan.png', 'drawing', 0.9, 1, 9, 'received', ['rui'], 'one', 'drive', 'move', 'Rooms'),
    F('Pier, sound without wind.m4a', 'sound', 12.2, 2, 20, 'received', ['ines'], 'picture', 'drive', 'film', 'Sound'),
    F('Notes for the board.md', 'text', 0.02, 2, 15, 'sent', ['lena', 'tom'], 'one', 'server', 'board', 'December', { ends: 5 }),
    F('Photos of the flat', 'folder', 41, 3, 12, 'sent', ['tom'], 'picture', 'drive', 'move', 'Rooms', { inside: 23 }),
    F('Second alto, page 3.pdf', 'pdf', 0.6, 4, 19, 'sent', ['dora'], 'picture', 'picture', 'choir', ''),
    F('Pier, cut 2.mp4', 'film', 78.1, 6, 21, 'sent', ['ines'], 'picture', 'drive', 'film', 'Cuts', { state: 'stopped' }),
    F('Passport copy.jpg', 'photo', 2.1, 8, 9, 'sent', ['tom'], 'one', 'server', '', '', { state: 'ended' }),
    F('IMG_2044.jpg', 'photo', 4.4, 9, 13, 'sent', ['rui'], 'picture', 'picture', '', '', { small: false }),
    F('Insurance letter.pdf', 'pdf', 0.4, 11, 16, 'kept', [], 'me', 'vault', 'move', 'Contracts'),
    F('Concert programme.docx', 'text', 0.2, 13, 18, 'received', ['dora'], 'picture', 'vault', 'choir', ''),
    F('Pier, title music.wav', 'sound', 38.5, 15, 22, 'received', ['ines'], 'one', 'drive', 'film', 'Sound'),
    F('Figures, October.xlsx', 'table', 0.5, 61, 10, 'sent', ['lena', 'tom'], 'one', 'drive', 'board', 'October'),
    F('Minutes, October.pdf', 'pdf', 0.3, 60, 17, 'received', ['lena'], 'one', 'drive', 'board', 'October'),
    F('Boxes and what is in them.xlsx', 'table', 0.1, 19, 8, 'sent', ['rui'], 'picture', 'server', 'move', '', { ends: 11 }),
    F('IMG_1987.jpg', 'photo', 5.2, 24, 12, 'received', ['dora'], 'picture', 'browser', '', '', { small: false }),
    F('scan0007.pdf', 'pdf', 1.1, 27, 11, 'sent', ['lena'], 'one', 'drive', '', '', { small: false }),
]
/** 500 files: the twenty, and 480 more over fourteen months, always the same ones. */
function many() {
    let s = 7; const r = n => (s = (s * 16807) % 2147483647) % n, pick = a => a[r(a.length)]
    const names = { photo: ['Garden', 'Stairs', 'Harbour', 'Aunt Ida', 'Old key', 'Window'], pdf: ['Invoice', 'Offer', 'Receipt', 'Score', 'Form'], film: ['Take', 'Rough cut', 'Clip'], sound: ['Rehearsal', 'Voice note', 'Harbour bells'], table: ['Costs', 'Dates', 'Guest list'], text: ['Notes', 'Draft', 'Letter'], drawing: ['Plan', 'Sketch'] }
    const end = { photo: '.jpg', pdf: '.pdf', film: '.mp4', sound: '.m4a', table: '.xlsx', text: '.md', drawing: '.png' }, mb = { photo: 4, pdf: 1, film: 60, sound: 9, table: 0.3, text: 0.03, drawing: 1 }
    const more = Array.from({ length: 480 }, (_, i) => {
        const kind = pick(['photo', 'photo', 'photo', 'pdf', 'pdf', 'table', 'text', 'film', 'sound', 'drawing']), p = r(10) < 7 ? pick(PROJECTS) : null, dir = pick(['sent', 'sent', 'sent', 'received', 'received', 'kept']), days = 3 + Math.floor(i * 0.87) + r(3)
        const who = dir === 'kept' ? [] : r(6) ? [pick(PEOPLE).id] : [...new Set([pick(PEOPLE).id, pick(PEOPLE).id])], where = dir === 'kept' ? pick(['drive', 'vault', 'browser']) : dir === 'received' ? pick(['drive', 'browser', 'vault']) : pick(['drive', 'drive', 'server', 'picture'])
        const old = where === 'server' && days > 30
        return F(`${pick(names[kind])} ${1 + r(90)}${end[kind]}`, kind, Math.max(0.01, mb[kind] * (0.4 + r(130) / 100)), days, 8 + r(14), dir, who, dir === 'kept' ? 'me' : pick(['one', 'one', 'picture']), where, p?.id ?? '', p && r(3) ? p.folders[r(Math.max(1, p.folders.length))] ?? '' : '',
            { state: old ? 'ended' : r(30) === 0 && where === 'drive' && dir === 'sent' ? 'stopped' : 'works', ends: where === 'server' && !old ? 1 + r(25) : null, small: r(5) > 0 })
    })
    return [...TWENTY, ...more]
}
const made = {}
const filesFor = n => made[n] ??= (n === 1 ? TWENTY.slice(0, 1) : n === 20 ? TWENTY : many()).map((f, i) => ({ ...f, id: `${n}-${i}` })).sort((a, b) => b.at - a.at)
