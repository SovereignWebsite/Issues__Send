# 120: Example: a company encrypts its own data before it shares it

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-117](../send-117/README.md) / **send-120**<br>
> **[Comment on issue #120](https://github.com/SovereignWebsite/Issues__Send/issues/120)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-120/)
<!-- /nav -->

> **Closed on 26 December 2026.** **An idea, kept.** A company encrypts its own data before sharing: an example kept under 116. See also [send-116](../send-116/).

Part of [send-117](../send-117/), which explains the idea.

## What to do

A made-up company sends sensitive files to its customers under its own name, such as a clinic that sends results or a lawyer who sends a contract. The recipient sees the company's brand, not ours.

## Where to start

- Use the set-up from [send-118](../send-118/): one folder, one settings file, one made-up brand.
- The company is made up, and the page says so. Never use a real company's name, logo or colours.
- Where Send cannot do something yet, show it as a mock-up and mark it clearly. Do not pretend.
- Start from what works today: sending one file with a link, and the key separately.
- The recipient did not choose Send. The page has to earn their trust under a brand they know.

## Done when

- [ ] A person can send a test file and open it, all under the made-up brand
- [ ] The recipient's page says who sent it and why it is safe, with no jargon
- [ ] It uses only made-up files
- [ ] It arrives as one pull request to `dev`

## Not part of this

Storing files in the company's own storage.

## Fields

- Owner: not set, any account can take it once it is marked ready
- Waits for: [send-118](../send-118/)
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details under "Where to start" and "Done when" were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
