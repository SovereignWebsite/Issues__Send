#!/usr/bin/env node
/* get.mjs: gets the files of the trial into files/, about 106 MB, and checks each against its SHA-256. They are not in the repository. Needs npm and tar. Apache 2.0.
 *   node get.mjs */
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
const HUB = 'https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/1939ad2a8e416c0acfeecc08a694d14ef25f2231/', to = new URL('./files/', import.meta.url)
const MODEL = {
    'model_quantized.onnx': ['onnx/model_quantized.onnx', 'fbae9257e1e05ffc727e951ef9b9c98418e6d79f1c9b6b13bd59f5c9028a1478'],
    'tokenizer.json': ['tokenizer.json', '77a02c8e164413299b4b4c403b14f8e0e1c1b727db4d46a09d6327b861060a34'],
    'bf_emma.bin': ['voices/bf_emma.bin', '669fe0647f9dd04fcab92f1439a40eeb4c8b4ab1f82e4996fe3d918ce4a63b73'],
    'bm_george.bin': ['voices/bm_george.bin', 'c4b235a4c1f2cd3b939fed08b899ce9385638b763f7b73a59616c4fc9bd6c9bc'],
    'af_heart.bin': ['voices/af_heart.bin', 'd583ccff3cdca2f7fae535cb998ac07e9fcb90f09737b9a41fa2734ec44a8f0b'],
}
const PACKAGES = {
    'onnxruntime-web@1.22.0-dev.20250409-89f8206ba4': {
        'ort.wasm.bundle.min.mjs': 'ce886d4ba4d4612eb288715bc23794dd3fadbc9c83e27d2d984df4d1ba149524',
        'ort-wasm-simd-threaded.mjs': '43c25054b6b9ac000f786c65545ff83a45f871e0e310e8c2f4d48a363bb66db4',
        'ort-wasm-simd-threaded.wasm': 'f061472c6e77d6d50d079aacdc0ff9b63fee287ddd2cbf46cf62438d3891de2b',
    },
    'phonemizer@1.2.1': { 'phonemizer.js': '193481f474f7c1ea81df3195d18b45df8ef7254dbdccb3f193d60215c4897bec' },
}
const keep = (name, b, sha) => { if (createHash('sha256').update(b).digest('hex') !== sha) throw new Error(`${name} is another file than the one that was tried. Nothing of it was kept`); writeFileSync(new URL(name, to), b); console.log(name, b.length) }
mkdirSync(to, { recursive: true })
for (const [name, [at, sha]] of Object.entries(MODEL)) { const r = await fetch(HUB + at); if (!r.ok) throw new Error(`${name}: ${r.status}`); keep(name, Buffer.from(await r.arrayBuffer()), sha) }
for (const [pack, files] of Object.entries(PACKAGES)) {
    const tgz = path.join(tmpdir(), execFileSync('npm', ['pack', pack, '--silent', '--pack-destination', tmpdir()], { encoding: 'utf8' }).trim())
    for (const [name, sha] of Object.entries(files)) keep(name, execFileSync('tar', ['-xzOf', tgz, `package/dist/${name}`], { maxBuffer: 1 << 28 }), sha)          // one file at a time, and no script of a package is run
}
