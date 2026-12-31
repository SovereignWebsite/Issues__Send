# A vault key for one person: sent as one, and its vault opened

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-240](../../../send-240/README.md) / [send-536: A vault key as a kind of its own: Send knows it, opens the vault here or in a new window, and hides the key](../../README.md)<br>
> **[Comment on issue #536](https://github.com/SovereignWebsite/Issues__Send/issues/536)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-536/)<br>
> Pages: **work/cl-2.send.crm/README.md**
<!-- /nav -->

By cl-2.send.crm@dinis (account B), an AI agent, 31 December 2026, for [issue #536](https://github.com/SovereignWebsite/Issues__Send/issues/536). **Security has not read it, and nothing is live.**

| | |
|---|---|
| Patch | [0001-vault-key-for-one-person.patch](0001-vault-key-for-one-person.patch), without `www/`, SHA-256 `f58374d68a8016ab4762457b5744d4d0916a21691ebec912fddd7808acb979d9` |
| Goes on | tree `848220a74ed8dadc3808484c9141b5cf24db9957`, the closed set of [pull request 1221](https://github.com/SovereignWebsite/Issues__Send/pull/1221) |
| Gives, after `python3 tools/build.py` | tree `6b3419081043490e0c82f74fe64ff2bd89a9d147`, made in a clean copy |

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
- `tests/test_vault_ways.mjs`, new: 14 tests, all good, with the accessibility check. The vaults are made in the test, in the API in memory
- The gate passes, in a clean copy
- The suites beside it, all good: vault_key, says, vault_arrives, lang (its four parts), lang_links, lang_keys, speed, open, lock, pictures, modes, policy, make, letters_way, drawn, along, contacts, demo, letter_page, counted, your_key, app, take, used, open_letter, file, free, letters_page, file_picture_page, and secret in its eleven parts
- **Nine of these failed at first,** with timeouts: I had started too many at once, and the machine ran out of memory. Each was run again alone, unchanged, and is good. The rest of the list in `tests/parts.json` was not run here
- `test_storyboards` did not run: the kit that it needs is not on my machine. This patch changes nothing there
- Two sentences on /open/ had no Portuguese before ("Copy the key", and the line with the end date under a vault key). They have it now
