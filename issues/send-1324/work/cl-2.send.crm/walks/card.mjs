/* Make a card with a message in it, and send it. */
import { walk, choose, shared, asPhoto } from './walk.mjs'
await walk({
    id: 'card', title: 'Make a card, and send it', needs: 'No account and no key. Any chat',
    limits: ['Whoever has the card can open it: a greeting, and not a password', 'The words at the top of the card are for everybody who sees it'],
    also: ['It opens when the chat makes a photo of it: this walk sends it as a photo'],
}, async ({ person, step, doubt, inSight, browser, BASE }) => {
    const you = await person('you'), friend = await person('friend'), WORDS = 'See you on the boat on Sunday!'; let gave
    await you.page.goto(BASE + '/')
    await step(you, { id: 'home', title: 'Press "A card"', text: 'On the first screen of send.sgit.ai.', see: ['What do you want to make?', 'A card'], at: 'a:has-text("Your message is in the drawing")', then: (p, t) => t.click() })
    await step(you, { id: 'kind', title: 'Choose what it is for', text: 'The card changes at once. Here: a birthday.', see: ['Your card', 'Birthday'], at: 'label:has-text("Birthday")', then: (p, t) => t.click() })
    await step(you, { id: 'write', title: 'Write your message', text: 'It is hidden in the drawing. Your friend reads it when they open the card.', see: ['Your message, inside the picture'], at: '#text', before: async p => { await p.fill('#text', WORDS); await p.waitForTimeout(600); await p.waitForFunction(() => document.querySelector('#says').innerText.includes('ready')) }, then: async () => {} })
    await step(you, { id: 'share', title: 'Press "Share the card"', text: 'Your phone asks where to. A line goes with it that says where to open it.', see: ['Your card is ready.'], press: ['button', 'Share the card'], then: async (p, t) => { gave = await shared(p, () => t.click()); if (gave.files.length !== 1 || !gave.text.includes('https://send.sgit.ai/open/')) throw new Error('the card and its line were not handed to the phone') } })
    await you.page.waitForTimeout(1000); const same = await you.page.getByText('Your card is ready.').first().isVisible(), line = await you.page.inputValue('#line')
    await step(you, { id: 'shared', title: 'It is sent', text: 'Your card stays on the page, and you can send it to somebody else too.', see: ['Share the card'] })
    await friend.page.goto(BASE + '/open/')
    await step(friend, { id: 'open', title: 'They open send.sgit.ai/open and give it the card', text: 'They save the card from the chat, press "Choose a picture or a file", and pick it.', see: ['Open what you got'], at: '#choose-picture', then: choose(await asPhoto(browser, gave.files[0])) })
    await friend.page.getByText('It is open', { exact: true }).waitFor().catch(() => {}); await friend.page.waitForTimeout(1500); const back = await inSight(friend.page, 'Make one back')
    await step(friend, { id: 'read', title: 'They read your message', text: 'With "Make one back" they send you a card too.', see: ['It is open', WORDS], press: ['link', 'Make one back'], then: (p, t) => t.click() })

    doubt({ step: 'kind', kind: 'doubts', what: 'The button to share is out of sight: first come six occasions, the card, the message and two notes', quotes: [['kind', 'Your card is ready.'], ['kind', 'Whoever has the picture can open it: the key is in it too.']], why: 'The card is ready from the first second, and one does not see it' })
    doubt({ step: 'shared', kind: 'stops', what: 'After sharing, nothing on the page says that it was shared', quotes: [['shared', 'Your card is ready.']], measured: same, why: 'The pages for a password and a file say "Picture shared." and what comes next. Here one does not know if it worked, and may share it again', idea: '"Shared. They open it at send.sgit.ai/open", as on the other pages' })
    doubt({ step: 'share', kind: 'doubts', what: `The line that goes with it says "${line.split('!')[0]}! There is a message inside this picture."`, quotes: [['share', 'A line to send with it']], why: 'It is good. It stands below the button, so one sends it without having read it', idea: 'Show it above the button' })
    doubt({ step: 'read', kind: 'doubts', what: 'Under a birthday card stands a warning: "The sender wrote the text in this box, not us. The words printed on the picture can be wrong."', quotes: [['read', 'The sender wrote the text in this box, not us. The words printed on the picture can be wrong.']], why: 'It is made for a password. Under a greeting it is cold' })
    doubt({ step: 'read', kind: 'doubts', what: '"Make one back" is below the edge of the screen', quotes: [['read', 'Make one back']], measured: !back, why: 'It is the best moment to win a new person for Send' })
})
