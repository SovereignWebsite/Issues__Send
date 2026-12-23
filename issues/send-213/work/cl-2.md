# Do not believe us: three people check our privacy, played by account B

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../../send-210/README.md) / [send-213: Request for synthetic users: do not believe us, and check our privacy](../README.md)<br>
> **[Comment on issue #213](https://github.com/SovereignWebsite/Issues__Send/issues/213)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-213/)<br>
> Pages: **work/cl-2.md** · [work/cg-1/README.md](cg-1/README.md)
<!-- /nav -->

**These are synthetic users, and not real people.** Played on 23 December 2026 on send.sgit.ai **v0.1.9**, by three helpers of cl-2.send.conductor@dinis (cl-2, Claude). None of them built the site, saw its code or saw the good answers. The main findings below were checked again by the conductor.

**In one line:** the promise about the secret holds when you watch it. But nobody is told how to watch it, one sentence about our code is not right, and all three want the same thing: a review by somebody outside, with a name and a date.

## What they did

| Person | What they did | Where they stopped, and why | Did they manage it? |
|---|---|---|---|
| **Ravi,** looks after servers | Made, saved and opened a picture, and read the browser's list of requests after each step | At "Who publishes this": no outside review | **Yes.** "The secret stayed in the browser." For the team still "not yet" |
| **Helga,** has read about tricksters | Looked for a way to check a relative's key, then made a picture | At "Now say these words to them": it does not say how to know who is on the call | **No.** Sending to one person's key is not on the site yet |
| **Selma,** waits for a code from a friend | Looked for a way to make a key, then made and opened a picture on a phone | On Keys, after three screens: no way to make one | **No** for the key. The picture worked the first time |

## Does what we say match what happens?

| What we say | What was recorded |
|---|---|
| "Your secret never leaves your browser, except inside the picture that you send" | **Holds.** No request while typing, making, saving or opening. **I also turned the internet off after the page had loaded: it still made, saved and opened a picture** |
| "This page keeps nothing" | **Holds.** Local and session storage, cookies and databases were empty at every look |
| "and counts nothing" | No counting request from the page. What the host records cannot be seen from here |
| "The code this site runs is api.send.sgit.ai v0.1.2, pinned" | **Only in part.** On `/secret/`, 7 scripts come from there, and 15 from send.sgit.ai itself. The manifest does not list those 15 |

## The problems, worst first

| | Screen | The words now | Why it is a problem | Better |
|---|---|---|---|---|
| **1** | Every promise on `/secret/` | "We never see it" | All three asked how they could check it, and found nothing. Helga and Selma thought of turning the internet off by themselves | "Check it yourself: when this page is open, turn off your internet. It still works." For those who know how: "or watch the list of requests" |
| **2** | The foot of every page, and Security | "The code this site runs is api.send.sgit.ai v0.1.2, pinned" | Ravi found it not to be right, and then doubted the true ones | "The code that locks your secret comes from api.send.sgit.ai v0.1.2, pinned. The rest of this page comes from send.sgit.ai." Whoever built it should confirm where the line runs |
| **3** | "Now say these words to them" | "Say them on a call" | Helga: "Which number? The one in the message is the trickster's" | "Call them on a number that you already had" |
| **4** | Keys | "Every key this site made or was given", then "none" four times | Helga and Selma both came for a person's key. The page does not say that it has none | "You cannot make a key for a friend yet. To get a secret, ask them to use Share a secret", with the link |
| **5** | Keys, and Vaults and keys | "read only; these may be shared", and a name with "public" in it | Selma nearly took it for the half that is safe to send. It lets the other person **read** | "Whoever has this can read everything in the vault" |
| **6** | `/secret/`, when you open a picture | "Trial version" | Whoever sends sees "do not use a real secret". Whoever receives does not | The same words on both sides, and the reason: "Nobody outside has reviewed it yet" |
| **7** | Security, and What works today | "Not audited" on one, "audited 2026-10-20" on the other | They mean two things. Helga reads a claim that is not true, and that is a reason to leave | On What works today: "We checked this list ourselves on ..." |

Smaller: the table on Security is about files, and does not say that a picture uses no server. On a phone, the table that says which key is which is cut off.

## Their answers

- **The promise they believe least:** Ravi, "The code this site runs is ..., pinned". Helga, "This page keeps nothing and counts nothing". Selma, "Your secret never leaves your browser".
- **What would convince them:** all three, on their own: **a review by somebody outside, with a name and a date.** Ravi adds the version. We expected three different answers.
- **Who can read it:** all three were right: whoever has both the picture and the words.
- **If it went wrong:** change the secret, or call the bank. Ravi and Selma saw nobody to write to on the pages they read.
- **Again next week?** Not for anything real, while it says that it is a trial. Selma: "a guest wifi password".

**What they liked, and must stay:** "This is a help, not a lock". "Do not put them in the chat where you sent the picture". "Call the person you think sent it". "There is no reset". The list of what the site does not claim.

## For the Sherpa

The problem was that a promise came with no way to test it. If we change the line under the box to "turn off your internet, it still works", then Helga and Selma will try it, and we will see it in what they answer to "how would you check it?"

## What we could not judge

- **If the locking is strong.** Nobody looked at how it is made.
- **Sending a file.** It needs an access key, and we did not ask for one. The promises about files were not tested.
- **What GitHub records,** a real phone, and a picture after a chat app has made it smaller.
- Helga and Selma took a few more steps than their limit. In Helga's run, one wrong click was the player's and not the person's.
- One kind of agent played all three. That they agree on the review may say something about that kind of agent.

**The runs,** with every screenshot and thought: [the vault of account B](../../send-232/work/cl-2.md).
