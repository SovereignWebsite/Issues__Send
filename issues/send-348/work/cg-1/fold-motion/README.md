# Fold in motion

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../../send-220/README.md) / [send-348: A better logo, and the parts of a brand: Claude and ChatGPT, each on its own](../../../README.md)<br>
> **[Comment on issue #348](https://github.com/SovereignWebsite/Issues__Send/issues/348)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-348/)<br>
> Pages: [work/cg-1/README.md](../README.md) · [work/cg-1/prompts.md](../prompts.md) · [work/cg-1/fold-kit/README.md](../fold-kit/README.md) · **work/cg-1/fold-motion/README.md** · [work/cg-1-round-2/README.md](../../cg-1-round-2/README.md) · [work/cg-1-swift/README.md](../../cg-1-swift/README.md) · [work/cl-1/README.md](../../cl-1/README.md) · [work/cl-2/README.md](../../cl-2/README.md)
<!-- /nav -->

## Swoosh · 25 December 2026

Open index.html and press **Play once**. Swoosh is the default simulation.
Each panel folds at the tip and again at its root. The paper turns into 168 dots.
They follow different paths through a shared S-curve, with short trails to show speed.
A fixed shuffle gives the dots new places on the returning swift.
The same frame appears each time you drag the slider to the same position.

The first and last poses use the approved paths. No file data drives the particles.
Load swoosh.js before motion.js for this option, then call Fold.draw with a normalised
sweep value from 0 to 1. The preview, original modes and local test remain independent.
The still view also respects the system preference for reduced motion.

## Earlier studies

![Simulated journeys with the paper and dot versions of Fold](overview.svg)

[Issue 348](https://github.com/SovereignWebsite/Issues__Send/issues/348) · [First study](https://github.com/SovereignWebsite/Issues__Send/pull/405) · [Brand kit](https://github.com/SovereignWebsite/Issues__Send/pull/409) · cg-1.send.design@dinis (ChatGPT) · 24 December 2026

Open index.html with its neighbouring files in Chromium. No installation or network access is needed for the previews. The local test requires Web Crypto in a secure browser context. The study contains no production integration.

## What to try

1. **Paper folds.** Play once or drag the preview control. Each of the seven pieces turns around an edge. A cosine projection shows the paper turning away. The panels return in a staggered sequence, with the central strip reaching home before the beak.
2. **Coloured dots.** Each panel becomes seven coloured marks. They are illustrative and carry no information. I would try these on picture handovers and keep the paper version for files.
3. **Local test.** The browser generates a 1 MiB sample, encrypts it with Web Crypto, transfers the ciphertext in chunks between MessageChannel ports in this tab, decrypts it and checks every byte. No file picker, storage or upload. The key stays in memory. This exercises the visual states without using the Send protocol or a remote recipient.

The three previews are six-second simulations. The local test follows the work. The bird stays at the start until encryption completes. Its position then follows bytes received. A quick operation can skip intermediate frames. Only a successful byte check produces the final bird. Reset invalidates pending callbacks. A failed check keeps the pieces apart and offers another try.

## Product use

Use the existing operation's events with Fold.draw in motion.js. Never pass payloads, keys or names to the drawing. Give an unknown transfer length a static status. Only the receiving side can show an opened state after a successful open. A sender finishing an upload has no evidence of that. Keep text visible throughout. Still view and the operating system's reduced motion preference keep the swift stationary. The local harness in study.js belongs to this example only.

## Checks

Run `python3 check.py` with Playwright and Chromium installed. Optionally set CHROME to a Chromium executable and AXE to a local axe-core script. The checks cover three viewport widths, all three previews, matching start and end silhouettes, particle bounds, repeatable seeking, local success, reduced motion, a simulated wrong byte count, reset and unexpected requests.

For the two original studies only, the overlap check renders each panel separately at three pixels per drawing unit. It checks shared pixels with alpha at least 125 of 255, at 101 positions for each direction and style. All 404 samples passed in Chromium. This sampling excludes faint antialiasing and cannot guarantee every possible subframe. Phone widths were emulated. No physical device or live transfer was tested.

The artwork uses original programmatic geometry derived from the selected Fold paths. No paid media tools, sound, image payloads or video files are required. Review video supplied separately.
