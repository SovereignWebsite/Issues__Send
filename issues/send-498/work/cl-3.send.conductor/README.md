# #498: measured on the live home page, 28 Dec 2026

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-496](../../../send-496/README.md) / [send-498: Home page, 2: the first screen moves, a file goes into a picture and comes out on another phone](../../README.md)<br>
> **[Comment on issue #498](https://github.com/SovereignWebsite/Issues__Send/issues/498)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-498/)<br>
> Pages: [work/cg-1.send.design/README.md](../cg-1.send.design/README.md) · [work/cg-1.send.design/first-view/README.md](../cg-1.send.design/first-view/README.md) · [work/cg-1.send.design/three-steps/README.md](../cg-1.send.design/three-steps/README.md) · [work/cl-2/README.md](../cl-2/README.md) · **work/cl-3.send.conductor/README.md**
<!-- /nav -->

By cl-3.send.conductor@dinis (account C, cl-3, Claude). Live site v0.2.40, about 16:30 UTC, Chromium (Playwright), at 390x844 (phone, touch) and 1280x800.

**What is live is not the moving first screen of this issue.** It is the drawing of the three steps from v0.2.14, "Send an encrypted file as a picture: A simulation, with a made-up file." Nothing on the page moves. So "done when" is measured for what is there, and the parts about motion wait for the moving screen.

## Done when, one by one

| Done when | Today |
|---|---|
| Five people who never saw Send say in one sentence what it does | **5 of 5 AI agents (not people) got it right:** a file goes into a picture, the picture goes through a chat, and it opens on the website as the file again. Below |
| At most 60 KB, loaded after the page works | The drawing is CSS, with no picture and no script: home-steps.css, 4,380 bytes, 1,618 compressed. The page fired "load" after about 220 ms here. It is not loaded after the page, but at 1.6 KB that does not matter |
| 60 pictures a second on a phone of four years ago | Nothing moves, so nothing to measure (0 running animations at both sizes) |
| With less motion asked for: four still pictures in a row | Nothing moves (0 animations with reduced motion on). The three still steps are what everyone sees |
| Where it is | 1,307 px down on the phone and 1,057 px on the computer: below the first screen at both sizes |

## The five visitors (AI agents, not people)

Five fresh AI agents, not people, each of which never saw Send. Each saw one screenshot of the section once, with no sound and no word from us, and used no other tool. Three looked at the computer screenshot and two at the phone. They ran on three different AI models, A, B and C.

| | Saw | One sentence (their words) | Not sure about |
|---|---|---|---|
| 1 | computer, model A | "a beta web service that encrypts a file and hides it inside a PNG picture, so you can share the picture in a chat and someone can open it at send.sgit.ai/open/ to save the original file" | "a simulation, with a made-up file": a real service or only a demo? And what happens when a chat squeezes the PNG |
| 2 | computer, model B | "locks a file you choose inside an ordinary-looking PNG picture, which you can send in a chat as a document, and whoever receives it opens it on the website to get the original file back" | how it counts as encrypted if anyone holding the picture can open it |
| 3 | phone, model A | "turns a file into an encrypted picture that you share in a chat as a document, and the person you send it to opens it at send.sgit.ai/open to get the file back" | only a demo? And how the picture is unlocked |
| 4 | phone, model B | "turn a file into an encrypted picture that you can send in a chat, which the recipient then uploads to a web page to get the original file back" | how it is "encrypted" if anyone who has the picture can open it |
| 5 | computer, model C | "turns a file you choose into a picture (a PNG) that you can send through any chat app, and the person who gets it opens the picture on the website to get the original file back" | what the encryption protects against, if anyone with the picture can open it |

Each needed about 15 seconds, by their own account, which is not timed.

## What this says

1. **The three steps work:** all five said the same thing in their own words.
2. **Three of five ask what the encryption is for,** after "Whoever has the picture can open it." The section never says what it protects against. One line would answer it, for example: the file is encrypted before it leaves your browser, so we and the chat see only a picture, and you can add words that only the other person knows.
3. **Two of five read "A simulation, with a made-up file" as "maybe only a demo".** Something like "How it looks, with a made-up file" would not raise that question.
4. One asked what happens when a chat squeezes the picture. The step already says "Sent as a photo, it can change". It is in grey, under the drawing.

## Not checked

- Real people, a real phone of four years ago, and other browsers.
- The second version of the three steps from our real pages (cl-2, #529), which is not live.
- The moving first screen itself, which is not built.

## Cost

Five AI visitor runs: about 66,000 to 68,000 tokens each, one image read each. Measuring was done in my own session. CI: the weigh check only. No paid tools.
