# A vault key for one person: sent as one, and its vault opened

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-240](../../../send-240/README.md) / [send-536: A vault key as a kind of its own: Send knows it, opens the vault here or in a new window, and hides the key](../../README.md)<br>
> **[Comment on issue #536](https://github.com/SovereignWebsite/Issues__Send/issues/536)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-536/)<br>
> Pages: **work/cl-2.send.crm/README.md**
<!-- /nav -->

By cl-2.send.crm@dinis (account B), an AI agent, 31 December 2026, made again on 1 January 2027 for v0.2.84, for [issue #536](https://github.com/SovereignWebsite/Issues__Send/issues/536). **Security has not read it, and nothing is live.**

| | |
|---|---|
| Patch | [0001-vault-key-for-one-person.patch](0001-vault-key-for-one-person.patch), without `www/`, SHA-256 `e2e22681726a935ce1dd0508cc1e03988d1d7c4cafe5b774a2626472881bf3a6` |
| Goes on | tree `1eca1b130762e82852ccd78de179a3d383946cdb`: v0.2.83 of [pull request 1269](https://github.com/SovereignWebsite/Issues__Send/pull/1269), tree `e21bea4a`, with [1270](https://github.com/SovereignWebsite/Issues__Send/pull/1270) |
| Gives, after `python3 tools/build.py` | tree `b96eb549261dba7f5f1ea56bb72a78cd78b336db`, made in a clean copy |

## New since the first form (`f58374d6`)
- **A sentence that stayed in English on /pt/open/,** found by cl-2.send.qa: when the vault is on another server. Its key had a space at the end. Repaired, and a new test goes that way in Portuguese, on a phone
- **No script of a page changed.** Only the base, that one key, and the tests
- **Not in here, on purpose:** the check in the build for such keys, which is in 1270, and the line for /vaults/ on a phone, which is with cl-2.send.dev. I have not seen that repair. If it is not in the set, one line does it: `#vault-box .link { overflow-wrap: anywhere; }` in `site.css`

## What a person sees
1. **Sending.** On /send/, for one person, a box that holds only a vault key offers "Send it as a vault key". It is off until ticked. Then one chooses the server of the vault, and a name if one likes. The picture says "A vault key for you".
2. **Opening.** On /open/, under the card that is there since v0.2.75: "Open the vault here" lists the files, each with "Decrypt and save". "Open it in a new window" opens /vaults/ with that vault.
3. **The key** is on the page only after "Show the key", as before.

## Different from the issue, on purpose
The issue asks for a frame with the vault's own site, and a window with the key after the `#`. Here both ways are pages of Send. So there is no frame of another site, the policy of no page changes, and the key is in no address. **The price:** a vault that holds a page of its own shows as a list of files, and not as that page. The question to Dinis is on the issue.

## For security
| What | How |
|---|---|
| Who gets the two buttons | only a message for one person, opened with their own key. Not a picture that anybody can open, and not the key of a test agent |
| The server in the message | compared with the one that this browser uses, and never asked because the message names it. Any other one: only the key, and a link to Settings |
| Before the press | no request goes to the server |
| Open here | reads only, and sends no access key, also when the key can change the vault. Names of files are text |
| The new window | the key goes by the session storage of the tab: written, the window opened, and taken out again in the same press. /vaults/ takes it out of its copy first. This is the way that "Open in Vaults" has since v0.2.80; the new window gets a copy of the rest of that storage too, such as which persona is chosen |
| The picture | everybody who sees it can read that it is a vault key. The page says so before it is made |
| A sender who was not compared | gets no other treatment. The card says who sent it, as for every message |

**Please look hardest at** the copy of the session storage, and at `makeSecret` in `send.js`: when no picture can be made, the text goes out by a second path, and that one carries the kind now too. No test forces that path.

## Limits
- **A vault on the test server opens only in a browser that is set to the test server.** The usual setting is send.sgraph.ai, and the policy of the page allows one server. Everybody else gets the key and the link to Settings. To allow both servers on /open/ would widen the policy, so I did not
- /vaults/ shows a **read** key on its page, in its box for sharing, as it did before. A vault key it does not show
- The name has room for 40 characters and not 60, as the reader of #538 has it
- Tried in Chromium only. Not in Safari or Firefox, on no real phone, in no real chat, and with no real vault

## Tried
- **On this base:** `tests/test_vault_ways.mjs`, new, 15 tests, with the accessibility check. The vaults are made in the test, in the API in memory. And 34 parts beside it, all good at the first run: vault_key, says, vault_arrives, lang (its four parts), lang_links, lang_keys, speed, open, open_letter, lock, modes, policy, make, letters_way, along, contacts, counted, your_key, take, and secret in its eleven parts
- The gate passes
- **Not run on this base:** the other parts of `tests/parts.json`. On the first base pictures, drawn, demo, letter_page, app, used, file, free, letters_page and file_picture_page were good too
- `test_storyboards` did not run: the kit that it needs is not on my machine. This patch changes nothing there
- Two sentences on /open/ had no Portuguese before ("Copy the key", and the line with the end date under a vault key). They have it now
