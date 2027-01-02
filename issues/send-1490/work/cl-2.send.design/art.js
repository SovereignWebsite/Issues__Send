/* art.js: a padlock and its key, drawn from the number of a key. Two that belong together have the same colour and the same pattern. */
const TONES = [['#0f9c8c', '#0b6b61', '#8ff0dd'], ['#e2683c', '#a8431f', '#ffd2b8'], ['#5b6ee1', '#3c4bb0', '#cdd5ff'], ['#c0477f', '#8a2a57', '#ffc9e0'], ['#d69a1c', '#94660a', '#ffe7a8'], ['#3f8f3a', '#2a6526', '#c9f0c0']]
export const tone = (hash, fixed) => TONES[fixed ?? hash[20] % TONES.length]
const cells = (hash, x, y, cols, rows, size, light) => { let s = ''; for (let i = 0; i < cols * rows; i++) if (hash[i >> 3] >> (i & 7) & 1) s += `<rect x="${x + (i % cols) * size}" y="${y + (i / cols | 0) * size}" width="${size - 1.5}" height="${size - 1.5}" rx="1.5" fill="${light}" opacity=".62"/>`; return s }
const face = (x, y, r, dark) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${dark}"/><circle cx="${x - r * .36}" cy="${y - r * .18}" r="${r * .12}" fill="#fff"/><circle cx="${x + r * .36}" cy="${y - r * .18}" r="${r * .12}" fill="#fff"/><path d="M${x - r * .42} ${y + r * .2}Q${x} ${y + r * .68} ${x + r * .42} ${y + r * .2}" fill="none" stroke="#fff" stroke-width="${r * .13}" stroke-linecap="round"/>`
/** A padlock, 120 by 130. open: the bow stands up and to the side. */
export function padlock(hash, { open = true, fixed } = {}) {
  const [main, dark, light] = tone(hash, fixed), bow = open ? '<path d="M78 62V34a21 21 0 0 1 42 0v10" ' : '<path d="M36 62V38a24 24 0 0 1 48 0v24" '
  return `<svg viewBox="0 0 130 132" aria-hidden="true" focusable="false">${bow}fill="none" stroke="${dark}" stroke-width="13" stroke-linecap="round"/><rect x="10" y="56" width="100" height="72" rx="18" fill="${main}"/>${cells(hash, 20, 63, 10, 7, 8.2, light)}${face(60, 92, 17, dark)}</svg>`
}
/** The key that opens it, 150 by 80. */
export function keyOf(hash, { fixed } = {}) {
  const [main, dark, light] = tone(hash, fixed)
  return `<svg viewBox="0 0 160 84" aria-hidden="true" focusable="false"><path d="M70 42H150M128 42v20M146 42v15" fill="none" stroke="${dark}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><circle cx="42" cy="42" r="38" fill="${main}"/>${cells(hash, 19, 19, 6, 6, 8, light)}${face(42, 42, 15, dark)}</svg>`
}
export const person = (skin, hair, shirt) => `<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle cx="24" cy="24" r="24" fill="#dff3ef"/><path d="M6 46a18 15 0 0 1 36 0z" fill="${shirt}"/><path d="M12 22a12 13 0 0 1 24 0v8H12z" fill="${hair}"/><circle cx="24" cy="23" r="9" fill="${skin}"/></svg>`
export const hidden = '<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle cx="24" cy="24" r="24" fill="#e6e8ec"/><path d="M6 46a18 15 0 0 1 36 0z" fill="#4a5261"/><path d="M24 9c-8 0-12 6-12 15v8h24v-8c0-9-4-15-12-15z" fill="#4a5261"/><ellipse cx="24" cy="24" rx="7.5" ry="8.5" fill="#20262f"/><circle cx="21" cy="23" r="1.3" fill="#fff"/><circle cx="27" cy="23" r="1.3" fill="#fff"/></svg>'
