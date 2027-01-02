/* examples.mjs: what the page shows first. real: a model made it, and the newsroom has paid for it. Without it: a drawing of this page, and the page says so.
 * need: what one has already. A card and a photo have no words here: the choices of the page make them.
 * words: what the page fills in for one like it. They are written from what the picture shows; the words that made it are not known here.
 * usd, seconds: as the newsroom measured them in October 2026, for that model and not for this one picture. null: nobody has measured it. */
const COMPARED = 'https://newsroom.sgit.ai/articles/the-infographic-bake-off.html', OCTOBER = '10 October 2026'
/** The pictures of the comparison of models. Nobody has said their licence yet. false takes each of them off the page, and nothing else has to change. */
export const BAKE_OFF = true
const PORTO = 'https://newsroom.sgit.ai/demos/create-and-send/index.html', COMPARISON = [
    { id: 'deck', job: 'deck', need: 'text', title: 'Notes as a deck', pictures: ['deck-1', 'deck-2', 'deck-3'], alt: 'Three pages of one deck with the same letters and the same drawings: a boat with an anchor, four steps with arrows, and a last page on dark blue.', model: 'google/gemini-nano-banana-2.1', usd: 0.04, seconds: 9, each: true, day: OCTOBER, from: COMPARED, kind: 'summary', shape: 'tall', look: 'plain',
        words: '# Keep an agent\'s rules alive\nA rule that was given only in a conversation can vanish when the conversation is summed up\nKeep it in a file that comes back\n\n# The rules come back from a file\nThe conversation is summed up\nA small program starts\nThe file with the rules is read out again\nThe rules are back. Nobody had to remember them\n\n# Keep the rules in a file that comes back\nWatch for the report that shows it did\nThis keeps the rules in view. It does not enforce them' },
    { id: 'chart', job: 'infographic', need: 'text', title: 'Numbers as a chart', pictures: ['chart'], alt: 'A bar chart with the title 662 items in five articles, by kind, and fourteen bars from claim, 161, to hypothesis, 8.', model: 'google/gemini-nano-banana-2.1', usd: 0.04, seconds: 9, day: OCTOBER, from: COMPARED, kind: 'numbers', shape: 'wide', look: 'plain',
        words: '662 items in five articles, by kind\nclaim: 161\nmethod: 69\nfact: 65\nsource: 53\ndata point: 48\ndefinition: 47\nevidence: 40\nexample: 39\nartefact: 36\nentity: 33\nlimitation: 32\ndecision: 21\nquestion: 10\nhypothesis: 8' },
]
export const EXAMPLES = [
    { id: 'birthday', job: 'card', title: 'A birthday picture', pictures: [], alt: 'A cake with candles between flowers, and above it: Happy birthday, Tilda.', shape: 'square' },
    { id: 'photo', job: 'photo', need: 'photo', title: 'A photo: another season', pictures: [], alt: 'A garden with a bench and a red bag in summer, and the same garden in autumn without the bag.' },
    { id: 'weekend', job: 'infographic', need: 'text', title: 'A weekend as an infographic', pictures: ['porto-flat'], alt: 'A river with four steps along it, and the title Our weekend in Porto: a train, an iron bridge, a guitar and a custard tart.', model: 'google/gemini-nano-banana-3', usd: 0.04, seconds: null, from: PORTO, kind: 'process', shape: 'wide', look: 'plain',
        words: 'Our weekend in Porto\nFriday: the train at 17:30\nSaturday: the bridge, and lunch by the river\nSaturday evening: music\nSunday: tiles, tarts and home' },
    { id: 'steps', job: 'infographic', need: 'text', title: 'Three steps, drawn', pictures: ['steps'], alt: 'A drawing with the title Take it to your clinician: a room at home, a way through a garden and a doctor\'s room, numbered from 1 to 3.', model: 'google/gemini-nano-banana-3', usd: 0.04, seconds: null, from: 'https://newsroom.sgit.ai/articles/a-brief-for-standard-scores-on-the-health-sites.html', kind: 'process', shape: 'wide', look: 'hand',
        words: 'Take it to your clinician\nAt home, write down how you feel each day\nPrint it on one page\nTake the page with you, and talk about it' },
    { id: 'market', job: 'picture', title: 'A scene, drawn by hand', pictures: ['market'], alt: 'A market square drawn in ink and watercolour, with four stalls: one plain, one with flowers, one with jars, one with bread.', model: 'google/gemini-nano-banana-3', usd: 0.04, seconds: null, from: 'https://newsroom.sgit.ai/articles/clone-it-and-use-it.html', shape: 'wide', words: 'A small market square in the morning, drawn in ink with light watercolour on cream paper. Four stalls stand in a row: a plain one, one with flowers, one with jars, one with bread. A baker stands beside a workshop.' },
    ...BAKE_OFF ? COMPARISON : [{ id: 'deck', job: 'deck', need: 'text', title: 'Notes as a deck', pictures: [], alt: 'Three pages of one deck about a garden club: the title, three numbers, and an invitation.', usd: 0.04, each: true, kind: 'summary', shape: 'wide', look: 'plain', words: '# The garden club\nOur year in Ferncombe\n\n# What we did\nPlanted 120 trees\nOpened the gate on 9 days\nGave away 310 kilos of vegetables\n\n# Come and help\nEvery Saturday at 10\nGloves are there' }],
]
/** One plan, asked for in three styles. CC BY 4.0, by the SGit newsroom. The people are made up. */
export const STYLES = { from: PORTO, model: 'google/gemini-nano-banana-3', by: [{ picture: 'porto-flat', name: 'A flat drawing' }, { picture: 'porto-watercolour', name: 'Watercolour' }, { picture: 'porto-tiles', name: 'Blue and white tiles' }] }
/** The same request, asked of two models that the page offers. score: of 10, by a judge (an AI agent) that did not know the model. */
export const SAME = { from: COMPARED, day: OCTOBER, asked: 'A title, five boxes with exact words, and arrows between them.', by: [{ picture: 'same-quick', model: 'google/gemini-nano-banana-2.1', usd: 0.04, seconds: 9, score: 8 }, { picture: 'same-careful', model: 'openai/gpt-5.4-image-2', usd: 0.18, seconds: 83, score: 9 }] }
export const EDIT = { from: COMPARED, asked: 'Another title, a sixth box, and orange instead of green. Nothing else.', before: 'edit-before', after: 'edit-careful', model: 'openai/gpt-5.4-image-2', say: 'This model did all three and left the rest alone. Each of Google\'s models changed something else as well, for example a box that was gone.' }
/** What has a page of its own, by cl-2.send.tools. Without a price it works in the browser, with no account. */
export const WORKS = [
    { id: 'crop', title: 'Your photo: crop it, hide a face', need: 'photo', href: '../cl-2.send.tools/photo/', pictures: [], alt: 'A garden, with a frame round a part of it.' },
    { id: 'pdf', title: 'Your text as a PDF', need: 'text', href: '../../../send-1383/work/cl-2.send.tools/trial/', pictures: [], alt: 'A page with a title, lines and a picture, marked PDF.' },
    { id: 'photos', title: 'Many photos: new names, another size', need: 'photo', href: '../../../send-1386/work/cl-2.send.openrouter/photos/', pictures: [], alt: 'Six small photos, each with its number.' },
    { id: 'report', title: 'Several texts as one report', need: 'text', href: '../../../send-1386/work/cl-2.send.openrouter/report/', pictures: [], alt: 'Three sheets, and beside them one report with a table of contents.' },
    { id: 'table', title: 'Your table as a chart, each bar exact', need: 'table', href: '../../../send-1386/work/cl-2.send.openrouter/trial/', pictures: [], alt: 'A table, and beside it a chart with four bars.' },
    { id: 'voice', title: 'A voice note as text, points or a letter', need: 'voice', price: 'Up to 2 cents for five minutes', href: '../../../send-1385/work/cl-2.send.tools/trial/', pictures: [], alt: 'A recording, and beside it three points.' },
]
/** What nobody can use yet. It stands on the first page, so that one sees what comes, and it cannot be pressed. */
export const COMING = [
    { title: 'A letter in another language, beside the original', need: 'text' },
]
