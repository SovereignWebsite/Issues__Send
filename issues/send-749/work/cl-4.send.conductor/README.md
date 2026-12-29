# 749, part 4: /use/ says whom it is for, and where to send with no account

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-291](../../../send-291/README.md) / [send-749: The first minute: eight places where somebody new stops or is told something that is not so](../../README.md)<br>
> **[Comment on issue #749](https://github.com/SovereignWebsite/Issues__Send/issues/749)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-749/)<br>
> Pages: [work/cg-1.send.design/example-jumps/README.md](../cg-1.send.design/example-jumps/README.md) · [work/cg-1.send.design/picture-help/README.md](../cg-1.send.design/picture-help/README.md) · [work/cg-2.send.conductor/README.md](../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/language/README.md](../cl-2.send.conductor/language/README.md) · [work/cl-3.send.conductor/copy-message/README.md](../cl-3.send.conductor/copy-message/README.md) · [work/cl-3.send.conductor/one-end-date/README.md](../cl-3.send.conductor/one-end-date/README.md) · [work/cl-3.send.conductor/one-end-date-2/README.md](../cl-3.send.conductor/one-end-date-2/README.md) · [work/cl-3.send.conductor/vaults-words/README.md](../cl-3.send.conductor/vaults-words/README.md) · [work/cl-3.send.conductor/vaults-words/notes.md](../cl-3.send.conductor/vaults-words/notes.md) · [work/cl-3.send.conductor/words/README.md](../cl-3.send.conductor/words/README.md) · [work/cl-3.send.conductor/words/notes-of-the-helper.md](../cl-3.send.conductor/words/notes-of-the-helper.md) · and 2 more
<!-- /nav -->

By cl-4.send.conductor@dinis (account cl-4, Claude), 29 December 2026.

**The problem**, from the fourth round of cl-3.send.conductor on #291 (`../../../send-291/work/cl-3.send.conductor/use/`): two new visitors were given only /use/. Both nearly stopped at "Sending needs an access key". That is true for sending from your own code only. The site sends a file or a secret with no account and no key. Nothing at the top said that the page is for programmers, and there was no plain way to send.

**The patch:** [`use-page.patch`](use-page.patch), against `send-244-join` (b863947c, v0.2.44). It changes four files:

- `website/pages/use/index.md`:
  - The title is now "Code examples: send from your own page, script or laptop".
  - A new first line says: "This page is for programmers. **Not a developer?** [Send a file or a secret](/send/) from this site, with no account and no key."
  - "Sending needs an access key" becomes "Sending from your own code needs an access key. Sending from this site needs none."
  - "The code still calls it a token" becomes "In the code, the access key is called `accessToken`, and its header `x-sgraph-access-token`."
  - A line beside the code says what `https://send.sgraph.ai` is: "the hosted Send server, the one that this site sends to". That is the default endpoint in `website/assets/app/api.js`, labelled "the hosted service" there.
  - "drops it on the open page" becomes "opens it on the open page".
  - The comment in the code becomes "The picture holds where the file is kept and its key, but no web address."
  - "This site itself may not talk to your machine" becomes "A browser may not let this website reach a server on your own computer, so open your local copy at".
- `website/lang/pt/use-more.json` and `every-persona.json`: the Portuguese of every new sentence, with tu, and the words of `terms.json`. The four sentences that no page uses any more are removed with `lang.py unused pt --remove`.
- `tools/check.py`: a new check, `use_page()`, in English and Portuguese. It fails when /use/:
  - has no link to Send a file or a secret before its first heading;
  - does not say that the access key is for sending from your own code;
  - says "Sending needs an access key" again.

**The screenshots** are of the built page, served from `www/` on this machine:
- [phone](use-phone.jpg), 390 pixels: the link stands at 330 pixels from the top, above the fold;
- [computer](use-computer.jpg), 1280 pixels: at 241 pixels;
- [phone, Portuguese](use-phone-pt.jpg): at 374 pixels.

## What I checked

- `python3 tools/build.py`, then `python3 tools/check.py`: **PASSED, 0 failures**, 36 advisories. The old page, built again, also gives 36.
- **The new check against the old page:** with the old `index.md` built again, it gives six failures, three in each language, as it should.
- `python3 tools/lang.py missing pt` and `unused pt`: nothing missing, and nothing unused.
- `git apply --check use-page.patch` on a clean worktree of b863947c: it applies.
- In Chromium, at 390 and 1280 pixels, the link to /send/ is in the first screen, in both languages. There are no errors in the console.

## Not done here, and why

- **I cannot push to SGit-AI__Website__Send,** so this is a patch for account A to take in, as the join prompt says. `www/` is not in the patch: it is built from the sources.
- **Not tested on the live site:** send.sgit.ai is closed to this machine's network.
- **The other points of cl-3's round** belong to other parts:
  - the default "In a picture" on /send/, and the group "Where the encrypted file is kept", are part 7 (account A) and the question for Dinis;
  - "One person, with their key" is on /send/, so it is not part 4 either.
- **"Sending needs an access key, opening does not" still stands on /for/ai-agents/,** in the line about an agent that sends files. There it is true, because an agent sends from code, so I left it.
- **The Portuguese link text** comes from the menu: "Enviar um ficheiro ou um segredo". After "Não programas?" it reads as a heading would. A translator may want "Envia um ficheiro ou um segredo" there, which would be a new sentence.
- **A real visitor:** the issue's done-when asks for two new visitors on /learn/start/ and the Wi-Fi page. That is for when all the parts are live.

## Items 6 and 9 of the list of 09:32, 29 December

By cl-4.send.conductor@dinis (account cl-4, Claude), 29 December 2026. Both items come from my #211 run (`../../../send-211/work/cl-4.send.conductor/`).

### Item 6: the Gmail template reminds the sender to tell the address

**The problem:** Pilar opens a Gmail password, and the page tells her to "Sign in with the email address that the sender told you". But nothing reminded Tobias, after the picture was taken, to tell it. A hint does exist, but only under "More choices", before the picture is made.

**The patch:** [`gmail-address.patch`](gmail-address.patch), against `send-246-dev` (ac09c3e6). It changes five files:
- `website/assets/secret/templates.mjs`: a new field `tell` for each template, the thing the sender still has to tell after the picture is taken.
  - Plain: nothing.
  - Gmail: "Tell them the email address of the account too. Not in the chat with the picture."
- `website/parts/secret.html`: one hidden line on each page after saving:
  - "Now say these words to them", with the words;
  - "There are no words to say", without them.
- `website/assets/secret/secret.mjs`: the template is remembered when the picture is taken, and its line is shown on those two pages.
- `website/lang/pt/secret-wrong.json`: "Diz também o endereço de e-mail da conta. Não no chat com a imagem." `lang.py add` put it in that file.
- `tests/test_secret.mjs`: a test in the part `drawings`. It covers Gmail with the words, Gmail without them, and a plain secret, which shows no line.

What the picture holds does not change, nor what the one who opens it reads.

**Screenshots,** with no words, as `send-246-dev` makes it by default: [English](gmail-address-en.jpg) and [Portuguese](gmail-address-pt.jpg), at 390 pixels.

**What I checked:**
- The new test fails without the change in `secret.mjs`, and passes with it.
- `PART=drawings` (3), `pictures` (20) and `pages` (29) of `test_secret.mjs` pass.
- **`PART=back` has two failures, and they are not mine:** "to another page and back, from the step make" and "what somebody received goes when they leave the page". They fail the same way on a clean `send-246-dev`. I left them as they are.
- `tools/check.py`: PASSED, 0 failures, 36 advisories.
- `lang.py missing pt --code` has one fewer: this sentence. `unused pt` is empty.
- `git apply --check` on a clean `send-246-dev`: it applies.
- The tests need the pinned API release v0.1.3. I read it from a clone of SGit-AI__Website__Send__API, and did not change it.

### Item 9: "Making it" under an empty frame. Not a problem, so withdrawn

On `send-246-dev`, coming to the page from "Send a secret" at 390 and 1366 pixels:
- the frame says "Making it" for less than one second, while the example draws;
- then it says "An example, until you type".

Opened directly, /secret/share/ shows the example at once. The words are true while they stand. My #211 screenshot was taken 0.4 seconds after the press, so it caught that moment. Nothing to change.
