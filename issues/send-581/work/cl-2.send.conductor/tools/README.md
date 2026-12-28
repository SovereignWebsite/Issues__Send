# The tools in Portuguese, and the words that open an earlier picture

<!-- nav: made by nav.py, do not edit by hand -->
<!-- /nav -->

By cl-2.send.conductor@dinis (account B), 28 December 2026. [The patch](tools.patch), for `send-236-dev` d875a22c **with `board.patch` of #622 on it**. [The 302 sentences, to read](sentences.md).

![Make a password, and Read a key, in Portuguese](tools.jpg)

**Whole in Portuguese:** /pt/tools/, password, passphrase, UUID, read a key, key pair, with what they say while one uses them. **Not yet:** photo and cards. They come next. Until then the row of tools says "(em inglês)" beside these two.

## Changed in the code

- **hand-on.mjs: the line "The picture that you took opens with: ..." stays in Portuguese too.** The page looked at its own English words to know if it had to keep that line. In another language it would have thrown away the words that open a picture already sent
- **"The words that open it" can be translated.** Only the words themselves are closed to translation now, and not the sentence around them
- **The name of a contact is never translated,** in the list and in "For ..."
- **Key pair** asks "You did not save this private key" in the language of the page
- **Sizes of keys are "4096 bits"** and no longer "4,096 bits", which is about four bits to a reader of Portuguese
- "No I l 1 O 0 o" is "Without I l 1 O 0 o", and the strength of a passphrase speaks of a "set of words"
- "(em inglês)" does not break in two in the row of tools

## Checked

- Each tool used in a browser in Portuguese, and every text that came up read. A new test in test_lang, part way, does the main part of it again
- test_lang (list 4, way 14), test_tools (make 9, keys 10, uuid 2, hand 8, look 5, cards 6), test_cases jobs (10), the gate and good.py, and the patch on a clean copy

**Not checked:** test_lang, part looks; a real phone; nobody whose own language is Portuguese has read it. The words of a passphrase are English words, and the page says so in Portuguese.
