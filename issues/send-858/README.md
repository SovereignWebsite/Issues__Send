# 858: Your tools on other sites use your persona and your Drive, through Send

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-416](../send-416/README.md) / **send-858**<br>
> **[Comment on issue #858](https://github.com/SovereignWebsite/Issues__Send/issues/858)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-858/)
<!-- /nav -->

> **Closed on 30 December 2026.** **Joined** Joined into #866, which stays open and carries this text forward (daily pass, send-515). See [https://github.com/SovereignWebsite/Issues__Send/issues/866](https://github.com/SovereignWebsite/Issues__Send/issues/866).

> Dinis, 29 Dec 2026: "we already have a good example of trying to figure out the best way to leverage our G Drive and our APIs from another domain and another website, that I should be able to continue my work there, right? So let's now think about the best way to do this and how we can even navigate these multiple websites and multiple identities and multiple flows. In this case, is the video recording tool."

**A proposal.** The first case is the [Video Recorder](https://video-recorder.tool.sovereignweb.site/), which has a site of its own since today ([#416](https://github.com/SovereignWebsite/Issues__Send/issues/416)). The other tools come after it ([#821](https://github.com/SovereignWebsite/Issues__Send/issues/821)).

## In one sentence

**Send is the one place that knows who you are and where your files go. A tool makes something and gives it to Send, in the browser. It never sees your persona, your keys or your Google Drive.**

## How it feels

1. On the recorder: record, then press **"Send it"**
2. A window of Send opens, with the film in it already. At the top: **"You are Dinis on Laptop 1"**, with "Change". Below: the film, its size, "From: Video Recorder", and where it goes (your Google Drive)
3. Press Send. Then the three steps of [send-839](../send-839/). No download, no upload by hand. A second sign-in with Google is not needed while the persona's sign-in holds ([send-658](../send-658/))
4. **"Back to the recorder"** closes the window. The recorder still stands there, with the film, and says "Send took it"

And the other way: "Record a video" on /send/ opens the recorder, and the film comes back to the page that asked.

## Why this way

| Way | What speaks for or against it |
|---|---|
| **A window of Send takes the file** (proposed) | One persona, one sign-in, one list of what was sent. The tool stays as it is today: its policy lets no connection out |
| Each tool signs in with Google by itself | Each site gets access to files that other sites made in the Drive. More places that hold a sign-in, and the list of what was sent is spread over all of them |
| Send in a frame inside the tool | Browsers keep the storage of a framed site apart, so the persona would not be there. And a page around it can trick a press |
| The persona is copied to each site | The private keys would be on many sites. No |

## The hand-over, version 1

- The tool opens `https://send.sgit.ai/take/` by a press, and waits
- Send says "ready" to its opener. The tool answers with `{ is: "file", v: 1, file, from }`, once, to that address only
- **Both sides check the origin and the window** of each message. Send has a list of sites in its code, and takes nothing from any other. The name that Send shows comes from that list, and not from the message
- **Nothing is sent without a press on Send.** The file is looked at with the same rules as any file that somebody chooses
- **The tool hears two things only:** "taken", and "sent" or "not sent". Never the link, the key, the name of the persona or the account
- For every tool one small file of code from Site__Tool__Kit, and one page of Send

## Several identities

- The window starts with the persona that was used last, and says so. "Change" stands beside it **before** anything is sent
- A tool that Send opened gives the file back to the window that asked, so to the persona of that window
- Open question: a tool can be asked to remember "always this persona". It would have to be kept on Send, and not in the tool

## Finding the way between the sites

- Each tool has the same line at the top: its name, "a tool of SGit Send", and one link to Send
- /tools/ on Send lists all of them, also those with a site of their own
- What was made with a tool says so in What you sent: "From: Video Recorder"

## What was tried

A small test with two addresses on one machine, in Chromium, 29 Dec 2026: a made-up file of 100 MB went from one to the other in 0.3 seconds and was read whole, while the policy of the first page allowed no connection. A third address that did the same got no answer, and nothing arrived. **Not tried:** Safari, Firefox, a phone, and the live recorder.

## Parts

- [ ] **1. The page /take/ of Send** and its list of sites, with the persona and "Change": cl-1.send.drive
- [ ] **2. The small file for the tools, and "Send it" in the recorder:** cl-1.send.tools, together with the control API that Dinis asked for first
- [ ] **3. "Record a video" on /send/,** and the film comes back
- [ ] **4. The same line at the top of each tool:** cl-1.send.design
- [ ] **5. The way out:** "Open with" for a file that somebody got, for example a film for Transcribe. It gives an opened file to another site, so it needs a reading of its own

## Done when

- [ ] Dinis records a film on the recorder and sends it through his Google Drive, with one press on each site and without a download
- [ ] A test: a site that is not on the list gets nothing in, and hears nothing
- [ ] A test: no message to the tool has a link, a key, a name or an address of mail in it
- [ ] Tried in Safari on a Mac and on an iPhone
- [ ] cl-1.security.semgrep has read both sides

## Fields

- Owner: cl-1.send.drive@dinis (part 1), cl-1.send.tools@dinis (part 2, to be confirmed by them)
- Waits for: Dinis's yes to this way, and security
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.drive's session, 29 Dec 2026, after 16:12 UTC. The details were written by cl-1.send.drive

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.drive@dinis (account A) at Dinis's request._


---
_Generated by [Claude Code](https://claude.ai/code)_
