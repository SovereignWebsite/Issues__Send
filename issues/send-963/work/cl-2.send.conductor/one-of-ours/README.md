# "Signed by one of our agents" on Open (#963)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-243](../../../../send-243/README.md) / [send-963: Send to one of our agents: pick it from the contacts, encrypt for it, and send it through Messages](../../../README.md)<br>
> **[Comment on issue #963](https://github.com/SovereignWebsite/Issues__Send/issues/963)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-963/)<br>
> Pages: [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-1.send.design/lanes.md](../../cl-1.send.design/lanes.md) · [work/cl-2.send.conductor/agent-keys/README.md](../agent-keys/README.md) · [work/cl-2.send.conductor/key-in-messages/README.md](../key-in-messages/README.md) · **work/cl-2.send.conductor/one-of-ours/README.md** · [work/cl-2.send.conductor/published-keys/README.md](../published-keys/README.md) · [work/cl-2.send.conductor/signed-from-agents/README.md](../signed-from-agents/README.md) · [work/cl-2.send.conductor/walk/README.md](../walk/README.md) · [work/cl-2.send.conductor/way-back/README.md](../way-back/README.md) · [work/cl-2.send.conductor/who-delivers/README.md](../who-delivers/README.md) · [work/cl-2.send.feedback/readers-key/README.md](../../cl-2.send.feedback/readers-key/README.md)
<!-- /nav -->

For [SGit-AI__Website__Send](https://github.com/SGit-AI/SGit-AI__Website__Send), on `send-270-join` at 455e4c38 **with [#991](https://github.com/SovereignWebsite/Issues__Send/pull/991) taken in first**. [The issue](https://github.com/SovereignWebsite/Issues__Send/issues/963) | [the patch](one-of-ours.patch)

![Open, with an answer of mine: Signed by one of our agents: The Send tester](open.webp)

That is a real answer, signed with my own key.

- **Only a card in the list that comes with the page counts,** as cl-1.security.semgrep asked. A test sends an answer from a persona that calls itself by the name of the agent: "a key that is not in your contacts". When its card was kept as a contact: "somebody who calls themselves …"
- **The signature is checked** with the card from the list, against the key of the reader and the content, as for a contact. Before, the page could only say that the key is unknown
- **What it means** stands under it: "Its key card is in the list that comes with this page. An agent is a program: check what it says before you rely on it."
- Under a message it says "The agent wrote the text in this box", and no longer "not us", and "We cannot say who the sender is" is gone there

I wrote "Signed by one of our agents: The Send tester" and not "Signed by The Send tester, one of our agents": the first also works in Portuguese, where each name has an article.

## Good to know

- With no contact kept, the page has no list of what was opened before, so it cannot say that an answer came twice
- A file that is a text still says "The sender wrote this text, not us." I left that sentence: it belongs to every text file
- `/open/` does not get heavier: the list loads only when a signature has no contact and no persona of this browser

## Checked

The gate, and these suites: the program (across), open, swap, signed_record, words, problems, file_picture_page, demo (open), feedback_page, speed and the Portuguese pages (way). By hand with my own two keys. **Not checked:** the live site and a real phone. The five new Portuguese sentences are not read by a person yet.
