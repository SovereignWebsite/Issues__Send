// Serves this trial on this machine, and opens nothing: node try.mjs, then the address that it prints.
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
const TYPES = { html: 'text/html', mjs: 'text/javascript', css: 'text/css' }, ROOT = new URL('../../../../', import.meta.url), HERE = '/send-1386/work/cl-2.send.openrouter/photos/'
export const serve = (port = 0) => new Promise(ok => { const s = createServer(async (q, r) => { const path = new URL(q.url, 'http://x').pathname, name = path === HERE ? `${path}index.html` : path; if (!/^\/send-(1386\/work\/cl-2\.send\.openrouter\/(trial|photos)|1388\/work\/cl-2\.send\.tools\/photo|1160\/work\/cl-2\.send\.openrouter\/api)\/[\w-]+\.(html|mjs|css)$/.test(name)) return r.writeHead(404).end(); try { const body = await readFile(new URL(`.${name}`, ROOT)); r.writeHead(200, { 'content-type': TYPES[name.split('.').at(-1)] }).end(body) } catch { r.writeHead(404).end() } }).listen(port, '127.0.0.1', () => ok({ at: `http://127.0.0.1:${s.address().port}${HERE}`, close: () => s.close() })) })
if (process.argv[1] === new URL(import.meta.url).pathname) console.log((await serve(8187)).at)
