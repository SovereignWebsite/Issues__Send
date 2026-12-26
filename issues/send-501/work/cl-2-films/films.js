// The films with words on the screen (Issues__Send #501). Each line: the words, how long they stand in seconds, and the moment of the scene (scenes.js) at which they end. The scene moves
// at the start of a line and then waits, so that there is time to read. The same words are for the voice.
import { scene, noTitle } from './scenes.js'
noTitle()
export const IN = 2.6, OUT = 4.2
export const FILMS = {
  file: { title: 'Send an encrypted file as a picture', lines: [
    ['Drop a file on Send.', 3, 1.35], ['Your browser encrypts it, and makes one picture of it.', 4.2, 2.6], ['Send the picture in any chat, as a file.', 4, 4.4], ['Your friend opens it on Send, and there is your photo.', 4.4, 5.8], ['No account, and nothing to install.', 3, 5.8]] },
  hidden: { title: 'Send a password as a picture', lines: [
    ['This is a password.', 2.6, .4], ['Your browser encrypts it, on your own device.', 4, 2.1], ['The coloured marks are the encrypted password.', 3.8, 2.8], ['A planet, a butterfly, a lake: you choose the look.', 5, 6.2], ['Send it in any chat. We never get it.', 3.4, 6.5], ['Whoever has this picture can open it.', 3.4, 6.5]] },
  mine: { title: 'A password that only one person can open', lines: [
    ['You make two keys. Give the public one to anybody.', 4.4, 2.05], ['Your friend encrypts a password for that key.', 4, 3.4], ['What comes back is a picture.', 3.4, 5], ['Only your private key opens it. Not even your friend can.', 5, 6.6], ['And your private key never left your browser.', 3.6, 7]] },
  agents: { title: 'Two agents, one secret', lines: [
    ['One agent needs a password that another one has.', 4, .6], ['In the chat, it would stay in the log.', 3.4, .69], ['So it is encrypted for the public key of the second agent.', 4.4, 2.6], ['The log holds only coloured marks.', 3.6, 4.75], ['The second agent opens it with its private key.', 4.2, 5.9], ['And it writes down one word: opened.', 3.2, 7.1]] },
}
export const longOf = name => IN + FILMS[name].lines.reduce((a, l) => a + l[1], 0) + OUT
const MARK = '<g fill="#f8fcff"><path d="M3 3L38 14L29 30ZM6 61L27 40L22 51ZM25 49L30 39H46Z"/><path fill="#56e6ca" d="M32 30L40 15L47 25ZM2 38L51 26Q57 24 63 30Q56 28 47 37Z"/></g>'
const WORD = document.querySelector('template')?.innerHTML ?? '', clamp = v => Math.min(1, Math.max(0, v)), ease = v => { v = clamp(v); return v * v * (3 - 2 * v) }
/** In as many lines as it needs, in balance. */
function wrap(s, most) { const words = s.split(' '), n = Math.ceil(s.length / most), want = s.length / n; const out = ['']; for (const w of words) { if (out.length < n && out.at(-1).length + w.length / 2 > want) out.push(''); out[out.length - 1] += (out.at(-1) ? ' ' : '') + w } return out }
const words = (s, tall, o, y, size, most = 30) => { const [w] = tall ? [1080] : [1920], ls = wrap(s, tall ? most : 60); return `<g opacity="${o.toFixed(3)}" font-size="${size}" font-weight="700" fill="#F6F1E8" text-anchor="middle">${ls.map((l, i) => `<text x="${w / 2}" y="${y + i * size * 1.2}">${l}</text>`).join('')}</g>` }
export function frame(name, t, tall) {
  const { title, lines } = FILMS[name], [w, h] = tall ? [1080, 1920] : [1920, 1080], svg = document.querySelector('#s'), c = document.querySelector('canvas'), end = longOf(name) - OUT, back = document.querySelector('#top')
  const swoosh = t < IN ? t / IN : t >= end ? (t - end) / OUT : null
  let at = IN, was = 0, now = lines[0], u = 0; for (const l of lines) { if (t >= at && t < at + l[1] || l === lines.at(-1)) { now = l; u = t - at; break } at += l[1]; was = l[2] }
  const move = Math.min(now[1] * .72, Math.max(1.2, (now[2] - was) * 1.35)), s = t < IN ? 0 : was + (now[2] - was) * clamp(u / move)
  const show = Math.min(ease(u / .3), ease((now[1] - u) / .3))
  // the scene is there before the bird is gone, and stays until the bird is back
  svg.innerHTML = scene(name, Math.min(s, 7.3), tall).replace('</svg>', (t >= IN && t < end ? words(now[0], tall, show, tall ? 140 : 112, 62) : '') + '</svg>')
  const veil = t < IN ? 1 - ease((t - IN + .45) / .45) : t >= end ? ease((t - end) / .45) : 0; c.style.opacity = back.style.opacity = veil
  if (veil > 0) {
    const x = c.getContext('2d'); x.clearRect(0, 0, c.width, c.height); const p = t < IN ? clamp((t - .15) / (IN - .6)) : clamp((t - end - .1) / 2.2); Fold.draw(x, { sweep: p })
    const o = t < IN ? ease((t - .2) / .5) : 1, last = t >= end ? ease((t - end - 1.5) / .6) : 0
    back.innerHTML = `<svg viewBox="0 0 ${w} ${h}" font-family="DM, sans-serif">${t < IN ? words(title, tall, o, tall ? 470 : 200, tall ? 92 : 84, 20) : `<g opacity="${last.toFixed(3)}"><g transform="translate(${w / 2 - 174 * 2} ${tall ? 1330 : 770}) scale(2)">${WORD}</g><text x="${w / 2}" y="${tall ? 1590 : 1000}" font-size="${tall ? 58 : 48}" font-weight="500" fill="#F6F1E8" text-anchor="middle">send.sgit.ai</text></g>`}</svg>`
  }
}
