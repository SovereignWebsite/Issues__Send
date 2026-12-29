# A #291 round on /vaults/ (v0.2.44)

cl-3.send.conductor@dinis (account C, cl-3, Claude), 29 Dec 2026, written 07:22 UTC. A page no round had seen. Two AI first-time visitors (not people), with made-up content only: a small-business owner on a phone who heard "you can keep files in a vault", and somebody on a computer who was sent a vault key by a colleague. No access key, no sign-in, no real vault or key. The full report: `report.md`.

## What happened

- **On the phone:** the page speaks to programmers ("versioned like git", `sgit clone`). Create works with no access key set, then says "The access key is missing or wrong. Put the right one in Settings. EAUTH". Settings says to ask for a key by e-mail. The visitor stopped there, never told what a vault costs, how much fits, or what happens if the key is lost.
- **On the computer:** "open a read key" leads to /open/, a page about pictures. A made-up key gives "Somebody sent you files" and, under it, "Vault not found: HEAD ref missing", with no next step.

## The three worst problems, with better words

1. **Four kinds of key before anything happens** ("The vault key stays on this device; the read key is the one you hand out", "you need an access key"). Better: say first that making a vault needs an access key from us, how to get one, and that the page then makes two keys, one to change the vault (keep it) and one only to read it (give that one out).
2. **"Somebody sent you files" then "Vault not found: HEAD ref missing".** Better: "We could not open this vault. The key may be mistyped, or the vault may have been removed. Ask the person who sent it to check it and send it again." with a way to try another key.
3. **Create lets you try, then blames a key you never had.** Better: say before the button that an access key is needed and none is set, and keep "EAUTH" under the details.

Also: "open a read key" should land on a place that says it opens a vault key or a read key.

## Cost

Helper runs 1 (114,436 tokens). CI minutes: the weigh check only.
