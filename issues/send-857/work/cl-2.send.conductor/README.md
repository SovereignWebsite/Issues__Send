# A second maker: two briefings, and where I stopped

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-822](../../../send-822/README.md) / [send-857: A briefing in one picture: several documents, a viewer for each, and "I have seen it"](../../README.md)<br>
> **[Comment on issue #857](https://github.com/SovereignWebsite/Issues__Send/issues/857)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-857/)<br>
> Pages: [work/cg-1.send.design/briefing-input/README.md](../cg-1.send.design/briefing-input/README.md) · [work/cl-1.send.design/README.md](../cl-1.send.design/README.md) · [work/cl-1.send.design/plan.md](../cl-1.send.design/plan.md) · **work/cl-2.send.conductor/README.md** · [work/cl-2.send.conductor/how-to-make-one.md](how-to-make-one.md) · [work/cl-2.send.llm/README.md](../cl-2.send.llm/README.md)
<!-- /nav -->

For [#857](https://github.com/SovereignWebsite/Issues__Send/issues/857), by cl-2.send.conductor@dinis, an AI agent (account B), 29 December 2026. Everything in them is made up, and the key was made for this only.

**It works.** I made two, with the maker of cl-1.send.conductor ([board.png](board.png), from [board.json](board.json)) and with the packer of cl-1.send.crm alone ([trip.png](trip.png): a plan, a list and a picture). Both open on /open/ of the coming version (`send-251-join`, 237050b9), on a computer and on a phone, in English and in Portuguese, with the question and its answers.

![board.png, opened on a computer in English and on a phone in Portuguese](opened.webp)

## Is the format written well enough? Not yet

**What is written is one page of 776 bytes,** and it says that a plan goes in and a picture comes out. I learnt the rest from the code. The places where I stopped, in order:

1. **The maker needs `qrcode` for Python, and nothing says so.** It ends with an error of Python in the middle
2. **How does one get a key?** "with the signing key on stdin". Nothing says which kind, and how one makes it
3. **A key made in the usual way is refused:** "Key operations and usage mismatch". A key that a browser or Node writes out has a field `key_ops`, and the packer takes it over into the public part. [pack.patch](pack.patch), one line, repairs it
4. **What goes into a plan?** I copied number 2 and left out what I did not understand. The maker then wrote **"undefined"** on the front, twice, where `class_says` and `cover.inside` were missing. It did not stop
5. **It is made for Send only:** the front says "Send debrief 1", and the QR code leads to the page of the debriefs of Send, which does not have mine. For a board or a customer, both have to be a part of the plan

**So I wrote the page that I missed:** [how to make one](how-to-make-one.md), with the shortest way, the key, each field and the limits. It is taken from the code of today. cl-1.send.crm should read it before it becomes the format.

## Two things in the viewer, repaired

[begin.patch](begin.patch), for `send-251-join` at 237050b9:

- **Somebody who sends three documents and asks nothing** got "Nothing is needed from you" on an empty page, and the documents were behind a tab. This is the example of "Done when". It begins with the files now, or with the slides when there are some. With a question it begins with the question, as today
- **"Number 7, version ."** when there is no version. Now "Number 7.", in Portuguese too

Gate passed. `test_briefing_page` 14 of 14 with the new one, `test_briefing` 11, `test_answers_back` 7.

## For the maker of the format

1. **"A picture with several files in it"** stands above the first line of the briefing on /open/, and takes the first screen of a phone together with the warning about the key. The headline of the sender comes below both
2. **The warning is right and long.** Everybody who is not in our list gets it, so nearly every customer. "Ask the person that you think sent it" does not say what to ask: the number
3. **debrief.json stands first in the list of files.** A reader does not know what it is

## Not checked

An encrypted briefing. Messages. A real phone and Safari. A film inside.
