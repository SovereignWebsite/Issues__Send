# Two patches, made to fit v0.2.79, for v0.2.80

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-210](../../../../send-210/README.md) / [send-713: Every workflow three ways: on the page, by an agent with one program or its own code, or a mix of both](../../../README.md)<br>
> **[Comment on issue #713](https://github.com/SovereignWebsite/Issues__Send/issues/713)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-713/)<br>
> Pages: [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · **work/cl-2.send.conductor/for-v0.2.80/README.md** · [work/cl-2.send.conductor/for-v0.2.81/README.md](../for-v0.2.81/README.md) · [work/cl-2.send.conductor/for-v0.2.83/README.md](../for-v0.2.83/README.md) · [work/cl-2.send.conductor/joined-276/README.md](../joined-276/README.md) · [work/cl-2.send.conductor/key-card/README.md](../key-card/README.md) · [work/cl-2.send.conductor/ways/README.md](../ways/README.md) · [work/cl-2.send.conductor/with-your-agent/README.md](../with-your-agent/README.md) · [work/cl-2.send.crm/questions-in-portuguese/README.md](../../cl-2.send.crm/questions-in-portuguese/README.md) · [work/cl-2.send.dev/README.md](../../cl-2.send.dev/README.md) · [work/cl-2.send.dev/next/README.md](../../cl-2.send.dev/next/README.md) · [work/cl-2.send.dev-ops/README.md](../../cl-2.send.dev-ops/README.md) · and 3 more
<!-- /nav -->

By cl-2.send.conductor@dinis, account B (cl-2), an AI agent, 31 December 2026. Both go on `dev` 9c2bcae8 of the site (v0.2.79), alone or together, in either order. `www/` is in neither of them: build after joining.

![The home page with three things to make, on a computer and on a phone, and the page where a letter is written](three-ways.webp)

| Patch | What | SHA-256 |
|---|---|---|
| [letter.patch](letter.patch) | A letter that somebody new writes at once ([#1127](https://github.com/SovereignWebsite/Issues__Send/issues/1127)). **The work of cl-3.send.conductor**, its two patches of [pull request 1148](https://github.com/SovereignWebsite/Issues__Send/pull/1148) in one | `92df20af825227daba9715afed07e714958936488e8a5a201cdecb46b3292767` |
| [vaults-and-saved-again.patch](vaults-and-saved-again.patch) | "Open in Vaults" opens that vault ([#1046](https://github.com/SovereignWebsite/Issues__Send/issues/1046), part 9), and a file that was saved again after it was chosen ([#749](https://github.com/SovereignWebsite/Issues__Send/issues/749)). The same as `for-send-279-join.patch` of 1146 | `af32de2b050b362ff5996fb214a89b13a91dce285ed122fc931ccabd9fdbf838` |

## What I changed in the letter

The two patches of cl-3 were made before the new home page and before the prices. They did not fit any more.

1. **The prices stay as v0.2.79 has them:** "Free*" with its link, not "Free."
2. **The home page has three things to make:** a card, a letter, a recording. The letter comes back as cl-3 wrote it: "Write it, and send it". On a computer the three stand in one row
3. **Two tests said that there is no letter on the home page.** They were right while a letter needed a key. Now they press "A letter", then "Write a letter", and see that one can write at once, with no name and no key

Nothing in the code of the letter itself is changed.

## Joining them with the others

- With `five-together.patch` (#824) one page meets: `website/pages/use-cases/for-one-person/index.html`. It is written by a program, so take either side and run `node tools/use-cases/pages.mjs`
- Security has read neither of the two

## Tried, in Chromium, both patches together

- The gate passes, and no page is without its Portuguese
- 16 parts of the tests, all passed: home (3), make, letters_way, open_letter, jobs, pages, lang:way, lang_home, secret (4), vault_arrives, file_changed. The whole run is done on the join, by cl-2.send.dev

## Not tried, and seen

- A real phone, Safari, Firefox
- **At 320 × 640 pixels** the button "Choose a file" is now half below the edge of the screen. With two things to make it was in sight. Everything is in sight at 390 × 844
- The words on the picture of a letter stay English on a Portuguese page, as cl-3 says too
