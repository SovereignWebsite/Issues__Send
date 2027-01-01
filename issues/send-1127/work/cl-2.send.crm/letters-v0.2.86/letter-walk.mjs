/* A letter that only one person can read, and the answer: two people, each with a key of their own. */
import { walk, choose, shared } from './walk.mjs'
await walk({
    id: 'letter', title: 'Write a letter to one person, and get an answer', needs: 'A key for each of the two. Send makes it, with no account. Once, the two give each other their keys',
    limits: ['Up to 800 bytes: about 800 plain letters, fewer with accents or emoji', 'A letter opens only in the browser that has the key. When that browser is cleared and there is no backup, it opens nowhere', 'The name on a key is what somebody calls themselves. Compare the number on a call when it matters'],
}, async ({ person, step, outside, doubt, BASE }) => {
    const you = await person('you'), friend = await person('friend'), FIRST = 'Dear Ana, the boat leaves at noon on Sunday. Bring bread.', BACK = 'Dear Rui, I bring bread, and my sister.'; let key, letter, answer
    await you.page.goto(BASE + '/')
    await step(you, { id: 'home', title: 'Press "A letter"', text: 'On the first screen of send.sgit.ai.', see: ['What do you want to make?'], at: 'a:has-text("Write it, and send it")', then: (p, t) => t.click() })
    await step(you, { id: 'who', title: 'Press "For one person: swap keys first"', text: 'They get your key, you get theirs, then you write. "Write a letter" above it makes one that everybody can open who has it.', see: ['Write to each other', 'Whoever has the picture can open it.'], press: ['button', 'For one person: swap keys first'] })
    await step(you, { id: 'name', title: 'Say what people call you, and press "Make my key"', text: 'The name stands on the picture of your key. A made-up one is fine.', see: ['What should people call you?'], before: p => p.fill('#swap-first-name', 'Ana'), press: ['button', 'Make my key'] })
    await step(you, { id: 'give', title: 'Send them the picture of your key', text: 'It is not secret: with it they can write to you, and open nothing.', see: ['Your key, as a picture', 'Send it to them.'], press: ['button', 'Share the picture'], then: async (p, t) => { key = await shared(p, () => t.click()); if (key.files.length !== 1) throw new Error('no picture was handed to the phone') } })
    await friend.page.goto(BASE + '/open/')
    await step(friend, { id: 'got', title: 'They give your picture to send.sgit.ai/open', text: 'They save it from the chat, and choose it.', see: ['Open what you got'], at: '#choose-picture', then: choose(key.files[0]) })
    await step(friend, { id: 'begin', title: 'They press "Write a letter to Ana"', text: 'Your key is kept in their contacts. Their own key goes along with the letter.', see: ['Somebody sent you their key', 'Your key goes with it, so they can write back.'], press: ['button', 'Write a letter to Ana'] })
    await step(friend, { id: 'write', title: 'They say their name, write, and press "Make the letter"', text: 'Their key is made now, in their browser.', see: ['Your message to Ana'], before: async p => { await p.fill('#letter-first-name', 'Rui'); await p.fill('#letter-write', FIRST) }, press: ['button', 'Make the letter'] })
    await step(friend, { id: 'post', title: 'They send you the letter', text: 'A picture again. Only your key opens it.', see: ['Send this picture in your chat.', 'Only their key opens it.'], at: '#letter-share', then: async (p, t) => { letter = await shared(p, () => t.click()) } })
    await step(you, { id: 'open', title: 'Press "Choose what they sent you", and choose the letter', text: 'On the page where your key is. Or later at send.sgit.ai/open, in the same browser.', see: ['When they send something back, choose it here.'], press: ['button', 'Choose what they sent you'], then: choose(letter.files[0]) })
    await step(you, { id: 'read', title: 'Read it, and press "Write back to Rui"', text: 'The page says what the letter proves, and what not.', see: ['A letter from somebody who calls themselves Rui', FIRST], press: ['button', 'Write back to Rui'] })
    await step(you, { id: 'back', title: 'Write your answer, and press "Make the letter"', text: 'From now on it goes like this, with no more keys to give.', see: ['Your message to Rui'], before: async p => { await p.locator('#letter-write').fill(BACK) }, press: ['button', 'Make the letter'] })
    await step(you, { id: 'send', title: 'Send it', text: 'Share the picture in your chat.', see: ['Only their key opens it.'], at: '#letter-share', then: async (p, t) => { answer = await shared(p, () => t.click()) } })
    await friend.page.goto(BASE + '/open/'); await friend.page.waitForTimeout(1000); await choose(answer.files[0])(friend.page, friend.page.locator('#choose-picture'))
    await step(friend, { id: 'answer', title: 'They read your answer', text: 'At send.sgit.ai/open, in the browser where they wrote.', see: ['A letter from', BACK] })

    doubt({ step: 'name', kind: 'doubts', what: 'To write a letter one makes a key first, and sends it, and waits. The letter comes last', quotes: [['name', 'For one exchange: it can no longer be used after a day']], why: 'Somebody who wants to write now cannot. The choice between two lives of a key comes before one knows what a key is for' })
})
