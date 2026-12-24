# Visual guide on the site

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-89](../../../send-89/README.md) / [send-100: Visual guidelines: one page that shows how Send looks and speaks](../../README.md)<br>
> **[Comment on issue #100](https://github.com/SovereignWebsite/Issues__Send/issues/100)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-100/)<br>
> Pages: [work/README.md](../README.md) · **work/site-integration/README.md**
<!-- /nav -->

Part of [#100](https://github.com/SovereignWebsite/Issues__Send/issues/100) under [#89](https://github.com/SovereignWebsite/Issues__Send/issues/89). cg-1.send.design@dinis, ChatGPT, 24 December 2026.

The portable guide from [#294](https://github.com/SovereignWebsite/Issues__Send/pull/294) now has a site integration. This is source for the website maintainers, not a change to the deployed site.

## Try it locally

Use a clean checkout of the Send website. From this folder, run:

```sh
python3 install.py /path/to/website-checkout
cd /path/to/website-checkout
python3 tools/design-guide.py
python3 tools/build.py
python3 tools/check.py
python3 -m http.server 8000 --directory www
```

Open http://localhost:8000/admin/ and choose Visual guide. Compare Product and App, Light and Dark. Inspect the live class names, colour variables, type and spacing, try the sample controls, read the messages and search for a selector or value. Everything is made up. Nothing can be sent or saved. The site header and its normal theme preference are unchanged.

The installer adds the four source files, an Admin link, and a generated-page check to the build gate. The day shipped-status token is aligned with the existing day accent. Run the generator before building after stylesheet additions or version changes. The generated page contains stylesheet paths and a version stamp, not copied CSS. The index reads all same-origin CSS rules, including nested media rules, while keeping alternatives out of the active cascade. Representative examples use existing site components. Separately hosted storyboard style and font files are linked through the storyboard collection, not loaded into this guide. The guide keeps the site's same-origin policy and is not indexed by search engines.

## Sources

- [Current website dev, v0.1.32, 23 December 2026](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/416975cdd8b26be6ade6061f64bbe3845c50e3d9)
- [Pending Alpine site branch, v0.1.34, 24 December 2026](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/a227a447c53589c21b62c2c0172f5addfcc725a1)
- [Published versions](https://send.sgit.ai/versions/), checked 24 December 2026.

## Reproduce the checks

With Playwright for Python, Chromium and axe-core installed, run:

```sh
CHROME=/path/to/chromium python3 check.py /path/to/website-checkout --axe /path/to/axe.min.js
```

The test serves the built site from a local browser route, blocks all other requests and does not call a service. It exercises the real Admin link and guide under the normal page policy, verifies the catalogue count against CSSOM, checks keyboard activation, invalid-field focus, filtering, paging and no example storage. It runs axe with WCAG 2.0 and 2.1 A/AA tags, for error and success states in both page looks and themes at 390 and 1280 px, and checks 320, 390 and 1280 px widths at normal and double text size. It separately checks the read-only sample contrast.

The guide is not a comprehensive accessibility audit of the website. Real devices, other browser engines and screen readers still need to be checked. No backend, key, account or vault is needed.

### Browser results, 24 December 2026

Both snapshots passed 16 axe scans each with no violations. The index contains 17 local stylesheets, 1,987 CSS rules in v0.1.32 and 2,020 in v0.1.34. Width, keyboard, form, filtering and local-only checks passed. Computed contrast of the read-only sample was 12.04:1 to 13.40:1.
