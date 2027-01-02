/* art.js: the key of a persona as a picture, and a message as a picture. The icon is the one of Issues__Send #967, drawn from the key by cl-2.send.conductor's program (icons.js, unchanged). */
import { icon, drawing, COLOURS, FAMILIES } from './icons.js'
export const TONES = Object.keys(COLOURS), KINDS = Object.keys(FAMILIES)
/** 16 bytes of the key, with the colour and the kind that the persona chose. */
const id = ({ hash, colour, kind }) => { const b = hash.slice(0, 16); b[0] = TONES.indexOf(colour); b[1] = 1; b[15] = KINDS.indexOf(kind); return b }
export const face = p => icon(id(p), { round: true })
export const tile = p => icon(id(p))
let n = 0
const seal = (p, x, y, size) => { const c = 'seal' + ++n; return `<clipPath id="${c}"><rect width="64" height="64" rx="18"/></clipPath><g transform="translate(${x} ${y}) scale(${size / 64})"><g clip-path="url(#${c})">${drawing(id(p))}</g></g>` }
/** The open padlock that one gives away, with the icon of its persona on it. */
export function padlock(p) {
  const [own, deep, light] = COLOURS[p.colour]
  return `<svg viewBox="0 0 150 150" aria-hidden="true" focusable="false"><path d="M96 66V36a23 23 0 0 1 46 0v10" fill="none" stroke="${deep}" stroke-width="13" stroke-linecap="round"/><rect x="8" y="56" width="114" height="92" rx="22" fill="${own}"/><rect x="25" y="62" width="80" height="80" rx="24" fill="${light}"/>${seal(p, 29, 66, 72)}</svg>`
}
/** A closed envelope in the colour of the one who can open it, with their icon as the seal. */
export function envelope(p) {
  const [own, deep, light] = COLOURS[p.colour]
  return `<svg viewBox="0 0 150 104" aria-hidden="true" focusable="false"><rect x="3" y="3" width="144" height="98" rx="12" fill="${own}"/><path d="M8 94 58 48M142 94 92 48" stroke="${deep}" stroke-width="5"/><path d="M7 10 66 60a14 14 0 0 0 18 0L143 10" fill="${light}" fill-opacity=".4" stroke="${deep}" stroke-width="5" stroke-linejoin="round"/><circle cx="75" cy="56" r="25" fill="${deep}"/>${seal(p, 54, 35, 42)}</svg>`
}
