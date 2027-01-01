#!/usr/bin/env node
/* get.mjs: gets the files of the voice into files/, and checks each against its SHA-256. They are not in the repository. Needs npm and tar. Apache 2.0.
 *   node get.mjs */
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
const to = new URL('./files/', import.meta.url)
const MODEL = {          // name: [address, SHA-256]
    'LICENSE-MODEL': ['https://huggingface.co/gradium/phonon-31m-en/resolve/a924866d9e6e2ad91fc3c797d3ef28587f021026/LICENSE', 'c71d239df91726fc519c6eb72d318ec65820627232b2f796219e87dcf35d0ab4'],
    'config.json': ['https://huggingface.co/gradium/phonon-31m-en/resolve/a924866d9e6e2ad91fc3c797d3ef28587f021026/config.json', 'b5d0f88353638370d94035b7d73d7d6577c0554d78f8d7ecfd40490aae39ae85'],
    'tokenizer.json': ['https://huggingface.co/gradium/phonon-31m-en/resolve/a924866d9e6e2ad91fc3c797d3ef28587f021026/tokenizer.json', '691a00068fa7b989f2f3e5ae5daa2d1a5bb319f2d5360deafcfb19a8bb6e7936'],
    'model.q8.gguf': ['https://huggingface.co/gradium/phonon-31m-en/resolve/a924866d9e6e2ad91fc3c797d3ef28587f021026/model.q8.gguf', 'a7d9aad2cd6dc66473f24a08bc6d2939030ef4d751ef82349361fbef3272dbae'],
    'Imogen.safetensors': ['https://huggingface.co/gradium/phonon-voices/resolve/6eb682034a8b7ddf8b0cc14664975b93f1bcb403/voices/gDT1nz7Ie36ZhL-C.safetensors', '1980ab3c35fa98a25b5f3b5e643fd852e14ca8a12a4a26b06aaf1abf2a8c68b1'],
    'Hugh.safetensors': ['https://huggingface.co/gradium/phonon-voices/resolve/6eb682034a8b7ddf8b0cc14664975b93f1bcb403/voices/YyKcxPG7iIgS3jsK.safetensors', '3169d74b47a54d1eb15e4c243f56393abe9fe90c7e1c308ecf96ee67618b152a'],
}
const PACKAGES = {
    'phonon-tts@0.10.2': {
        'LICENSE-APACHE': 'c71d239df91726fc519c6eb72d318ec65820627232b2f796219e87dcf35d0ab4',
        'LICENSE-MIT': '23f18e03dc49df91622fe2a76176497404e46ced8a715d9d2b67a7446571cca3',
        'THIRD_PARTY_LICENSES.md': '3be96f9b86c23a5266a34dec9f09947848dc087cca1c381193b5713de9420f56',
        'client.js': '11effb4d55c3640acb9ee05d9462f36c468a0f834fdce104aa68056448af1460',
        'device.js': 'db390629ec99f1ac53c4fa03a69f687adb11e0c4c53373184387f331e3b4ec38',
        'fetch.js': 'fe28ae73b476a1b014098843335141efad3a943c98939a72d2d907ee4596582c',
        'gpu/codec.js': 'a24019481c4ce1514dfe22538afcb512614e746f60e02452f41bc58047ecab94',
        'gpu/dispatch.js': '40eb25be815281defcd79e57e25379d382f8cf7df971578dd9dae6f86605a2c4',
        'gpu/engine.js': 'f0790bf92cd8fbbee767adcb6026d75e02401ca4cae25522bb110eedbf41f6b8',
        'gpu/gguf.js': 'bd3f277d0357c0b7ba1e16edae38a5d6fba43980293ef1ae0e2986160046f126',
        'gpu/kernels.js': '6867d1702ae6fcbf406552dac8668414a62ed80b7a24cc22513b7383664d7a93',
        'gpu/lm.js': '2aa526ca276f20b7e661b1f0f0ab2454c39c7c7b744e3af598120b144c005d7c',
        'gpu/support.js': '6d08fb1c5db33d3e7a2a5f79e67ff504d9818a0460993204e58d67d2032f1647',
        'gpu/weights.js': 'd1c37634fd7b2d75e808d4eb3c508c02f8280a30620f2b4f2cf12aa7d67f93b5',
        'hub.js': 'eb500b1096901747d3fd57d2ebd687b4ea22a1432eeb73c4db655964ec8fcdfe',
        'index.js': 'ad7cbc4e08204c5e605e7536514bdb5007ea25141756bbb3db5a5c8f2c4e9fc3',
        'simd.js': '002ae86d173038fe83449b623510c2e697f3837e3a9f39c2c7445525efd9fb3b',
        'stt.js': '89ecdeb52411b3b630aa70b0952adde77c347692a6ca81868378d266d6b57571',
        'threads.js': '19782737d03b71e028b7924d80cd5d14820f23e28ca352e65975c1a0dfccea0f',
        'wasm/phonon_tts.js': 'eb82e51be84ef9771ccd64faf9eaf8f9546dfaab0cb21fceb2b4b85e3da2879f',
        'wasm/phonon_tts_bg.wasm': 'dc707e6d8cb749a4361dbc5c793735c4e0d59aa5285bb779744dc0c22e241b48',
        'wasm/phonon_tts_simd_bg.wasm': 'aa9643e4980e3fa1315966caa3defaee90b02c1e1f2c235c10f44a393f1efd90',
        'wav.js': 'ffe180a940387cf3e5259e68b0a052934b9860034d2f9c82527c986e132d9ce1',
        'worker.js': '6662155e1cfb595273ea9c0e4c01008c94f1f3f04cfb86192ba8355ddac654ae',
    },
}
const keep = (name, b, sha) => { if (createHash('sha256').update(b).digest('hex') !== sha) throw new Error(`${name} is another file than the one that was tried. Nothing of it was kept`); writeFileSync(new URL(name, to), b); console.log(name, b.length) }
for (const d of ['', 'gpu', 'wasm']) mkdirSync(new URL(d, to), { recursive: true })
for (const [name, [at, sha]] of Object.entries(MODEL)) { const r = await fetch(at); if (!r.ok) throw new Error(`${name}: ${r.status}`); keep(name, Buffer.from(await r.arrayBuffer()), sha) }
for (const [pack, files] of Object.entries(PACKAGES)) {
    const tgz = path.join(tmpdir(), execFileSync('npm', ['pack', pack, '--silent', '--pack-destination', tmpdir()], { encoding: 'utf8' }).trim())
    for (const [name, sha] of Object.entries(files)) keep(name, execFileSync('tar', ['-xzOf', tgz, `package/${name}`], { maxBuffer: 1 << 28 }), sha)          // one file at a time, and no script of a package is run
}
