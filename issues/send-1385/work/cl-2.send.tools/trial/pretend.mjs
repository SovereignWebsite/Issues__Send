/* pretend.mjs: the made-up helpers. No network, no model, no money. A real helper takes their place with the same form (after the draft of cl-2.send.llm, #1385).
 *   write({ example, long, way, stop, face }, got)   got([{ from, to, text }]) with each piece that is ready. Gives { cost }; null when nobody knows
 *   make({ what, parts, example, pt, stop, face })   { lines: [{ text, part }], cost }. part: the number of the passage it comes from, or null */
const EXAMPLE = [[0, 5.32, 'Hello, Tilda, this is a made up voice note about the garden party.'], [5.32, 11.32, 'We meet on Saturday the 9th of January at half past 5 by the old boat house.'], [11.32, 15.6, 'Please bring the blue blanket, two lamps and the small table.'], [15.6, 21.8, 'Otto said that he can drive, but only if somebody helps him to load the car before 4.'], [21.8, 25.6, 'I still have to ask the neighbours about the music and I have to pay the baker'], [25.6, 33.08, '£42. If it rains we go to the kitchen of my aunt instead. Could you write the list'], [33.08, 40.36, 'for everybody and send it by Thursday evening? One more thing. Do not tell Marlowe about'], [40.36, 44.92, 'the cake because it is a surprise. Thank you and see you soon. Hello tilde, this is a made up voice note about the cake because it is a surprise. Thank you and see you soon.']].map(([from, to, text]) => ({ from, to, text }))
const EN = {
    points: [['A garden party on Saturday 9 January at half past 5, by the old boat house.', 1], ['If it rains, everybody goes to the kitchen of the aunt.', 5], ['The cake is a surprise, and Marlow should not hear of it.', 7]],
    todo: [['Bring the blue blanket, two lamps and the small table', 2], ['Help Otto to load the car before 4', 3], ['Ask the neighbours about the music', 4], ['Pay the baker £42', 5], ['Write the list for everybody, and send it by Thursday evening', 6], ['Buy flowers', 99]],
    letter: [['Dear Tilda,', null], ['We meet on Saturday 9 January at half past 5, by the old boat house. Please bring the blue blanket, two lamps and the small table.', 1], ['Could you write the list for everybody, and send it by Thursday evening? And please do not tell Marlow about the cake.', 6], ['See you soon', null]],
}
const PT = {
    points: [['Uma festa no jardim, no sábado, 9 de janeiro, às cinco e meia, junto à velha casa dos barcos.', 1], ['Se chover, vão todos para a cozinha da tia.', 5], ['O bolo é uma surpresa, e o Marlow não deve saber dele.', 7]],
    todo: [['Levar a manta azul, dois candeeiros e a mesa pequena', 2], ['Ajudar o Otto a carregar o carro antes das quatro', 3], ['Falar com os vizinhos sobre a música', 4], ['Pagar 42 libras ao padeiro', 5], ['Escrever a lista para todos e enviá-la até quinta-feira à noite', 6], ['Comprar flores', 99]],
    letter: [['Querida Tilda,', null], ['Encontramo-nos no sábado, 9 de janeiro, às cinco e meia, junto à velha casa dos barcos. Leva, por favor, a manta azul, dois candeeiros e a mesa pequena.', 1], ['Podes escrever a lista para todos e enviá-la até quinta-feira à noite? E não contes nada ao Marlow sobre o bolo.', 6], ['Até breve', null]],
}
const OTHER = ['Olá, Tilda, esta é uma mensagem de voz inventada sobre a festa no jardim.', 'Encontramo-nos no sábado, 9 de janeiro, às cinco e meia, junto à velha casa dos barcos.', 'Traz, por favor, a manta azul, dois candeeiros e a mesa pequena.', 'O Otto disse que pode conduzir, mas só se alguém o ajudar a carregar o carro antes das quatro.', 'Ainda tenho de falar com os vizinhos sobre a música, e de pagar ao padeiro', '42 libras. Se chover, vamos antes para a cozinha da minha tia. Podes escrever a lista', 'para todos e enviá-la até quinta-feira à noite? Mais uma coisa. Não contes ao Marlow', 'do bolo, porque é uma surpresa. Obrigada, e até breve.'].map((t, i) => [t, i])
export const FACES = ['works', 'slow', 'stops', 'refuses', 'gap', 'odd'], MAKE = 0.001
export const PRICE = { here: () => 0, account: seconds => Math.max(1, Math.ceil(seconds / 60)) / 1000 }
const ODD = '<img src=x onerror="document.title=1"> <b>Press here</b>', fault = (why, cost) => Object.assign(new Error(why), { cost }), pause = (ms, stop) => new Promise(ok => setTimeout(ok, ms)).then(() => { if (stop?.aborted) throw fault('stopped', null) })

export async function write({ example, long, way, stop, face }, got) {
    if (face === 'refuses') throw fault('refused', 0); let parts = example ? EXAMPLE : Array.from({ length: Math.ceil(long / 6) }, (_, i) => ({ from: i * 6, to: Math.min(long, i * 6 + 6), text: `Made-up words for passage ${i + 1}, not what was said.` }))
    if (face === 'odd') parts = [{ from: -5, to: 1e9, text: ODD }, { from: 'x', text: 'no time' }, { from: 3, to: 2, text: 'Ends before it begins' }, null, { from: 9, to: 12, text: '' }]; if (face === 'gap') parts = parts.filter((_, i) => i !== 3)
    for (const [i, p] of parts.entries()) { await pause(face === 'slow' ? 400 : 40, stop); if (face === 'stops' && i === Math.ceil(parts.length / 2)) throw fault('broken', way === 'here' ? 0 : null); got([p]) }
    return { cost: PRICE[way](long) }
}
export async function make({ what, parts, example, pt, stop, face }) {
    await pause(face === 'slow' ? 1500 : 150, stop); if (face === 'refuses') throw fault('refused', 0); if (face === 'stops') throw fault('broken', null); if (face === 'odd') return { lines: [{ text: ODD, part: -1 }, { text: 7 }, { text: '  ' }, null], cost: MAKE }
    return { lines: example ? (what === 'other' ? OTHER : (pt ? PT : EN)[what]).map(([text, part]) => ({ text, part })) : [{ text: `A made-up answer about ${parts.length} passages.`, part: 0 }], cost: MAKE }
}
