// A component exercise with three ZIP implementations. Never report these as Send picture results.
import { execFileSync } from 'node:child_process'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { nine } from './nine.mjs'

if (process.argv.length !== 3) throw Error('Give the path of the site checkout')
const app = name => pathToFileURL(resolve(process.argv[2], 'website/assets/app', name)).href
const { makeZip } = await import(app('several.js'))
const { readZip, unpack } = await import(app('zip.js'))
const name = 'canoe.txt', input = Buffer.from('Blue canoe. Uma canoa azul. Maré alta.\n'.repeat(10))
const site = {
    async make(data) {
        const file = new File([data], name, { type: 'text/plain' })
        const zip = await makeZip([{ path: name, file }], 'lake')
        return [new Uint8Array(await zip.arrayBuffer())]
    },
    async open([zip]) {
        const { files } = readZip(zip)
        if (files.length !== 1 || files[0].path !== name) throw Error()
        return unpack(zip, files[0])
    }
}

const cwd = await mkdtemp(resolve('.zip-713-'))
const run = (tool, args, data) => execFileSync(tool, args, {
    cwd, input: data, stdio: ['pipe', 'pipe', 'pipe'], timeout: 5000, maxBuffer: 65536,
    env: { PATH: '/usr/local/bin:/usr/bin:/bin' }
})
const python = (code, data) => run('python3', ['-I', '-c',
    'import io, sys, zipfile\ndata = sys.stdin.buffer.read()\n' + code], data)
const library = {
    make: data => [python(`out = io.BytesIO()
with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
    z.writestr('canoe.txt', data)
sys.stdout.buffer.write(out.getvalue())`, data)],
    open: ([zip]) => python(`with zipfile.ZipFile(io.BytesIO(data)) as z:
    sys.stdout.buffer.write(z.read('canoe.txt'))`, zip)
}
const command = {
    async make(data) {
        await writeFile(resolve(cwd, name), data)
        run('zip', ['-q', 'out.zip', name])
        return [await readFile(resolve(cwd, 'out.zip'))]
    },
    async open([zip]) {
        await writeFile(resolve(cwd, 'in.zip'), zip)
        return run('unzip', ['-p', 'in.zip', name])
    }
}
try {
    const labels = ['site ZIP', 'Python zipfile', 'Info-ZIP']
    const rows = await nine(input, [site, library, command])
    console.log('ZIP component only. No Send picture made or opened.')
    console.log('make / open | ' + labels.join(' | '))
    rows.forEach((row, i) => console.log([labels[i], ...row].join(' | ')))
    if (rows.flat().some(value => value !== 'pass')) process.exitCode = 1
} finally {
    await rm(cwd, { recursive: true, force: true })
}
