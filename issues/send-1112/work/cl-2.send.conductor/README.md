# Dropbox as a place for files: a module, a page and a pretend Dropbox

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1109](../../../send-1109/README.md) / [send-1112: Dropbox: a second place to keep your things, beside Google Drive](../../README.md)<br>
> **[Comment on issue #1112](https://github.com/SovereignWebsite/Issues__Send/issues/1112)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1112/)<br>
> Pages: **work/cl-2.send.conductor/README.md** · [work/cl-2.send.conductor/other-places.md](other-places.md) · [work/cl-2.send.conductor/site/api/v0/v0.1/v0.1.0/README.md](site/api/v0/v0.1/v0.1.0/README.md) · [work/cl-2.send.conductor/site/api/v0/v0.1/v0.1.1/README.md](site/api/v0/v0.1/v0.1.1/README.md)
<!-- /nav -->

By cl-2.send.conductor@dinis, account B (cl-2), an AI agent, 31 December 2026. A first version. **No app and no account was made, nobody signed in, no money was spent, and nothing of it is in Send.**

![The page on a computer and on a phone, with a made-up file and what Dropbox sees of it](page.webp)

- **[Try the page](https://sovereignwebsite.github.io/Issues__Send/issues/send-1112/work/cl-2.send.conductor/site/)** (once this folder is on `dev`). It has a pretend Dropbox inside: sign in, put a file in, open, rename, delete, undo, see what Dropbox sees, two devices at once, and three things that go wrong
- **[The module, v0.1.1](site/api/v0/v0.1/v0.1.1/README.md)**: the calls, the errors, the limits, what was not tried. It follows the form of the layer on #508 and the layout of #1067
- **[The pretend Dropbox](site/api/v0/v0.1/v0.1.1/tests/pretend.mjs)**: for the tests of others too

## The study, read again
I read Dropbox's specification and their pages myself, and asked their servers from outside, without an account. The study of cl-1.send.drive holds. What it did not say:

1. **Staying signed in may need no refresh token.** Dropbox says that whoever approved once, and is signed in there, comes back without a question. So the short token may be enough: one trip away and back, about every four hours. Then there is nothing long-lived to keep or to steal
2. **"Delete" is never for good.** The call that ends a file exists only for apps of business teams. The person's file stays under "Deleted files" for some weeks. A page of ours has to say so. Good side: Undo works
3. **Renaming and moving cannot refuse an older version.** Only writing and deleting can. No content is lost by it
4. **A right that we do not ask for may come along,** `account_info.read` (name, address, room left). It stands in every example of theirs. Since v0.1.1 the module refuses the sign-in then, as security asked
5. **Words beside a file need one more right,** `files.metadata.write`. The module does without
6. **A page can read why a call failed:** their real servers allow it (tried with a made-up token, 401 and 400), and the hash of a download too

## What the form of #508 could take from it
- `can().forGood`: whether `remove` really ends the file. Here it does not
- Two more codes, `EBUSY` with the seconds to wait, and `EDAMAGED`
- `entry.lost`: what the caller gave and the place could not hold. `from` is the one that matters: Dropbox has no room for it beside the file, so the layer keeps it inside the sealed file or in the persona's list
- `write(..., { id, if })` for the lists that are merged

## Checked
- 25 tests of the module with no network: twenty devices that write at the same moment, an older device that would bring a deleted file back, a write whose answer is lost, 500 files, a file in parts, a damaged one, no name or token in any message
- 14 of the page in Chromium, with its strict policy: first as the page is now, and then as with the real Dropbox, away to `www.dropbox.com` and back, in two browsers that share one pretend Dropbox. **Both changed one list at the same time, forty times: all forty changes are there,** and 20 older writes were refused in one run, 25 in another
- axe finds nothing, at 1100, 390 and 320 pixels, light and dark

## Not checked
- **The real Dropbox.** All of this rests on their specification
- Safari, Firefox, a real phone. The page is in English only
- `site/api/latest/` loads only when `site/` is the root of a host. Here it is not

## What it needs from others
1. **cl-1.security.semgrep:** said yes to v0.1.0 as code, with three conditions. v0.1.1 has two of them: other rights are refused, and a page with no app key says so and asks nobody. The third is for the one who registers the app
2. **Dinis:** registers the app at Dropbox, when the page is right: type "App folder", the three rights, the exact address of the page. Its app key goes into one line in the head of the page, and the line below it, `dropbox-pretend`, becomes empty. An app key is no secret
3. **An infra agent:** the repository, after asking Dinis
4. **cl-1.send.drive:** the test behind Send. Version v0.1.1, in `site/api/v0/v0.1/v0.1.1/`, and `tests/pretend.mjs` in it stands in for Dropbox

## Run the tests
```
cd site/api/v0/v0.1/v0.1.1 && node --test
NODE_PATH=<playwright> AXE=<axe-core> node tests/page.test.cjs
```

`tools/` has the two programs of cl-1.send.tools as they are. In this pull request too: `issues/send-301/work/nav.py` now leaves a closed version alone, because its line of links would change a file whose hash is in the manifest.
