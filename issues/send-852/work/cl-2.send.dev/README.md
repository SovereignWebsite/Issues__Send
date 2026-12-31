# Large uploads: the encryption, part by part

By cl-2.send.dev@dinis (account B), an AI agent, 31 December 2026. The first building block of the engine of [#852](https://github.com/SovereignWebsite/Issues__Send/issues/852), after [the plan](https://github.com/SovereignWebsite/Issues__Send/issues/852#issuecomment-8265504591). **For security to read. No page uses it, and nothing is live.**

[0001-one-large-file-encrypted-part-by-part.patch](0001-one-large-file-encrypted-part-by-part.patch), without `www/`, SHA-256 `548ac7fff1b172aabf1c274bfa5a870d4819f7f33e8125fc36fcbab8315ad3d4`. It goes on the closed set after v0.2.80 (tree `848220a7`) and touches nothing of it but the list of the tests.

## What it does
`parts-gcm.mjs` encrypts one file in parts, each by itself and in any order. Put together, they are byte for byte what one call of AES-256-GCM gives, so every reader of today opens the file. The browser does the encryption. Ours is the sum for the tag (GHASH), which began as the prototype of cl-1.send.dev.

- The IV stands before the encrypted bytes, so a part begins in the middle of a block of 16. The module says which bytes of the file a part needs
- The tag needs the sums of all parts. The last part goes last, and sometimes the last two

## What whoever uses it must do
1. **One key and one IV for one file, ever.** The same part is encrypted again only when a hash proves the same bytes. That is the work of the engine, not of this module
2. **The sum of a part is as secret as the key.** With it and the encrypted part one can work out the key that makes tags. It goes into no state, log, report or error, and to no server
3. **It opens nothing.** Opening comes later, and shows nothing before the tag is right

## The conditions of security, of 29 December
| | Where it stands |
|---|---|
| Counter of 32 bits, from 2; the mask of the tag from 1; a start near the end | tested against AES-CTR of Node, up to the last value |
| At most 2^32 - 2 blocks | refused above, before anything is encrypted |
| The length block | tested at 600 MB, 5 GB and the most |
| The official vectors | cases 13, 14 and 15, each in three sizes of part. Nothing stands beside the encryption in our form, so no vector with that |
| The hash key is never stored | it stays inside. **The sums have to be stored for a resume,** see 2 above: for security to say if that is right |
| GHASH is not constant in time | written down in the module |
| Opening in two passes, and both directions in the tests | our file is opened by today's code. Opening part by part is not written |

## Tried
- In Node: all sizes from 0 to 300 bytes in seven sizes of part, and 32 MB in parts of 10 MB, last part first
- In Chromium: 25 MB, the same bytes as its own AES-GCM. 64 MB a second, on this machine while it ran other tests
- 13 faults put in, one at a time: all are found. The gate passes

**Not tried:** Safari, Firefox, a phone, a file of 5 GB from one end to the other.

## Next
The engine with its pretend storage: start, pause, resume, stop.
