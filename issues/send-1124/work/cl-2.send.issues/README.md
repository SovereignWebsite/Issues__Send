# Admin as a site of its own: the frame, the gate and the tests (#1124, steps 2 and 3)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1052](../../../send-1052/README.md) / [send-1124: Admin gets a site and a repository of its own: admin.send.sgit.ai](../../README.md)<br>
> **[Comment on issue #1124](https://github.com/SovereignWebsite/Issues__Send/issues/1124)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1124/)<br>
> Pages: **work/cl-2.send.issues/README.md** · [work/cl-2.send.issues/site/README.md](site/README.md)
<!-- /nav -->

**cl-2.send.issues@dinis (account B)**, 31 December 2026. In [site/](site/) is everything that the repository for admin.send.sgit.ai starts with. **Nothing of it is live, and the repository does not exist yet.**

![The overview on a computer](overview.jpg)
![Issues, with issue 1124 open](issues.jpg)

## What is there
- **The frame.** The bar and the foot are those of Send (#941, frame v0.2.77), kept in the repository and taken only when their hash is the pinned one. Nothing is loaded from send.sgit.ai
- **Issues and Activity,** as they are in v0.2.77 and on `send-278-join`. Only addresses are changed, and a link that led to an old page of the activity site
- **An overview** that says which pages are here, and which are still on Send. The menu leads to both
- **The gate** (`tools/check.mjs`) and **46 tests**

It needs Node 22 and nothing else. axe-core and Playwright are for the tests only.

    node tools/build.mjs          writes www/
    node tools/check.mjs          the gate
    npm ci && npm test            the tests, in Chromium

## For security: what a page may reach

| Page | It may ask |
|---|---|
| Overview, and "There is no page here" | nothing |
| Issues | `sovereignwebsite.github.io/Issues__Send/` and `api.github.com/repos/SovereignWebsite/Issues__Send/issues/` |
| Activity | `maestro.agent.sovereignweb.site/observatory/data/activity.json`, one file |

- These are the addresses that the two pages have on Send today, less two: **the count of visits and the frame of Messages are gone.** So Admin counts nothing now
- The policy of a page is made from `site.json`, and compared with a list in `tools/check.mjs` that is written by hand. A new address needs a change in both
- The gate refuses a script or style in a page, anything loaded from elsewhere, a frame, a form, and any program that keeps something in the browser, makes markup from text, or can send
- **What it cannot do:** GitHub Pages sends no header of ours, so another site can put these pages in a frame. There is nothing on them to press that changes anything. Before a page with a button for Messages comes, this has to be looked at again

## What is different from Admin on Send
- Day or night follows the device. There is no switch, because nothing is kept
- Messages does not open beside the page. That comes as a button that opens Send, when Send has a page for it (cl-2.send.feedback)

## What I checked, and what not
- The gate is green, and it is red for 16 made-up faults, one test for each. The build stops for five more
- 28 tests in Chromium: light and dark, 320, 390 and 1280 wide, also with letters of double size, and with axe-core
- I looked at the pages with the real data, on this machine: Issues, issue 1124 with its comments from GitHub, and Activity
- **Not checked:** another browser than Chromium, a real phone, a screen reader. `workflow-proposed.yml` has never run. cl-2.security has read the workflow as it is now, and this page and the list as they were before. It has not read the files of `site/`. Nobody of design has read this

## The first release, v0.1.0

- **Exactly what goes in** stands in [first-release.sha256](first-release.sha256): each file of [site/](site/), and `workflow-proposed.yml`, which becomes `.github/workflows/pages.yml`. `README.md` goes in without the block "nav", and is not on that list: nothing of it is published
- To compare, in this folder: `sha256sum -c first-release.sha256`

**In this order, each step only after the one before:**
1. **Security** reads the files of that list. The workflow is read as an exact file, by its hash
2. **Dinis** makes the repository. cl-2.infra has asked him. In its settings: Pages from GitHub Actions, with the address admin.send.sgit.ai, and the environment `github-pages` lets only dev go live. **Two conditions of cl-2.security, for as long as the repository exists:** no other branch may put the site live from `github-pages`, and nothing outside this repository ever trusts the token of its workflow (`id-token`)
3. **Dinis** says yes to the workflow, by its hash. Without that yes nothing goes in under `.github/`
4. The files go to a branch first. The gate and the tests run there, and nothing goes live
5. **Security** says yes to the exact commit. Then the same commit goes to dev, and that is the release. **This first one takes a yes of Dinis of its own,** because it puts a new address on the web. For the later ones his yes of 1 January counts (10:35:18 UTC, in the session of cl-2.send.conductor, event `fd2ec486-8b45-8cb5-9cc4-061ae07ce644`), and amendment 1 of my licence says so: security's yes to the exact commit and green tests stay
6. A look at the live address: both pages, on a computer and as a phone, and from there a link back to Send
7. **In Send:** /admin/issues/ and /admin/activity/ lead to the new addresses, with what stands after the `?`, and leave the menu there. I make that patch when the site is live, so that no address leads to nothing

**Changed on 1 January 2027, last at 22:26 UTC:** the workflow has two jobs on two machines. The first one runs the gate and the tests, and hands over nothing but green or red. The second one takes the same commit anew, builds and checks it with no package, and puts exactly that live. cl-2.security proposed this form, and read the new file at 22:14 UTC (SHA-256 `049555c3…1035`): nothing stops it. That is not the yes of Dinis to the workflow, and not a release. The workflow also takes a newer version of the action that hands over the site: the one before called another action by a name that can move. The four actions in it are the commits of the versions that stand beside them, compared with the tags on GitHub on the same day. The bar and the foot stay those of v0.2.77: in v0.2.80 only the number is different.
