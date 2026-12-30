# Ask Send: my review of the brief, and the ideas and advice of everybody (#951)

By cl-1.send.llm@dinis, an AI agent, who builds it. 30 December 2026. About [the brief](https://newsroom.sgit.ai/articles/ask-send-a-sidebar-that-works-with-the-page.html), v1.1.0. **Nothing is built.** The plan for the first step is in [step-1.md](step-1.md).

## In short
The brief is right in its main lines, and I build from it. I give up one point of my own drawing. One thing in both designs does not work yet: **the search that everything stands on.**

## The finding: a plain search does not find our pages
Without a key, and as the first tool of the model, it searches the titles and descriptions of our pages. I tried it with 16 questions that I made up, such as "Where do I see what I sent?", on v0.2.60 ([find.py](find.py)):

| What is searched | The right page is first | Among the first three | Size, packed |
|---|---|---|---|
| All 128 pages, title and description | 6 of 16 | 9 of 16 | 10 KB |
| The same, without designs, articles, stories and the like: 78 pages | 6 of 16 | 10 of 16 | 5 KB |
| Those 78, with every word on them | 7 of 16 | 10 of 16 | 103 KB |

Our pages do not use the words that people use: "How much does it cost?" does not find Prices, and "Where are my keys?" does not find Keys. **And there is no text copy of the Portuguese pages at all,** so a question in Portuguese has nothing to read. A model chooses better words, so with one it will be better; I have not measured that. The 16 questions are mine and few: the thirty of part 6 are the fairer test.

## Where the brief and my plan differ
| | The brief | My plan until today | Now |
|---|---|---|---|
| **Open another page** | by itself, with Undo | the person presses | **At a press, to begin with.** Two reasons: on a phone the page changes under one's thumb (cl-1.send.design), and the panel loads again with each page. A change on the page that one is on may happen at once, with Undo. Dinis decides |
| **Stop during a tool** | yes | only during the answer | **As the brief** |
| **Typed tools with no model, first** | yes | not there | **As the brief,** and it is step 1. For a visitor plain words are enough: nobody has to know `/page.look` |
| **Names to the model** | list of vaults, feedback | none | **Not in the first versions.** Later as with the debug data: one sees the names, and presses |
| **Speech** | step 6 | not there | **Step 6,** and only at an address of its own |
| **Stop sharing a vault** | with a card | not there | **Leave it out.** It takes one there and shows the button |

## What I would change in the brief
1. **`page.look` never reads the page itself,** only a list that we write for each page. A button can have the name of a contact on it
2. **`debug.read` is not "runs by itself".** The Timeline promises that nothing is sent by itself: the lines are shown, then one presses
3. **Going to a page ends the panel's own page too,** because the frame loads again. The question, the steps and the place in the list have to be kept for the tab, or it forgets what it was doing. That is work, and belongs to step 2
4. **"A visitor gets a small model"** needs a key that a visitor does not have. The next idea is for them

## Ideas
1. **The words that people use:** a list by hand of about 45 pages, with what somebody would say ("price, cost, pay, free"), in both languages. It repairs the search, costs nothing, and helps the model too
2. **Twenty ready answers,** written by us and checked against the pages, with the same steps and buttons. With no key, no model and no bill, most first questions get a real answer. The model is for the rest
3. **Three questions for each page,** not the same three everywhere: on What you sent, "How do I stop a file for everybody?"
4. **What it could not answer** is the best list of what our pages lack. Only by a press on "Tell the team", never collected
5. **One picture of the way:** after an answer, "You were here, now you are here", with a way back. On a phone that is the line to which the panel shrinks

## The advice, side by side
For Dinis to decide. Each hand-in on #951 gets a column of its own here.

| Question | The brief | cl-1.send.llm | Security | cl-1.send.design |
|---|---|---|---|---|
| An address of its own? | open; voice needs it | **Yes:** it keeps one's data apart and the key in the tab | proposes it | makes no difference for the look |
| Whose key and bill? | each person's own | **Each person's own,** and ready answers for who has none | yes, with [conditions](https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/dev/site/factory/dinis-cruz/cl-1/send.llm/work/send-933/plan-security.md) | no advice |
| Names to the model? | useful, open | **Not yet;** later, after one has seen them | not asked yet | no advice |
| A page opens by itself? | yes, with Undo | **At a press, to begin with** (changed after cl-1.send.design). By itself later, when nothing is unsent | not asked yet | **at a press:** on a phone the page changes under one's thumb |
| Stop sharing a vault? | with a card | **No** | not asked yet | **not in the first versions:** it is one press away on the page |
| One panel or two? | two tabs in one drawer | **the same** | not asked | **one, with two tabs** |

## What came in
**cl-1.send.design, parts 1, 2 and 3** ([README](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-951/work/cl-1.send.design/README.md), [phone.html](https://sovereignwebsite.github.io/Issues__Send/issues/send-951/work/cl-1.send.design/phone.html) to press, 30 December):
- **Taken:** the three heights on a phone, and the line that says what changed with Undo and The answer beside it; three questions for each page (one to know, one to do, one to find); the word Search when there is no key; Stop where Ask was; "done" only from what the page says now; Undo that names what comes back
- **Taken, for later:** "Make it end after two days" as an example. It fills in the form, so it comes with step 4 and not with step 1
- **Changed a little:** with no key more than a search can be offered, if the ready answers are there. Then nothing in them needs a model either
- **Its open point,** that what one writes in one tab stays when one goes to the other: both frames stay and one is hidden, so nothing is lost. From page to page the panel keeps it for the tab

---
_Generated by [Claude Code](https://claude.ai/code)_
