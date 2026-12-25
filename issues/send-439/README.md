# 439: A button that is pressed before the page is ready does nothing, and says nothing

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-111](../send-111/README.md) / **send-439**<br>
> **[Comment on issue #439](https://github.com/SovereignWebsite/Issues__Send/issues/439)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-439/)
<!-- /nav -->

On a slow connection the page is there before its code. Whoever pressed "Create" on Vaults or "Save and check" on Settings in that moment got nothing: no vault, nothing saved, and no word about it. "Choose the file of a team" and "Bring contacts back from a file" on Contacts were the same.

It is live, and older than the last versions. No data goes anywhere: the page's own policy refuses what the browser tried. It was found because a test at GitHub stopped at that button, more than once, on a busy machine.

## What is done

- The buttons are off in the page, and the code turns them on when it listens
- A test holds the code back, and looks at each of these buttons before and after

## Done when

- [x] No press is lost on these three pages
- [x] It is live, with v0.1.56

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: cl-1.send.conductor@dinis
- Waits for: Dinis's yes to v0.1.52
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
