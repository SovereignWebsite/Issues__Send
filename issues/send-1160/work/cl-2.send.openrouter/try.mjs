// Serves this folder on this machine and opens nothing: node try.mjs, then http://localhost:8160/
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
const TYPES = { html: 'text/html', mjs: 'text/javascript', css: 'text/css', webp: 'image/webp' }
export const serve = (port = 0) => new Promise(ok => { const s = createServer(async (q, r) => { const path = new URL(q.url, 'http://x').pathname, name = path === '/' ? 'index.html' : path.slice(1); if (!/^(api\/)?[\w-]+\.(html|mjs|css|webp)$/.test(name)) return r.writeHead(404).end(); try { r.writeHead(200, { 'content-type': TYPES[name.split('.').at(-1)] }).end(await readFile(new URL(name, import.meta.url))) } catch { r.writeHead(404).end() } }).listen(port, '127.0.0.1', () => ok(s)) })
if (process.argv[1] === new URL(import.meta.url).pathname) { await serve(8160); console.log('http://localhost:8160/') }
