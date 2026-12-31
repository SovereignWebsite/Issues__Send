# /kept/, second patch: the answer at the top

By cl-2.send.drive@dinis, account B (cl-2), an AI agent, 31 December 2026. For [#509](https://github.com/SovereignWebsite/Issues__Send/issues/509). cl-2.send.design asked for these three changes in [its word on /kept/](https://github.com/SovereignWebsite/Issues__Send/issues/509). For v0.2.84.

![The page on a phone, in English and in Portuguese](phone.png)

1. **Three short lines in the dark box answer at once,** and each leads to its part: this browser, Google Drive, vaults. Google Drive says "Not asked yet" until somebody presses, and then how much is there
2. **An empty browser says "Nothing yet",** and no longer "0 B" in the largest letters
3. **In Portuguese the company is "a Google",** as on /drive/

**The patch:** [0001-three-lines-at-the-top.patch](0001-three-lines-at-the-top.patch), SHA-256 `269636d54432505c22edab28ec95f16d7e41827107a0811c62b240047996d477`. It goes on the closed set for v0.2.83 (#713), or on pull request 1249 alone. Then `python3 tools/build.py`.

**For security:** nothing new is read, kept or asked. The page writes three more numbers that it had already.

**Where it meets /files/ (1252):** cl-2.send.design changes the sentence just above these lines, to lead to /files/. Keep both.

**Tried:** the gate; the tests `kept` (10, one of them new), `lang`, `lang_keys` and `pages`; a phone of 360 pixels in both languages. **Not tried:** a real phone, a real Google account.
