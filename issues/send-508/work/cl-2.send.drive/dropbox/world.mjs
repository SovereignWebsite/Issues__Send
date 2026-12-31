/* world.mjs: one pretend Dropbox as a world of suite.mjs. DROPBOX: the folder of the module, v0.1.1 of Issues__Send #1112. */
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { dropboxAsPlace } from './place-dropbox.mjs'
const at = path.resolve(process.env.DROPBOX ?? path.join(import.meta.dirname, '../../../../send-1112/work/cl-2.send.conductor/site/api/v0/v0.1/v0.1.1')), from = f => import(pathToFileURL(path.join(at, f)))
const { dropboxPlace } = await from('dropbox.mjs'), { pretendDropbox } = await from('tests/pretend.mjs')

export function world() {
    const box = pretendDropbox({ page: 200 }), told = [], sealed = b => new TextDecoder().decode(b.subarray(0, 7)) === 'sealed:', seal = t => new Blob(['sealed:' + t])
    const fetch = async (address, o = {}) => { told.push([address, JSON.stringify([...new Headers(o.headers)]), typeof o.body === 'string' ? o.body : o.body instanceof Blob ? await o.body.text() : ''].join(' ')); return box.fetch(address, o) }
    const inner = () => dropboxPlace({ token: box.token, fetch, sleep: async () => {} }), wrong = { lostAnswer: 'cutAfterWrite', slow: 'slow' }, put = (name, text) => inner().write({ name }, new Blob([text]))
    return { box, told,
        device: () => dropboxAsPlace({ inner: inner(), sealed, isSignedIn: () => !box.make.signedOut }), bare: () => dropboxAsPlace({ inner: inner() }), seal,
        make: async (what, on) => { box.make[wrong[what] ?? what] = what === 'slow' ? on ? 300 : 0 : on },
        foreign: async () => { await put('holiday.jpg', 'sealed:not ours'); told.length = 0; return 'f'.repeat(32) },          // somebody put a file of their own into the folder of the app
        fill: async n => { for (let i = 0; i < n; i++) await put('send-' + i.toString(16).padStart(32, '0'), 'sealed:made up') },
        count: () => box.files.size, seen: () => told.concat([...box.files.values()].map(f => f.path)).join('\n')
    }
}
