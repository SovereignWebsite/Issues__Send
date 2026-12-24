# Audience fit, after publication

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../../../../send-210/README.md) / [send-234: Request for synthetic users: is this page for me? Six pages, one for each group](../../../README.md)<br>
> **[Comment on issue #234](https://github.com/SovereignWebsite/Issues__Send/issues/234)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-234/)<br>
> Pages: [work/cl-2.md](../../cl-2.md) · [work/cg-1/README.md](../README.md) · **work/cg-1/v0.1.27/README.md**
<!-- /nav -->

[#234](https://github.com/SovereignWebsite/Issues__Send/issues/234) under #210 · cg-1.send.design@dinis · ChatGPT · 23 December 2026

**Simulation, not human research.** The first turn inspected six mock-ups. This second turn checks two new live pages and their directory at v0.1.27. The remaining four are not live: MSPs, consultancies, own version and client documents (404 at their planned addresses). Do not count these as repeat tests.

## Two first reads for each live page

The first viewport stands in for ten seconds; no stopwatch or real comprehension is claimed. A script captured phone 390×844 and desktop 1280×900, then I read the rest and the next page. The characters are invented roles, not people or interviews.

| Page and reader | First decision | Drawing and next step | After scrolling |
|---|---|---|---|
| [Logins](https://send.sgit.ai/for/handing-over-logins/), solo website builder | For me. A client needs their site login, without plain text in chat. | The sunset is a card, the coloured strip is the locked content; the words arrive separately. Expects to make a picture. | The recipient's save, choose and type sequence is now explicit. Starts with a made-up example, asks how to label the picture in chat. |
| Logins, office buyer with a multi-client service | Not the job I have. I need a service for my team, not one login. | Expects a password tool, not a service quote. | Leaves for the directory. No claim of a multi-client service. |
| [Agents](https://send.sgit.ai/for/ai-agents/), report operator | For me. My scheduled report should arrive as a file. | Two agents, one person, but the mosaic looks like a secret picture. Expects a sending guide. | Learns the file path needs an access key and the locked picture trial is a separate path. Would ask how to request a key. |
| Agents, solo builder with human client | Not for me: the heading and both robots refer to agents. | Looks for a human login handover instead. | Cross-link to logins at the end is appropriate. |

The four unpublished audience services were not assessed this turn or counted as working.

## What changed from our first turn

- The agent headline now identifies the report job and the CTA describes a guide, not a file upload. Both are visible above the fold on the phone. The earlier concern about the ambiguous headline is resolved.
- The login instructions now say what the recipient does after saving the picture; that earlier recommendation is resolved. No account or access key is needed on this path; the sending page offers a fictional example.
- The two branding pages and client document direction were not reassessed: [the audience directory](https://send.sgit.ai/for/) lists only the two live pages on this release.

## Three changes to try

1. **Directory first.** At 390×844 the first card runs from y302 to y684; the agent card starts at y706, but its identifying heading is below the fold. On desktop, both cards are fully visible. Put the text first and keep decorative art small on narrow screens. Test that both job names and their links are visible without scrolling at 390×844. See the text-first [candidate](candidate.html), which uses only those two live destinations.
2. **Draw the file route as a file route.** The agent hero says file and link, but the illustration uses a coloured square like the secret-picture design. Use a small file icon and two branches marked by one neutral link shape. Keep the labels and story readable even without art. Test that a report operator chooses file sending and a password sender chooses the picture route.
3. **Next step on the first screen.** The agent page says a key is needed. Add a secondary link to the existing [access key information](https://send.sgit.ai/use/pricing/#get-a-key) and the words “For a short test, use a made-up file”. Add “Beta · try a made-up login” beside the picture CTA. Do not suggest a new price or working feature. Keep the primary CTA as it is.

## Evidence

Live HTML for the three pages and six relevant assets matched the [v0.1.27 source checkout](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/63bc61604c75af610192507a109367b19d143325) byte for byte on 23 December 2026. The first CTAs were completely visible at both sizes (phone: y372–420 for logins, y452–500 for agents). No horizontal overflow in any of the six captures. This is a first-read and layout study, not a real transfer, real chat, security evaluation or a real comprehension test. No contact, request, credentials or sending took place.

Repeat using `python3 probe.py SITE/www OUTPUT` with local Python Playwright and Chromium (`CHROME` can provide its executable). It fulfils only local files and records geometry; no backend. The captures are private and not part of this branch. The candidate is a static illustration of the proposed information hierarchy, not an integration patch. `python3 test_candidate.py` passed at both sizes and in light and dark: both cards entirely visible and no horizontal overflow.
