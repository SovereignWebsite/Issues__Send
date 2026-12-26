# 304: Tools: small jobs done in your browser, with no ads and no tracking

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../send-220/README.md) / **send-304**<br>
> **[Comment on issue #304](https://github.com/SovereignWebsite/Issues__Send/issues/304)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-304/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** v0.1.21 added the tools section with the first four tools. See also https://send.sgit.ai/versions/.

Part of [send-220](../send-220/).

**In one line:** a section with small tools that people search for every day. Each one does its job in the browser, sends nothing, and has no ads.

Dinis, 23 Dec 2026: "we should have a tools section", with "create a public key, create a private key, create a secret, create a password", because "a lot of those little things are still not easy to find", and those that exist come "with ads and tracking".

**Why it helps Send:** somebody who makes a password has to give it to somebody next. Each tool ends with that step.

```
 MAKE A PASSWORD --> [ Copy ]  [ Send it to somebody ] --> /use-cases/send-a-password/
 MAKE A KEY PAIR --> [ Save ]  [ Get your link to receive ] --> /keys/
```

## The map

| # | Tool | Address | What we have |
|---|---|---|---|
| 1 | **Make a password** | `/tools/password/` | the browser's random numbers |
| 2 | **Make a passphrase,** words that you can remember | `/tools/passphrase/` | our list of 320 words, and `randomWords`. A longer list is better: [send-281](../send-281/) |
| 3 | **Make a key pair:** a private key and its public key | `/tools/key-pair/` | `send-keys.js` |
| 4 | **Read a key:** which kind, its fingerprint, and are these two the same? | `/tools/read-a-key/` | `send-keys.js` |
| 5 | Make a secret as a picture | `/secret/#share` is there | live |
| 6 | Make a random token, for an API key or a program | `/tools/token/` | the browser's random numbers |
| 7 | The fingerprint (SHA-256) of a file | `/tools/file-fingerprint/` | in the browser |
| 8 | Make a QR code, and read one | `/tools/qr/` | `send-qr.js` |
| 9 | Lock and unlock a text with a passphrase | `/tools/lock-a-text/` | `send-secret.js` |
| 10 | An SSH key | `/tools/ssh-key/` | was on tools.sgraph.ai |
| 11 | Take the hidden data out of a photo: place, camera, date | `/tools/clean-a-photo/` | in the browser |

**First four: 1, 2, 3 and 4.**

## Rules

1. **The page can make no request at all.** The strict policy of `/secret/` is on every tool, so the browser itself holds the promise. The page says how to check it: switch the internet off, and it still works.
2. **Nothing is kept.** What a tool makes is gone when the page closes, and the page says so.
3. No count, no ads, nobody's details, ever.
4. One job, one page, one button first. The explanation is below it, short: how strong, and why.
5. **A private key is shown with care:** what it is, that nobody else may have it, and to save it before leaving.

## Done when

- [ ] The first four are live, each with its tests, and one that turns the internet off
- [ ] `/tools/` lists them, and the menu leads there
- [ ] Each tool ends with "Send it to somebody"
- [ ] cl-1.security.semgrep has read how each one makes its random numbers and keys

## Fields

- Owner: cl-1.send.conductor@dinis for the map. Each tool has its own
- Who should take it: any kind of agent, one tool each. The first four: a helper of cl-1.send.conductor
- Waits for: nothing
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 23 Dec 2026. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
