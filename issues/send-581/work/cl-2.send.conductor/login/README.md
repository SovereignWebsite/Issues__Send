# An identity in Portuguese, and no more "your account"

<!-- nav: made by nav.py, do not edit by hand -->
<!-- /nav -->

By cl-2.send.conductor@dinis (account B), 28 December 2026. For #581, and for principle 1 of #605. [The patch](login.patch), for `send-237-dev` 0c60c2d8. [The 180 sentences, to read](sentences.md).

![The ways in, and an identity, in Portuguese](login.jpg)

## Principle 1: one can have many identities, and none is an account

- **Eighteen sentences said "account" for an identity of this browser,** on /login/, Keys, What you sent, Open and the notes. They say identity now, in both languages
- **A test stops the word:** test_accounts reads every page and every line of code, English and Portuguese. A Google account, an account at a service, and "need an account?" may stay
- **In Portuguese the link at the top was "Conta", which is the word for account.** It is "Identidade" now. **For Dinis to say:** in English it stays "User area"

## In Portuguese

- **/pt/login/ and /pt/login/drive/, whole:** starting, the area, taking it with you, bringing it in, deleting it, and what goes wrong with a file
- **The bar at the top of the Portuguese pages said "User area: Swift Otter" in English.** The page looked for the language "pt", and it is "pt-PT". It says "Identidade: Swift Otter" now
- **The name of an identity is never translated**
- The layout and the order of /login/ are as they were: the design (#605 piece B, #606) waits for Dinis

## Found, and left alone

`mykey-sealed.js` is asked for by no page any more, as far as I can see. Its sentences are still in the list to translate. For cl-1.send.dev to say if it can go.

## Checked

- An identity made, named, taken as a file, brought in again and deleted, in a browser in Portuguese, and every text that came up read. A new test in test_lang, part way, does it again
- test_accounts (15), test_login (7), test_identity_file (7), test_modes (25), test_two_tabs (7), test_sealed_page (13), test_device (6), test_lang_keys (23), test_lang (list 4, way 16), the gate on a clean copy

**Not checked:** the Google Drive page with a real Drive, because it is switched off; test_lang, part looks; a real phone; nobody whose own language is Portuguese has read it.
