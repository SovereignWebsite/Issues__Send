/* try-google.mjs: asks the real Google Drive what its documentation does not say (Issues__Send #511). For a TEST ACCOUNT only, never the account of a person.
 *
 *   1. On developers.google.com/oauthplayground, sign in as the test account, type the permission
 *      https://www.googleapis.com/auth/drive.appdata and get an access token. It ends after an hour
 *   2. read -rs GOOGLE_TOKEN; export GOOGLE_TOKEN          paste it, and it is not shown
 *   3. node try-google.mjs                                 Node 22 or newer. About a minute
 *
 * Does removing the app delete the hidden folder? Only two runs can say:
 *   node try-google.mjs --leave      leaves one small file and gives its id. Then remove the app at myaccount.google.com/connections,
 *                                    or end the token at Google, and get a new token
 *   node try-google.mjs --look <id>  is it still there?
 *
 * It works only in the hidden folder of the Playground's own app, and deletes only what it made. It prints no token.
 * GOOGLE_API: another address, on this machine only, for test.mjs. */
const T = process.env.GOOGLE_TOKEN, API = process.env.GOOGLE_API ?? 'https://www.googleapis.com', made = new Set(), rows = []
if (!T) { console.error('Set GOOGLE_TOKEN first, for a test account.'); process.exit(1) }
if (API !== 'https://www.googleapis.com' && new URL(API).hostname !== '127.0.0.1') { console.error('The token goes only to Google.'); process.exit(1) }
const F = 'fields=id,name,version,headRevisionId,modifiedTime', ms = async f => { const t = performance.now(), r = await f(); return [Math.round(performance.now() - t), r] }
async function ask(method, path, { body, headers = {}, ok = true } = {}) {
    const r = await fetch(API + path, { method, body, headers: { authorization: `Bearer ${T}`, ...headers } }), text = await r.text(); let json = null; try { json = JSON.parse(text) } catch { /* bytes */ }
    if (ok && !r.ok) throw new Error(`${method} ${path.split('?')[0]}: ${r.status} ${json?.error?.message ?? ''}`)
    return { status: r.status, text, json, reason: json?.error?.errors?.[0]?.reason ?? '' }
}
const say = (question, answer) => { rows.push([question, answer]); console.log(`| ${question} | ${answer} |`) }
const create = async (name, text) => { const b = 'x' + crypto.randomUUID(), r = (await ask('POST', `/upload/drive/v3/files?uploadType=multipart&${F}`, { headers: { 'content-type': `multipart/related; boundary=${b}` }, body: `--${b}\r\ncontent-type: application/json\r\n\r\n${JSON.stringify({ name, parents: ['appDataFolder'] })}\r\n--${b}\r\ncontent-type: application/octet-stream\r\n\r\n${text}\r\n--${b}--` })).json; made.add(r.id); return r }
const over = async (id, text, headers = {}, ok = true) => ask('PATCH', `/upload/drive/v3/files/${id}?uploadType=media&${F}`, { body: text, ok, headers: { 'content-type': 'application/octet-stream', ...headers } })
const get = async id => (await ask('GET', `/drive/v3/files/${id}?${F}`)).json, bytes = async id => (await ask('GET', `/drive/v3/files/${id}?alt=media`)).text
const list = async () => (await ask('GET', '/drive/v3/files?spaces=appDataFolder&pageSize=1000&fields=files(id,name,version)')).json.files, revisions = async id => (await ask('GET', `/drive/v3/files/${id}/revisions?pageSize=1000&fields=revisions(id,modifiedTime,keepForever,size)`)).json.revisions
const used = async () => Number((await ask('GET', '/drive/v3/about?fields=storageQuota')).json.storageQuota?.usageInDrive ?? NaN), middle = a => a.toSorted((x, y) => x - y)[a.length >> 1]

if (process.argv[2] === '--leave') { const f = await create('try-google-left', 'made up'); console.log(`Left ${f.id}. Now remove the app, get a new token, and run --look ${f.id}`); process.exit(0) }
if (process.argv[2] === '--look') { const r = await ask('GET', `/drive/v3/files/${process.argv[3]}?fields=id`, { ok: false }); console.log(r.status === 200 ? 'It is still there: removing the app did not delete the hidden folder.' : `It is gone, or cannot be reached: ${r.status} ${r.reason}`); if (r.status === 200) await ask('DELETE', `/drive/v3/files/${process.argv[3]}`); process.exit(0) }

