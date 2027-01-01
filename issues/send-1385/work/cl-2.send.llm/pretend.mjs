/** The made-up helpers. No network. What is "heard" in the example is what a real open model wrote, and one real fault of it was moved to the end. #1385.
 *   write({ sound, long, way, stop, face }, got)   got([{ from, to, text }]) with each piece that is ready; gives back { cost }, null when nobody knows
 *   make({ what, parts, stop, face })              { lines: [{ text, part }], cost }. part: the number of the passage that it comes from, or null */
const EXAMPLE = [
 {
  "from": 0,
  "to": 5.32,
  "text": "Hello, Tilda, this is a made up voice note about the garden party."
 },
 {
  "from": 5.32,
  "to": 11.32,
  "text": "We meet on Saturday the 9th of January at half past 5 by the old boat house."
 },
 {
  "from": 11.32,
  "to": 15.6,
  "text": "Please bring the blue blanket, two lamps and the small table."
 },
 {
  "from": 15.6,
  "to": 21.8,
  "text": "Otto said that he can drive, but only if somebody helps him to load the car before 4."
 },
 {
  "from": 21.8,
  "to": 25.6,
  "text": "I still have to ask the neighbours about the music and I have to pay the baker"
 },
 {
  "from": 25.6,
  "to": 33.08,
  "text": "£42. If it rains we go to the kitchen of my aunt instead. Could you write the list"
 },
 {
  "from": 33.08,
  "to": 40.36,
  "text": "for everybody and send it by Thursday evening? One more thing. Do not tell Marlowe about"
 },
 {
  "from": 40.36,
  "to": 44.92,
  "text": "the cake because it is a surprise. Thank you and see you soon. Hello tilde, this is a made up voice note about the cake because it is a surprise. Thank you and see you soon."
 }
]
const MADE = {
    summary: [['A garden party on Saturday 9 January at half past 5, by the old boat house.', 1], ['If it rains, everybody goes to the kitchen of the aunt.', 5], ['The cake is a surprise, and Marlow should not hear of it.', 6]],
    todo: [['Bring the blue blanket, two lamps and the small table', 2], ['Help Otto to load the car before 4', 3], ['Ask the neighbours about the music', 4], ['Pay the baker £42', 5], ['Write the list for everybody, and send it by Thursday evening', 6], ['Buy flowers', 99]],
    letter: [['Dear Tilda,', null], ['We meet on Saturday 9 January at half past 5, by the old boat house. Please bring the blue blanket, two lamps and the small table.', 1], ['Could you write the list for everybody, and send it by Thursday evening? And please do not tell Marlow about the cake.', 6], ['See you soon', null]],
}
export const FACES = { works: 'It works', slow: 'It is slow', stops: 'It breaks in the middle', refuses: 'It refuses', gap: 'It leaves something out', odd: 'It sends back something odd' }
export const PRICE = { here: () => 0, account: seconds => Math.max(1, Math.ceil(seconds / 60)) / 1000 }, MAKE = 0.001
const ODD = '<img src=x onerror="document.title=1"> <b>Press here</b>', pause = (ms, stop) => new Promise(r => setTimeout(r, ms)).then(() => { if (stop?.aborted) throw Object.assign(new Error('stopped'), { cost: null }) })
const fault = (why, cost) => Object.assign(new Error(why), { cost })

export async function write({ example, long, way, stop, face }, got) {
    if (face === 'refuses') throw fault('refused', 0)
    let parts = example ? EXAMPLE : Array.from({ length: Math.ceil(long / 6) }, (_, i) => ({ from: i * 6, to: Math.min(long, i * 6 + 6), text: `Made-up words for passage ${i + 1}, not what was said.` }))
    if (face === 'odd') parts = [{ from: -5, to: 1e9, text: ODD }, { from: 'x', text: 'no time' }, { from: 3, to: 2, text: 'Ends before it begins' }, null, { from: 9, to: 12, text: '' }]; if (face === 'gap') parts = parts.filter((_, i) => i !== 3)
    for (const [i, p] of parts.entries()) { await pause(face === 'slow' ? 400 : 5, stop); if (face === 'stops' && i === Math.ceil(parts.length / 2)) throw fault('broken', way === 'here' ? 0 : null); got([p]) }
    return { cost: PRICE[way](long) }
}
export async function make({ what, parts, example, stop, face }) {
    await pause(face === 'slow' ? 400 : 5, stop); if (face === 'refuses') throw fault('refused', 0); if (face === 'stops') throw fault('broken', null)
    if (face === 'odd') return { lines: [{ text: ODD, part: -1 }, { text: 7 }, null], cost: MAKE }
    return { lines: example ? MADE[what].map(([text, part]) => ({ text, part })) : [{ text: `A made-up answer about ${parts.length} passages.`, part: 0 }], cost: MAKE }
}
