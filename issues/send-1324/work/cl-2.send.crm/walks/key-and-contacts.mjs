/* Make your key, give it away, and keep a friend as a contact. */
import { walk, choose, shared } from './walk.mjs'
await walk({
    id: 'key-and-contacts', title: 'Make your key, give it to a friend, and keep them as a contact', needs: 'No account. One browser each, and always the same one',
    limits: ['The key is in this browser only. Save a backup', 'Anybody can write any name on a key. For something important, compare the number on a call'],
}, async ({ person, step, doubt, inSight, BASE }) => {
    const you = await person('you'), friend = await person('friend'); let key, answer
    await you.page.goto(BASE + '/'); await you.page.waitForTimeout(1200)
    await you.page.locator('#k-name').scrollIntoViewIfNeeded(); await you.page.waitForTimeout(2500); const given = await you.page.inputValue('#k-name')
    await step(you, { id: 'give', title: 'Type your name, and press "Give the key of ..."', text: 'On the home page, one screen down: "This is your key. Give it away." Your key is made in your browser, and your phone asks where to send it.', see: ['This is your key. Give it away.', 'it opens nothing.'], before: p => p.fill('#k-name', 'Ana'), at: '#k-give', then: async (p, t) => { key = await shared(p, () => t.click()); if (key.files[0]?.name !== 'public-key-of-ana.png') throw new Error('the picture of the key was not handed to the phone') } })
    await step(you, { id: 'given', title: 'It is given', text: 'The page does not learn if it arrived.', see: ['Shared. We cannot see whether it arrived.'] })
    const contrast = await you.page.evaluate(() => { const e = document.querySelector('#k-says'); let b = e; while (getComputedStyle(b).backgroundColor === 'rgba(0, 0, 0, 0)') b = b.parentElement; const l = c => { const [r, g, u] = c.match(/\d+/g).map(v => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4 }); return .2126 * r + .7152 * g + .0722 * u }, [x, y] = [l(getComputedStyle(e).color), l(getComputedStyle(b).backgroundColor)].sort((p, q) => q - p); return (x + .05) / (y + .05) })
    await friend.page.goto(BASE + '/open/')
    await step(friend, { id: 'got', title: 'They give your picture to send.sgit.ai/open', text: 'They save it from the chat, and choose it.', see: ['Open what you got'], at: '#choose-picture', then: choose(key.files[0]) })
    await step(friend, { id: 'answer', title: 'They type their name, and press "Answer with my key"', text: 'You are in their contacts already. This makes their key, and sends it to you.', see: ['Somebody sent you their key', 'Kept in your contacts as Ana, not compared yet.'], before: p => p.fill('#swap-my-name', 'Rui'), press: ['button', 'Answer with my key'] })
    await step(friend, { id: 'back', title: 'They send you their key', text: 'This picture is encrypted for your key.', see: ['Your answer, with your key'], at: '#share-answer', then: async (p, t) => { answer = await shared(p, () => t.click()) } })
    await step(you, { id: 'take', title: 'Press "I got a key from somebody"', text: 'On the home page, under your own key. Choose the picture that they sent.', see: ['This is your key. Give it away.'], at: '#k-got', then: choose(answer.files[0]) })
    await step(you, { id: 'keep', title: 'Press "Keep Rui and write to them"', text: 'Now they are in your contacts too.', see: ['Calls themselves Rui, not compared yet'], press: ['button', 'Keep Rui and write to them'] })
    await you.page.waitForTimeout(1500); await you.page.goto(BASE + '/contacts/')
    await step(you, { id: 'contacts', title: 'Find them in your contacts', text: 'send.sgit.ai/contacts. From here you send to them, or write a letter.', see: ['Your contacts (1)', 'Rui'], at: 'button:has-text("Sending something important?")', then: (p, t) => t.click() })
    await you.page.waitForTimeout(1000)
    await step(you, { id: 'compare', title: 'For something important: compare the number on a call', text: 'Both of you see the same number. Then it is really their key.', see: ['Rui'] })

    doubt({ step: 'give', kind: 'two things', what: '"This is your key. Give it away."', quotes: [['give', 'This is your key. Give it away.']], why: 'Everybody learned never to give a key away. The line below explains it, for who reads on', idea: '"This is your address. Give it away."' })
    doubt({ step: 'give', kind: 'doubts', what: 'The page gives one a made-up name, before one has done anything', measured: !!given, quotes: [['give', 'Your name on it']], why: 'Who overlooks the field sends a key with a name that the friend does not know' })
    doubt({ step: 'given', kind: 'stops', what: 'The line that says "Shared.", and what comes next, can hardly be read: grey on dark blue', quotes: [['given', 'Shared. We cannot see whether it arrived.']], measured: contrast < 4.5, why: `The contrast is ${contrast.toFixed(1)} to 1, and text of this size needs 4.5. It is the only line that tells one to come back with the key of the friend`, idea: 'The light colour of the lines above it' })
    doubt({ step: 'answer', kind: 'doubts', what: 'The large button is "Write a letter to Ana". Sending back a key comes after it, under "Or send back only your key"', quotes: [['answer', 'Write a letter to Ana'], ['answer', 'Or send back only your key']], why: 'What Ana asked for is "Send me yours back"' })
    doubt({ step: 'keep', kind: 'two things', what: 'The friend keeps you with no press. You have to press "Keep Rui and write to them" to keep them', quotes: [['answer', 'Kept in your contacts as Ana'], ['keep', 'Keep Rui and write to them']], why: 'Who closes the page here, because the key is there, finds nobody in the contacts', idea: 'Keep them on both sides, with "Not now" to undo it' })
    doubt({ step: 'keep', kind: 'doubts', what: 'The home page sends one to another page, /send/, with the title "Send a file or a secret, encrypted"', quotes: [['keep', 'Send a file or a secret, encrypted']], why: 'One came to add a friend' })
})
