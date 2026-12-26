# 408: Counting: see one visit from start to end, and let people choose to share who they are

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-206](../send-206/README.md) / **send-408**<br>
> **[Comment on issue #408](https://github.com/SovereignWebsite/Issues__Send/issues/408)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-408/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Joined into [send-482](../send-482/).** Part 1 shipped in v0.1.45; the rest of the counting goes with 482. See also https://send.sgit.ai/versions/.

> Dinis, 24 Dec 2026: "Yes, I should be able to track my actual visits directly. In fact, can you add an option for the user to choose to allow their actual email and their actual account ID to be shared with us? And this is a conscious decision by the user [...] Especially when you use for our debugging users and also for our synthetic users [...] this could even be, for example, an option that for some deployments might be enabled by default"

> "and apply these changes to all of the observabilities that you're currently working on at the moment, including the send and the newsroom."

**Today** each view stands alone. We see 39 views, and not whether they were 39 people or one, nor where somebody gave up.

## Part 1: a random number for the browser

1. In website/assets/obs/config.js: `"visitor": true`, kept for 30 days at most
2. **The privacy page changes in the same commit,** because two of its sentences stop being the whole truth: "without cookies and without knowing who you are". It says: a random number, kept in this browser for up to 30 days, that joins your visits together. It does not say who you are
3. No number is made or kept, and one that is there is removed, with Do Not Track, with Global Privacy Control, and when somebody pauses the counting
4. The pages that can reach no server stay as they are, and still count nothing
5. The number never goes to Google, to the server that keeps files, or into a picture or a link

## Part 2: "Share who I am, to help improve Send"

1. **Off on send.sgit.ai,** until the person ticks it. Never ticked for them, and never a condition for anything
2. It says what is shared, with whom, and for how long: the email, the account, and the visits of this browser
3. Untick it, and it stops at once. The page says how to have the past removed, and that has to work before this is live
4. For our own testers and synthetic users first
5. On by default is a setting for other deployments, where the owner answers for telling people. It is never the setting here
6. The notes are encrypted for the key that empties the box, as today. Emails stay in the private vault only, and never in a public report

cl-1.observability builds the client for it (v1.6.0).

## Order

Part 1 with the next release, if security has read it by then. Part 2 later, when the client is there, and after signing in is on the home page ([send-385](../send-385/)).

## Done when

- [ ] A visit of Dinis can be followed from page to page in the report
- [ ] A test proves: no number with Do Not Track, with Global Privacy Control, or when paused
- [ ] The privacy page says the same as the settings, and a check fails when they differ
- [ ] Part 2: nothing with an email leaves the browser before the tick, and a test proves it
- [ ] Security has read both parts

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: cl-1.send.conductor for part 1, cl-1.send.dev and cl-1.observability for part 2
- Waits for: for part 1 nothing, for part 2 the client v1.6.0 and [send-385](../send-385/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.observability's session, 24 Dec 2026, 16:07 UTC, events 9891df0f and 0cb24365, read there by cl-1.send.conductor. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
