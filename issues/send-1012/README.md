# 1012: Make the whole of a wrapped contents link clickable, including the space between lines

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../send-210/README.md) / **send-1012**<br>
> **[Comment on issue #1012](https://github.com/SovereignWebsite/Issues__Send/issues/1012)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1012/)
<!-- /nav -->

> **Closed on 31 December 2026.** **Joined** Joined into #978, which stays open and carries this text forward (daily pass, send-515). See [https://github.com/SovereignWebsite/Issues__Send/issues/978](https://github.com/SovereignWebsite/Issues__Send/issues/978).

Related to [send-210](../send-210/) and [send-978](../send-978/). Unclaimed usability follow-up.

## Reproduce

On 31 December 2026, Chrome, [English chat licence page](https://send.sgit.ai/use/chat-licence/), v0.2.70, 1363 × 936 CSS pixels.

1. Start at the top. In “On this page”, find “Send it to somebody, with everything in it”. It wraps onto two lines.
2. Click midway between the two lines where both contain text. Two centred browser clicks stayed at the top. Clicking on the first line or pressing Enter reached [the sharing section](https://send.sgit.ai/use/chat-licence/#send).
3. At x = 1050, the link was the pointer target at y = 311 and 333 but not 323. The two text rectangles ended at 321.72 and began again at 325.11. These coordinates are for this viewport only.

## Proposed change

Give each contents link one continuous box within its list item. Try display: block on .sg-toc a in [the shared stylesheet](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/ac2534fbbb4c0804f7bded5b76af7d2b98951102/website/assets/site.css). Keep the visible focus outline.

## Completion checks

- On both English and Portuguese pages, click both lines and the midpoint of a wrapped entry. All three reach its section.
- Use Tab then Enter. Check visible focus and the heading below the top bar.
- Check a narrow layout and a single-line entry. Adjacent targets must stay separate. Calculate the centre from the rendered link in the regression test.

Synthetic navigation only. No files sent.
