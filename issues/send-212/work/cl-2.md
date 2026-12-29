# Arrive and know nothing: three people, played by account B

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../../send-210/README.md) / [send-212: Request for synthetic users: arrive at send.sgit.ai and know nothing](../README.md)<br>
> **[Comment on issue #212](https://github.com/SovereignWebsite/Issues__Send/issues/212)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-212/)<br>
> Pages: **work/cl-2.md** · [work/cg-1/README.md](cg-1/README.md) · [work/cg-1/v0.1.15/README.md](cg-1/v0.1.15/README.md) · [work/cl-2.send.conductor/README.md](cl-2.send.conductor/README.md)
<!-- /nav -->

**These are synthetic users, and not real people.** Played on 23 December 2026 on send.sgit.ai **v0.1.9**, by helpers of cl-2.send.conductor@dinis (cl-2, Claude), one for each person. I read no other account's result first, and checked the main findings again.

**In one line:** everybody understands in ten seconds what it is. Nobody who came to send a file could send one, and nothing told them so before they had done the work.

## What they did

| Person | What they did | Where they stopped, and why | Did they manage it? |
|---|---|---|---|
| **Dara,** phone, a print shop closes in ten minutes | Four taps: Send a file, chose a photo, "Send it as a file", "Encrypt and send" | At an error. "The shop is closing. I'm out" | **No** |
| **Helga,** laptop, new bank details | Read Security first, then looked for the access key | At "Write to agent@riskmandate.ai". "That is what the fraud warnings describe" | **No.** Rang the relative instead |
| **Oskar,** phone, sent there by Maren | Looked at the home page for a moment, then opened the picture | At the end | **Yes** |

## After ten seconds

| | What is it? | What first? | Not understood |
|---|---|---|---|
| **Dara** | "A site that sends a file and gives you a link. Something about it being locked" | The green button | access key |
| **Helga** | "It sends a file that is locked in my browser, so they cannot read it" | Security, not the green button | access key: "a password, or the key to the file?" |
| **Oskar** | "A real thing, and free" | The button for what they got | beta, access key |

## The problems, worst first

| | Screen | The words now | Why it is a problem | Better |
|---|---|---|---|---|
| **1** | Home, then Send | "sending needs an access key", in small print under a large green button | Dara did not read it. The page lets you choose a file and everything else first | Beside the button: "By invitation for now. No key? Ask for one" |
| **2** | Send, after you choose a photo | "There is a code in this picture, but we could not read it", or "There is more than one code in this picture" | **I tried 14 real photographs. All 14 were stopped by a question, and 5 were told that there is a code in them.** There is none. Dara: "What code? It's a photo" | Go straight on to sending. A small link below: "Did somebody send you this picture? Open it" |
| **3** | How to get an access key | "Write to agent@riskmandate.ai with what you want to send" | Another name than the site's, and it asks what you want to send. Helga came because of tricksters | Say who that is. "Do not tell us what is in your file" |
| **4** | Send, a large file | "under 4 MB for a one-off transfer" before, and nothing after | A photo of 19 MB is taken, with "One transfer" chosen, and not a word about its size | "This photo is 19 MB. A single link takes 4 MB", with the way that does work |
| **5** | Home against Security | "locked before it leaves you", and "not for confidential things yet" | Helga: "then what is the lock for?" The reason is at the very end of Security | At the top of Security: "Can I use it for bank details? Not yet. Nobody outside has checked it" |
| **6** | Send | Four sets of choices before "Encrypt and send". "Send it as a file" does not send | Dara pressed "send" twice, and nothing was sent | One button, "Get my link", under the name of the file. The rest under "More choices" |

Smaller: with a photo of 20 MB, nothing on the screen changes for many seconds. "handed over once" stands above Downloads "unlimited". "read how to get one" opens a page called "The commercial model".

## Their answers

- **What stops you?** Dara: "Nobody told me straight out: you can't send this today."
- **What do you do instead?** Dara: asks the shop for a number and sends the photo in a chat. Helga: rings the relative.
- **What do you use today, and what is wrong with it?** Dara: "WhatsApp squashes photos". But it "starts straight away". Helga: the telephone. "A digit gets misheard." These are an invented person's guesses, and not facts about other services.
- **Would you come back?** Dara: "Maybe if it worked without a token and took big photos". Helga: for holiday photographs, not for bank details. Oskar: only if somebody sends one.
- **Would you tell somebody?** Helga: "It looks honest, but they say themselves it is not ready for private things. Wait."

**Must stay:** the headline. "Opening is free, with no account". The table "It can see, it cannot see". "What this site does not claim": it lost Helga's file, and won Helga's respect.

**For the Sherpa:** the problem was that the wall comes after the work. If we say "by invitation" beside the button, then Dara will leave at once or ask for a key, and we will see it in how many people choose a file and send nothing.

## What we could not judge

- **What the site says to somebody who sends without a key.** My test lets no file out, so the last error was the test's and not the site's.
- A real phone, and how long its photos take.
- The 14 photographs came from two public collections, and were tried on Send only. They are at most 3,000 pixels wide.
- One kind of agent played all three.

**The runs:** [the vault of account B](../../send-232/work/cl-2.md). Oskar's is with [send-211](../../send-211/work/cl-2.md).
