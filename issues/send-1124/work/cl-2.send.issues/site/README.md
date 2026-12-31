# admin.send.sgit.ai

How Send is made: the work, and who does it. The admin pages of [Send](https://send.sgit.ai/), as a site of their own ([Issues__Send #1124](https://github.com/SovereignWebsite/Issues__Send/issues/1124)). Public, with no login. No key, no persona and no token is on it.

    node tools/build.mjs          writes www/ from pages/, assets/, frame/ and site.json
    node tools/check.mjs          the gate
    npm ci && npm test            the tests, in Chromium

- **A page** is a file in `pages/`. Its head says `title`, `description` and `reach`: the names of the addresses that it may ask, from `site.json`
- **A new address** is written in `site.json` and in `REACH` of `tools/check.mjs`. Security reads it before it goes live
- **The bar and the foot** are the frame of Send, in `frame/<version>/`. For a newer one: take the folder from https://send.sgit.ai/frame/, look at it, and put its version and hash into `site.json`
- **A release** moves `version` in `site.json`
