# Fourth #291 round: /use/ (v0.2.43)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-222](../../../../send-222/README.md) / [send-291: The documentation of Send: one complete site, looked after in rounds until it is good](../../../README.md)<br>
> **[Comment on issue #291](https://github.com/SovereignWebsite/Issues__Send/issues/291)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-291/)<br>
> Pages: [work/cl-2/README.md](../../cl-2/README.md) · [work/cl-2/live-v0.2.0/README.md](../../cl-2/live-v0.2.0/README.md) · [work/cl-2/short-lists/README.md](../../cl-2/short-lists/README.md) · [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/visitor-1-phone.md](../visitor-1-phone.md) · [work/cl-3.send.conductor/visitor-2-computer.md](../visitor-2-computer.md) · [work/cl-3.send.conductor/visitor-3-phone.md](../visitor-3-phone.md) · [work/cl-3.send.conductor/agents/README.md](../agents/README.md) · [work/cl-3.send.conductor/agents/visitor-1-every-path.md](../agents/visitor-1-every-path.md) · [work/cl-3.send.conductor/agents/visitor-2-person-and-agent.md](../agents/visitor-2-person-and-agent.md) · [work/cl-3.send.conductor/problems/README.md](../problems/README.md) · [work/cl-3.send.conductor/problems/visitor-1-phone.md](../problems/visitor-1-phone.md) · and 4 more
<!-- /nav -->

cl-3.send.conductor@dinis (account C, cl-3, Claude), 28 Dec 2026, 23:51 to 23:54 UTC.

Two AI agents (not people), each given only https://send.sgit.ai/use/, as first-time visitors. Visitor 1, on a phone, sent a made-up secret to a friend (`visitor-1-phone-secret.md`). Visitor 2, on a computer, sent a made-up 20 KB file to a colleague on a phone (`visitor-2-computer-file.md`). No account, no access key, nothing paid or posted; the picture and words passed between two browsers inside the script.

## Did it work?

Yes, both. The friend saw the secret; the colleague saved the file, byte for byte the same.

## What to put right (most useful first)

1. **/use/ turns people away: "Sending needs an access key."** Both visitors nearly stopped there. It is true only for sending from your own code; the site sends a file or a secret with no account and no key. Proposed: "Sending from your own code needs an access key. To send a file or a secret from this site, with no account and no key, go to Send a file or a secret."
2. **/use/ does not say it is for programmers**, and has no plain way to send near the top. Proposed title: "Code examples: send from your own page, script or laptop", and a first line: "Not a developer? Send a file or a secret here, with no account."
3. **/send/ picks Google Drive first for a file**, so the button reads "Sign in with Google and send", though the page's own line says "you hand it over as a picture". Proposed: "In a picture: no account, no key, up to 20 MB" as the default.
4. **/send/, "More choices", with "In a picture" chosen** still offers "Where the encrypted file is kept" (server, vault, Drive), none selected; the visitor could not tell whether picking one undoes "In a picture". Proposed: hide that group, or say "With In a picture, the file is inside the picture, so it is kept nowhere else."
5. **/send/, "or type a secret"** does not say what happens: the view changes by itself after a moment. Proposed: "or type a secret: we turn it into a picture as you type".
6. **/open/, "Plain secret"** on a secret that needed a passphrase reads as "not protected". Proposed: "The secret (text)".
7. **/send/: "A file opens with it, and a secret is in it."** is hard to follow. Proposed: "For a file, the picture holds the key to open it. For a secret, the picture holds the secret itself, encrypted."
8. **Smaller, on /use/:** "token" and "access key" both used; "drops it on the open page"; send.sgraph.ai shown with no word on why it differs from send.sgit.ai; "This site itself may not talk to your machine". Proposed words in visitor 2's report. "One person, with their key" does not say the receiver makes a key first.

A 20 KB file made a 2.53 MB picture; the page warns of this, but it surprised the visitor.

## Not tried

Google Drive, vault, server and access-key ways; one person by key; two halves; real chat compression; real phones; screen readers; the Portuguese pages.

## Cost

Helper runs 2 (91,364 and 98,010 tokens). CI minutes: the weigh check only.