console.log('| Question | Answer |\n|---|---|')
try {
    const [tc, a] = await ms(() => create('try-google-one', 'first')); say('Make a small file', `${tc} ms`)
    say('Is a new file in the list at once?', (await list()).some(f => f.id === a.id) ? 'yes' : 'no, not in the first list')
    // ---- the version and the content
    await ask('PATCH', `/drive/v3/files/${a.id}?${F}`, { headers: { 'content-type': 'application/json' }, body: JSON.stringify({ appProperties: { made: 'up' } }) }); const b = await get(a.id)
    say('A change that is not in the content: does `version` go up?', b.version === a.version ? 'no' : 'yes'); say('And does `headRevisionId` stay?', b.headRevisionId === a.headRevisionId ? 'yes' : 'no')
    await new Promise(ok => setTimeout(ok, 5000)); say('Does `version` stand still when nobody does anything, for 5 seconds?', (await get(a.id)).version === b.version ? 'yes' : 'no')
    // ---- two writers
    const mine = await get(a.id); const other = (await over(a.id, 'another device')).json, my = (await over(a.id, 'mine, from an old copy')).json, ids = (await revisions(a.id)).map(r => r.id), at = ids.indexOf(my.headRevisionId)
    say('After writing over somebody: does the list of revisions show theirs just before mine?', at > 0 && ids[at - 1] === other.headRevisionId ? 'yes, so a look back finds it' : `no: ${ids.length} revisions, mine is number ${at + 1}`)
    const lost = await ask('GET', `/drive/v3/files/${a.id}/revisions/${other.headRevisionId}?alt=media`, { ok: false }); say('Can their content still be read, with no "keep forever"?', lost.status === 200 && lost.text === 'another device' ? 'yes' : `no: ${lost.status} ${lost.reason}`)
    const wrong = await over(a.id, 'with a wrong If-Match', { 'if-match': '"made-up"' }, false); say('v3: is a write with a wrong `If-Match` refused?', wrong.status === 412 ? 'yes, 412' : `no: ${wrong.status}`)
    const v2 = await ask('GET', `/drive/v2/files/${a.id}?fields=etag`, { ok: false }), etag = v2.json?.etag
    if (etag) { await over(a.id, 'somebody again'); const r = await ask('PUT', `/upload/drive/v2/files/${a.id}?uploadType=media&fields=etag`, { ok: false, body: 'v2, from an old copy', headers: { 'if-match': etag, 'content-type': 'application/octet-stream' } }); say('v2: is a write with an old `etag` refused?', r.status === 412 ? 'yes, 412' : `no: ${r.status}`) } else say('v2: is there an `etag`?', `no: ${v2.status}`)
    // ---- older versions go
    const now = await get(a.id), old = (await revisions(a.id)).filter(r => r.id !== now.headRevisionId); let gone = 0; for (const r of old) gone += (await ask('DELETE', `/drive/v3/files/${a.id}/revisions/${r.id}`, { ok: false })).status < 300
    say('Can older versions in the hidden folder be deleted?', `${gone} of ${old.length}, and ${(await revisions(a.id)).length} is left`)
    if (old.length) say('Can a deleted version still be read?', `${(await ask('GET', `/drive/v3/files/${a.id}/revisions/${old[0].id}?alt=media`, { ok: false })).status}`)
    // ---- one file or many
    const small = 'x'.repeat(2000), times = { make: [], read: [], write: [], look: [] }, many = []
    for (let i = 0; i < 20; i++) { const [t, f] = await ms(() => create(`try-google-many-${i}`, small)); times.make.push(t); many.push(f) }
    for (const f of many) { times.read.push((await ms(() => bytes(f.id)))[0]); times.look.push((await ms(() => get(f.id)))[0]) } for (const f of many.slice(0, 8)) times.write.push((await ms(() => over(f.id, small)))[0])
    const [tl] = await ms(list), [tp] = await ms(() => Promise.all(many.map(f => bytes(f.id)))), one = await create('try-google-all', small.repeat(20)), [to] = await ms(() => bytes(one.id))
    say('The middle time of 20: make, read, only look', `${middle(times.make)}, ${middle(times.read)}, ${middle(times.look)} ms`); say('Write over a file, the middle of 8', `${middle(times.write)} ms`); say('List the folder', `${tl} ms`); say('Read 20 files at the same time, or all of it as one file', `${tp} ms, or ${to} ms`)
    // ---- space
    const before = await used(), large = await create('try-google-large', 'y'.repeat(5_000_000)); await new Promise(ok => setTimeout(ok, 5000)); const after = await used(); say('Does the hidden folder count as used space?', Number.isNaN(after) ? 'it was not said' : after - before > 4_000_000 ? 'yes' : `not after 5 seconds: ${after - before} bytes more`)
    const bin = await ask('PATCH', `/drive/v3/files/${large.id}`, { ok: false, headers: { 'content-type': 'application/json' }, body: '{"trashed":true}' }); say('Can a hidden file go into the bin?', bin.status === 200 ? 'yes' : `no: ${bin.status} ${bin.reason}`)
} finally {
    let left = 0; for (const id of made) if ((await ask('DELETE', `/drive/v3/files/${id}`, { ok: false }).catch(() => ({ status: 0 }))).status !== 204) left++
    say('Cleaned up', left ? `${left} files are left` : `all ${made.size} files that this made`)
}
