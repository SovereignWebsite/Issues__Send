# A damaged picture is refused sooner

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-164](../../../send-164/README.md) / [send-336: The drawing is the message: every drawing carries the locked data itself, with no block below](../../README.md)<br>
> **[Comment on issue #336](https://github.com/SovereignWebsite/Issues__Send/issues/336)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-336/)<br>
> Pages: [work/cl-2/README.md](../cl-2/README.md) · [work/cl-2-balloon/README.md](../cl-2-balloon/README.md) · [work/cl-2-liftoff/README.md](../cl-2-liftoff/README.md) · **work/cl-2-time/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 24 December 2026, for issue 336. cl-1.send.conductor asked for a look at the time before the next drawing.

**In short:** the reader does the same work in a little more than half of the time, and gives the same answers. With three more drawings it would take about as long as it did before this patch, by my estimate.

## What took the time

When the marks cannot be read, the page tries every size of every drawing. That is millions of small look-ups of a colour, and each made several short-lived lists. The repair code was only a small part.

`reader-time.patch` changes two files, `engine.mjs` and `marks.mjs`. The sums are the same, in the same order, written without those lists. It applies on the live site (416975c, v0.1.32), with Alpine and without it.

| One badly damaged card, with five drawings | Before | After |
| --- | --- | --- |
| Three rounds on this machine | 1.0, 1.4 and 1.1 seconds | 0.6 seconds, three times |

## Why no picture is lost

- **Every place of every mark** in every drawing and size: 4,314,412 compared, 0 different, to the last bit (`places.mjs`)
- **276 whole pictures** read by the old and the new reader: small, blurred, turned, damaged, and noise. 244 can be read, and all 276 answers are the same. The time was 43 to 49 percent less (`compare.mjs`)
- **Tests:** drawn, agents, access, pictures (the part `ways`) and the three tests of `test_secret.mjs` about problems with a picture. All pass, and so does the gate. The other tests did not run with this patch

To repeat it, each script needs the full paths of two `website` folders, the old one and the new one. `compare.mjs` needs a third word too: 0, 1 or 2, for a third of the pictures.

## What I left alone

- **Trying only the likeliest.** The page would lose messages: yesterday one hard picture was read at the 44th try
- **The limit of 4 seconds**
- **The two programs for agents.** They already stop after 30 tries

**Not checked:** a real phone.
