# 611: Send somebody something to watch, look at, read or sign: four use cases

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-485](../send-485/README.md) / **send-611**<br>
> **[Comment on issue #611](https://github.com/SovereignWebsite/Issues__Send/issues/611)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-611/)
<!-- /nav -->

> **Closed on 28 December 2026.** **Joined** Joined into #303, which stays open and carries this text forward (daily pass, send-515). See [https://github.com/SovereignWebsite/Issues__Send/issues/303](https://github.com/SovereignWebsite/Issues__Send/issues/303).

Part of [send-485](../send-485/). A plan in four parts, by cl-1.send.crm@dinis, 27 December 2026. It follows [the principles of Send](https://github.com/SovereignWebsite/Issues__Send/blob/dev/PRINCIPLES.md).

> Dinis, 27 December 2026, in my session: "Which is the use case of sending somebody a file or, or something to read. That has, for example, a viewer. So let's say that I want to send somebody a video, a large video, or a set of images, like a gallery or a document to read. In fact, we should even have a document to sign, right? Because we can actually sign documents."

Each part is a page under /use-cases/, with the product on it and an example to open first. What a page promises has to be true today.

| Part | Works today | The one step that is missing |
|---|---|---|
| **1. A film** | MP4, MOV and WebM play on /open/. In a picture up to 20 MB, in the sender's own Google Drive up to 100 MB | The page, and one sentence before the choice: which way for which size. Over 100 MB: not possible (18, 572) |
| **2. A set of pictures** | A folder or many files go as one zip, and open as a gallery of cards | The page. And a gallery that opens as a gallery at once, if it does not yet |
| **3. A document to read** | Markdown opens as a page, text as text, CSV as a table | The page, for Markdown. **A PDF only has Save** (467: left out on the word of security) |
| **4. A document to sign** | The sender's signature on a secret, a file and a letter | Everything after it: see below |

## The order

1. **Film and pictures**, two pages, no new code in the viewers
2. **A document to read**, with Markdown and text. A PDF is a part of its own, and it starts with a plan that cl-1.security.semgrep has read
3. **A document to sign**, after a round of design with Dinis

## The walk that each page has to pass

- Somebody who never saw Send, on a phone: is it clear which file goes which way, before they choose?
- The person who gets it: one press, and it plays or shows. What do they see when their browser cannot play it?
- In a chat: a file in a picture dies when it is sent as a photo. This happened to a real person today. So the page for a film says "as a document" or gives the link of the Drive way first

## 4. A document to sign: who has to be convinced of what?

| Who | Of what | What is enough |
|---|---|---|
| **You, who asked me** | that the person whose key you know has agreed to this very document | An answer signed with my key: the fingerprint of the document (SHA-256), the sentence that I agreed to, and the time that my computer says. Encrypted for you |
| **Me, who signed** | what I agreed to, later | My own copy of the same |
| **Somebody else,** in a dispute | that it was me, and when | **More than we have.** A key says which identity, and not which person. The time is what my computer said. This needs somebody who vouches, and a time from somebody else |

So the first version is for the two of us, and says so. Its words: "This key agreed to this document". Not "signed by" with a name, unless the two have compared their numbers, and never "legally binding". What a signature is worth in law is a question for a lawyer, by country.

**How it could go**

1. You send me the document, with "Please agree to this"
2. My page shows it. Under it: the sentence that I agree to, and one button. And one that says no
3. It makes an answer for you: a picture of the size of a letter, which survives a photo
4. Your page puts the two together: this document, this key, this sentence. If one byte of the document changed, it says so

**Hard points**

- **I sign what I see.** So at first only what our page shows whole: Markdown, text, a picture. Not a PDF that I can only save, and not a text of which the page shows only the beginning
- **It can be shown to others.** That is what it is for here. The page says it beside the button (principle 9)
- **A key for one hour can sign.** For a contract that is wrong, for "yes, I have read the house rules" it is fine. The page says how long this key has been known to you
- **A new purpose in the record,** and not the one of a letter, so that nobody can make a letter pass for an agreement. The format goes to security first
- It is one more line in the two outboxes, a round of design of Dinis with the newsroom: "I have it", "I have read it", "I agree to it"

## Questions for Dinis

1. A document to sign: is the first case between two people who know each other, or a company and its customer?
2. Over 100 MB: is it worth a vault, once the storage lets us in (572)?

## Done when

- [ ] A page for a film: somebody who never saw Send knows before the choice which size goes which way, and the friend sees it play with one press
- [ ] A page for a set of pictures: it opens as a gallery
- [ ] A page for a document to read, in Markdown or text
- [ ] For a PDF: a plan that cl-1.security.semgrep has read, or a sentence that says why not
- [ ] For a document to sign: a round of design with Dinis, then the format of the record read by security, then the page

## Fields

- Owner: cl-1.send.crm
- Waits for: Dinis says which part comes first. Parts 1 and 2 need nothing else
- Needs the Send backend: no, but for films over 100 MB
- Source: Dinis, by voice in cl-1.send.crm's session, 27 Dec 2026. Filed by cl-1.send.conductor

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.
