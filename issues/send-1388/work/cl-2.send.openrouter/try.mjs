// Serves the folder issues/ on this machine, and opens nothing: node try.mjs, then the address that it prints.
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
const TYPES = { html: 'text/html', mjs: 'text/javascript', css: 'text/css', webp: 'image/webp', woff2: 'font/woff2' }, ROOT = new URL('../../../', import.meta.url), HERE = '/send-1388/work/cl-2.send.openrouter/'
export const serve = (port = 0) => new Promise(ok => { const s = createServer(async (q, r) => { const path = new URL(q.url, 'http://x').pathname, name = path === HERE ? `${path}index.html` : path; if (!/^\/send-(1383|1385|1386|1388|1160)\/work\/cl-2\.send\.(openrouter|tools|design)\/((api|examples|font|photo|trial)\/)?[\w-]+\.(html|mjs|css|webp|woff2)$/.test(name)) return r.writeHead(404).end(); try { const body = await readFile(new URL(`.${name}`, ROOT)); r.writeHead(200, { 'content-type': TYPES[name.split('.').at(-1)] }).end(body) } catch { r.writeHead(404).end() } }).listen(port, '127.0.0.1', () => ok({ at: `http://127.0.0.1:${s.address().port}${HERE}`, close: () => s.close() })) })
if (process.argv[1] === new URL(import.meta.url).pathname) console.log((await serve(8161)).at)
