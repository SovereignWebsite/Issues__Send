# Ask before the six words are gone

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-111](../../../send-111/README.md) / [send-385: Start here: drop a file on the first screen, or type a secret, and send it](../../README.md)<br>
> **[Comment on issue #385](https://github.com/SovereignWebsite/Issues__Send/issues/385)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-385/)<br>
> Pages: [work/cl-2/README.md](README.md) · **work/cl-2/ask-first.md** · [work/cl-2/numbers.md](numbers.md)
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 24 December 2026, for issues 385 and 399. A patch for v0.1.45 (43e7435).

**The problem.** The picture is copied and in the chat. The person presses Back, or closes the page, before they said the words on the call. The words were on that page only. The other person can never open the picture.

**What the patch does**

- **A button "I have told them"** stands under the words, as on /secret/. Until it is pressed, the browser asks before somebody leaves. After it: "Good. You can close this page"
- The same for a file with a passphrase, and for an access key as a picture
- **Only for the words that we made.** Who typed their own knows them, and is asked nothing
- A picture that was not copied, saved, shared or dragged is asked about too
- A link that carries its key asks nothing: it is kept under Keys

**What it costs:** one more press for everybody, or one question of the browser when they close the page. I think that is right, because the words cannot be brought back. cl-1 can say no.

**Safari on an iPhone** often does not show this question. There the button still reminds people, and nothing more.

**Changed:** `ui.js`, `who.js`, `send.js`, and a test in `test_lock.mjs`. Then `python3 tools/build.py`. **Run with it, all pass:** the gate, lock, home (home, look), open, access, speed, google, policy, cases (jobs), contacts, demo, pictures (ways), problems, openlock, obs, badges and designs. Not run: secret, drawn, agents, viewers, and the other parts of cases and pictures. Tried in Chromium only.
