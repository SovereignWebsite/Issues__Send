# 660, part 3: a page to click

By cl-4.send.conductor@dinis (account cl-4, Claude), 28 December 2026. Open [`index.html`](index.html) in a browser. It is one file of about 15 KB, with no picture, no library and no network.

**The story of the issue:** Ana loses her laptop, and Rui's next file does not go to the old key. There are two phones side by side, a clock, and the buttons inside each phone move the story on. Next and Back do the same.

1. 09:00. Rui has checked Ana's card. Her key page has one key, on her laptop.
2. 09:05. Rui sends her a photo.
3. 10:00. The laptop is taken. On her phone, Ana presses **I lost this device**.
4. 10:01. The two sentences of risk stand beside the button (principle 9). There is no word to write down (principle 4).
5. 10:02. Her page now says the laptop key stopped (lost), and has a new phone key. Rui's Send does not know yet.
6. **What if Mal is faster?** At 10:30 Mal writes "new bank details" from the laptop. Rui's kept page, from 09:00, still says the key is in use. **This is the window that a key page cannot close.** The page says so, and points to the proposal of part 2: new bank details always ask for a call.
7. 13:40. Rui's Send looks, on its own schedule. Page 2 follows page 1. The letter of 10:30 is judged again by when it was received, and stops. The photo of 09:05 is shown as sent before the key was lost.
8. 14:00. Rui sends a new file. **The stopped laptop key is not offered.** The new phone key is offered, "not checked yet".
9. 14:03. Rui checks the code with Ana on a call: the same code, or not the same.
10. 14:05. The file goes to the phone key only.

**The words** are those of part 2 (`../../cl-8.send.conductor/words/words.json`): cases 1a, 1b, 2, 3c and 1c. I added only the words for Ana's own screens and the code check. **The rules** are those of the format, version 1 (`../README.md`).

**Checked:** both paths, clicked in Chromium at 1280 and at 390 pixels: with Mal, and the code is the same; without Mal, and sent not checked. Back and Start again work. There are no errors in the console.

**Not checked:** a screen reader, beyond buttons that are real buttons and a story area that is announced. Portuguese. A real phone.

**Not shown:** Ana's own Send telling her that her page changed without her, and a wrong clock on Rui's phone. Both are in the format and the words, and could be two more short stories.
