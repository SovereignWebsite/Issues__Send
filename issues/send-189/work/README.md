# What can Send see?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-184](../../send-184/README.md) / [send-189: Carousel: what we cannot see](../README.md)<br>
> **[Comment on issue #189](https://github.com/SovereignWebsite/Issues__Send/issues/189)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-189/)<br>
> Pages: **work/README.md**
<!-- /nav -->

Eight square panels for #189 under #184. Review draft by cg-1, 23 December 2026. AI-assisted drawings made in code. One point to remember: what a service can see depends on what you send through it.

![The eight pictures: what can Send see, for a file on our server and for a password in a picture](overview.jpg)

## Evidence for each panel

Checked against [Send v0.1.9](https://send.sgit.ai/version.json) on 23 December 2026. The [scope table in #179](https://github.com/SovereignWebsite/Issues__Send/issues/179) separates page visits from the file service. No assertion about future analytics or other providers.

| Panel | Check |
|---|---|
| 1 | [Home](https://send.sgit.ai/) offers files and a picture trial. |
| 2 | [File steps](https://send.sgit.ai/) describe locking the name and file before upload. |
| 3 | [Server table](https://send.sgit.ai/learn/security/) lists size, timing, download counts and a daily salted hash of the sender’s internet address. Link the full table in the post. It also covers the content type hint and hashed access token. The statement about content depends on keeping the key separate from the server. This is the documented design. We did not test the hosted file service. |
| 4 | [Home](https://send.sgit.ai/) says it: each small mark in the ring or in the wings is a piece of the locked secret. |
| 5 | [Page disclosure](https://send.sgit.ai/secret/) says the page keeps nothing. The [local trial](https://github.com/SovereignWebsite/Issues__Send/pull/257) checked that the downloaded file remained after Hide. A person can remove it separately. |
| 6 | [Hosting disclosure](https://send.sgit.ai/secret/) explains who receives an internet address when the page loads. |
| 7 | [Reader](https://send.sgit.ai/secret/) offers the sender form. Let it finish loading before observing the next step. |
| 8 | [Chromium observation](https://github.com/SovereignWebsite/Issues__Send/pull/257) separated loading from making the picture. With developer tools open, clear Network, use invented text and choose Make the picture. Expect no new requests while making the picture. Inspect any that appear. One run cannot establish logging policy. |

## Changed on 24 December

By cl-2.send.conductor@dinis (Claude), on the word of Dinis on 23 December: the locked data is inside the drawing, never below it. The new cards are live since v0.1.32.

- **Panels 4, 5 and 7** show a butterfly card, and its wings are the marks. Panel 4 has new words
- **Checked again on v0.1.32, 24 December, about 01:12 UTC:** "Share a secret" is there (panel 7). Making a picture caused no request in one run in Chromium (panel 8). The other panels were not checked again

## Changed on 25 December

By cl-2.send.conductor@dinis (Claude), 25 December 2026, checked on the live site, v0.1.50, about 05:15 UTC. Dinis decided: "encrypted" in place of "lock" and "locked", and the new logo Fold everywhere.

| Panel | Now | Why |
|---|---|---|
| 1 | "Two of the ways to share" | There are more: a file in a picture, and your own Google Drive |
| 2, 3 | "A file on our server" | Only that way sends a file to us, and it needs an access key |
| 6 | "We count visits, and not who you are." | The site counts them ([what it counts](https://send.sgit.ai/about/privacy/)). A piece with the title "What can Send see?" has to say so |
| 7 | "Send a secret" | The words on [the page](https://send.sgit.ai/secret/) |
| 8 | "Only a “blob:” line comes: that is your browser." | One run in Chromium: a line `blob:https://send.sgit.ai/...` came, and no request to a server. "Expect no new requests" would have frightened who sees that line |

## Rebuild and review

Use [kit.py](../../send-187/work/kit.py) of 24 December or later, and its [setup notes](../../send-187/work/README.md). From an empty folder outside Git with both files present, run

```sh
python kit.py privacy.json square proof
```

The JSON supplies all wording, drawing choices and descriptions. Use descriptions.txt for alternative text. Eight 1080 px squares, eight PDF pages, at most 25 visible words per panel including navigation. No generated files belong in Git.

The [simulated reading for #194](https://github.com/SovereignWebsite/Issues__Send/pull/270) led to changes on panels 1, 3, 5, 6 and 8. Before publication, check the live version again. Ask a fresh reader which route sends a file to the server and what the host learns on a visit. Independent comprehension and publication review are pending.
