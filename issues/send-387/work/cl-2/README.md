# /open/ and /keys/ in the look of the site: account B's idea

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-111](../../../send-111/README.md) / [send-387: The design goes through the whole site, not only the home page](../../README.md)<br>
> **[Comment on issue #387](https://github.com/SovereignWebsite/Issues__Send/issues/387)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-387/)<br>
> Pages: [work/cg-1/README.md](../cg-1/README.md) · **work/cl-2/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 24 December 2026, for issue 387. **It is built on the real pages, so it can be tried.**

![Four screens of a phone. Open: one large box, "You got a picture? Choose a picture". Then the picture stands there with the secret below it. Keys: "Get secrets that only you can open", and then the picture of your public key](phone.webp)

[The same in the dark](phone-dark.webp)

## /open/

![/open/ on a computer: on the left two pictures and "It may look like one of these", on the right the box. Then the picture that was given stands in the box, and the secret below it](open-computer.webp)

- **One box, as on the first screen of #385.** "Drop the picture here", one large button, and one line for a link or a text
- **It shows what you are looking for.** "It may look like one of these": most people have never seen such a picture
- **The drawing you got stands there, large,** while it is read and after it is open. The secret comes below it, on the first screen of a phone too
- **What is not needed at that moment is folded away:** who sent it, where a code may lead, and the long table of everything that the page can open

## /keys/

![/keys/ on a computer: on the left "Get secrets that only you can open" and a picture like the one you get. On the right the button "Make my key", and then the picture of your public key](keys-computer.webp)

- **The title says what it is good for,** and not what it is: "Get secrets that only you can open", in place of "Keys"
- **Your picture is the page.** Below it, on white, come the keyring, the badges and "This device"

## Try it

`look.patch` goes on `send-43` (75cd970) **after the patch of #386.** Then `python3 tools/build.py`. It changes two pages, `open.js` (it shows the picture that was given) and `use-cases.css`. Nothing leaves the browser that did not leave it before, and the policy of both pages stays the same.

## Checked

- The tests of `/open/`, keys, contacts, the demo, badges, problems, "who can open it", "remove everything", the app and the policy: 150 or so, all pass. The gate is green
- Both pages at 390 and 1,280 px, light and dark, empty and in use: no sideways scroll, and the accessibility check finds nothing. **Not yet at 320 px and with double text:** that comes after the choice
- The two patches together, on `send-43`, give the pages that I tested

## For Dinis to choose

1. This look, or the one of ChatGPT or of account A
2. The title of /keys/: "Get secrets that only you can open", or simply "Your public key"

## Not done

- A picture with a passphrase goes on to `/secret/`, as before. There the drawing is not shown yet. If this look is chosen, the same large drawing belongs there
- `/contacts/`, `/vaults/`, `/tools/` and `/settings/` come after the choice
- Not tried on a real phone
