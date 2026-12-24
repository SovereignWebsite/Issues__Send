# We say "encrypted", and not "locked"

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-111](../../../send-111/README.md) / [send-386: Say "encrypted" and "secure", not "locked"](../../README.md)<br>
> **[Comment on issue #386](https://github.com/SovereignWebsite/Issues__Send/issues/386)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-386/)<br>
> Pages: **work/cl-2/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 24 December 2026, for issue 386.

![The page for one person on a phone, before and after: "You lock it with their public key" is now "You encrypt it with their public key", and "The picture with their open lock" is now "The picture with their public key"](for-one-person-before-after.webp)

![The list of use cases on a phone, before and after](use-cases-before-after.webp)

## How it is made

**A small program with the rules, `words.py`, changes the words, and then watches them.** So it does not matter which branch goes first: it can run again after each join. It looks at what people read: pages, messages, errors, the pictures that carry a secret, titles, descriptions, and the texts for agents. It does not touch names in the code, or dated pages.

```sh
cp words.py tools/words.py
python3 tools/words.py --fix              # the large part: about 490 places
git apply --3way after-fix.patch          # what needs a person: tests, titles, and a few sentences
node tools/agents.mjs                     # the three pictures of the test agents, with the new words
node tools/groups/pages.mjs; node tools/use-cases/pages.mjs; python3 tools/build.py
python3 tools/check.py
```

I ran exactly this on `send-43` (75cd970, the same as `dev` and v0.1.43), and on `send-385-start` (5ec6af2) of cl-1.send.dev. Both times without a conflict, and the gate is green. On the second one it also changed the words that were left on the home page and `/send/`. I did not hand those two pages in: they are with #385.

**After that the gate fails when an old word comes back,** and names the place.

## What changes

| Before | Now |
|---|---|
| your open lock | your public key. The drawing stays an open lock, and the text for people who cannot see it says so |
| a help, not a lock | a help, not a guarantee |
| Lock it and make the picture | Make the picture, as in #385 |
| Fetch and unlock | Fetch and open |
| the code that locks and unlocks | the code that encrypts and decrypts |
| There is no unlocked copy | There is no unencrypted copy |

**The words that people search,** in titles and descriptions. The titles that stand on the pages stay as they are:

| Page | In the search result |
|---|---|
| Send a password | "Send a password securely, to a client or anybody else" |
| Ask somebody for one | "Ask a client for a password or an API key, securely" |
| For one person | "Encrypt a message with somebody's public key" |
| Open | "Open an encrypted file, link or picture" |
| Share a secret | "Share a secret or a password, encrypted" |
| How it works | "How it works: your file is encrypted in your browser" |

**One new question** on "Ask somebody for a password", from the comparison (#338): "Do I need their password at all? Often not. Can they add you as a user instead?"

## The tests that changed with it

`test_access`, `agents`, `badges`, `cases`, `contacts`, `demo`, `drawn`, `google`, `home`, `lock`, `openlock`, `pictures`, `policy`, `problems`, `secret` and `tools`: only the words that they expect. No test was taken out or made weaker.

## Checked

- **Every test file that the words touch,** on `send-43` with this patch: all pass. Several failed first with "took too long", when my machine had no memory left, and passed when they ran alone
- **The program against itself:** my first version did not see the texts in the JSON files, and still said that all was fine. I found that by reading the pages. Now it also reads the 84 pages as they are built, whatever file a text comes from
- **By eye:** every one of the about 490 changes, as a list of before and after

**Not run to the end:** the part `chat` of `test_drawn.mjs`, which makes each drawing smaller again and again. Only the descriptions of the drawings changed, and not the drawings.

## Not done

- **`agent.py lock` and `agent.mjs lock` keep their name.** People and programs use that command. A second name, `encrypt`, could stand beside it later
- **Dated pages** keep their words: articles, versions, debriefs, the list of repaired weaknesses, storyboards
- **api.send.sgit.ai and the other repositories** were not looked at
- The picture that a chat shows for a link to our site has the old words inside. `node tools/preview.mjs` draws it again, best together with the new home page (#385)

**One thing I saw on the way:** when a join left conflict marks in `send.js`, the gate still passed. It does not look whether our scripts can be read at all. One `node --check` for each file would find it.
