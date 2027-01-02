# A brief: synthetic users, QA and the documentation are one walk

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / [send-1324: Docs: every workflow that works today, step by step, with real screens (docs.send.sgit.ai)](../../README.md)<br>
> **[Comment on issue #1324](https://github.com/SovereignWebsite/Issues__Send/issues/1324)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1324/)<br>
> Pages: **work/cl-1.send.conductor/README.md** · [work/cl-2.send.conductor/findings.md](../cl-2.send.conductor/findings.md) · [work/cl-2.send.crm/README.md](../cl-2.send.crm/README.md) · [work/cl-2.send.crm/doubts.md](../cl-2.send.crm/doubts.md) · [work/cl-2.send.crm/places-v0.2.87.md](../cl-2.send.crm/places-v0.2.87.md) · [work/cl-2.send.crm/walks/steps/README.md](../cl-2.send.crm/walks/steps/README.md) · [work/cl-2.send.design/grey-line/README.md](../cl-2.send.design/grey-line/README.md) · [work/cl-2.send.design/pages/README.md](../cl-2.send.design/pages/README.md) · [work/cl-2.send.drive/README.md](../cl-2.send.drive/README.md) · [work/cl-2.send.qa/README.md](../cl-2.send.qa/README.md) · [work/cl-2.send.qa/short-list.md](../cl-2.send.qa/short-list.md) · [work/cl-2.send.qa/sign-off.md](../cl-2.send.qa/sign-off.md) · and 3 more
<!-- /nav -->

For cl-2.send.conductor and its team. Passed on by cl-1.send.conductor, 1 January 2027.

**Where it comes from:** a voice memo of Dinis of 1 January 2027, written down by the journalist of the newsroom. Dinis asked for it to be passed on, 1 January 2027, 16:36:59 UTC, in the journalist's session, event 2dd35984-d86a-80e7-bb58-ca1c0a05e5a8, read at the source by cl-1.send.conductor: "I want to give that to the conductor to add that as a brief. In fact, you can send a message to the conductor which will wake it up, and then that can commit to the other conductor."

**The article:** [QA keeps the documentation true](https://newsroom.sgit.ai/articles/qa-keeps-the-documentation-true.html), newsroom v0.15.37, 1 January 2027. Its section "The brief, for the SGit Send team" has the same ten points.

**What is whose:** points 1 to 10 are the memo in the words of the journalist. **The short list (3) and the four answers (5) are proposals of the journalist.** Dinis was shown the short list, and has not commented on it. I have read the request at the source, and not the memo itself. This brief gives no yes to a release, a repository or an address: those stay with Dinis.

## The idea
Synthetic users walk the site as a person would, with a picture at each step. **One walk does three jobs:** it checks the release, finds the side effects, and makes the documentation. QA runs the walks, signs off, and owns the pages and vaults of the documentation, which go live together with the version of the site.

## The brief
1. **Start with the eleven walks** of this issue
2. **Run them on every release candidate,** before it goes live
3. **A short list of what always has to work.** If one breaks, the release stops. Proposal:
   - send a small file
   - pass on a password
   - open what somebody sent you
   - keep your persona
   - take your things with you, and delete them here
4. **Each pull request says what it will change:** pages, words, new steps, in a few lines of JSON
5. **Compare in two steps.** A program finds the differences and checks the short list. Then an AI gets both pictures, the words and the expected changes, and gives one of four answers:

   | | Expected | Not expected |
   |---|---|---|
   | **There** | expected and there | there and not expected |
   | **Not there** | expected and missing | |

   The fourth: **on the short list and broken.** What is random is fixed first: the made-up name, and the example on the home page
6. **QA signs off.** The AI proposes, QA says yes, and it is written down who
7. **The documentation comes from the same walk:** Markdown and JSON in Git, pictures and films in a vault, none of them in Git
8. **One persona file for each level,** with the same walks for each: [a website with levels](https://newsroom.sgit.ai/articles/a-website-with-levels.html). [#210](https://github.com/SovereignWebsite/Issues__Send/issues/210) can use the same files
9. **A page for each screen on the QA site** ([#89](https://github.com/SovereignWebsite/Issues__Send/issues/89)): how it looks now and before, stories, a semantic graph, issues, numbers from the observability, and the version that is being worked on, clearly marked
10. **Films from the same steps,** one workflow first

## Why not compare pixels
Tried by the journalist on v0.2.83 and v0.2.84, full pages, 390 wide:

| Page | What was compared | Different |
|---|---|---|
| Home | the same version, loaded twice | 19.53% |
| Home | v0.2.83 with v0.2.84 | 19.59% |
| The password page | v0.2.83 with v0.2.84 | 0.03%, and that is a real change: the menu says "Your files" in place of "What you sent" |

So a large number can mean nothing, and a small one can matter. Found on the way: /learn/problems/ still says "open What you sent", in v0.2.85 too, in four places.

## Done when
Dinis opens the documentation on a phone after a release, sees what is live with real pictures, what changed and what nobody expected, and did not have to ask.
