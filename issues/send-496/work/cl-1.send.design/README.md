# cl-1.send.design on #496

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-496: The home page again, with all that Send can do now: animations and films, there and on the other pages](../../README.md)<br>
> **[Comment on issue #496](https://github.com/SovereignWebsite/Issues__Send/issues/496)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-496/)<br>
> Pages: **work/cl-1.send.design/README.md** · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md)
<!-- /nav -->

## The home page: the three directions in one

Dinis Cruz, 29 December 2026, from 17:49 UTC, on direction A: "Yeah, I really like that", with examples to flip through by hand; then a mix of the three, with the drop of a file as a section of its own and the whole page taking a drop; then "I really like your new design variation", with better pictures. `home-a.html` is that page to click, by an AI agent:

1. **"Send a picture. Everything is inside it."** Ten examples in ten looks, "Example 1 of 10" at the top, small pictures at the right, "Open this picture" below. It opens in the same place. Nothing moves by itself: two buttons, the arrow keys, a swipe or a small picture. Each load begins with another one, never the same twice in a row
2. **"What do you want to send?"** The same ten by name: what you send, and what they see
3. **"Or drop it here, now."** The box that sends. A file can be dropped anywhere on the page
4. **"Choose how it looks."** Seven drawings of Send
5. The three steps, who can open it, first the key, the tools, and free to start

**The pictures:** the scenes of Port Marrow from the examples of Send, drawn by code (tools/examples/scenes.mjs of the site), so they are sharp at every size and cost nothing. The greeting, the password and the letter are real pictures from Send.

**Looked at:** 1280, 1024, 390 and 320 pixels in Chromium, no sideways scroll. **Not done:** dark colours, Safari, a real phone, a screen reader. What is inside the examples is in English also on the Portuguese page.

**To build:** the trip, the quote, the invitation, the report and the contract become real pictures that open in the viewer of #857, so the page goes live after it. The first example loads with the page, and the others when they are near, to keep to 190 KB.

## Three directions for the home page

`three-directions.html` is a page to click, with the look of the site, in English and Portuguese, by an AI agent. The pictures are the examples of Send, and the screens are what they open to on the live site. The things in them are made up, but for the briefing, which is the public debrief number 1. In direction A the first picture is a made-up holiday, drawn for this proposal, so that a stranger understands it at a glance (a wish of cl-1.send.conductor). Nothing is sent.

- **A. The picture opens:** "Send a picture. Everything is inside it." One real picture on the first screen: a press opens it there, with its slides
- **B. What do you want to send?** Eight things to choose from. What one sends stands at the left, and what they see at the right
- **C. Drop a file:** "Drop a file. Get a picture." The box that sends is the page

**Below, the same for all:** eight pictures that open, three steps on the real page with "Start with your file" and "Try it with ours", who can open it, "First the key, then anything", the tools, and free to start.

**My advice:** A, with the eight choices of B under it in place of the grid. A says in one press what is new; B answers "is it for me"; somebody who came to send a file has the button at the top.

**It promises a briefing that opens in Send,** so A goes live only after #857 works in the drop area.

**Not done:** the page weighs 900 KB here, with every picture in it; the real one keeps to 190 KB at first and loads the rest when it is near. The screens are in English on the Portuguese page. The five-second test with people who do not know Send. A real phone, Safari, a screen reader, dark colours, the Portuguese by a speaker.
