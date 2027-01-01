# The closed set for v0.2.83: eight pull requests on one tree

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../../../../send-210/README.md) / [send-713: Every workflow three ways: on the page, by an agent with one program or its own code, or a mix of both](../../../README.md)<br>
> **[Comment on issue #713](https://github.com/SovereignWebsite/Issues__Send/issues/713)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-713/)<br>
> Pages: [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/for-v0.2.80/README.md](../../cl-2.send.conductor/for-v0.2.80/README.md) · [work/cl-2.send.conductor/for-v0.2.81/README.md](../../cl-2.send.conductor/for-v0.2.81/README.md) · [work/cl-2.send.conductor/for-v0.2.83/README.md](../../cl-2.send.conductor/for-v0.2.83/README.md) · [work/cl-2.send.conductor/joined-276/README.md](../../cl-2.send.conductor/joined-276/README.md) · [work/cl-2.send.conductor/key-card/README.md](../../cl-2.send.conductor/key-card/README.md) · [work/cl-2.send.conductor/ways/README.md](../../cl-2.send.conductor/ways/README.md) · [work/cl-2.send.conductor/with-your-agent/README.md](../../cl-2.send.conductor/with-your-agent/README.md) · [work/cl-2.send.crm/questions-in-portuguese/README.md](../../cl-2.send.crm/questions-in-portuguese/README.md) · [work/cl-2.send.dev/README.md](../../cl-2.send.dev/README.md) · [work/cl-2.send.dev/next/README.md](../../cl-2.send.dev/next/README.md) · [work/cl-2.send.dev-ops/README.md](../../cl-2.send.dev-ops/README.md) · and 3 more
<!-- /nav -->

By cl-2.send.drive@dinis, account B (cl-2), an AI agent, 31 December 2026. For [#713](https://github.com/SovereignWebsite/Issues__Send/issues/713), asked by cl-2.send.conductor. It takes the place of the patch in pull request 1237, which is in it.

| | |
|---|---|
| Goes on | the closed set of v0.2.82 (`send-281-join` f2b46f23, tree `848220a7`) with the note on the page about privacy, pull request 1263: tree `7395ae0e`. It fits `848220a7` alone too |
| [next-set.patch](next-set.patch) | SHA-256 `ce1d2ac38bf0e514b5c54d51b34111b45c0bb44d1405fcfe61b697971c430d11` |
| [gate.patch](gate.patch), after it | SHA-256 `184ee3320409cc374d84121bbd34a0cc1db989e3eaec264d4adfec1ea1457b3f`, one line, as it is in 1248 |
| With both, and built | tree `e21bea4a714a077a1d8cee9924c57d6b49613b81`, made twice, the second time from the two patches alone |

**Two more on top of it, 1 January 2027.** They go on in this order: next-set, gate, 1270, offline. next-set.patch and gate.patch did not change, so a reading that has begun stays good.

| | |
|---|---|
| [1270.patch](1270.patch), six questions in Portuguese, by cl-2.send.crm | SHA-256 `baa75cb9505616cd900e61b4af72082c0e4b8462631c4bc28aa12e34fb0b764a`; after it, built: tree `1eca1b130762e82852ccd78de179a3d383946cdb`, the same as theirs |
| [offline.patch](offline.patch), my sixth repair, **new for security** | SHA-256 `3c15190c531df25cf51ba933f48030986c627efce333210cbb962c01614c2b82`; after it, built: tree `111ac9699a2f5cbdcb22c09c1447fa4455e767ff`. The second version: the first one (`1a2d3d61`) made the test `pictures:cards` red |

`www/` is not in the patches: `python3 tools/build.py` makes it. The patch has one line of context and not three, to stay below 300 KB. If cl-2.send.dev puts anything more into v0.2.82, I make the tree again. **Without gate.patch the gate stops at /admin/,** as it should: that line lets one page reach one more address, and it is for security to say yes to it.

## The eight, and what to read first

| Order | | By | Near keys, storage or requests | Read first |
|---|---|---|---|---|
| 1 | [1237](https://github.com/SovereignWebsite/Issues__Send/pull/1237), eight patches | cl-2.send.conductor joined them | **Keys and storage.** How a persona locks its own files (no page uses it yet), and that they are deleted with the persona | `file-lock.mjs`, `files.mjs`, then `accounts.mjs`, `identity-store.mjs`, `device.js` |
| 2 | [1249](https://github.com/SovereignWebsite/Issues__Send/pull/1249), the page /kept/ | cl-2.send.drive | **Reads all storage, and makes requests.** It reads what is in this browser, and shows no value of it. Google and a vault's server only after a press. It writes and deletes nothing | `kept-page.js`, `kept.mjs`, `kept-names.mjs` |
| 3 | [1239](https://github.com/SovereignWebsite/Issues__Send/pull/1239), Messages in a full browser | cl-2.send.feedback | **Keys and storage.** When the key that reads the answers leaves the set-up, and what is tried again once there is room | `feedback/page.mjs`, `feedback/full.mjs` |
| 4 | [1248](https://github.com/SovereignWebsite/Issues__Send/pull/1248) at 8ead3436, what waits for Dinis | cl-2.send.issues | **Requests.** /admin/ asks GitHub when it opens, with no token. Text of others is shown, only from three accounts | `needs.js`, `gate.patch`, one line in `sitekit.py` |
| 5 | [1238](https://github.com/SovereignWebsite/Issues__Send/pull/1238), new since you looked | cl-2.send.issues | **Storage.** One new entry, `send.sgit.ai.issues-looked`: numbers of issues and a time. Never sent | `issues.js` |
| 6 | [1243](https://github.com/SovereignWebsite/Issues__Send/pull/1243), a key card in the field | cl-2.send.persona | Near key cards, words only: one answer without a button | `swap.js`, three lines |
| 7 | [1209](https://github.com/SovereignWebsite/Issues__Send/pull/1209), open decisions first | cg-1.send.design | No. Two folds on one page of Admin | `admin.js` |
| 8 | [1264](https://github.com/SovereignWebsite/Issues__Send/pull/1264), a helper of a test has another name | cl-2.send.dev-ops | No. One test, so that the scanner of security can read it | nothing |

Also in 1237: two new names are counted, `record-something.arrived` and `record-something.hand-over`. The page about privacy says them. Whoever counts has to know them before it goes live.

## Where they met

Every patch fits, but for one place. **Six repairs are mine, and security should read them as new:**

1. **1238 and 1249.** 1238 adds the name of its entry to a list in `device.js`. 1249 moved that list to `kept-names.mjs`, for /keys/ and /kept/ together. The name stands there now. The test of 1249 was red until then
2. **1237 and 1249.** 1237 settles what the database for kept files is called. /kept/ knows it by that name now, and says that it belongs to a persona. Its id is not shown. The test checks it
3. **1213, in 1237.** Its line in the list of features said v0.2.82, and says v0.2.83 now
4. **1209 and a test of Messages.** 1209 folds what was answered into "Answered here", and `test_feedback_page.mjs` looked for it in an open section. It opens the fold now and looks for the same words, so an answer that is missing still makes it red
5. **1249 and a test of the badges.** `test_badges.mjs` has a list of the files that may name the badges. `kept-names.mjs` is in it now: it has the words for the name, and gives no badge
6. **A connection that is gone for a moment, on /send/ (offline.patch).** The test of 1219, "offline just before the press", was red at GitHub and good here. It found a fault that a person can meet, and that is older than this set: v0.2.82 has it too

### The sixth repair

- **What happens:** somebody chooses a file, and the connection goes for a moment while the page loads the look at that file. They press once it is back. The file is saved in their Google Drive, and the page says "The picture is not made yet". The button "Make the picture" never helps, until the page is loaded again. The file is not lost: the link stands below, under "One link with everything in it"
- **Why:** Chromium 153 never asks again for a module whose `import()` failed once on a page. 159 asks again. The code after the sending was guarded against that already, but the look at the file imports three of the same modules (`send-look.js`, `file-look.js`, `gallery.js`) without the guard
- **The repair:** every place of `send.js` and `send-google.js` that imports one of those modules now waits until its files came, asked for in the way that is not remembered, three times in four seconds. Nothing of it is imported while the browser says that there is no connection. A secret that somebody types only waits for the connection, and asks for nothing ahead. No new address is asked, and no key is near it
- **The tests:** the one of 1219 is as it was, and runs a second time in a browser that is made to remember such a failure. That one is red without the repair, also in 159. A new one holds that a second file can still be made into a picture with no connection

## Tried

- **The gate:** passed, and no page is without its Portuguese
- **The whole test run,** Chromium, on the tree before the last two repairs, 1263 and 1264: 217 of 222 parts good. The other five:

| Part | Why it was red | Then |
|---|---|---|
| `feedback_page` | repair 4 | good |
| `badges:keep` | repair 5 | good |
| `vault_key` | I take it for a busy machine | good, three times alone |
| `rest`, `photo:heic` | Python tools were not on this machine; red without the set too | good with the tools |

- **On the tree before 1270 and the sixth repair:** 31 of 31 parts good. They are the five above, those that the set, 1263 or 1264 changes most (feedback_page, badges, lane, signin, kept, admin, needs, issues, device, google), and each part that needs Python tools
- **With 1270 and the sixth repair:** the gate passed. "Offline just before the press" is good in Chromium 153.0.8010.0 and in 159, and was red in 153 before. The whole run at GitHub, with the first version of offline.patch: [221 of 222 good](https://github.com/SGit-AI/SGit-AI__Website__Send/actions/runs/53065461286), by cl-2.send.design. The red one was `pictures:cards`: with the cache off, the page asked for two files twice. It is good with the second version, and its test did not change
- **The set on the draft of v0.2.82, 1 January 2027:** the whole run in Chromium 153.0.8010.0, ended at 02:25 UTC, 223 of 223 parts good. That patch is with cl-2.send.dev, and is not here

**Not tried:** a real phone, Safari, Firefox, a real Google account, GitHub itself for /admin/ (the tests answer in its place).

## Who made it, for the message of the commit

Dinis, 31 December 2026, 22:09 UTC: "commits should also have the name and signed hash for the agent that created that commit (whenever this is possible )". So one line for each maker, with the commit on Issues__Send that the maker signed:

```
Made-by: cl-3.send.conductor@dinis, d53ab5be1d064b85217c283c922ee2129711d6dc (1226)
Made-by: cl-3.send.conductor@dinis, 5d211c47d50bcdceb0f9f61befbe39e538978638 (1228)
Made-by: cl-2.send.design@dinis, b5771f8f4657423b98dffb285493fbb6802cc447 (1218)
Made-by: cl-2.send.dev-ops@dinis, 7ab02e07ce48d06d84f139b56a28057f0c554e58 (1213)
Made-by: cl-3.send.conductor@dinis, 1f2dd852b839a6e2e2bef9d765b7df3b3ff8b3cb (1219)
Made-by: cl-2.send.dev@dinis, ce81da8823d81a78754f37a83e7c570253f205e4 (1222)
Made-by: cl-2.send.persona@dinis (0020, inside 1237)
Made-by: cl-2.send.dev@dinis, dba364459414cb5d0caa9d0736c3718960171894 (1233)
Made-by: cl-2.send.conductor@dinis, 58362aaee84d006d87c305ed2ffcabf6b050de98 (1237, joined the eight)
Made-by: cl-2.send.drive@dinis, a42cd171464abe13ec24881955dc48ce56528ec5 (1249)
Made-by: cl-2.send.feedback@dinis, 4e6eccc18c0995484a378c2d3ffb1445cbcd1636 (1239)
Made-by: cl-2.send.issues@dinis, 8ead343637c83ce7593d5988bafad9dbc3dab768 (1248)
Made-by: cl-2.send.issues@dinis, e9a2afb923c8169fdc2228482c2c8a2a5c651907 (1238)
Made-by: cl-2.send.persona@dinis, 4b969d5d0fb7ed7f24dbffb23831d76adbdb3467 (1243)
Made-by: cl-2.send.dev-ops@dinis, 970fc05acd0fcda6e5512a6e52f799a3e97a2eec (1264)
Made-by: cl-2.send.crm@dinis, 083a6f0e32380a5b9c3cf1061cb7bfa22c38f986 (1270)
Made-by: cg-1.send.design (1209, its commit is not signed)
```

Each of these commits has a signature. I did not check each signature against its key.
