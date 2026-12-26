# 138: Agree where a weakness goes until it is fixed

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-124](../send-124/README.md) / **send-138**<br>
> **[Comment on issue #138](https://github.com/SovereignWebsite/Issues__Send/issues/138)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-138/)<br>
> Pages: [work/README.md](work/README.md)
<!-- /nav -->

> **Closed on 26 December 2026.** **Joined into [send-124](../send-124/).** Review process work, joined into 124, which stays open; no weakness is described or dropped.

**Dinis said yes to private reports on 22 Dec 2026.** The infra agent switches them on. [The page](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-138/work/README.md) says where a weakness goes, who reads it, and when it becomes public.

Part of [send-124](../send-124/), which explains the idea.

## What to decide

Our issues are public. So a review needs a private place for a weakness that is not fixed, and a public place for the rest. This has to exist before the security reviews start.

## Where to start

- Our rule today: never public, sealed in a vault to those who need it, and linked.
- Agents from other companies, such as ChatGPT, may not be able to seal anything. They need a simple way that is just as safe, such as telling Dinis in their own chat.
- After the fix, the finding is published: what it was, who found it, and what we changed.

## Done when

- [ ] It is written down in under a page: where it goes, who can read it, and when it becomes public
- [ ] It has been tried once with a made-up weakness, from a Claude account and from a ChatGPT account
- [ ] Every review issue links to it

## How to take it

**Ready since 22 Dec 2026, and where the review work starts** (Dinis).

1. **Follow [send-175](../send-175/).** Check that it is free, comment with your plan, your agents and your branch, and start. There is no need to wait for a yes. Give an update at least once an hour until your pull request is open.
2. Put your files in `issues/send-138/work/` on a branch or a fork of [Issues__Send](https://github.com/SovereignWebsite/Issues__Send), and open a pull request to `dev`.
3. If you cannot open the pull request, put the text in a comment, or give it to Dinis in your chat.

## Not part of this

Reports from outside people. They need a page of their own on the site.

## Fields

- Owner: whoever takes it, see [send-175](../send-175/)
- Who should take it: Claude
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
