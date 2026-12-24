# Step 2: the picture of the public key, and no link to receive

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-164](../../../send-164/README.md) / [send-299: Only pictures: stop sending secrets in a link after the #](../../README.md)<br>
> **[Comment on issue #299](https://github.com/SovereignWebsite/Issues__Send/issues/299)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-299/)<br>
> Pages: [work/cl-2/README.md](../cl-2/README.md) · **work/cl-2-step-2/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 24 December 2026, for issue 299.

> "we are moving away from using # to transmit data and we should be only using images (which can be copied or dragged and dropped into a page or area)"

_Dinis, in cl-2.send.conductor's session, 23 Dec 2026, 13:29:17 UTC, event e10551e0._

![Three pages on a phone. Keys and "Ask somebody for a password" both show a picture of an open lock, with buttons to copy and save it. "Send a secret that only one person can open" has a place to drop that picture](three-pages.webp)

## What changes for people

| Page | Before | Now |
|---|---|---|
| `/keys/` | "Your link to receive", a QR code of it, and the picture behind a button | The picture of the open lock, at once, with "Copy the picture" and "Save the picture". The key as text is below it, for an AI agent or somebody who cannot see a picture |
| Ask for a secret | One message with the link in it | The picture, and a message that says what to do with it |
| `/send/`, and for one person | "Paste their key or their link", and the picture behind a button | A place for the picture comes first: drop it, paste it anywhere on the page, or choose it. Below it the key as text |
| `/test-agents/` | A link with the key of the agent in it | A button. The key goes to the next page as a note inside the browser, which is read once and is then gone |
| Steps for AI agents, guides, `/contacts/`, `/learn/` | They speak of the link | They speak of the picture, and of the text |

**The message is now:**

> Please send me the password, so that only I can open it.<br>
> Save this picture: it is my open lock. Then choose it on this page:<br>
> https://send.sgit.ai/use-cases/for-one-person/

**A link from before still opens,** on `/send/` and on the page for one person. Nobody can make a new one.

## What is in the patch

`step-2.patch` is for the branch `send-363-run` (249b76c1, v0.1.40): the source, the tests and the tools, without the built pages. After it: `node tools/use-cases/pages.mjs`, then `python3 tools/build.py`.

- `website/assets/for.js` is new: "send something to this key", from one page to another
- `tests/test_openlock.mjs` is new, with four tests: no page that gives a public key holds an address with it. The picture is chosen, dropped and pasted, and each time only its owner opens the secret. The note is read once. Old links still open
- `tools/hashes.json`: `#to.` is now "nobody can make a new one" and goes in step 6, and the use on `/test-agents/` is gone. `python3 tools/hashes.py --check` finds every # known

## Checked

- **In the final version:** the use cases (19 tests), the four new ones, what `/send/` does with a picture and the pages of `/secret/` that go with it (55), who can open it (22), the policy (28), the storyboards, and the gate
- **Before the last change, which only made the box of the message two lines taller:** contacts, badges, test agents, pictures, tools, Google Drive, access keys, modes, problems, `/open/`, home, and "remove everything"
- **On a clean copy** of 249b76c1: the patch fits, and the same pages come out
- **By eye:** `/keys/`, "Ask for a secret" and "For one person", at 390 and 1,280 px, light and dark. The accessibility check found nothing
- Some tests failed first with "took too long", when my machine had no memory left. Each of them passed when it ran alone

**Not run on this version:** all of `test_drawn.mjs` (the drawings have not changed), the tests of the home designs, the demo, Try for free, the numbers and the bounty page.

## Not done

- **One thing to decide, small:** the card itself says "Choose this picture at send.sgit.ai/contacts/". That is right for somebody who wants to keep the person. The message sends people to the page for one person, which is shorter. Both take the picture
- **Not tried on a real phone in a real chat.** A chat makes a picture smaller, and the tests do the same, but no chat app has carried this one for me
- **An e-mail or a chat that takes only text:** the key as text still works there, and it is long
- The QR code of the link is gone, and nothing takes its place. To give a key from one phone to another, the picture has to be sent
