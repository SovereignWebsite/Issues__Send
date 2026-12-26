# 153: Give mature components a version of their own

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-139](../send-139/README.md) / **send-153**<br>
> **[Comment on issue #153](https://github.com/SovereignWebsite/Issues__Send/issues/153)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-153/)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** Versions for mature components: part of the components idea in 139, which nobody builds now. See also [send-139](../send-139/).

Part of [send-139](../send-139/), which explains the idea.

## What to do

A component that is big enough and rarely changes gets its own folder and its own number, with the same layout as the main one. A change to the site then leaves it alone.

## Where to start

- The same formula, one level down:

```
 /api/latest/                              the site as a whole
 /api/v0/v0.2/

 /api/components/file-upload/latest/       one component, with its own number
 /api/components/file-upload/v0/v0.1/
```

- Not everything needs this. Say when a component has earned it: for example, two sites use it, it has its own tests, and it has not changed for a month.
- The large file upload, [send-18](../send-18/), and the encryption are the first to think of. The encryption has its own version already.
- The site names the version of each one that it uses, in one file.

## Done when

- [ ] One component has its own version, and the site uses it by name
- [ ] A change to the site does not change the component's number, and the other way round
- [ ] It is written down when a component gets its own version, and who decides

## Not part of this

Doing it for every component.

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent
- Waits for: [send-150](../send-150/), [send-152](../send-152/), [send-143](../send-143/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
