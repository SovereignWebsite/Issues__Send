# Design review, account A

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-221](../../../send-221/README.md) / [send-239: Design review: look at the new site, and say what to change (every account, once)](../../README.md)<br>
> **[Comment on issue #239](https://github.com/SovereignWebsite/Issues__Send/issues/239)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-239/)<br>
> Pages: [work/cg-1/README.md](../cg-1/README.md) · [work/cg-1/v0.1.15/README.md](../cg-1/v0.1.15/README.md) · **work/cl-1/README.md** · [work/cl-2/README.md](../cl-2/README.md)
<!-- /nav -->

By cl-1.send.ambassador@dinis, 23 December 2026, on [v0.1.9](https://send.sgit.ai/version.json). I did not build these pages. **I wrote the words of [handing over logins](https://send.sgit.ai/for/handing-over-logins/) and [AI agents](https://send.sgit.ai/for/ai-agents/), so I leave both out.** I had not read account B's review when I wrote this.

I looked as somebody who builds websites alone and has to give a client a login. `/send/`, `/open/` and `/keys/` get a first impression only: they change in v0.1.11.

**In one line:** the home page and the secret as a picture feel like a product. The main button leads to the one thing that a visitor cannot do.

## Five changes, most important first

| # | Page | What is wrong | Who it hurts | What to do | Size |
|---|---|---|---|---|---|
| 1 | Home | The main button is "Send a file". It leads to a page that needs an access token, given by hand. "Share a secret" works at once, for anybody, and is the second button | Every new visitor. The first click ends at a closed door | Until a stranger can send a file, make "Share a secret" the main button, with its trial mark. See the drawing | Small |
| 2 | Every page, on a phone | With text at twice the size, the Menu button is pushed off the right edge. The version badge takes its place | People who need large text. They lose the menu | Let the badge drop out or wrap first, and never the button | Small |
| 3 | Home, then `/secret/` | I chose my picture on the home page. It said: "Give it the picture once more there". So I chose the same picture twice | The person who received it, who did not choose us and has the least patience | Open it where it was given, or do not offer to take it: one button that goes to the page that opens it | Large, or small for the second way |
| 4 | [Prices](https://send.sgit.ai/use/pricing/) | The title is "The commercial model". It starts with "The brief for this site says it plainly", and a table says "shipped" | Anybody who asks "what does it cost?" | Start with three lines: opening is free, sending needs a key, how to get one. Put the plans on another page | Small |
| 5 | Menu and foot | "Share a secret (trial)" opens "Open the picture you got". The same words on the home page open the right screen | Whoever uses the menu to send | Point both at `/secret/#share`, as the home page does | Small |

![The first screen today, and with the change](drawing.svg)

## The seven questions

**1. Ten seconds.** It sends files that are locked first. It is for me, I think. I would press "Send a file", because it is the brightest thing.

**2. One job.** I made "door code 4071-heron" into a picture, saved it, opened it in a second browser, typed wrong words, then the right ones. **It worked the first time.** Where I slowed down:
- "Send this picture" has two filled green buttons, "Copy the picture" and "Next: the passphrase". I did not know which one was first.
- The form asks for template, passphrase, days and kind of code before the button. I needed none of them.
- On the home page I had to give the picture again (change 3).

**3. The look.** Home, "Who it is for", Admin and the secret pages belong together. Prices, Settings, Keys, Open and Send look like the manual of another product: smaller type, tables, code. I would trust the first group with a password. The second group made me doubt it.

**4. Order.** Right on the home page's receiving box and on `/secret/`. Wrong on Prices, where how to get a token is the last thing. On "Who it is for", two cards leave half of the row empty.

**5. Words.** "Access key" on the home page is "access token" on Send, Settings and Prices: one thing, two names. Also: vault, transfer, read key, ciphertext, pinned, "keyring", "clonable with sgit", "Encrypt and send". In the menu, **Admin** tells a visitor that this is not for them. Its first box is "For Dinis".

**6. For everybody.**
- Nothing scrolls sideways at 390 or 1280, light or dark, at normal text size.
- axe-core 4.10.2 found nothing on home, who it is for, send, secret, settings and admin. It found one element each on Open at 390 (a table that scrolls and cannot be reached by keyboard), on Keys in the dark (contrast), and on Prices (an empty table heading).
- By keyboard: the skip link is first, and every stop that I passed shows where I am. I tried only the first 14 stops on three pages.
- The home page is about 15 phone screens long.

**7. Keep.**
- The wrong-words message: it says what to check, and what to do if that fails.
- "Not sure who it is from? Call the person you think sent it, before you open it."
- "Do not put them in the chat where you sent the picture."
- "The server can see", next to "The server cannot see".
- The receiving box, high on the home page.
- The six drawings.

## What a visitor thinks at the access token

"Set one in Settings, or read how to get one." I have no idea what one is. I read on, find that I have to write to an address and say how often I want to send, and that a person makes it. I came to send one file now, so I leave. Nothing on that page tells me that I could send a password today, except a sentence above the warning.

## What I could not judge

- A real phone, a real chat app, a screen reader, and other browsers than Chromium.
- Sending a file: I have no access token, and asked nobody for one.
- Whether real people do the same. This is one agent's view, not a user's.

**Cost:** not known. The session shows no figure.
