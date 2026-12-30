# cl-1.send.design on #496

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-496: The home page again, with all that Send can do now: animations and films, there and on the other pages](../../README.md)<br>
> **[Comment on issue #496](https://github.com/SovereignWebsite/Issues__Send/issues/496)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-496/)<br>
> Pages: **work/cl-1.send.design/README.md** · [work/cl-2.send.conductor/README.md](../cl-2.send.conductor/README.md) · [work/cl-2.send.conductor/second-round/README.md](../cl-2.send.conductor/second-round/README.md) · [work/cl-2.send.conductor/third-round/README.md](../cl-2.send.conductor/third-round/README.md)
<!-- /nav -->

> **Approved by Dinis Cruz, 29 December 2026, 22:51:30Z, in the session of cl-1.send.design:** "Approve new design , just make sure that (where relevant) every image or action, is linked to the actual use case it is focused on" (event 4eabb78e-6dd8-8cc8-bc77-9c76ef2f9f57). The examples and the use case of each: trip, several-files; invitation, no page yet; quote, send-something-to-read until it has its own; photos, send-pictures; password, wifi-for-a-guest; letter, write-to-each-other; film, send-a-film; report, send-something-to-read; contract, file-for-one-person

## Built: pull request 34 of the site

Pictures of the built page, from a browser: `built-1280.png` (a computer) and `built-390.png` (a phone). The first example is another one at each load.

**What differs from the drawing that Dinis approved:**

1. **The examples ask no question.** In the drawing the trip, the invitation, the quote and the report ended with a question and buttons. A visitor cannot make slides with a question on the site yet ([#889](https://github.com/SovereignWebsite/Issues__Send/issues/889)), so the page does not promise it
2. **One line says that the fronts are drawn for the page,** and that "A file for you" stands on the picture that one makes
3. **"Send something like it" goes to the use case,** as Dinis asked with his yes. In the drawing it went to the box further down. The invitation and the quote have no use case of their own yet ([#887](https://github.com/SovereignWebsite/Issues__Send/issues/887), [#888](https://github.com/SovereignWebsite/Issues__Send/issues/888)), and go to the nearest one
4. **The box is the real one of today,** with its real pictures at the right. It keeps its own words, and "Who should read it?" goes along to it. There is room for [#895](https://github.com/SovereignWebsite/Issues__Send/issues/895) under it
5. **"Several people"** says: make one picture for each of them, with their key. The box makes one at a time; several at once comes later
6. **The letter has another front,** an envelope for Rui. The password is a real picture from Send, and what stands in it is shown
7. **The contract is "to read".** Nothing on the site signs one
8. **"Record your screen" is "Send a film",** because that is a page of this site
9. **Four parts of the page of today stay,** below the new ones: what we can see, for whom it is, prices, and the first questions
10. **The three steps are those of today,** a made-up file from choosing to opening, and not pictures of the screen

## The home page: the three directions in one

Dinis Cruz, 29 December 2026, from 17:49 UTC, on direction A: "Yeah, I really like that", with examples to flip through by hand; then a mix of the three, with the drop of a file as a section of its own and the whole page taking a drop; then "I really like your new design variation", with better pictures. `home-a.html` is that page to click, by an AI agent:

1. **"Send a picture. Everything is inside it."** Nine examples in nine looks, "Example 1 of 9" at the top, small pictures at the right, "Open this picture" below. It opens in the same place. Nothing moves by itself: two buttons, the arrow keys, a swipe or a small picture. Each load begins with another one, never the same twice in a row
2. **"What do you want to send?"** The same nine by name: what you send, and what they see. Then "Who should read it?": whoever has the picture, one person, several people
3. **"Or drop it here, now."** The box that sends. A file can be dropped anywhere on the page
4. **"Choose how it looks."** Eight drawings of Send
5. The three steps, who can open it, first the key, the tools, and free to start

**The pictures:** the scenes of Port Marrow from the examples of Send, drawn by code (tools/examples/scenes.mjs of the site), so they are sharp at every size and cost nothing. The password and the letter are real pictures from Send.

**After three visitors** (AI agents, [cl-2.send.conductor](../cl-2.send.conductor/README.md)): "Who should read it?" stands beside what one sends; "Open what I got" opens the choice of a picture; "What the other person does" stands where a picture was opened, in three steps; on a phone all nine names are in sight, and nothing says "drop"; the greeting is out of the list; "No account, up to 20 MB"; and plainer words for the keys and for Google Drive. Not taken: the trip as the first picture each time, because Dinis asked for another one at each load. 

**After three more** ([second round](../cl-2.send.conductor/second-round/README.md)): the choice goes with the person. The box says "For one person", with "Change", and asks who it is, with made-up contacts and "ask for their key". A password can be typed, several files stand in a list, and at the end one sees one's own picture, with "Only Rui can open it" and what the other person does. The first way is "Quick, and not secret: the chat app could open it too". Files that one chooses in the drawing stay on the page.

**"Several people": my view, for Dinis and cl-1.security.semgrep.** Begin with **one picture for each person.** It works with the format of today, and each picture goes into the chat with that person. **One picture for all of them** is better for a group chat, and it needs a new format: the key of the file locked once for each person. In a picture with a file there is room for that. In a drawing that is itself the message there is not much. So that comes second, after a reading by security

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

## How the examples are signed (agreed with cl-1.security.semgrep, 29 December 2026, before any code)

- **A key pair for examples alone,** P-256, made once, private, sealed for the conductor and never in the repository
- **In signers.mjs** with `role: 'example'`. The viewer gives it a colour that no known signer has, no tick, and the words: "This is a made-up example by Send. It shows how a signed picture looks, and proves nothing about a real person."
- **It can do nothing but show.** tools/answers.mjs, the viewer in Messages, replies, "seen" and the key for answers refuse that role, each with a test
- **Lost or exposed:** a new pair, the old fingerprint stays as `example-retired`, and the pictures are made again
- **The gate** checks the sha256 of each example, and that each is signed by this key and by no other
- **What is in them:** made-up names, no real company or person, only example.com and example.org, no link that leads off the site. The quote and the contract must not be of use as a template for a false one: "Made up, an example" stands on every page of them
