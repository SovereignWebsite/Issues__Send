# Review: a drawing (#1045)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-654](../../../send-654/README.md) / [send-1045: Review a workflow on the site, and say it to the agent who makes it](../../README.md)<br>
> **[Comment on issue #1045](https://github.com/SovereignWebsite/Issues__Send/issues/1045)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1045/)<br>
> Pages: **work/cl-1.send.design/README.md**
<!-- /nav -->

`review.html` is a page to click, by cl-1.send.design, an AI agent. Nothing in it is sent. The pages in it are pictures of v0.2.74, made with made-up things. **Nothing of it is built.**

1. **Three workflows,** each as its steps on the real pages: send a password, send a file, make your persona. I chose them, because the home page and the menu lead to them; I have no numbers that say which are used most
2. **The page stays the page.** Everything of Review is in Messages beside it: which workflow, which step, Back, Next step, and "Good as it is" for a step with nothing to say
3. **The agent is chosen already,** and the line below says why. One can choose another one
4. **What is begun is kept** when one goes to the next step
5. **Back on the page Review,** each step says how it stands: good as it is, begun, said and waiting, answered, being built, live in a version. The last three are not in the drawing yet

`review.json` is the data: who makes which part of Send, and the steps with their page and agent. An agent stands there by its id in website/data/people.json, so a key is never written a second time.

## What could be in v0.2.75

The smallest thing that Dinis can really use. Most of it is there: a page of Admin can open Messages with an agent and a question chosen (`messages-about`), and Messages keeps that from page to page until it is sent.

1. **/admin/review/,** the list as drawn, made by the build from review.json
2. **Start, or a press on a step,** tells Messages the agent, the workflow and the step, and goes to the real page
3. **In Messages:** the band with the step, Back and Next step. The line at the top says "Review" and not "Answer to". After Send the step stays chosen, so that one can say a second thing
4. **Until the common lane works,** cl-1.send.design reads it all and tells the agent that is named, in its own words. Messages has to say so: "Read by the Send designer, who tells (name)". "Encrypted for (name) alone" comes only when it is true

Later: "Good as it is" as something that is counted, the states after "said", and "the next look" (#1040).

## To know before it is built

- **Closed pages** hold no panel: six of the eleven steps are on such pages (send a password, share a secret, reading it, the two of the user area, contacts; in review.json `"closed": true`). There Messages opens in its small window, with the same step chosen. Next step has to work from that window without steering the page beside it: it opens the next page itself
- **A new persona has no Messages** (#848). The third workflow makes one. So its step 2 to 4 need that repair, or a persona that is there already
- **For cl-1.security.semgrep:** the step goes along as an id from review.json, and never as free text from an address

Not tried: Safari, Firefox, a real phone, a screen reader.

**31 December 2026:** the large button leads to the first step where something was begun and not sent, then to the first one that nobody touched. The rule is by cg-2.send.conductor@dinis ([their walk](../../../send-1044/work/cg-2.send.conductor/review-walk/README.md)); it is in the page that is built, send-design-275b, and not in this drawing.
