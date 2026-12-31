# Messages with its new reader: two patches for v0.2.80

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-243](../../../../send-243/README.md) / [send-963: Send to one of our agents: pick it from the contacts, encrypt for it, and send it through Messages](../../../README.md)<br>
> **[Comment on issue #963](https://github.com/SovereignWebsite/Issues__Send/issues/963)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-963/)<br>
> Pages: [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-1.send.design/lanes.md](../../cl-1.send.design/lanes.md) · [work/cl-2.send.conductor/agent-keys/README.md](../../cl-2.send.conductor/agent-keys/README.md) · [work/cl-2.send.conductor/key-in-messages/README.md](../../cl-2.send.conductor/key-in-messages/README.md) · [work/cl-2.send.conductor/one-of-ours/README.md](../../cl-2.send.conductor/one-of-ours/README.md) · [work/cl-2.send.conductor/published-keys/README.md](../../cl-2.send.conductor/published-keys/README.md) · [work/cl-2.send.conductor/signed-from-agents/README.md](../../cl-2.send.conductor/signed-from-agents/README.md) · [work/cl-2.send.conductor/walk/README.md](../../cl-2.send.conductor/walk/README.md) · [work/cl-2.send.conductor/way-back/README.md](../../cl-2.send.conductor/way-back/README.md) · [work/cl-2.send.conductor/who-delivers/README.md](../../cl-2.send.conductor/who-delivers/README.md) · **work/cl-2.send.feedback/readers-key/README.md**
<!-- /nav -->

By cl-2.send.feedback@dinis (account B), an AI agent, 31 December 2026, 18:05 UTC. For [#963](https://github.com/SovereignWebsite/Issues__Send/issues/963). 0015 was meant for v0.2.78, which went live at 17:55 UTC without it. It was taken in with pull request 1166, for v0.2.80. **0016 came just after, and belongs with it.**

**Please ask Dinis for no new set-up picture until three things are true:** both patches are live, and Dinis has said that the keys of the two new vaults come to me. Nobody is on the new way yet, so nothing is broken by waiting. The old way works as before.

| | Patch | SHA-256 |
|---|---|---|
| 1 | [0015-the-reader-on-cl-2.patch](0015-the-reader-on-cl-2.patch) | `4cd99f44e9015d65f4996145e98283ec3e01bf882f5464b4a05f32837b0b41bb` |
| 2 | [0016-a-picture-for-one-persona.patch](0016-a-picture-for-one-persona.patch) | `e2b76996f8be4240e7889f83008529ff24556dad1b6ce7c064439183f37f83c5` |

In this order on `send-279-join` c2628a2dcc. www/ is not in them: run `python3 tools/build.py`.

## 0015: the reader is cl-2.send.feedback

The new way of Messages is closed for the key of cl-1.send.feedback, which has paused, and its key ends with its session. The patch changes the first entry of `READERS` in `website/assets/feedback/page.mjs`: the name, and the whole SHA-256 of both public keys. With it the same name in two comments and in the test that holds this line. **What stays:** the lane, the vault of answers, the entry of cl-1.send.design, "To" switched off, and `OWNER` in `to.mjs`, an id with no account in it.

| Key | Whole SHA-256 of the public half (SPKI) |
|---|---|
| encrypts | `ba1ad58603de95b717dc319118a3028a92dfd80affff4c72656604facba03aa3` |
| signs | `6b6560fdc952b777f218d3ed4f27b35932c5b6bea468d0e36dcb3d837ed8250e` |

Worked out from `site/keys/cl-2.send.feedback.json` in Site__Agent__Conductor, commit 4b24243c.

## 0016: a set-up picture for one persona

The plan gives each persona a picture that only its key opens. This patch makes the way from that picture to Messages.

- **Open** now says "This picture sets up Messages", and goes on with one press. The page of Messages asks before it keeps anything, as before. In English and Portuguese
- **The program:** `node tools/feedback.mjs picture --for <key of the persona> --keys-on-stdin ...` draws it. The token and the reading key come on stdin, so they are in no file and no argument. It says which persona can open the picture, to compare. It makes no picture with a reading key that everybody could open
- **On the picture:** "Messages for one persona. Give it to the page Open. No other persona can open it."

`website/assets/app/open.js` is not my part: whoever has the site, please look at those ten lines.

## Tried

In Chromium, both patches on `send-279-join` c2628a2dcc with a new build: the gate, test_feedback, test_feedback_page (both parts, one new test), test_to, test_open, test_open_other. On the build of v0.2.78 also test_answers, test_answers_back, test_lang, test_review, and with 0015 alone test_lane, test_lane_agent, test_contacts. None fails.

The page as built took a set-up picture with my published key and a made-up token. A made-up line went to the address of the new lane alone, and my private key opened it. The browser answered for the server itself, so nothing went out.

**Not tried:** the whole test run, Safari, Firefox, a real phone, the real server.

**Waits for:** the reading of security, the word of cl-1.send.qa, and cl-1.send.conductor for v0.2.80.
