/* Are the shared checks worth anything? Each place here is right but for one fault, and at least one check has to find it. It stands on the pretend Dropbox, because that one needs no browser.
 *   DROPBOX=<folder of the module, v0.1.1> node --test places/broken.test.mjs */
import { describe, test } from 'node:test'
import assert from 'node:assert/strict'
import { CHECKS, run } from './suite.mjs'
import { world } from '../dropbox/world.mjs'

class PlaceFault extends Error { constructor(code, words = '') { super(code); this.name = 'PlaceFault'; this.code = code; this.words = words } }
const pass = async f => { try { return await f() } catch { return undefined } }
/** Each gives the calls that it does wrong. p: the right place. w: the world. */
const FAULTS = {
    'can() asks the storage': (p, w) => ({ can: () => { w.device().list().next().catch(() => {}); return p.can() } }),
    'can() does not say what is left after remove': p => ({ can: () => ({ ...p.can(), stays: undefined }) }),
    'can() says that from is kept, and it is not': p => ({ write: (b, o) => p.write(b, { ...o, from: undefined }), can: () => ({ ...p.can(), from: true }) }),
    'replace goes over whatever is there when nobody names a version': p => ({ replace: async (id, b, o) => { if (o?.if) return p.replace(id, b, o); for await (const page of p.list()) { const e = page.find(e => e.id === id); if (e) return p.replace(id, b, { if: e.version }) } } }),
    'a write says nothing when there is no room': p => ({ write: async (...a) => { try { return await p.write(...a) } catch (e) { if (e.code === 'EROOM') return { id: 'x', place: p.id, size: 1, version: '1' }; throw e } } }),
    'progress stops before the end': p => ({ write: (b, o) => p.write(b, { ...o, progress: undefined }) }),
    'read() gives other bytes': p => ({ read: async (...a) => new Blob([await p.read(...a), ' ']) }),
    'read() gives damaged bytes away': (p, w) => ({ read: async (id, o) => { try { return await p.read(id, o) } catch (e) { if (e.code === 'EDAMAGED') return new Blob(['sealed:0ne']); throw e } } }),
    'the entry tells a name': p => ({ write: async (...a) => ({ ...await p.write(...a), name: 'letter' }) }),
    'the storage is told the name': (p, w) => ({ write: async (b, o) => { const e = await p.write(b, o); if (o?.name) w.told.push(o.name); return e } }),
    'a saving forgets the one before': p => ({ write: (b, o) => p.write(b, { ...o, from: undefined }) }),
    'from may be any word': p => ({ write: async (b, o) => { try { return await p.write(b, o) } catch (e) { if (o?.from && e.code === 'ECANNOT') return p.write(b); throw e } } }),
    'the id from before is not used': p => ({ write: (b, o) => p.write(b, { ...o, id: undefined }) }),
    'the same id for other bytes writes a second file': p => ({ write: async (b, o) => { try { return await p.write(b, o) } catch (e) { if (e.code === 'ECHANGED') return p.write(b); throw e } } }),
    'a lost answer is called done, with no file': p => ({ write: async (b, o) => { try { return await p.write(b, o) } catch (e) { if (e.code === 'EOFFLINE') return { id: o?.id ?? 'x', place: p.id, size: b.size, version: '1' }; throw e } } }),
    'replace does not look at the version': p => ({ replace: async (id, b, o) => { for await (const page of p.list()) { const e = page.find(e => e.id === id); if (e) return p.replace(id, b, { if: e.version }) } return p.replace(id, b, o) } }),
    'replace makes a second file': p => ({ replace: async (id, b, o) => { const e = await p.replace(id, b, o); await p.write(b); return e } }),
    'replace writes a list again that is gone': p => ({ replace: async (id, b, o) => { try { return await p.replace(id, b, o) } catch (e) { if (e.code === 'ENOTFOUND') await pass(() => p.write(b)); throw e } } }),
    'plain bytes go in': (p, w) => ({ write: async (b, o) => { try { return await p.write(b, o) } catch (e) { if (e.code === 'ECANNOT' && b.size) { w.told.push(await b.text()); return p.write(new Blob(['sealed:', b])) } throw e } } }),
    'the list shows the files of others': (p, w) => ({ list: async function * (o) { yield * p.list(o); if (w.box.files.has('/holiday.jpg')) yield [{ id: 'f'.repeat(32), place: p.id, size: 1, version: '1' }] } }),
    'undo brings nothing back': p => ({ bin: async id => { await p.bin(id); return { undo: async () => ({ id, place: p.id, size: 1, version: '1' }) } } }),
    'remove does nothing': p => ({ remove: async () => ({}) }),
    'remove of what is not there is called done': p => ({ remove: async id => { await pass(() => p.remove(id)); return {} } }),
    'a stop is not heard': p => ({ write: (b, o) => p.write(b, { ...o, signal: undefined }) }),
    'a fault of somebody else comes out': p => ({ read: async (...a) => { try { return await p.read(...a) } catch { throw new TypeError('Failed to fetch') } } }),
    'signed out, and can() says that it writes': p => ({ can: () => ({ ...p.can(), write: true }) }),
    'the list ends after the first page': p => ({ list: async function * (o) { for await (const page of p.list(o)) { yield page; return } } })
}
const broken = how => { const w = world(), device = w.device; return Object.assign(w, { device: () => { const p = device(); return { ...p, ...FAULTS[how](p, w) } } }) }

describe('each fault is found', { concurrency: 8 }, () => { for (const how of Object.keys(FAULTS)) test(how, async t => {
    const found = (await Promise.all(CHECKS.map(({ name }) => run(name, broken(how)).then(() => null, e => `${name}: ${e.message}`)))).filter(Boolean)
    assert.ok(found.length, 'no check found it'); t.diagnostic(`found by ${found.length}, for example "${found[0].slice(0, 160)}"`)
}) })
