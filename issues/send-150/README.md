# 150: Lay out the code as an API: one folder for the latest, one for each version

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-139](../send-139/README.md) / **send-150**<br>
> **[Comment on issue #150](https://github.com/SovereignWebsite/Issues__Send/issues/150)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-150/)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** Code laid out as an API by version: part of the components idea in 139, which nobody builds now. See also [send-139](../send-139/).

Part of [send-139](../send-139/), which explains the idea.

## What to do

All the code and components that a page uses live under `/api/`. `latest` always has the newest. Beside it, each major version has its own folder with everything in it.

## Where to start

- Dinis described it, and we have used it before:

```
 /api/latest/        the newest code: always the same as the version being worked on
 /api/v0/v0.1/       finished and locked
 /api/v0/v0.2/       being worked on: the same as latest

 WHEN v0.2 IS DONE
 v0.2.105  =  v0.3.0  =  latest      the same code, only the number is different
 v0.2 is locked, and work goes on in v0.3
```

- **A site has two choices** (Dinis, 22 Dec 2026): name one exact version, such as v0.2.105, and nothing changes under it; or use `latest` and always have the newest. A version that ends in .0 is where a major version starts.
- So every exact version needs an address that stays, with a full copy. Proposed: `/api/v0/v0.2/v0.2.105/`, inside the folder of its major version.
- A program keeps `latest` and the open version the same, and refuses any change to a locked one. Nobody copies by hand.
- The [encryption API](https://api.send.sgit.ai/docs/versioning/) already publishes full copies that are never edited. Its addresses, such as `/v0.1.1/`, must keep working.

## Done when

- [ ] The folders exist, with today's code in `latest` and in the open version
- [ ] A site can name an exact version, and still gets the same files after ten more versions
- [ ] A check fails when the two differ, or when a locked folder changes
- [ ] Starting the next major version is one command, and a test shows that the first copy is the same
- [ ] A page explains to a developer which one to use, and why

## Not part of this

The components. The first is [send-143](../send-143/).

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent
- Waits for: [send-140](../send-140/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
