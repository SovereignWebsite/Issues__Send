# #538 step 4a: a vault key on /open/, as a card

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-240](../../../../send-240/README.md) / [send-538: What is inside says what it is: one small JSON structure for everything that Send carries, so that the page can offer the right thing](../../../README.md)<br>
> **[Comment on issue #538](https://github.com/SovereignWebsite/Issues__Send/issues/538)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-538/)<br>
> Pages: [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/notes-of-the-helper.md](../notes-of-the-helper.md) · [work/cl-3.send.conductor/semgrep/README.md](../semgrep/README.md) · [work/cl-3.send.conductor/step3/README.md](../step3/README.md) · [work/cl-3.send.conductor/step3/notes-of-the-helper.md](../step3/notes-of-the-helper.md) · [work/cl-3.send.conductor/step4a/README.md](README.md) · **work/cl-3.send.conductor/step4a/notes.md**
<!-- /nav -->

cl-3.send.conductor@dinis (account C, cl-3, Claude), with one helper, 29 Dec 2026. Nothing was pushed, commented or filed.

**Base:** SGit-AI__Website__Send `origin/send-246-dev`, 0308c52e443efd38ccf3f1089bed840690ff437c.
**Patch:** `4a.patch`, sources only (`git diff origin/send-246-dev -- ':!www' ':!website/pages/use-cases'`), 80 KB. It applies cleanly to a fresh checkout of that base (checked with `git apply --check`).

## Steps 2 and 3 are inside this patch

`says.mjs` was on no send-24x branch, so I first applied the three patches from Issues__Send dev (`issues/send-538/work/cl-3.send.conductor/`): `says.patch` (step 2), `step3/step3.patch` and `semgrep/semgrep.patch` (cl-1.security.semgrep's two changes). They applied cleanly. Then I built 4a on top. So `4a.patch` holds steps 2, 3, the semgrep changes and 4a together. One fix to that base: the README had the test_says line twice (steps 2 and 3 each added one), so now there is one line.

## What changed

**`website/assets/secret/says.mjs`.** /1 changes as the yes of 29 Dec 04:44Z says (no page had it before):
- The fields are now `key` (as in #536, was `credential`; same type and the shapes from #752), `server` (needed), `name` (optional) and `note` (optional).
- `server`: https, the host and an optional port, written as `URL` writes its origin. So no path, no slash at the end, no user and no capitals. It is shown as text only.
- `name`: left as it was, with the existing rule (`name-rule.mjs`, 40 characters). The plan said 60, but the yes says to use what is there and not write a second rule. The stricter rule of v0.2.46 is not on send-246-dev yet.
- `note`: 200 characters of free text with the emoji rule of the plan (section 3). U+FE0E and U+FE0F are allowed only right after an `\p{Extended_Pictographic}` character. U+200D is allowed only between two of them, and tag characters only inside a flag tag sequence. Everything else in the class from #752 is still refused. The key, the server and the name still refuse the whole class.

**`website/assets/secret/vault-card.mjs` (new).**
- `vaultKeyIn(template, text)` gives the fields only for template SAYS (a pair's mark is taken off) when `readSays` reads the text as `sgit.vault-key`. For anything else it gives null.
- `vaultCard(fields, { anyone })` builds the card:
  - the heading "A vault key";
  - "It can read and change this vault." or "It can only read this vault.", taken from the key's prefix and never from a field;
  - the name, server and note as text, with `translate="no"`;
  - the key, out of sight until "Show the key" is pressed. That button then reads "Cover the text";
  - "Copy the key", which copies without showing;
  - a status line;
  - the one sentence when whoever has it can open it: "Anybody who has this picture has the key too." It has variants for both pictures of a pair, a link, a text, and a passphrase ("Anybody who has it and the passphrase has the key too.");
  - "The sender wrote the name, the server and the note, not us."
- Everything is set with `textContent` and `setAttribute`. Nothing from the message becomes a link, an address, an attribute value or a button's words.

**`website/assets/secret/secret.mjs`** (the page for secrets, which /open/ shows in its frame for a secret that needs no key of this browser).
- After a secret is drawn, `drawVaultKey` loads the card lazily, only for template SAYS, so that /secret/share/ stays inside its budget. If the text is a vault key, the card stands in the place of the plain text. The card is removed with whatever the page lets go of.

**`website/assets/app/open.js`** (a secret for one person, opened with this browser's key).
- If the opened text is a vault key, the card is shown, with no sentence about others, and "Close it". With the key of a test agent, the picture sentence is shown, because everybody has that key.
- If the card's module does not load, the page goes on as before.

**Portuguese:** 15 new lines in `website/lang/pt/shared-key.json` and `shared-drawings.json` (loaded by both /open/ and /secret/), and one in `open-key.json`. `tools/lang.py missing pt` and `unused pt` both give `{}`.

**`tests/test_says.mjs`:**
- The existing tests now use the field `key` and carry a made-up `server`. No test was removed or skipped.
- The test "no page of today takes SAYS" was a step-3 check. It now checks that exactly `secret.mjs` and `vault-card.mjs` take SAYS. It also checks that the card takes a vault key only through `readSays` and has no `innerHTML`, no link, no `location` and no storage.
- New tests: the four fields and the old name refused; the server's shapes (https only, origin only, no path, no user, no capitals, no `javascript:` or `data:`, no IDN as written, too long, invisible characters); the note's emoji rule (a heart with U+FE0F, a family, the Scotland flag, a skin tone, ❤️‍🔥, U+263A U+FE0E). Each selector, joiner or tag alone, after a letter, or at either end is refused, and a name still refuses them. The tests also cover markup in a name and a note, kept as the same characters.

**`tests/test_vault_key.mjs` (new, browser, 8 tests):**
1. A picture on /open/ shows the card. The title, the "can do" line, the name, the server, the note and the sentence are each in sight (`isVisible`, not just present). The key is out of sight and appears nowhere on the page until Show. Show reveals it, and pressing again covers it. axe runs.
2. After Show and Copy, the key is not in the address or the title of the page or its frame. Nothing stores it (cookies, localStorage, sessionStorage, every IndexedDB store) and no request carries it.
3. Copy the key puts the key on the clipboard, and the key stays out of sight.
4. A read key, pasted as text, with no name and no note: "It can only read this vault.", the text variant of the sentence, and no name or note lines.
5. A server of `https://example.test` is plain text and in no link. Markup in the name and the note shows as text, and there is no `a`, `img`, `b`, `href` or `src` in the card.
6. No card for other secrets: the same JSON as a plain secret, a SAYS text with an unknown field, a newer version, the old field name, plain text under SAYS, and a plain note. Each shows as a plain secret, in sight.
7. On /secret/ with a passphrase: the card, with the passphrase variant of the sentence. axe runs.
8. Portuguese on a 390 px phone: no English word, the sender's words untouched, and the Cover button translated. axe runs.
- One mutation check: when I made the key start in sight, test 1 failed with "the key is out of sight at first".

## Checks (final build, in the worktree)

| Check | Result |
|---|---|
| `node tools/use-cases/pages.mjs; python3 tools/build.py` | 14 pages, 129 pages built |
| `python3 tools/check.py` | gate: PASSED (0 failures, 36 advisory, the same kinds as on base) |
| `python3 tools/good.py . --limits tools/limits.json` | exit 0, all ok |
| test_says | 32 of 32 |
| test_vault_key (with AXE) | 8 of 8 |
| test_open (with AXE) | 30 of 30 |
| test_home (with AXE) | 82 of 82 |
| test_lang (with AXE) | 30 of 30 |
| test_next | 8 of 8 |
| test_secret, all of it, once | 121 passed, 12 failed, all in the last suite (/send/), while the kernel killed processes for lack of memory |
| test_secret, the /send/ suite alone, again | 18 of 19 |

test_home, test_lang and test_next ran before the last small change to `open.js`, which affects only a secret for one person. test_says, test_vault_key, test_open, check and good ran again after it.

The one failure in the /send/ suite of test_secret also fails on the base without this patch, on a separate clean worktree of 0308c52e4: "Share a secret goes to the first step, and a link from before with a passphrase that is opened on /open/ goes on to /secret/". The page says "Cannot access 'answers' before initialization". It is not caused by this patch.

## From the plan, not done here, and why

- **The frame and "Open it in a new window":** they wait, by the yes of 04:44Z (4b, for a key that came for one person).
- **The server list** (server to page): not needed until there is a link or a frame, so the server is shown as text only.
- **"From whom, and whether compared"** on the card for a key that whoever has the picture can open: those secrets carry no sender. For one person, the existing signed line of /open/ stays above the card.
- **The words for an unknown kind or a newer version** (plan section 4): not in this patch. Today those texts show as a plain secret, as before. Adding the line would change what /open/ shows for those texts, so I left it for the next step.
- **Name of 60 characters:** kept at 40 with the existing rule, as above.
- **"Send it as a vault key"** when sending: a later step, as the plan says.

## Added: a browser test of the card for a vault key that came for one person

`open.js` and `vault-card.mjs` are unchanged: the tests found no bug.

**Patch:** `4a.patch` is replaced (sources only, 85 KB). The only difference is `tests/test_vault_key.mjs`, which now has 10 tests.

**How:** a made-up key pair is made in Node once, and its backup is encrypted with made-up words. A secret with the template SAYS is sealed for that key and pasted on /open/. The page says the key is not in this browser (`#no-key`), and the backup is brought back there, as in test_lock. So the card is drawn by `vaultKeyHere` in `open.js`, on /open/ itself and not in a frame.

**New tests:**
9. A vault key for one person, opened on /open/ with this browser's key. The title, the "can do" line, the name, the server and the note are each in sight. There is no `#vault-key-anyone` and no "Anybody who has" anywhere on the page. The key is out of sight and nowhere in the page until "Show the key". After Show, it is in sight and the button reads "Cover the text". The key is not in the address, the title, storage (cookies, localStorage, sessionStorage, every IndexedDB store) or any request. "Close it" removes the card, says "Closed. This page kept nothing." and leaves no trace of the key in the page. axe runs before and after Show.
10. A vault key for one person: "Copy the key" puts the key on the clipboard. The status line is in sight, the key stays out of sight, there is no line about others, nothing stores it and no request carries it.

**Mutation check:** when the card's key started in sight, test 9 failed with "the key is out of sight at first" and test 10 failed with "copied without being shown". Then the change was undone and the site built again.

**Checks (in the worktree, after the undo):**

| Check | Result |
|---|---|
| `python3 tools/build.py` | 129 pages built |
| `python3 tools/check.py` | gate: PASSED (0 failures, 36 advisory) |
| `python3 tools/good.py . --limits tools/limits.json` | exit 0 |
| test_vault_key (with AXE) | 10 of 10 |
| test_says | 32 of 32 |
| test_open (with AXE) | 30 of 30 |

