/* art.js: the key of a persona as a picture, and a message as a picture. The pattern comes from the number of the key, the colour and the figure from the persona. */
export const TONES = { teal: ['#0f9c8c', '#0b5f56', '#9df2e1', '#dff6f1'], orange: ['#e2683c', '#9a3f1a', '#ffd9c2', '#fdeae1'], blue: ['#5b6ee1', '#37469f', '#d3daff', '#e9ecfd'], rose: ['#c0477f', '#822450', '#ffd0e4', '#fbe7f0'], amber: ['#cf9216', '#7d5606', '#ffe9b3', '#fdf3da'], green: ['#3f8f3a', '#265f22', '#cdf3c5', '#e6f5e3'] }
export const FIGURES = ['padlock', 'cat', 'fish', 'house']
const clip = { padlock: '<rect x="10" y="56" width="100" height="72" rx="18"/>', cat: '<path d="M10 74 16 36l24 18h40l24-18 6 38v34a20 20 0 0 1-20 20H30a20 20 0 0 1-20-20z"/>', fish: '<path d="M6 92c12-30 36-40 58-40 20 0 32 12 42 26l18-18v64l-18-18c-10 14-22 24-42 24-22 0-46-10-58-38z"/>', house: '<path d="M60 24 116 72h-10v46a10 10 0 0 1-10 10H24a10 10 0 0 1-10-10V72H4z"/>' }
const face = (x, y, r, dark) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${dark}"/><circle cx="${x - r * .36}" cy="${y - r * .18}" r="${r * .13}" fill="#fff"/><circle cx="${x + r * .36}" cy="${y - r * .18}" r="${r * .13}" fill="#fff"/><path d="M${x - r * .42} ${y + r * .2}Q${x} ${y + r * .68} ${x + r * .42} ${y + r * .2}" fill="none" stroke="#fff" stroke-width="${r * .14}" stroke-linecap="round"/>`
let n = 0
/** The figure, drawn in a box of 130 by 132. */
export function figure({ hash, colour, shape }) {
  const [main, dark, light] = TONES[colour], id = 'c' + ++n; let cells = ''
  for (let i = 0; i < 15 * 13; i++) if (hash[(i * 7 >> 3) % 32] >> (i * 5 & 7) & 1) cells += `<rect x="${4 + i % 15 * 8}" y="${24 + (i / 15 | 0) * 8}" width="6.6" height="6.6" rx="1.4"/>`
  return `<svg viewBox="0 0 130 132" aria-hidden="true" focusable="false"><clipPath id="${id}">${clip[shape]}</clipPath>${shape === 'padlock' ? `<path d="M78 62V34a21 21 0 0 1 42 0v10" fill="none" stroke="${dark}" stroke-width="13" stroke-linecap="round"/>` : ''}<g clip-path="url(#${id})"><path d="M0 0h130v132H0z" fill="${main}"/><g fill="${light}" opacity=".55">${cells}</g></g>${face(60, 92, 20, dark)}</svg>`
}
/** A closed envelope in the colour of the one who can open it. */
export function envelope(p) {
  const [main, dark, light] = TONES[p.colour]
  return `<svg viewBox="0 0 150 104" aria-hidden="true" focusable="false"><rect x="3" y="3" width="144" height="98" rx="12" fill="${main}"/><path d="M8 94 58 48M142 94 92 48" stroke="${dark}" stroke-width="5"/><path d="M7 10 66 60a14 14 0 0 0 18 0L143 10" fill="${light}" fill-opacity=".35" stroke="${dark}" stroke-width="5" stroke-linejoin="round"/>${face(75, 58, 18, dark)}</svg>`
}
