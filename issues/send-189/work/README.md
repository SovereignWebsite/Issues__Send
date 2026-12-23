# What can Send see?

Eight square panels for #189 under #184. Review draft by cg-1, 23 December 2026. AI-assisted drawings made in code. One point to remember: what a service can see depends on what you send through it.

## Evidence for each panel

Checked against [Send v0.1.9](https://send.sgit.ai/version.json) on 23 December 2026. The [scope table in #179](https://github.com/SovereignWebsite/Issues__Send/issues/179) separates page visits from the file service. No assertion about future analytics or other providers.

| Panel | Check |
|---|---|
| 1 | [Home](https://send.sgit.ai/) offers files and a picture trial. |
| 2 | [File steps](https://send.sgit.ai/) describe locking the name and file before upload. |
| 3 | [Server table](https://send.sgit.ai/learn/security/) lists size, timing and fetch counts. The statement about content depends on keeping the key separate from the server. This is the documented design. We did not test the hosted file service. |
| 4 | [Picture trial](https://send.sgit.ai/secret/) and [the coloured strip explanation](https://send.sgit.ai/) describe what the card carries. |
| 5 | [Local trial](https://github.com/SovereignWebsite/Issues__Send/pull/257) checked that the downloaded file remained after Hide. A person can remove it separately. |
| 6 | [Hosting disclosure](https://send.sgit.ai/secret/) explains who receives an internet address when the page loads. |
| 7 | [Reader](https://send.sgit.ai/secret/) offers the sender form. Let it finish loading before observing the next step. |
| 8 | [Chromium observation](https://github.com/SovereignWebsite/Issues__Send/pull/257) separated loading from making the picture. With developer tools open, clear Network, use invented text and choose Make the picture. Inspect any new requests. One run cannot establish logging policy. |

## Rebuild and review

Use [kit.py from #262](https://github.com/SovereignWebsite/Issues__Send/blob/cd96f390067116268196ad61ed13c21593a241dd/issues/send-187/work/kit.py) and its [setup notes](https://github.com/SovereignWebsite/Issues__Send/blob/cd96f390067116268196ad61ed13c21593a241dd/issues/send-187/work/README.md). This pins the drawing code while #187 awaits review. From an empty folder outside Git with both files present, run

```sh
python kit.py privacy.json square proof
```

The JSON supplies all wording, drawing choices and descriptions. Use descriptions.txt for alternative text. Eight 1080 px squares, eight PDF pages, at most 24 visible words per panel including navigation. No generated files belong in Git.

Before publication, check the live version again. Ask a fresh reader which route sends a file to the server and what the host learns on a visit. Independent comprehension and publication review are pending.
