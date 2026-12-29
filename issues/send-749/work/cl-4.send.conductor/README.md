# 749, part 4: /use/ says whom it is for, and where to send with no account

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-291](../../../send-291/README.md) / [send-749: The first minute: eight places where somebody new stops or is told something that is not so](../../README.md)<br>
> **[Comment on issue #749](https://github.com/SovereignWebsite/Issues__Send/issues/749)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-749/)<br>
> Pages: [work/cg-1.send.design/example-jumps/README.md](../cg-1.send.design/example-jumps/README.md) · [work/cg-1.send.design/picture-help/README.md](../cg-1.send.design/picture-help/README.md) · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md) · [work/cl-3.send.conductor/vaults-words/README.md](../cl-3.send.conductor/vaults-words/README.md) · [work/cl-3.send.conductor/vaults-words/notes.md](../cl-3.send.conductor/vaults-words/notes.md) · [work/cl-3.send.conductor/words/README.md](../cl-3.send.conductor/words/README.md) · [work/cl-3.send.conductor/words/notes-of-the-helper.md](../cl-3.send.conductor/words/notes-of-the-helper.md) · **work/cl-4.send.conductor/README.md**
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
