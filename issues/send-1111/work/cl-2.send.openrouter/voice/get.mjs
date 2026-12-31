#!/usr/bin/env node
/* get.mjs: gets the files of the trial into files/, about 182 MB, and checks each against its SHA-256. They are not in the repository. Needs npm and tar. Apache 2.0.
 *   node get.mjs */
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
const HUB = 'https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/1939ad2a8e416c0acfeecc08a694d14ef25f2231/', to = new URL('./files/', import.meta.url)
const MODEL = {          // name: [address, SHA-256]
    'model_quantized.onnx': ['onnx/model_quantized.onnx', 'fbae9257e1e05ffc727e951ef9b9c98418e6d79f1c9b6b13bd59f5c9028a1478'],
    'tokenizer.json': ['tokenizer.json', '77a02c8e164413299b4b4c403b14f8e0e1c1b727db4d46a09d6327b861060a34'],
    'bf_emma.bin': ['voices/bf_emma.bin', '669fe0647f9dd04fcab92f1439a40eeb4c8b4ab1f82e4996fe3d918ce4a63b73'],
    'bm_george.bin': ['voices/bm_george.bin', 'c4b235a4c1f2cd3b939fed08b899ce9385638b763f7b73a59616c4fc9bd6c9bc'],
    'af_heart.bin': ['voices/af_heart.bin', 'd583ccff3cdca2f7fae535cb998ac07e9fcb90f09737b9a41fa2734ec44a8f0b'],
    'phonon/LICENSE-MODEL': ['https://huggingface.co/gradium/phonon-31m-en/resolve/a924866d9e6e2ad91fc3c797d3ef28587f021026/LICENSE', 'c71d239df91726fc519c6eb72d318ec65820627232b2f796219e87dcf35d0ab4'],
    'phonon/config.json': ['https://huggingface.co/gradium/phonon-31m-en/resolve/a924866d9e6e2ad91fc3c797d3ef28587f021026/config.json', 'b5d0f88353638370d94035b7d73d7d6577c0554d78f8d7ecfd40490aae39ae85'],
    'phonon/tokenizer.json': ['https://huggingface.co/gradium/phonon-31m-en/resolve/a924866d9e6e2ad91fc3c797d3ef28587f021026/tokenizer.json', '691a00068fa7b989f2f3e5ae5daa2d1a5bb319f2d5360deafcfb19a8bb6e7936'],
    'phonon/model.q8.gguf': ['https://huggingface.co/gradium/phonon-31m-en/resolve/a924866d9e6e2ad91fc3c797d3ef28587f021026/model.q8.gguf', 'a7d9aad2cd6dc66473f24a08bc6d2939030ef4d751ef82349361fbef3272dbae'],
    'phonon/Imogen.safetensors': ['https://huggingface.co/gradium/phonon-voices/resolve/6eb682034a8b7ddf8b0cc14664975b93f1bcb403/voices/gDT1nz7Ie36ZhL-C.safetensors', '1980ab3c35fa98a25b5f3b5e643fd852e14ca8a12a4a26b06aaf1abf2a8c68b1'],
    'phonon/Hugh.safetensors': ['https://huggingface.co/gradium/phonon-voices/resolve/6eb682034a8b7ddf8b0cc14664975b93f1bcb403/voices/YyKcxPG7iIgS3jsK.safetensors', '3169d74b47a54d1eb15e4c243f56393abe9fe90c7e1c308ecf96ee67618b152a'],
}
const PACKAGES = {
    'onnxruntime-web@1.22.0-dev.20250409-89f8206ba4': {
        'ort.wasm.bundle.min.mjs': 'ce886d4ba4d4612eb288715bc23794dd3fadbc9c83e27d2d984df4d1ba149524',
        'ort-wasm-simd-threaded.mjs': '43c25054b6b9ac000f786c65545ff83a45f871e0e310e8c2f4d48a363bb66db4',
        'ort-wasm-simd-threaded.wasm': 'f061472c6e77d6d50d079aacdc0ff9b63fee287ddd2cbf46cf62438d3891de2b',
    },
    'phonemizer@1.2.1': { 'phonemizer.js': '193481f474f7c1ea81df3195d18b45df8ef7254dbdccb3f193d60215c4897bec' },
    'phonon-tts@0.10.2': {
        'phonon/LICENSE-APACHE': 'c71d239df91726fc519c6eb72d318ec65820627232b2f796219e87dcf35d0ab4',
        'phonon/LICENSE-MIT': '23f18e03dc49df91622fe2a76176497404e46ced8a715d9d2b67a7446571cca3',
        'phonon/THIRD_PARTY_LICENSES.md': '3be96f9b86c23a5266a34dec9f09947848dc087cca1c381193b5713de9420f56',
        'phonon/client.js': '11effb4d55c3640acb9ee05d9462f36c468a0f834fdce104aa68056448af1460',
        'phonon/device.js': 'db390629ec99f1ac53c4fa03a69f687adb11e0c4c53373184387f331e3b4ec38',
        'phonon/fetch.js': 'fe28ae73b476a1b014098843335141efad3a943c98939a72d2d907ee4596582c',
        'phonon/gpu/codec.js': 'a24019481c4ce1514dfe22538afcb512614e746f60e02452f41bc58047ecab94',
        'phonon/gpu/dispatch.js': '40eb25be815281defcd79e57e25379d382f8cf7df971578dd9dae6f86605a2c4',
        'phonon/gpu/engine.js': 'f0790bf92cd8fbbee767adcb6026d75e02401ca4cae25522bb110eedbf41f6b8',
        'phonon/gpu/gguf.js': 'bd3f277d0357c0b7ba1e16edae38a5d6fba43980293ef1ae0e2986160046f126',
        'phonon/gpu/kernels.js': '6867d1702ae6fcbf406552dac8668414a62ed80b7a24cc22513b7383664d7a93',
        'phonon/gpu/lm.js': '2aa526ca276f20b7e661b1f0f0ab2454c39c7c7b744e3af598120b144c005d7c',
        'phonon/gpu/support.js': '6d08fb1c5db33d3e7a2a5f79e67ff504d9818a0460993204e58d67d2032f1647',
        'phonon/gpu/weights.js': 'd1c37634fd7b2d75e808d4eb3c508c02f8280a30620f2b4f2cf12aa7d67f93b5',
        'phonon/hub.js': 'eb500b1096901747d3fd57d2ebd687b4ea22a1432eeb73c4db655964ec8fcdfe',
        'phonon/index.js': 'ad7cbc4e08204c5e605e7536514bdb5007ea25141756bbb3db5a5c8f2c4e9fc3',
        'phonon/simd.js': '002ae86d173038fe83449b623510c2e697f3837e3a9f39c2c7445525efd9fb3b',
        'phonon/stt.js': '89ecdeb52411b3b630aa70b0952adde77c347692a6ca81868378d266d6b57571',
        'phonon/threads.js': '19782737d03b71e028b7924d80cd5d14820f23e28ca352e65975c1a0dfccea0f',
        'phonon/wasm/phonon_tts.js': 'eb82e51be84ef9771ccd64faf9eaf8f9546dfaab0cb21fceb2b4b85e3da2879f',
        'phonon/wasm/phonon_tts_bg.wasm': 'dc707e6d8cb749a4361dbc5c793735c4e0d59aa5285bb779744dc0c22e241b48',
        'phonon/wasm/phonon_tts_simd_bg.wasm': 'aa9643e4980e3fa1315966caa3defaee90b02c1e1f2c235c10f44a393f1efd90',
        'phonon/wav.js': 'ffe180a940387cf3e5259e68b0a052934b9860034d2f9c82527c986e132d9ce1',
        'phonon/worker.js': '6662155e1cfb595273ea9c0e4c01008c94f1f3f04cfb86192ba8355ddac654ae',
    },
}
const keep = (name, b, sha) => { if (createHash('sha256').update(b).digest('hex') !== sha) throw new Error(`${name} is another file than the one that was tried. Nothing of it was kept`); writeFileSync(new URL(name, to), b); console.log(name, b.length) }
for (const d of ['', 'phonon/gpu', 'phonon/wasm']) mkdirSync(new URL(d, to), { recursive: true })
for (const [name, [at, sha]] of Object.entries(MODEL)) { const r = await fetch(new URL(at, HUB)); if (!r.ok) throw new Error(`${name}: ${r.status}`); keep(name, Buffer.from(await r.arrayBuffer()), sha) }
for (const [pack, files] of Object.entries(PACKAGES)) {
    const tgz = path.join(tmpdir(), execFileSync('npm', ['pack', pack, '--silent', '--pack-destination', tmpdir()], { encoding: 'utf8' }).trim())
    for (const [name, sha] of Object.entries(files)) keep(name, execFileSync('tar', ['-xzOf', tgz, name.startsWith('phonon/') ? 'package/' + name.slice(7) : `package/dist/${name}`], { maxBuffer: 1 << 28 }), sha)          // one file at a time, and no script of a package is run
}
