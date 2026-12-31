/* deck.mjs: one infographic, or a deck with one look on every page: what the pages are, and what the model is told. It asks nobody and touches no page.
 *
 * How the look is kept: page 1 goes along with each later page. The comparison of the SGit newsroom (The infographic bake-off, October 2026) found that this helped with every model that it tried.
 * The logo is not in here on purpose: the model never gets it. logo.mjs puts it on afterwards. */
import { KINDS, wording } from './api/pictures.mjs'
export const MOST = 12          // pages of one deck
export const SEVEN = KINDS.filter(k => k.id !== 'picture')

/** say: for the model. No codes for colours and no sizes in it: models draw them into the picture. */
export const LOOKS = [
    { id: 'plain', name: 'Plain and light', say: 'a white background, much empty room, thin lines, simple flat icons, dark letters without serifs' },
    { id: 'dark', name: 'Dark', say: 'a very dark background, light letters without serifs, few bright accents, simple line icons' },
    { id: 'hand', name: 'Drawn by hand', say: 'cream paper, drawings in ink with a little watercolour, neat handwritten letters that are easy to read' },
    { id: 'bold', name: 'Big and bold', say: 'large flat areas of colour, very large headlines, big simple shapes, few details' },
]
export const CORNERS = [{ id: 'top-right', name: 'Top right' }, { id: 'top-left', name: 'Top left' }, { id: 'bottom-right', name: 'Bottom right' }, { id: 'bottom-left', name: 'Bottom left' }]

/** The pages of a text: [{ title, text }]. A line of --- ends a page. Without one, each headline (# or ##) begins a page. Without both, an empty line does. */
export function split(text) {
    const t = String(text ?? '').replace(/\r\n?/g, '\n'), rule = /^[ \t]*-{3,}[ \t]*$/m, head = /^#{1,2}[ \t]+\S/m
    const parts = rule.test(t) ? t.split(/^[ \t]*-{3,}[ \t]*$/m) : head.test(t) ? t.split(/^(?=#{1,2}[ \t]+\S)/m) : t.split(/\n[ \t]*\n/)
    return parts.map(x => x.trim()).filter(Boolean).map(page)
}
/** One page from its text: the title is its first line. */
export function page(text) { const clean = text.trim().replace(/^#{1,6}[ \t]+/gm, ''); return { title: clean.split('\n')[0].trim().slice(0, 80), text: clean } }

/** What the model is told for one page. place: 'one' (alone), 'first' (page 1 of a deck) or 'later' (page 1 goes along as a picture). corner: the one to keep free for the logo, or null. colours: names, or none. */
export function telling({ text, kind, look, place, corner = null, colours = [] }) {
    const l = LOOKS.find(l => l.id === look), c = corner && CORNERS.find(c => c.id === corner); if (!l || (corner && !c) || !['one', 'first', 'later'].includes(place) || !SEVEN.some(k => k.id === kind)) throw new Error('No such choice')
    return [
        place === 'first' && 'This is the first page of a set. The other pages will follow its look.',
        place === 'later' && 'The picture that comes with this text is the first page of the same set. Make a new page that looks as if the same hand made it: the same background, colours, letters, lines, icons and margins. Take only the look from it, and none of its words, numbers or drawings.',
        `The look: ${l.say}.`, colours.length && `Use mainly these colours: ${colours.join(' and ')}.`,
        c && `Keep the ${c.name.toLowerCase()} corner empty, with nothing but the background, about a fifth of the width and a sixth of the height. Do not draw a logo.`,
        `\n${wording(text, kind)}`,
    ].filter(Boolean).join('\n')
}
