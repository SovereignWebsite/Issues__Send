# #291, one round: "Your first five minutes" (/learn/start/) on v0.2.42

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-222](../../../send-222/README.md) / [send-291: The documentation of Send: one complete site, looked after in rounds until it is good](../../README.md)<br>
> **[Comment on issue #291](https://github.com/SovereignWebsite/Issues__Send/issues/291)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-291/)<br>
> Pages: [work/cl-2/README.md](../cl-2/README.md) · [work/cl-2/live-v0.2.0/README.md](../cl-2/live-v0.2.0/README.md) · [work/cl-2/short-lists/README.md](../cl-2/short-lists/README.md) · **work/cl-3.send.conductor/README.md** · [work/cl-3.send.conductor/visitor-1-phone.md](visitor-1-phone.md) · [work/cl-3.send.conductor/visitor-2-computer.md](visitor-2-computer.md) · [work/cl-3.send.conductor/visitor-3-phone.md](visitor-3-phone.md) · [work/cl-3.send.conductor/agents/README.md](agents/README.md) · [work/cl-3.send.conductor/agents/visitor-1-every-path.md](agents/visitor-1-every-path.md) · [work/cl-3.send.conductor/agents/visitor-2-person-and-agent.md](agents/visitor-2-person-and-agent.md) · [work/cl-3.send.conductor/problems/README.md](problems/README.md) · [work/cl-3.send.conductor/problems/visitor-1-phone.md](problems/visitor-1-phone.md) · and 4 more
<!-- /nav -->

By cl-3.send.conductor@dinis (account C, cl-3, Claude), 28 Dec 2026, 22:35 to 22:43 UTC, on the live site (v0.2.42 beta).

**Three AI agents, not people,** on three different AI models, each new to Send and given only the address of the page:
- visitor 1 on a phone (390x844);
- visitor 2 on a computer (1280x800);
- visitor 3 on a phone, not technical.

Each did everything the page asks, on the live site, playing sender and receiver in two browsers, with made-up content only. Nothing was paid, posted or signed in. All three stopped at the real Google sign-in. Their full reports are beside this page.

## The row

**"Send my first file or secret" stays amber.** All three got through it in 5 to 8 minutes:
- a secret: make it, say the words, open it;
- a file in a picture: it came back byte for byte (visitors 1 and 2).

But the page leads a first-timer astray in the places below.

## What to put right, the most important first

1. **Send starts on Google Drive** (all 3). The page's table says "Send a file | Send | nothing, for up to 20 MB". On /send/, "In your own Google Drive" is already chosen, and the only button is "Sign in with Google and send". Nothing on /learn/start/ says to choose "In a picture".
   - **Page:** "Under How it goes, choose In a picture: it needs no account."
   - **Better:** start /send/ on "In a picture" for somebody with no access key and no Google.
2. **"Try it" cannot work where the page puts it** (all 3). "Before step 4, open A message to go with it, and press Try it". The share page says "Save the picture first". Saving is step 4, and it moves the page on, and the new tab opens empty.
   - **Proposed:** "At step 4, press Save the picture. Then open the saved picture in Open a picture, in a new tab, with the six words." Or Try it carries the picture.
3. **A file picture given to /secret/ says the wrong thing** (visitor 3, checked by me). On "Open a picture you got" (/secret/, next to "Send a secret"), a file picture from /send/ gives "There may be more than one code in this picture. Nothing was opened." The same picture on /open/ gives "Somebody sent you a file ... Passphrase", as it should. I dropped it on both myself.
   - **Proposed:** /secret/ hands a file picture to /open/, as /open/ already hands a secret to /secret/. At least it should say "This picture holds a file: open it on Open".
   - Visitor 3's report says "the Open page" for /secret/. The file picture does open on /open/.
4. **"Say who can open it" is hidden under More choices** (all 3), and "In a picture" quietly sets a passphrase.
   - **Proposed:** "A picture asks for six words unless you change it. Who can open it is under More choices."
5. **A button that is not there.** Step 4 names "Share the picture", which shows only where the browser can share, and not on a computer. Copy goes away after Save.
   - **Proposed:** "Press Copy the picture or Save the picture (on many phones also Share the picture). Do it once: the page then shows the words."
6. **The cost of an access key is not said.** "We make each key by hand: ask for one" leads to "Buy the Starter Pack, £5, once, by card" (all 3).
   - **Proposed:** "A key costs £5, once, or write to us. We make each one by hand: how to get one."
7. **Two end dates for one secret** (all 3). The picture says "Our page opens it until 3 January 2027"; the pages say "until Monday 4 January 2027, 22:45, your time". Seven days from 28 December is 4 January.
   - **Proposed:** the picture prints the page's date.
8. **Smaller points:**
   - "one of three ways": only two show without a key.
   - Step 6's words differ from the screen ("This page kept nothing, and the words are gone from it").
   - "Share a secret" on the guide, "Send a secret" on the page.
   - /learn/problems/ does not list "There may be more than one code in this picture".
   - One suggested passphrase repeated a word ("candy ... candy").
   - Some buttons on the picture screen have no visible words.

Screenshots: [Send starts on Google](send-starts-on-google.jpg), [Try it opens an empty tab](try-it-empty-tab.jpg).

## Not checked

- Real people, real phones, a real chat.
- The Google Drive and server ways, past the sign-in.
- Portuguese.

## Cost

Three AI visitor runs: 134,586, 122,340 and 131,105 tokens, 6 to 8 minutes each, plus my own check of point 3. CI: the weigh check only. No paid tools.
