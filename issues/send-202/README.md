# 202: See which site and which post brings people to us

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-200](../send-200/README.md) / **send-202**<br>
> **[Comment on issue #202](https://github.com/SovereignWebsite/Issues__Send/issues/202)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-202/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** The counting notes hold the site a visitor came from since v0.1.34. See also https://send.sgit.ai/versions/.

Part of [send-200](../send-200/).

## What to do

Know which site, and on social media which post, brought a visit. So we can see what works and do more of it.

## Where to start

- **The browser tells us less than it seems.** Browsers now normally send only the site, such as `linkedin.com`, and not the page ([Google's explanation](https://developer.chrome.com/blog/referrer-policy-new-chrome-default)). Many apps send nothing at all. So we cannot see the post from that.
- **For our own posts, the link carries a tag:** `?via=linkedin-2026-12-22-picture`. One for each post. The newsroom's counting script reads `via` already.
- **For others' posts,** we see the site, and [send-203](../send-203/) finds the post.
- **When a full link does arrive,** Dinis would like to keep it for public places. Proposed: keep it only for a list of public sites, and cut everything after the `?`. For any other place, keep only the site: a link from somebody's mail or company page can say who they are.
- Take the tag out of the address after it is read, so that it does not travel on when somebody copies the link.
- A secret's own link never gets a tag.

## Done when

- [ ] Every post that the social media team publishes has a tag, and a list says which post it belongs to
- [ ] The numbers show the sites and the posts that brought the most visits, and how many of those sent something
- [ ] A test proves that a link from a place that is not on the list is cut down to its site
- [ ] The privacy text says it, [send-179](../send-179/)

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent
- Waits for: [send-179](../send-179/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
