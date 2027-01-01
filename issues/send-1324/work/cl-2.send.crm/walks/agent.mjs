/* Give a picture to your AI agent, and get one back. The agent is the program of Send for agents, send.mjs, as the page tells an agent to use it. */
import { execFileSync } from 'node:child_process'
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { walk, choose, saved, shared } from './walk.mjs'
await walk({
    id: 'agent', title: 'Give a picture to your AI agent, and get one back', needs: 'An AI agent that can run programs on a computer. A plain chat cannot do it',
    limits: ['What your agent reads or makes, the company that runs it may see', 'Give it the picture of your public key, and never your backup'],
    also: ['No AI agent took part: this walk runs the program that our page gives to an agent, with the commands of that page'],
}, async ({ person, step, outside, doubt, BASE }) => {
    const you = await person('you'), p = you.page, dir = mkdtempSync(path.join(os.tmpdir(), 'send-agent-')), at = n => path.join(dir, n), home = path.join(process.env.SEND, 'website/static/test-agents'), SECRET = 'made-up: violet-ferry-61'
    const agent = (...a) => execFileSync(process.execPath, ['send.mjs', ...a], { cwd: home, encoding: 'utf8', env: { PATH: process.env.PATH, HOME: dir } })
    try {
        let key, card
        await p.goto(BASE + '/keys/')
        await step(you, { id: 'make', part: 'It sends you something', title: 'Press "Make my key"', text: 'At send.sgit.ai/keys.', see: ['With a key of your own, people can send you something that only you can open.'], press: ['button', 'Make my key'] })
        await step(you, { id: 'save', part: 'It sends you something', title: 'Press "Save the picture"', text: 'It is the picture of your public key, and it is not secret.', see: ['Give this to people', 'It is not secret.'], press: ['button', 'Save the picture'], then: async (q, t) => { key = await saved(q, () => t.click()) } })
        await p.goto(BASE + '/use/with-your-agent/'); let words
        await step(you, { id: 'words', part: 'It sends you something', title: 'Copy the words for your agent', text: 'At send.sgit.ai/use/with-your-agent. Give your agent the picture and these words.', see: ['Do it with your agent', 'Do not write the password in our chat.'], press: ['button', 'Copy the password request'], then: async (q, t) => { await t.click(); await q.waitForTimeout(400); words = await q.evaluate(() => navigator.clipboard.readText()); if (!words.includes('https://send.sgit.ai/agents/send/')) throw new Error('the words do not say where the agent reads on') } })
        writeFileSync(at('their-key.png'), key.buffer); writeFileSync(at('text.txt'), SECRET); const made = agent('secret', at('text.txt'), '--for', at('their-key.png'), '--to', at('secret.png'))
        outside('agent', { id: 'agent', part: 'It sends you something', title: 'Your agent makes a password, and a picture with it', text: 'It reads our page for agents, and runs our program. It gives you the picture, and does not write the password in the chat.', where: 'the chat with your agent', says: made.replaceAll(dir + '/', '').replace(/sha256:[0-9a-f]+/g, 'sha256:…').split('\n')[0] })
        await p.goto(BASE + '/open/')
        await step(you, { id: 'open', part: 'It sends you something', title: 'Give the picture to send.sgit.ai/open', text: 'In the browser where your key is.', see: ['Open what you got'], at: '#choose-picture', then: choose({ name: 'secret.png', mimeType: 'image/png', buffer: readFileSync(at('secret.png')) }) })
        await step(you, { id: 'read', part: 'It sends you something', title: 'There it is', text: 'Your agent made it, so it knows it. Change a password that matters once you have it.', see: ['Your key opened it, in this browser.', SECRET], show: SECRET })

        await p.goto(BASE + '/tools/cards/'); await p.waitForTimeout(1500)
        await step(you, { id: 'give', part: 'You give it a picture', title: 'Make a picture, and give it to your agent', text: 'Here a card. Say: "Somebody sent me this picture. Read https://send.sgit.ai/agents/read/, and tell me what it is and what it says."', see: ['Make a card with a message inside'], at: '#share', before: async q => { await q.fill('#text', 'Which boat leaves at noon?'); await q.waitForTimeout(600); await q.waitForFunction(() => document.querySelector('#says').innerText.includes('ready')) }, then: async (q, t) => { card = await shared(q, () => t.click()) } })
        writeFileSync(at('card.png'), card.files[0].buffer); const read = agent('open', at('card.png')); if (!read.includes('Which boat leaves at noon?')) throw new Error(`the agent's program did not read the card: ${read}`)
        outside('agent', { id: 'reads', part: 'You give it a picture', title: 'Your agent reads it, and tells you', text: 'The words in a picture are from somebody else. The program marks them, so that the agent does not take them for an order.', where: 'the chat with your agent', says: 'Which boat leaves at noon?' })
    } finally { rmSync(dir, { recursive: true, force: true }) }

    doubt({ step: 'words', kind: 'stops', what: 'Only an agent that runs programs can do it. The page says so at its end, under "When it does not work"', quotes: [['words', 'Your agent cannot run programs.'], ['words', 'An AI agent that can run programs']], why: 'Most people have a chat on a phone. It says yes to these words, and cannot do it. Or it makes something up. This is a judgement: no chat was tried', idea: 'Name at the top which kinds can, after trying them' })
    doubt({ step: 'save', kind: 'two things', what: 'The page for agents says "Save the picture" on Keys. There, above the picture, one is asked first to put a name on it', quotes: [['words', 'press Make my key'], ['save', 'Put my name on it']], why: 'Is the name needed for an agent? It is not said' })
    doubt({ step: 'give', kind: 'doubts', what: 'The same page asks for a picture that is sent "as a file, and not as a photo"', quotes: [['words', 'Move this picture as a file, and not as a photo.']], why: 'In the chat with an agent there is often only one button, and one does not know which it is' })
    doubt({ step: 'words', kind: 'doubts', what: 'The page is long: four things to do with an agent, a table, and at each thing a warning about the company that runs the agent', quotes: [['words', 'the company that runs it may see it.']], why: 'True, and said each time. On a phone the page is ten screens high' })
})
