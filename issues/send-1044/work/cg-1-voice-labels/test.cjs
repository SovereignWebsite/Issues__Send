// Offline regression check for #1432. Only evaluate reviewed sections at this revision.
const assert = require('node:assert/strict')
const {readFileSync} = require('node:fs')
const {join} = require('node:path')
const {createHash} = require('node:crypto')
const {runInNewContext} = require('node:vm')
function read(name, expected) {
  const source = readFileSync(join(process.argv[2] || '.', name), 'utf8')
  assert.equal(createHash('sha256').update(source).digest('hex'), expected,
    'Review the revision before updating the digest for ' + name)
  return source
}
const page = read('page.mjs', '0ac83e31dd889607096399ad5316f9ba771573554b7141b738e3c5dae0da884e')
const mock = read('pretend.mjs', '193c6b2d61fa498f27003c4dcf97e213787e1c10944f2533870b0e2ce2d12639')
const html = read('index.html', '0507ce1064a6c1c3b6f0051b332b7189a926c8e899a423313822d92ec59f1b53')
assert.match(mock, /const OTHER = \[.*uma mensagem de voz inventada/)
assert.match(mock, /const EXAMPLE = \[\[0, .*made up voice note/)
assert.match(html, /id="voice"> <span data-t="voice">With the voice, as one page that plays it</)
assert.match(html, /id="keep" hidden data-t="keep">Save the recording</)
assert.ok(page.includes("say('is' + sound.is, clock(sound.long))"))
const section = (start, stop) => page.split('\n').slice(start - 1, stop).join('\n')
const code = [section(7,14), section(66,66), section(69,77),
  ';({say, exact, output})'].join('\n')

async function check(pt) {
  const label = {}
  const ui = {voice: {}, times: {checked: false, closest: () => label}, along: {}, all: {}}
  const sound = {is: 'example', long: 3, file: {type: 'audio/mpeg'}}
  const {say, exact, output} = runInNewContext(code, {
    URLSearchParams, Blob, sound, kind: 'words', clock: n => '0:0' + n,
    location: {search: pt ? '?lang=pt' : '?lang=en'},
    document: {getElementById: id => ui[id], documentElement: {lang: pt ? 'pt-PT' : 'en-GB'}},
    parts: [{text: 'Blue', from: 0, to: 1}, {text: 'pot.', from: 1, to: 3}],
    withVoice: async args => args
  })
  assert.match(say('isexample', '0:03'), pt ? /uma mensagem de voz de 0:03, em inglês/ : /a voice note of 0:03/)
  assert.match(say('isown', '0:03'), pt ? /A tua gravação/ : /Your recording/)
  assert.match(say('isfile', '0:03'), pt ? /O teu ficheiro/ : /Your file/)
  if (pt) {
    assert.equal(say('keep'), 'Guardar a gravação')
    assert.equal(say('voice'), 'Com a voz, numa só página que a toca')
  }
  for (const voice of [false, true, false]) {
    ui.voice.checked = voice
    exact()
    const [result, file] = await output()
    assert.equal(label.hidden, voice)
    assert.equal(file, voice ? 'words.html' : 'words.txt')
    assert.equal(say('saved', file), (pt ? 'Guardado: ' : 'Saved: ') + file)
    if (voice) {
      assert.match(ui.all.textContent, pt ? /^Uma página com a voz/ : /^One page with the voice/)
      assert.ok(ui.all.textContent.endsWith('\n\nBlue pot.'))
      assert.equal(result.sound, sound.file)
      assert.equal(result.lines.map(l => l.text).join(' '), 'Blue pot.')
      assert.equal(result.lang, pt ? 'pt-PT' : 'en-GB')
      assert.equal(result.langText, 'en-GB')
    } else {
      assert.equal(ui.all.textContent, 'Blue pot.')
      assert.equal(result.type, 'text/plain')
      assert.equal(await result.text(), 'Blue pot.\n')
    }
  }
}
Promise.all([check(true), check(false)]).then(() =>
  console.log('passed two languages, three source labels each, six output choices'))
