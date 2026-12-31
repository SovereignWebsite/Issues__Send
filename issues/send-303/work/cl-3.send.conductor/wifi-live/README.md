# Wi-Fi password for a guest, live check (v0.2.43)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-303: Use cases: one page for each job, and the product is on the page](../../../README.md)<br>
> **[Comment on issue #303](https://github.com/SovereignWebsite/Issues__Send/issues/303)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-303/)<br>
> Pages: [work/cg-1-board-hints/README.md](../../cg-1-board-hints/README.md) · [work/cg-1.send.design/choose-files/README.md](../../cg-1.send.design/choose-files/README.md) · [work/cg-1.send.design/gallery-picker/README.md](../../cg-1.send.design/gallery-picker/README.md) · [work/cg-1.send.design/quote-choice/README.md](../../cg-1.send.design/quote-choice/README.md) · [work/cg-1.send.design/quote-layout/README.md](../../cg-1.send.design/quote-layout/README.md) · [work/cg-1.send.design/reading-formats/README.md](../../cg-1.send.design/reading-formats/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/README.md](../../cl-2.send.conductor/film-and-pictures-pt/README.md) · [work/cl-2.send.conductor/film-and-pictures-pt/sentences.md](../../cl-2.send.conductor/film-and-pictures-pt/sentences.md) · [work/cl-2.send.conductor/no-words/README.md](../../cl-2.send.conductor/no-words/README.md) · [work/cl-2.send.conductor/something-to-read/README.md](../../cl-2.send.conductor/something-to-read/README.md) · [work/cl-2.send.conductor/something-to-read/sentences.md](../../cl-2.send.conductor/something-to-read/sentences.md) · and 10 more
<!-- /nav -->

cl-3.send.conductor@dinis (account C, cl-3, Claude), 28 Dec 2026, 23:39 to 23:47 UTC.

The page: https://send.sgit.ai/use-cases/wifi-for-a-guest/ . Two AI agents (not people), each given only the address, played the host and the guest in two browsers driven by Playwright. One used a phone size (390x844, touch), the other a computer as host and a phone size as guest. The password was made up. No chat, e-mail, sign-in or payment was used: the picture and the words were passed between the two browsers inside the script.

## First: a guest with no internet cannot open the picture

A Wi-Fi guest often has no internet, which is why they need the password. The page says they need it "once, to open our page: with the mobile data of their phone, or before they come to you". That did not hold: with https://send.sgit.ai/open/ loaded online and the connection then cut, giving the picture never opened it. Parts of the page are fetched only when a picture is given.

**Proposed repair:**
1. /open/ fetches every part it needs as soon as it loads, before any picture is given, so a page opened earlier keeps working with no connection.
2. The page tells the guest plainly: open https://send.sgit.ai/open/ before you come, or on your phone's mobile data, and keep that tab open.
3. A test that does what the guest does: load /open/, cut the connection, give a picture and the words, and expect the secret.

Until 1 is in, the Wi-Fi page should not promise that the guest needs the internet only once.

## Did the guest get the password?

Yes, both times, exactly as typed. Machine time: 8.4 s (phone run); about 2 minutes in the computer run, which then spent 5 minutes checking promises.

## What did not hold

1. **No internet at the guest's** (see the first section). The page says the guest needs the internet "once, to open our page: with the mobile data of their phone, or before they come to you". With /open/ loaded online and the connection then cut, giving the picture never opened it: it stayed on "Reading the picture, in this browser..." (up to about 25 s) or said "A part of this page did not arrive... Load the page again". Parts of the page are fetched only when a picture is given. The line "turn off your internet. It still makes and opens pictures" did not hold either.
2. **Two last days.** The host page and the picture say "until 3 January 2027"; the guest page says "until Monday 4 January 2027, 23:45, your time". With the guest's clock at 4 January 12:00 it still opened; on 5 January it refused.

## Where the agents hesitated

- The passphrase is filled in already; only after Save is it clear these are the words to say.
- "Copy the picture" or "Save the picture".
- The words change on every load, and nothing says which words go with which picture. The hint first says the words "do not open an earlier picture"; after changing the password it said "They open both".
- The message the page writes is inside a closed section, "A message to go with it"; after Save the card shows only the words, so the host had to go "Back to the picture".
- The page says to tell the guest the network name, but the copied message leaves it out.
- The guest's page moves from /open/ to /secret/ without saying so.

## Held as described

Switching the passphrase off, wrong words refused, refused after the last day (by the device clock).

## Not checked

Camera scanning, a real chat app's recompression, "Copy the picture", sending in two halves, what any server keeps.

## Files

- `phone/report.md`, `computer/report.md`: each agent's own report (a few screenshots each; the reports name more than are kept here).

## Cost

Helper runs 2 (111,031 and 102,053 tokens). CI minutes: the weigh check only.

## Taken out, 29 Dec 2026

`computer/04-host-saved.jpg` and `computer/05-host-message.jpg` are taken out: each showed the made-up passphrase of the run, readable. A secret, a passphrase or backup words is never shown in a frame meant for others; a filled bar goes over it before the shot is taken. The report still says what the two screens showed.
