# What stands out in the code of Send v0.1.26

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-124](../../../send-124/README.md) / [send-313: See Send as connected layers: from the use case to the architecture to the code, computed from the code itself](../../README.md)<br>
> **[Comment on issue #313](https://github.com/SovereignWebsite/Issues__Send/issues/313)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-313/)<br>
> Pages: [work/cg-1/README.md](../cg-1/README.md) · [work/cg-1-admin/README.md](../cg-1-admin/README.md) · [work/cg-1-change-map/README.md](../cg-1-change-map/README.md) · [work/cg-1-combined-admin/README.md](../cg-1-combined-admin/README.md) · [work/cg-1-join/README.md](../cg-1-join/README.md) · [work/cg-1-signals/README.md](../cg-1-signals/README.md) · [work/cl-2/README.md](README.md) · **work/cl-2/example-v0.1.26.md**
<!-- /nav -->

Made by `read-code.mjs`. Do not edit. **A number is a reason to look, and not a reason to change.**

65 pages, 4 parts, 63 modules of the site, 7 that build it, 17 of tests, 980 functions with a name, 305 tests with a name.

## The longest functions

| Function | Lines | Ways through it |
|---|---|---|
| **whoCanOpen**, [`app/who.js:14`](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/f5759ceaad4fac3429197d2b6d4afdb39c05ebef/website/assets/app/who.js#L14) | 141 | 9 |
| **blossom**, [`secret/artwork.mjs:362`](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/f5759ceaad4fac3429197d2b6d4afdb39c05ebef/website/assets/secret/artwork.mjs#L362) | 136 | 32 |
| **helix**, [`secret/artwork.mjs:246`](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/f5759ceaad4fac3429197d2b6d4afdb39c05ebef/website/assets/secret/artwork.mjs#L246) | 115 | 33 |
| **myKey**, [`app/mykey.js:19`](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/f5759ceaad4fac3429197d2b6d4afdb39c05ebef/website/assets/app/mykey.js#L19) | 100 | 1 |
| **saturn**, [`secret/artwork.mjs:499`](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/f5759ceaad4fac3429197d2b6d4afdb39c05ebef/website/assets/secret/artwork.mjs#L499) | 91 | 23 |
| **monarch**, [`secret/artwork.mjs:95`](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/f5759ceaad4fac3429197d2b6d4afdb39c05ebef/website/assets/secret/artwork.mjs#L95) | 84 | 22 |
| **googleWay**, [`app/send-google.js:9`](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/f5759ceaad4fac3429197d2b6d4afdb39c05ebef/website/assets/app/send-google.js#L9) | 82 | 4 |
| **alpine**, [`secret/artwork.mjs:179`](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/f5759ceaad4fac3429197d2b6d4afdb39c05ebef/website/assets/secret/artwork.mjs#L179) | 67 | 18 |
| **liftoff**, [`secret/artwork.mjs:591`](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/f5759ceaad4fac3429197d2b6d4afdb39c05ebef/website/assets/secret/artwork.mjs#L591) | 64 | 23 |
| **transfer**, [`app/open.js:134`](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/f5759ceaad4fac3429197d2b6d4afdb39c05ebef/website/assets/app/open.js#L134) | 44 | 18 |

## The most ways through

One more for each if, loop, case, catch, ? :, and, or. A function inside another with a name of its own is counted by itself.

| Function | Ways through it | Lines |
|---|---|---|
| **draw**, [`app/send.js:91`](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/f5759ceaad4fac3429197d2b6d4afdb39c05ebef/website/assets/app/send.js#L91) | 47 | 27 |
| **helix**, [`secret/artwork.mjs:246`](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/f5759ceaad4fac3429197d2b6d4afdb39c05ebef/website/assets/secret/artwork.mjs#L246) | 33 | 115 |
| **blossom**, [`secret/artwork.mjs:362`](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/f5759ceaad4fac3429197d2b6d4afdb39c05ebef/website/assets/secret/artwork.mjs#L362) | 32 | 136 |
| **describe**, [`tools/read.mjs:53`](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/f5759ceaad4fac3429197d2b6d4afdb39c05ebef/website/assets/tools/read.mjs#L53) | 29 | 21 |
| **put**, [`app/google.js:138`](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/f5759ceaad4fac3429197d2b6d4afdb39c05ebef/website/assets/app/google.js#L138) | 28 | 42 |
| **liftoff**, [`secret/artwork.mjs:591`](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/f5759ceaad4fac3429197d2b6d4afdb39c05ebef/website/assets/secret/artwork.mjs#L591) | 23 | 64 |
| **saturn**, [`secret/artwork.mjs:499`](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/f5759ceaad4fac3429197d2b6d4afdb39c05ebef/website/assets/secret/artwork.mjs#L499) | 23 | 91 |
| **read**, [`secret/kinds/qr.mjs:26`](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/f5759ceaad4fac3429197d2b6d4afdb39c05ebef/website/assets/secret/kinds/qr.mjs#L26) | 23 | 27 |
| **monarch**, [`secret/artwork.mjs:95`](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/f5759ceaad4fac3429197d2b6d4afdb39c05ebef/website/assets/secret/artwork.mjs#L95) | 22 | 84 |
| **refusal**, [`app/google.js:106`](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/f5759ceaad4fac3429197d2b6d4afdb39c05ebef/website/assets/app/google.js#L106) | 19 | 13 |

## Modules that know the most others

| Module | Knows | Is known by |
|---|---|---|
| `app/send.js` | 13 | 0 |
| `secret/secret.mjs` | 9 | 1 |
| `app/open.js` | 9 | 0 |
| `app/contacts.js` | 8 | 0 |
| `app/paper.js` | 7 | 2 |
| `app/mykey.js` | 5 | 2 |
| `app/keys.js` | 5 | 0 |
| `tools/read-a-key.mjs` | 5 | 0 |
| `app/picture.js` | 4 | 7 |
| `app/who.js` | 4 | 3 |

## Functions that nobody uses by name

- **glow**, [`secret/artwork.mjs:79`](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/f5759ceaad4fac3429197d2b6d4afdb39c05ebef/website/assets/secret/artwork.mjs#L79)

## Functions that are taken by a name in quotation marks

Used, most likely. The parser cannot follow it.

- **drawMessage**, [`secret/message-card.mjs:56`](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/f5759ceaad4fac3429197d2b6d4afdb39c05ebef/website/assets/secret/message-card.mjs#L56), see `website/assets/app/paper.js:12`
- **drawPublic**, [`secret/papers.mjs:40`](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/f5759ceaad4fac3429197d2b6d4afdb39c05ebef/website/assets/secret/papers.mjs#L40), see `website/assets/app/mykey.js:58`

## Functions that only tests or the build use

- **forgetEverything**, [`app/badge-keep.js:74`](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/f5759ceaad4fac3429197d2b6d4afdb39c05ebef/website/assets/app/badge-keep.js#L74)
- **drawPrivate**, [`secret/papers.mjs:60`](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/f5759ceaad4fac3429197d2b6d4afdb39c05ebef/website/assets/secret/papers.mjs#L60)

## Modules that no page loads

- `website/assets/for/brand.js`

## Parts that are on no page

None

## Pages with code of their own that no test opens by its address

A test that comes there by a link is not seen here.

None

## What the parser could not follow

159 places, listed in `code.json` under `notFollowed`.
