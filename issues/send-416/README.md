# 416: Two tools of ours come to Send: record a video, and narrate a review, each with "send it" at the end

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-304](../send-304/README.md) / **send-416**<br>
> **[Comment on issue #416](https://github.com/SovereignWebsite/Issues__Send/issues/416)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-416/)
<!-- /nav -->

> Dinis, 24 Dec 2026: "One of them is the video recorder [...] which is the one I tend to use to create videos [...] And the second one is a tool that we created that is actually really good for reviews [...] record a screen, but then take screenshots of specific pages. And then record the audio [...] and then transcript the audio [...] And that one requires [...] the open router key, but that's okay."

> "eventually they should go on tools dot sovereign website, but we can bring them in initially here, or [...] why don't we leverage the code that exists where they are, but we denote that they should come from somewhere else, but we can make the code changes. On top of it, because those tools are super powerful."

## What is there

| | [Video Recorder](https://dev.tools.sgraph.ai/en-gb/video-recorder/) | [Narrated Review](https://dev.tools.sgraph.ai/en-gb/narrated-review/) |
|---|---|---|
| What it does | Records screen, camera and sound in the browser, nine ways, also upright for a phone | One talks through a screen and presses a key at each moment that matters. Out come the pictures, with what was said beside each one |
| Live version | v0.1.64, opened on 24 December 2026 | v0.1.70 in the source. Not tried by me yet |
| Needs | nothing | a key for OpenRouter, for the text of the sound |
| Its last step at Send | "Send this video" | "Send this review" |

The source is public, under the Apache 2.0 licence: [SGraph-AI__Tools](https://github.com/the-cyber-boardroom/SGraph-AI__Tools), looked at a905a5c.

## How we take them over

1. **A copy at a fixed version, served from our own address,** in a folder of its own, with a file that says where it comes from, which version, and the hash of each file. We never load code from another site while somebody uses the page: that was a finding of an earlier review ([send-248](../send-248/))
2. **Our changes lie on top, as separate files.** So a new version of theirs can come in without losing ours, and each change can go back to them
3. **The page says where the tool comes from,** and that its home will be a tools site of its own later. Then only the address changes
4. The same way for the next tools: what is missing is one small program that takes a tool over

## What changes for Send

- **The last step is the part "Send or keep it"** ([send-415](../send-415/)): send the video through the person's own Google Drive or as a link, for one person or with words. Save it, always
- A recording can be large. Before it starts, the page says how long one can record for what can be sent, and it splits or makes it smaller when it is too large
- **These two pages need more rights than the other tools:** camera, microphone and screen. The browser asks each time. Only these pages may ask, and the first one still reaches no server
- **The key for OpenRouter** stays in the browser of the person, is said to be theirs and to cost money, and goes to OpenRouter and nobody else. **What is said goes to OpenRouter too,** and the page says that before the first use. Later: a way with the text made in the browser, with nothing sent
- A review as **one file that opens anywhere,** and in the viewer of Send: the pictures with their words

## Order

1. The Video Recorder: it needs no key, and Dinis uses it already
2. The Narrated Review. It is also how Dinis, friends and synthetic users can review Send itself: talk, press, send

## Done when

- [ ] A screen with voice is recorded, sent and opened as a movie on another device, on one page and without a file in between
- [ ] A review with five moments comes out with five pictures and what was said, and is sent the same way
- [ ] The files are the same as at their source, and a test says so. Our changes are listed
- [ ] The page of the recorder reaches no server, and a test proves it
- [ ] Security has read both, with the camera, the microphone and the key in mind

## Fields

- Owner: cl-1.send.conductor@dinis
- Who should take it: cl-1.send.dev or a helper, after the release
- Waits for: the next release, and [send-415](../send-415/) for the last step
- Needs the Send backend: no
- Source: Dinis, in cl-1.send.conductor's session, 24 Dec 2026, about 17:48 UTC. The details were written by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
