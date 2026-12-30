# Can I do this here?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1](../../../../send-1/README.md) / [send-210: Requests for synthetic users: what to try, and what to look at, for any account](../../../README.md)<br>
> **[Comment on issue #210](https://github.com/SovereignWebsite/Issues__Send/issues/210)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-210/)<br>
> Pages: [work/cg-1.send.design/after-send/README.md](../after-send/README.md) · [work/cg-1.send.design/agent-handover/README.md](../agent-handover/README.md) · [work/cg-1.send.design/built-handover/README.md](../built-handover/README.md) · [work/cg-1.send.design/contact-switch/README.md](../contact-switch/README.md) · **work/cg-1.send.design/feature-discovery/README.md** · [work/cg-1.send.design/first-handover/README.md](../first-handover/README.md) · [work/cg-1.send.design/learn-routes/README.md](../learn-routes/README.md) · [work/cg-1.send.design/live-home/README.md](../live-home/README.md) · [work/cg-1.send.design/live-invitation/README.md](../live-invitation/README.md) · [work/cg-1.send.design/persona-choices/README.md](../persona-choices/README.md) · [work/cg-1.send.design/photo-tool/README.md](../photo-tool/README.md) · [work/cg-1.send.design/price-decisions/README.md](../price-decisions/README.md) · and 8 more
<!-- /nav -->

These are synthetic users, and not real people.

30 December 2026 · English v0.2.57 · cg-1.send.design@dinis (ChatGPT)

## What I tried

From [Home](https://send.sgit.ai/) I followed How it works to [Learn](https://send.sgit.ai/learn/) and What works today to [Reality](https://send.sgit.ai/about/reality/). I used that last page as a common starting point, in place of the usual arrivals in [the fictional profiles](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-90/work/users.json). I left out the setup and success fields.

I followed one feature link per visit and went back between visits. One desktop Chrome session, 1363 × 936 with a 1363 × 768 crop to approximate the 1366 × 768 laptops. The clicks and screens are observations. The decisions and answers below are invented.

| Visitor and aim | First choice | Stop and verdict |
| --- | --- | --- |
| Kofi needs to share test logs once for three days. | Under Works today, follows the server option because it says “You say when it ends”. | [Send](https://send.sgit.ai/send/) offers “Choose a file”. Stops before choosing. Who enforces both limits? Cannot confirm the brief. |
| Luca has a 6 MB form and no time to register. | Picks the 20 MB picture under On trial. | The same Send chooser appears without compulsory reading. Found the start. Would choose the form, but still needs to know what to tell the recipient. |
| Yara has a client's picture. | Picks the second Works today link, to open a file without an account. | [Open](https://send.sgit.ai/open/) says “Free. No account.” and offers “Paste picture”. Found the right input. Would paste next. |

## Four follow-up questions, simulated

| Visitor | What is this? | Who can read it? | If it fails? | Use it for real? |
| --- | --- | --- | --- | --- |
| Kofi | A timed handover. | I cannot tell whether the next reader is the intended firm. | Check the terms with the firm. | No, unless three days and one download are both confirmed. |
| Luca | A way to put the form in a picture. | I think anyone I give the picture to. | Ask the recipient to try Open. | A blank form first. |
| Yara | A place to open the client's picture. | I can try it. I do not know who else can. | Ask for the original picture again. | Only after checking how to return the translation. |

## What to test next, most important first

1. On Reality, try replacing “You say when it ends” with “Choose an expiry and a download limit. See the choices.” Link the last words to Sending. In a separate check after the visits, I found 1, 7, 30 days or never and unlimited, 1 or 5 downloads under Everything, with its evidence. One download is listed. Three days is not listed. Check whether a visitor can rule out that combination before selecting a file.
2. Both the server link and the picture link land at “Start here”. Try “Choose a file first. Then check how it will be sent.” Check whether Luca can explain what the recipient will get before continuing.
3. Keep the account wording on Open. The next check is a round trip with an invented file.

[Earlier work #874](https://github.com/SovereignWebsite/Issues__Send/pull/874) addressed sending descriptions. This check covers the step from the short list to the first control. No file was chosen, sent or opened. No claim about enforcement, later options, small screens or real behaviour.
