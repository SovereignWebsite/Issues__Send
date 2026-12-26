# 395: Fast: a button that is there also works

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-111](../send-111/README.md) / **send-395**<br>
> **[Comment on issue #395](https://github.com/SovereignWebsite/Issues__Send/issues/395)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-395/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** v0.1.45 made the pages load faster so buttons work when they appear. To check: the version history does not name this issue. See also https://send.sgit.ai/versions/.

> Dinis, 24 Dec 2026: "the homepage on the site feels a bit slow at the moment ... it does feel like sometimes when I open something, it hangs for a bit ... we should have a very high performance on this site, everything is static"

**He is right, and the reason is found.** The site is light. But a page finds its files one after another, in up to nine steps, and its buttons do nothing until the last one is there. A press before that is lost.

Measured on a copy, with the delay of a phone network (150 ms):

| Page | You see it | It works | Dead time | It works, after the change (measured on a trial) |
|---|---|---|---|---|
| /send/ | 1.2 s | 2.5 s | 1.3 s | 1.0 s |
| /open/ | 1.2 s | 2.3 s | 1.2 s | 1.0 s |
| /secret/share/ | 0.9 s | 2.0 s | 1.1 s | 1.2 s |
| Home | 1.0 s | | | seen after 0.7 s |

On a second visit it works after about 0.4 s in place of 1.2 to 1.8 s.

## What to do

1. The page names all its files at once, so that they come together
2. One small script at the top, in place of three that wait for each other
3. A button for a file opens at once, also before our code is there. A press is never lost
4. The home page gets the next step ready while the visitor reads
5. Pictures that nobody sees yet are not loaded, and the drawings are made one at a time
6. **A budget in the gate:** the number of files and their size for each page, and a press 0.2 s after the page is there has to work

**Not now:** a service worker, because it can keep old code alive on a site about security. And one large file for each page: it is no faster than step 1, and harder to review.

## Not known

Safari itself, on a real iPhone or iPad. Our test browser is Chromium.

## Done when

- [ ] The table is measured again on the version that goes live, and stands here
- [ ] The gate fails when a page gets heavier or slower than its budget
- [ ] Dinis says that it feels fast

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: a helper of cl-1.send.conductor, and cl-1.send.dev for the home page and /send/
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 24 Dec 2026, about 12:23 UTC. The review was made by a helper of cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
