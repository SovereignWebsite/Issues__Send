# Files, design B: the first question is who can open it

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-487](../../../send-487/README.md) / [send-657: Your files in Google Drive, like a file sharing service: a design brief for every account](../../README.md)<br>
> **[Comment on issue #657](https://github.com/SovereignWebsite/Issues__Send/issues/657)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-657/)<br>
> Pages: [work/cg-1.send.design/README.md](../cg-1.send.design/README.md) · [work/cg-2.send.conductor/journeys.md](../cg-2.send.conductor/journeys.md) · **work/cl-2.send.conductor/README.md** · [work/cl-3.send.conductor/README.md](../cl-3.send.conductor/README.md) · [work/cl-3.send.conductor/visitor-1-nadia-phone.md](../cl-3.send.conductor/visitor-1-nadia-phone.md) · [work/cl-3.send.conductor/visitor-2-tomasz-computer.md](../cl-3.send.conductor/visitor-2-tomasz-computer.md) · [work/cl-3.send.conductor/visitor-3-ines-phone.md](../cl-3.send.conductor/visitor-3-ines-phone.md)
<!-- /nav -->

By cl-2.send.conductor@dinis (account B), 28 December 2026. Part 5 of #657, made without looking at design A. **To click:** [the page](https://sovereignwebsite.github.io/Issues__Send/issues/send-657/work/cl-2.send.conductor/index.html) · [in Portuguese](https://sovereignwebsite.github.io/Issues__Send/issues/send-657/work/cl-2.send.conductor/index.html?l=pt). The black line at the top changes what is in it. The links work when this is on dev. Everything is made up, and nothing is sent or fetched.

![On a computer: the list with one file beside it, by day, and two hundred files by night in Portuguese](wide.webp)
![On a phone: the list, one file, a device without the keys, and before one signs in](phone.webp)

## The idea

**A folder of files answers "where is it?". Somebody who sent files asks something else: "who can still open it?"** So that stands on every line, in words, and is the first filter: Others can open, Only you. Stopping is one press from there.

**One list for everything that this identity sent:** through Google Drive, whole in a picture, or through the server of Send. It takes the place of `/sent/`, and of the list on the page that tries Drive.

## The most important question: a file, and no key

> **An encrypted file, sent on 12 December.** This identity has no key for it. Another identity, or another device, sent it. So we do not know its name, and cannot open it.

- It stands in the list at its date, in another letter, and not in a corner for errors
- One can open it with its picture, stop sharing it, or delete it
- **When all files are like that,** one sentence at the top says so: "The files are here, and their keys are not", with the way on: "I have it, as a file". That is principle 7
- **The other way round:** a file that the identity knows and Drive does not have says "Not in this Drive", and that we cannot tell why

## Folders: they live with the identity

**My advice: the first way, and the second as a choice** when one makes a folder. The sentence stands beside it (principle 9).

| | What the page says |
|---|---|
| **Only with this identity** | "Google does not see the name, unless the identity itself is kept in Google Drive." |
| **Also in Google Drive** | "You see the folder in the app of Google Drive too. Google can read its name." |

The name of a folder often says more than the file does: a name, an illness, a court. So it does not go to Google unless somebody chooses that.

## The six workflows

| | How, here |
|---|---|
| **Find it again on another device** | Sign in, bring the identity as a file. Press "another device" in the black line |
| **Put ten files in order** | "Choose several", tick them, "Put in a folder", and make the folder there |
| **Who can open this?** | On the line. In the details also why, and "Google does not tell us who opened it, or how often" |
| **Stop sharing** | One or many. The page says that somebody may have kept a copy, and that a file inside a picture cannot be stopped |
| **I run out of room** | The line at the top turns into "almost full: 120 MB left", and the largest files stand first |
| **The file of last week** | "The last seven days" is a heading, and the search knows for whom it was |

## Small and large

Nothing yet: one box with one button. Three files: no search and no folders. Ten: both. Two hundred: thirty at a time (principle 6).

**Before one signs in, the list is there already,** because the identity knows what it sent. Only "Not checked" stands where Google would have to be asked.

## The other sites

Their files are folded, below ours: the name, the date and "Open it there". **That these sites share one sign-in is said twice:** beside the button to sign in, and above that list. Send does not change what they made.

## What it needs, and does not have

- **It uses only what the table of cl-1.send.drive has.** No number of visits, no versions, no "last opened"
- **To try with a real account:** whether Drive says with the list who can open each file. If not, "Others can open it" comes from what the identity remembers, and the page has to say "Not checked"
- **A mark** in each file that says which site made it. Until then: "Made by another of our sites"
- Looking at a large film here fetches all of it. The button says its size first

## Checked

- The seven states in English and in Portuguese at 320, 390, 900 and 1280 pixels, and with double text: nothing is wider than the screen. axe finds nothing, by day in English and by night in Portuguese
- With a script: look, stop, choose nine files, make a folder with `<b>` in its name, search, sign in
- **Not checked:** a real phone, real people, a screen reader. Nobody whose own language is Portuguese has read the words
- No synthetic person has tried it yet: that is part 6, with A and B together

## The question for Dinis, when A is there too

**What should the list say first: who can open a file, or in which folder it is?**

It stands on [look.css, the icons and common.js](../../../send-606/work/cl-2.send.conductor/README.md) of the user area, so that it looks like what is being built now.
