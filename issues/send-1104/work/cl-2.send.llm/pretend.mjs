/** A pretend service that makes songs. No network, no account, no money: the prices are made up. What it gives back is a real sound, from tune.mjs. */
import { tune, beats } from './tune.mjs'
export const PRICE = { song: 0.10, words: 0.001 }
export const DOES = { works: 'It works', refuses: 'It refuses the words', cut: 'The connection breaks' }
export class Fault extends Error { constructor(code, usd) { super(code); this.code = code; this.usd = usd } }          // usd: what it cost, or null when nobody knows
const wait = () => new Promise(r => setTimeout(r, 300))

export async function propose({ about, does }) {
    await wait(); if (does === 'refuses') throw new Fault('refused', 0); if (does === 'cut') throw new Fault('cut', null)
    return { words: `Today the kettle sings for ${about}\nThe garden gate is open wide\nBring your laugh and bring your boots\nWe will walk the long way round`, usd: PRICE.words }
}
export async function sing({ words, kind, seconds, turn, does }) {
    await wait(); if (does === 'refuses' || !beats(words).length) throw new Fault('refused', 0); if (does === 'cut') throw new Fault('cut', null)
    return { sound: new Blob([tune({ words, kind, seconds, turn })], { type: 'audio/wav' }), usd: PRICE.song }
}
