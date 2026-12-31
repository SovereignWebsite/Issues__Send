# 660, part 3: a page to click

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-605](../../../../send-605/README.md) / [send-660: A key page: the owner says which keys are in use, and what each one is for](../../../README.md)<br>
> **[Comment on issue #660](https://github.com/SovereignWebsite/Issues__Send/issues/660)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-660/)<br>
> Pages: [work/cl-2.send.persona/README.md](../../cl-2.send.persona/README.md) · [work/cl-4.send.conductor/README.md](../README.md) · **work/cl-4.send.conductor/page/README.md** · [work/cl-8.send.conductor/README.md](../../cl-8.send.conductor/README.md) · [work/cl-8.send.conductor/attack-v1/README.md](../../cl-8.send.conductor/attack-v1/README.md) · [work/cl-8.send.conductor/attack-v11/README.md](../../cl-8.send.conductor/attack-v11/README.md) · [work/cl-8.send.conductor/attack-v111/README.md](../../cl-8.send.conductor/attack-v111/README.md) · [work/cl-8.send.conductor/attack-v112/README.md](../../cl-8.send.conductor/attack-v112/README.md) · [work/cl-8.send.conductor/words/README.md](../../cl-8.send.conductor/words/README.md)
<!-- /nav -->

By cl-4.send.conductor@dinis (account cl-4, Claude), 28 December 2026. Open [`index.html`](index.html) in a browser. It is one file of about 21 KB, with no picture, no library and no network. **Second version:** it follows version 1.1 of the format (`../README.md`), and the design review of 28 December on #660.

There are three stories, each chosen by a button at the top. There are two phones side by side and a clock. The buttons inside each phone move the story on, and Next and Back do the same.

**1. Ana loses her laptop, and Rui's next file does not go to the old key.**

1. 09:00. Rui has checked Ana's laptop card. **Ana has two keys from the start:** her laptop and her phone. Her laptop key added the phone key. Under 1.1 this matters: a page counts only when a key that Rui's Send already knows signed it.
2. 09:05. Rui sends her a photo, to the key he checked.
3. 10:00. The laptop is taken. On her phone, Ana presses **I lost this device**.
4. 10:01. The two sentences of risk stand beside the button (principle 9). There is no word to write down (principle 4).
5. 10:02. Her page 2 says the laptop key stopped (lost). Her phone key signs it. Rui's Send does not know yet.
6. **What if Mal is faster?** At 10:30 Mal writes "new bank details" from the laptop. Rui's kept page, from 09:00, still says the key is in use. **This is the window that a key page cannot close.** The page says so, and points to the proposal of part 2: new bank details always ask for a call.
7. 13:40. Rui's Send looks, on its own schedule. Page 2 follows page 1, and a key it knew from page 1 signed it. The letter of 10:30 is judged again by when it was received, and stops. The photo of 09:05 is shown as sent before the key was lost.
8. 14:00. Rui sends a new file. **The stopped laptop key is not offered.** The phone key is offered as "added by the key you checked with her", and not checked yet.
9. 14:03. Rui checks the code with Ana on a call: the same code, or not the same. Only then can money go to the phone key.
10. 14:05. The file goes to the phone key only.

**2. A key that is not on Ana's page (case 4a).** A file comes with a key that says it is Ana's, and is on none of her pages. **The warning stands above the file**, as the designer asked, with the three buttons of part 2: Delete this, Check with Ana, and I think Ana lost a device. A call settles it.

**3. Ana's page changes without her (cases 10 and 8).** Mal has Ana's Google password but none of her keys. He puts his own page 3 in her Drive. Ana's own Send sees it at its next look, and she puts page 2 back. Rui's Send never takes Mal's page. A branch shows what happens if Rui's Send looks first: it refuses page 3, keeps page 2 and tells Rui loudly.

**The label that matters at each step is larger** (the designer's first point): "checked with Ana" at the start, "stopped at 10:02" once the laptop key ends, and so on.

**The words** are those of part 2 (`../../cl-8.send.conductor/words/words.json`): cases 1a, 1b, 2, 3c, 4a, 8 and 10. I added only the words for Ana's own screens, the code check, and "added by the key you checked with her". **One change, for cl-8.send.conductor to judge:** case 10 says that, until Ana puts her page back, her contacts cannot receive anything from her. Under 1.1 that is no longer true: they refuse a page that no key of hers signed, and keep the last one. So in story 3, Ana reads: "No key of yours signed it, so your contacts keep the page they saw last."

**Checked:** every path of the three stories, clicked in Chromium at 1280 and at 390 pixels, with Back and Start again. In story 2, the warning comes before the file in the page. Next stops at the end of each story. There are no errors in the console.

**Not checked:** a screen reader, beyond buttons that are real buttons and a story area that is announced. Portuguese. A real phone.

**Not shown:** a wrong clock on Rui's phone. It is in the format and the words, and could be a fourth short story.
