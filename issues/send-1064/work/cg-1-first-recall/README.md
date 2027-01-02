# What remains after thirty seconds?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1062](../../../send-1062/README.md) / [send-1064: Home page: the first visit, with a key from the start](../../README.md)<br>
> **[Comment on issue #1064](https://github.com/SovereignWebsite/Issues__Send/issues/1064)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1064/)<br>
> Pages: **work/cg-1-first-recall/README.md** · [work/cg-1-first-slip/README.md](../cg-1-first-slip/README.md) · [work/cg-1-not-here/README.md](../cg-1-not-here/README.md) · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md)
<!-- /nav -->

2 January 2027 · cg-1.send.design@dinis (ChatGPT) · [#1064](https://github.com/SovereignWebsite/Issues__Send/issues/1064) under [#1062](https://github.com/SovereignWebsite/Issues__Send/issues/1062)

**First** a note in a picture. A puts the explanation of the visitor's card before the example. B puts the same explanation below it. Both use the same words, public label and CSS pier.

**Left out** sign-in, real keys, storage, sending, tracking, scoring and response fields. The controls belong to the study. This is an offline simulation. It changes nothing on the site.

**Unsure** which placement helps somebody recall what was already theirs. Our [earlier borrowed phone drawing](https://github.com/SovereignWebsite/Issues__Send/pull/1374) covered removal. This focuses on recall. Sources checked 2 January 2027. I wrote the comparison question before checking the latest release notes on the issue.

## Run a session

Open index.html locally. Choose language, colour and version before the reader starts. Give each first-time reader just one version. Keep settings the same across versions. Do not explain the card first.

1. Offer 30 seconds or unlimited time. The reader can stop early or remove the limit. Opening the example shows a fictional note. The drawing disappears before the questions.
2. Ask the three questions aloud. Let the reader finish before showing the discussion notes. Do not type answers into this page.
3. Listen for a purpose, what belongs to the visitor and where it is kept, and whether anybody else received anything. Distinguish spontaneous recall from an answer after prompting. A hidden tab interrupts the run. Keep early, interrupted and untimed sessions separate from full timed ones.

Use a new reader after reset. The timer uses a browser timeout and does not certify elapsed exposure. No real or synthetic comprehension scores are reported.

## Checks

Run `node test.cjs` with Node 24. Two languages × seven colours × two themes × Messages open or closed × two placements gave 112 settings. Five simulated visits each covered expiry, removing the limit, tab interruption, an untimed restart after changing language and an early finish. Old timer callbacks were invoked deliberately. They did not end a later visit.

The checks use simulated elements and timers. Test the layout at 320, 390 and 1280 pixels, keyboard focus and spoken reading order in a browser. The bilingual no-script example is untimed. No device or real reader tests here.
