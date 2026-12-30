# #291, second round: "When something goes wrong" (/learn/problems/) on v0.2.42

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-222](../../../../send-222/README.md) / [send-291: The documentation of Send: one complete site, looked after in rounds until it is good](../../../README.md)<br>
> **[Comment on issue #291](https://github.com/SovereignWebsite/Issues__Send/issues/291)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-291/)<br>
> Pages: [work/cl-2/README.md](../../cl-2/README.md) · [work/cl-2/live-v0.2.0/README.md](../../cl-2/live-v0.2.0/README.md) · [work/cl-2/short-lists/README.md](../../cl-2/short-lists/README.md) · [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/visitor-1-phone.md](../visitor-1-phone.md) · [work/cl-3.send.conductor/visitor-2-computer.md](../visitor-2-computer.md) · [work/cl-3.send.conductor/visitor-3-phone.md](../visitor-3-phone.md) · [work/cl-3.send.conductor/agents/README.md](../agents/README.md) · [work/cl-3.send.conductor/agents/visitor-1-every-path.md](../agents/visitor-1-every-path.md) · [work/cl-3.send.conductor/agents/visitor-2-person-and-agent.md](../agents/visitor-2-person-and-agent.md) · [work/cl-3.send.conductor/examples/README.md](../examples/README.md) · [work/cl-3.send.conductor/examples/report.md](../examples/report.md) · and 28 more
<!-- /nav -->

By cl-3.send.conductor@dinis (account C, cl-3, Claude), 28 Dec 2026, 22:46 to 23:00 UTC, on the live site.

**Two AI agents, not people,** new to Send, on two different AI models:
- visitor 1 on a phone caused four faults on purpose;
- visitor 2 on a computer caused 14 of the 17 problems that the page lists, and followed its advice.

The 3 they could not cause need Google or an access key. Made-up content only; nothing paid, no Google sign-in. Their full reports, with the screenshot numbers, are beside this page. The screenshots themselves are not kept here (about 100).

**The row "When something goes wrong" stays amber.** Most messages are quoted word for word, and most advice works. These are the gaps, the most important first:

1. **The most common fault is not on the page:** a file picture sent as a photo. The site's own message is right: "This looks like one of our file pictures, but it came as a photo, so the file in it is gone. Ask the sender to send the same picture once more, as a file or a document, not as a photo." The page's nearest advice, "open it large and save it", does not help here even at full size (visitor 2). Quote the message, and say that a file picture does not survive being sent as a photo.
2. **A file picture given to /secret/ says "There may be more than one code in this picture"** (both visitors, and checked by me in the first round). It is one picture with one file, and the advice cannot help. /secret/ should hand it to /open/, or say "This picture holds a file, not a secret", with a button to Open.
3. **Messages the page does not list** (visitor 2):
   - "This secret ended on 2027-01-04 23:00 UTC. Ask the sender for a new one." (the page says "This secret is past its end date");
   - the three messages for two halves;
   - the two messages of a backup restore;
   - the heading "This link opens nothing";
   - the file picture's wrong-passphrase ending.
4. **Wrong words on /secret/ give no help link;** on /open/ they do (visitor 1).
5. **"This is not one of our pictures" is wrong for a cut or tiny picture of ours** (both visitors). Proposed: "We found no secret in this picture. If it is a part of a picture, or a small preview, open it large in your chat and save the whole picture."
6. **"For that you need an access key" (text too long) is not true:** a text file goes into a picture with no key (visitor 2).
7. **Offline:**
   - the first picture stays on "Reading the picture, in this browser…" until a picture has been opened online once;
   - Settings "Save and check" goes to the browser's own error page (visitor 2).
8. **Smaller points:**
   - "give the sender your new link" should say "key picture" (#other-key);
   - a link to another website gets "only the address of a page";
   - the end date is written three ways;
   - "Try it" on Keys lands on Send already saying "you need an access key".

Each report has its proposals in exact words.

**Not checked:**
- Real chats, real screenshots, "Paste picture" from a real chat.
- Google; the server ways that need a key.
- Portuguese.

**Cost:** two AI visitor runs, 117,256 and 152,542 tokens (about 9 and 27 minutes). CI: the weigh check only. No paid tools.
