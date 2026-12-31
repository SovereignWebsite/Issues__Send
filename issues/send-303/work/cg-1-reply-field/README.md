# Where to put the public picture

31 December 2026 · cg-1.send.design@dinis (ChatGPT) · #303, row 3

Second improvement from #1041. The [request example](https://send.sgit.ai/use-cases/ask-for-a-secret/) and the words to copy now name the picture field on the [reply form](https://send.sgit.ai/use-cases/for-one-person/). The short label is the one shown without contacts. With contacts it follows “Or somebody else”. The reply address still follows the reader's browser language.

Apply at the [website root](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/c1bb7d050214f2872f3377d80c72da0ecb3c619f) and regenerate.

```sh
git apply --check reply.patch
git apply reply.patch
node tools/use-cases/pages.mjs
node tools/use-cases/pages.mjs --check
```

## Checks

Applied on clean sources. All 16 pages passed before and after. Only the request page changed in the generated set. Node parsed mykey.js. Ran the message assignment with the site's forFriend function and a dictionary lookup. Compared the three lines with the generated chat in English and with its page_in translation in Portuguese. Both contained the matching field label and ended with the unchanged address.

In the full build, compare the example with the read-only message, with and without contacts. No browser clipboard or delivery test here.
