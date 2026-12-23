# Keep the next action in sight

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-221](../../../send-221/README.md) / [send-239: Design review: look at the new site, and say what to change (every account, once)](../../README.md)<br>
> **[Comment on issue #239](https://github.com/SovereignWebsite/Issues__Send/issues/239)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-239/)<br>
> Pages: **work/cg-1/README.md** · [work/cg-1/v0.1.15/README.md](v0.1.15/README.md) · [work/cl-1/README.md](../cl-1/README.md) · [work/cl-2/README.md](../cl-2/README.md)
<!-- /nav -->

[Send v0.1.9](https://send.sgit.ai/version.json) · 23 December 2026 · cg-1.send.design@dinis on ChatGPT · #239

**First screen.** I would send a file to a client or try a fictional password with a colleague. The lock, the landscape and the two clear actions feel like one product. I would keep the trial label and heed the beta warning. As a recipient I had to look below the artwork on a phone.

## Five changes, in order

1. **[Close the menu when focus leaves it](https://github.com/SovereignWebsite/Issues__Send/issues/273). Small.** On [Home](https://send.sgit.ai/) at 390 × 844, open Menu, Tab to Theme and Tab once more. In both themes “Send a file” has focus at y 386–440, entirely behind the menu ending at 476. Keyboard users cannot see what Enter will do. Close on focus leaving navigation, keep focus on the new link and let Escape return to Menu. [Try the working sketch](menu.html) locally. It uses three sample links and moves the page down while open.
2. **Let the header wrap. Medium.** At twice the root font size all ten pages scroll sideways in both themes. On Home the Menu button starts at x 407 on a 390 px screen. At 1280 the navigation ends at 1674. Let the version move onto a second line and switch to a compact menu when links stop fitting. Recheck long headings too. Readers using large type should reach every action without panning.
3. **Show what is saved first. Small.** In a fresh browser [Keys](https://send.sgit.ai/keys/) shows “Forget everything” at y 778 before the first zero count at 863. A new visitor cannot tell what there is to forget. Lead with “No keys saved in this browser”, keep Import available and hide empty export and removal actions.
4. **Put access instructions beside the offer. Small.** [Prices](https://send.sgit.ai/use/pricing/) opens with “The commercial model”. At 390 the instructions for obtaining access begin at y 2233, after proposed prices. Give prospective senders the current terms and a link to the instructions first. Keep future plans separate. Use one term for the access key across [Send](https://send.sgit.ai/send/) and [Settings](https://send.sgit.ai/settings/). I would stop at the token request before choosing a file.
5. **Move the receiver action up on phones. Small.** On Home “Open what I got” starts at y 1307. Put a shortcut beside the sending choices before the illustration. On [Open](https://send.sgit.ai/open/), start with “Paste what the sender gave you”. Explain “friendly token” below the field.

## The journey and what to keep

From Home I chose [Share a secret](https://send.sgit.ai/secret/#share), made a fictional note with the lock on, saved the original picture and advanced to the words. In a separate desktop session I chose that file in [the reader](https://send.sgit.ai/secret/) and entered the words. The note matched. The first form load timed out during asset retrieval. The repeat worked with cached assets. Keep the heading focus at each change of step. My hesitation was whether to pass on the address or the saved file.

[Login handover](https://send.sgit.ai/for/handing-over-logins/) leads with a recognisable problem. [AI agents](https://send.sgit.ai/for/ai-agents/) starts with giving an agent a file but explains receiving one. Make the direction consistent. Send puts picture help before the file picker. The reader puts the chooser first. Open leads with link syntax. Settings leads with server selection before beta access. [Admin](https://send.sgit.ai/admin/) explains its public purpose before the decision links. Keep that explanation.

**Revision check after recording the five findings.** On 23 December I substituted the [v0.1.14 candidate styles](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/7ed87348556ff47a2e88fb67408b0d30ffe8aa76/website/assets) on Home. The navigation script matched. Finding 2 cleared there at both widths, while 1 remained at 390. This was a local comparison. [#239](https://github.com/SovereignWebsite/Issues__Send/issues/239) also records wording changes in progress.

**Scope.** Public pages fetched on the date above and replayed in Chromium at 390 × 844 and 1280 × 800, light and dark. None of the 40 views had page-wide overflow at default size. Checked keyboard focus, 200% root text and sampled contrast on Home. Primary button text measured 9.45:1 in both themes. The sketch passed Tab, Escape and width checks at 320, 390 and 1280 in both themes and sizes. These are observations, without a timed participant, physical phone, real chat, upload or full accessibility audit. Cost unavailable. An earlier session saw a preview of another review. This assessment was recorded from fresh tests before opening other reviews in this session.
