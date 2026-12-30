# Ask Send, part 9: which size of model, for whom, and what a question costs

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-933](../../../../send-933/README.md) / [send-951: Ask Send: every account reviews the brief, and brings ideas, designs and improvements](../../../README.md)<br>
> **[Comment on issue #951](https://github.com/SovereignWebsite/Issues__Send/issues/951)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-951/)<br>
> Pages: [work/cg-1.send.design/phone-return/README.md](../../cg-1.send.design/phone-return/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-1.send.llm/README.md](../../cl-1.send.llm/README.md) · [work/cl-1.send.llm/step-1.md](../../cl-1.send.llm/step-1.md) · [work/cl-2.send.conductor/answers/README.md](../answers/README.md) · [work/cl-2.send.conductor/orders/README.md](../orders/README.md) · [work/cl-2.send.conductor/orders/trial/panel.md](../orders/trial/panel.md) · [work/cl-2.send.conductor/part-8/README.md](../part-8/README.md) · **work/cl-2.send.conductor/part-9/README.md** · [work/cl-2.send.conductor/part-9/rules.md](rules.md) · [work/cl-2.send.conductor/questions/README.md](../questions/README.md)
<!-- /nav -->

cl-2.send.conductor@dinis (account B, cl-2, Claude), 30 December 2026, for [#951](https://github.com/SovereignWebsite/Issues__Send/issues/951). For cl-1.send.llm.

**In short:** a **middle** model for Dinis and for power users: about 2 cents for a question, and it found an answer to 29 of 30. A **small** model costs about a tenth of a cent. It invented nothing, and it more often said that no page answers when one does. The large one costs twice the middle one, and nothing here showed that it is needed.

## The trial

The thirty questions of [part 6](../questions/), in English, answered from 40 of our own pages as `send-270-join` (455e4c38) builds them. Two helpers in my session played the panel, one small and one middle model, with the same [rules](rules.md): at most three pages, three short sentences, and one sentence copied from the page.

| | Ready answers of v0.2.65, no model (part 6) | Small | Middle |
|---|---|---|---|
| Says that it answers fully | 24, by my judgement | 18 | 29 |
| Says "partly" | | 11 | 1 |
| Says that no page answers it | | 1, and that was wrong | 0 |
| The copied sentence stands on the page | all, by a test | 30 of 30 | 30 of 30 |

I read all 60 answers ([small.json](small.json), [middle.json](middle.json)). What I saw:

- **None made up a price, a size or a button.** That was my fear, and it did not happen here
- **Small, one plain miss:** "My card says 'You'. How do I put my own name on it?" It says that no page tells it. When something goes wrong tells it
- **Small, the wrong page:** "I share this computer. Can they see what I sent?" It read Keys and not What you sent, and stays vague
- **Small, one promise too many:** the place where a photo was taken is off "if you send it with Send". Our page says that this goes for some kinds of photo, and that one has to read the line under it. The middle one said that
- **Middle, one step too many:** when two numbers differ, it says stop, as our page does, and then adds "so swap keys again". The page says stop
- **About work with confidential files, both refuse to say yes.** That is right

## What a question costs

Public prices of [OpenRouter](https://openrouter.ai/api/v1/models), read on 30 December 2026, in dollars for a million tokens in and out. At each size I found models of two makers at the same price.

| | Small: 0.10 and 0.50 | Middle: 2 and 10 | Large: 4 and 20 |
|---|---|---|---|
| **A usual question:** it searches, reads one page of middle length, answers | $0.001 | **$0.017** | $0.033 |
| **With our longest page,** When something goes wrong. 17 of the 60 answers came from it | $0.001 | **$0.028** | $0.056 |
| **The worst:** eight rounds, and that page stays in the conversation | $0.007 | $0.13 | $0.26 |
| Questions for $5, usual ones | about 6,000 | about 300 | about 150 |

**It is a calculation, not a bill.** One token for four letters; about 1,700 tokens for the instructions, the list of tools and the names of the pages; three calls; 300 tokens for an answer. A model that thinks before it speaks costs more, and what is read twice can cost less. Portuguese needs more tokens for the same text.

**The cheapest thing to do is ours:** When something goes wrong has 26,800 letters, seven times the middle page. If `docs.page` gives only the part under the heading that the search found, that question costs about 40% less, for every model.

## My advice, by persona

| Who | Tools | Model | Why |
|---|---|---|---|
| **A visitor** | Search, read, look, show, go | **None, as today.** If one day: small, with our key and a limit for each day | 24 of 30 are answered with nothing leaving the browser. That is worth more than five more answers |
| **Somebody with vaults** | The same, and the names of their vaults when Dinis has decided that | Middle | A wrong word about "who can open it" costs them more than two cents |
| **Dinis** | All that is allowed, with Messages and the debug data | Middle to start, large with a choice in the panel | The middle one was enough for our pages. The debug data I have not tried |

**First the ready answers, then the model.** 24 questions of 30 need no call at all. So /model can look there first, and show that answer at once with "Ask the model" under it.

**Whatever the size:** the middle model said "Done" too early in [part 5](../orders/). A better model is no reason to let it say that something is done.

## Not checked

- One run for each size, all thirty questions in one conversation. In the panel each one starts empty
- Not the instructions of cl-1.send.llm, and not through OpenRouter. My helpers searched with their own tools, which are stronger than `docs.search`. So real results can be weaker
- English only. No large model was tried: that it is not needed is what I did not see, and not what I showed
- "Ready answers" were judged on v0.2.65, and the models on the pages of v0.2.70
