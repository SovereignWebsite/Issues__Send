// node print-check.cjs NEW_FOLDER   (Node 24 with @napi-rs/canvas)
const assert = require('node:assert/strict')
const { mkdirSync, writeFileSync, readFileSync } = require('node:fs')
const { join } = require('node:path')
const { createCanvas, loadImage } = require('@napi-rs/canvas')

const out = process.argv[2]
assert.ok(out && process.argv.length === 3, 'Choose a new folder for four fictional PNGs')
const width = 780, height = 940
const fields = ['day', 'time', 'places']
const agreed = { day: 'Sábado, 8 de maio', time: '07h00', places: '12 lugares' }
const samples = [
    ['A', { time: '19h00' }, ['time']],
    ['B', { places: '10 lugares' }, ['places']],
    ['C', {}, []],
    ['D', { day: 'Domingo, 9 de maio' }, ['day']]
]
function draw(values) {
    const page = createCanvas(width, height), ctx = page.getContext('2d')
    const ink = '#123947', paper = '#fff7e6', teal = '#096962'
    function block(x, y, w, h, color) {
        ctx.fillStyle = color
        ctx.fillRect(x, y, w, h)
    }
    function line(text, y, size, color, face = '"Nimbus Sans", sans-serif') {
        ctx.fillStyle = color
        ctx.font = 'bold ' + size + 'px ' + face
        ctx.textAlign = 'center'
        assert.ok(ctx.measureText(text).width < width - 64, text)
        ctx.fillText(text, width / 2, y)
    }
    block(0, 0, width, height, paper)
    block(0, 0, width, 347, ink)
    ctx.fillStyle = '#ffac69'
    ctx.beginPath()
    ctx.arc(390, 110, 62, Math.PI, 2 * Math.PI)
    ctx.fill()
    for (const [x, y, w] of [[285,118,210],[320,132,162],[350,146,74]]) block(x,y,w,5,'#87d6c3')
    line('Clube de desenho', 239, 75, paper, '"Nimbus Roman", serif')
    line('do porto', 310, 75, paper, '"Nimbus Roman", serif')
    for (const [i, field] of fields.entries()) {
        const y = 370 + 110 * i
        line(values[field], y + 72, 53, ink)
        if (i < 2) block(92, y + 104, 596, 2, '#b5c3b8')
    }
    line('Cais oeste', 769, 42, teal)
    line('Traz um lápis', 821, 33, teal)
    block(0, 864, width, 76, teal)
    line('EXEMPLO FICTÍCIO', 912, 24, paper)
    return page
}
const pixels = (page, y, h) => Buffer.from(page.getContext('2d').getImageData(0, y, width, h).data)
async function check() {
    const reference = draw(agreed)
    mkdirSync(out) // never overwrite a previous run
    for (const [id, change, expected] of samples) {
        const path = join(out, id + '.png')
        const state = { ...agreed, ...change }
        const page = draw(state)
        writeFileSync(path, page.toBuffer('image/png'), { flag: 'wx' })
        Object.assign(state, agreed) // revising a draft should not alter the saved picture
        const saved = await loadImage(readFileSync(path))
        assert.deepEqual([saved.width, saved.height], [width, height])
        const reopened = createCanvas(width, height)
        reopened.getContext('2d').drawImage(saved, 0, 0)
        assert.ok(pixels(page, 0, height).equals(pixels(reopened, 0, height)))
        const same = (y, h) => pixels(reference, y, h).equals(pixels(reopened, y, h))
        assert.ok(same(0, 370) && same(700, height - 700))
        const changed = fields.filter((_, i) => !same(370 + 110 * i, 110))
        assert.deepEqual(changed, expected)
    }
    console.log('Four PNGs reopened, twelve fields compared. Use the answer sheet after reading.')
}
check().catch(err => { console.error(err); process.exitCode = 1 })
