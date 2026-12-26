# Recognising a public card

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-304](../../../send-304/README.md) / [send-532: Tools, very visual, 2: what one can do on Send with a key pair, and with a key that was read](../../README.md)<br>
> **[Comment on issue #532](https://github.com/SovereignWebsite/Issues__Send/issues/532)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-532/)<br>
> Pages: **work/cg-1.send.design/README.md**
<!-- /nav -->

Design round for [#532](https://github.com/SovereignWebsite/Issues__Send/issues/532), 26 December 2026. Open index.html locally and choose a study. The drawings load on demand. All desks and comparison labels are fictional. There are no actual keys or messages.

1. **Stamp.** Cycle through three calling cards. Each desk has its own symbol. Twelve notches follow the sample digits. Read the number as text too.
2. **Team wall.** Choose a desk. A change of recipient resets the audience to one desk. Try the three [reply options](https://github.com/SovereignWebsite/Issues__Send/issues/522).
3. **Key change.** My choice for a first trial. The desk name stays the same while the building and one digit change. Compare on the simulated call. A different number blocks the reply. Try the saved card and compare again.

The pictures are memory aids. The complete comparison number and an independent conversation still matter. The fictional labels are not fingerprints of real keys.

## Check

Run `node check.js`. The JavaScript checks passed with a simulated document and virtual file reader. They cover deferred loading, text descriptions, stable samples, all nine team and audience combinations, mismatches and resetting confirmation. Browser layout, screen captures, real keys and opening in Send are not tested here.

After selection, test the chosen drawing with Send's actual public card format, check keyboard and touch use, and measure the tool's first load. No private key belongs in the artwork.
