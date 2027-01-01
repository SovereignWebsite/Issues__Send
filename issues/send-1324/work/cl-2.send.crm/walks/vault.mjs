/* A vault: make it, put files in, share it, and open it. */
import { walk, plan, photo, saved } from './walk.mjs'
await walk({
    id: 'vault', title: 'A vault: make it, share it, open it', needs: 'An access key, to make one. Nothing, to open one that somebody shared with you',
    limits: ['Without an access key one cannot make a vault', 'Whoever has the read key reads everything in it, also older versions', 'Send has no button yet that deletes a vault'],
    also: ['The server is one in the memory of this program, and the vault and its keys are made up'],
}, async ({ person, step, outside, doubt, browser, api, BASE }) => {
    const you = await person('you'), friend = await person('friend'), trip = await plan(browser), p = you.page; let link
    outside(you, { id: 'key', title: 'Get an access key', text: 'send.sgit.ai/use/pricing says how. Somebody gives it to you: no page makes one.', where: 'before you begin' })
    await p.goto(BASE + '/vaults/');
    await step(you, { id: 'none', title: 'Open send.sgit.ai/vaults, and press "Put it in Settings"', text: 'The page says if an access key is missing.', see: ['Making a vault needs an access key, and none is set in this browser.'], press: ['link', 'Put it in Settings'], then: (q, t) => t.click() })
    await p.waitForTimeout(1000); await p.fill('#token', api.token)
    await step(you, { id: 'settings', title: 'Put in your access key, and press "Save and check"', text: 'It stays in this browser.', see: ['Your access key'], press: ['button', 'Save and check'] })
    await p.getByText('this access key works').waitFor().catch(() => {}); await p.goto(BASE + '/vaults/')
    await step(you, { id: 'create', title: 'Give it a name, and press "Create"', text: 'A vault is a folder of files, encrypted, that you can open again and add to.', see: ['Create a vault'], before: q => q.fill('#new-name', 'Trip to Lisbon'), press: ['button', 'Create'] })
    await p.locator('#add').waitFor().catch(() => {}); await p.waitForTimeout(1500)
    await step(you, { id: 'add', title: 'Choose files, and press "Encrypt, commit and publish"', text: 'They are encrypted in your browser, and then go to the server.', see: ['Trip to Lisbon', 'read and write'], before: async q => q.setInputFiles('#add-files', [trip, await photo(browser)]), press: ['button', 'Encrypt, commit and publish'] })
    await step(you, { id: 'copy', title: 'Press "Copy link", and send it', text: 'Under "Share, read only". Whoever has it reads everything in the vault, and changes nothing.', see: ['Committed 2 new and 0 updated file(s).', 'Share, read only'], press: ['button', 'Copy link'], then: async (q, t) => { await t.click(); await q.waitForTimeout(400); link = await q.evaluate(() => navigator.clipboard.readText()); if (!link.startsWith('https://send.sgit.ai/open/#')) throw new Error('what was copied is not a link of Send') } })
    await friend.page.goto(link)
    await step(friend, { id: 'link', title: 'They press the link, and then "Open it"', text: 'They need no account and no access key.', see: ['Somebody sent you files'], press: ['button', 'Open it'] })
    await step(friend, { id: 'open', title: 'They press "Decrypt and save"', text: 'Each file on its own.', see: ['They are open: 2 files.', 'trip-to-lisbon.pdf'], press: ['button', 'Decrypt and save'], then: async (q, t) => { const got = await saved(q, () => t.click()); if (![trip.buffer.length, (await photo(browser)).buffer.length].includes(got.buffer.length)) throw new Error('the file that came out is not the one that went in') } })

    doubt({ step: 'none', kind: 'stops', what: 'One needs an access key, and nobody can get one on the page alone', quotes: [['none', 'Making a vault needs an access key, and none is set in this browser.']], why: 'For a new person the walk ends here. The home page says "No account needed."' })
    doubt({ step: 'none', kind: 'two things', what: 'The page speaks of three kinds of key, and in words of programmers: vault key, read key, access key, "commit", "versioned like git", "transfer"', quotes: [['none', 'versioned like git'], ['add', 'Encrypt, commit and publish']], why: 'It reads like a page for somebody else', idea: '"Add files" for the button, and "link to read" for the read key' })
    doubt({ step: 'copy', kind: 'doubts', what: 'The read key stands on the page in full, in a link and in a command, with a QR code between them', quotes: [['copy', 'sgit clone sgit_public_read_']], why: 'It looks like a fault, and it is a secret that anybody beside the phone can photograph', idea: 'Only the two buttons, and the key behind "Show it"' })
    doubt({ step: 'copy', kind: 'doubts', what: 'There is no button to share, only to copy a link', quotes: [['copy', 'Copy link']], why: 'Each other page of Send has "Share" on a phone' })
    doubt({ step: 'open', kind: 'two things', what: '"Decrypt and save" here, and "Save the file" for each other file', quotes: [['open', 'Decrypt and save']], why: 'The same press, with another name' })
    doubt({ step: 'none', kind: 'stops', what: 'Nothing deletes a vault', quotes: [], why: 'The page "What Send keeps" says it: "Send has no button yet that deletes it." Who put something wrong in a vault cannot take it out of the older versions either' })
})
