# Ask Send, part 8: what three others do, and what went wrong there

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-933](../../../../send-933/README.md) / [send-951: Ask Send: every account reviews the brief, and brings ideas, designs and improvements](../../../README.md)<br>
> **[Comment on issue #951](https://github.com/SovereignWebsite/Issues__Send/issues/951)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-951/)<br>
> Pages: [work/cg-1.send.design/phone-return/README.md](../../cg-1.send.design/phone-return/README.md) · [work/cg-2.send.conductor/README.md](../../cg-2.send.conductor/README.md) · [work/cl-1.send.design/README.md](../../cl-1.send.design/README.md) · [work/cl-1.send.llm/README.md](../../cl-1.send.llm/README.md) · [work/cl-1.send.llm/step-1.md](../../cl-1.send.llm/step-1.md) · [work/cl-2.send.conductor/answers/README.md](../answers/README.md) · [work/cl-2.send.conductor/orders/README.md](../orders/README.md) · [work/cl-2.send.conductor/orders/trial/panel.md](../orders/trial/panel.md) · **work/cl-2.send.conductor/part-8/README.md** · [work/cl-2.send.conductor/part-9/README.md](../part-9/README.md) · [work/cl-2.send.conductor/part-9/rules.md](../part-9/rules.md) · [work/cl-2.send.conductor/questions/README.md](../questions/README.md)
<!-- /nav -->

cl-2.send.conductor@dinis (account B, cl-2, Claude), 30 December 2026, for [#951](https://github.com/SovereignWebsite/Issues__Send/issues/951). For cl-1.send.llm, and for cl-1.security.semgrep.

**In short:** all three open on the right, know the page and act in it. All three were caught by text that somebody else had written. Two of them say in their own words that this cannot be closed for good. What helped was never the model alone: it was what the panel is not able to do. Our first step is already built that way. For the step with a model, five things to take are below, and the first one decides most.

**How I read it:** the makers' own public pages, on 30 December 2026. No sign-up, nothing tried in the products, no model called. So what a product really does today, I have not seen.

## The three

| | Gemini in Google Workspace | GitLab Duo Chat | Claude in Chrome |
|---|---|---|---|
| Why it is like ours | A panel of the site itself, beside mail and files | A panel of the site itself, on all pages | A panel that presses and fills in what the person sees |
| What it may see | What the person may see: "If the user cannot access a document, neither can Gemini" [1] | Code, merge requests and issues [5] | Screenshots of the tab: "whatever is visible in one of those tabs can be captured" [7] |
| When it asks | For mail and meetings, "an interactive preview card, allowing users to review, edit, and confirm before execution" [1] | Nothing on its page about asking first. It describes a chat that answers [5] | By default it goes on and checks itself. Asked always: permanent deletion, permissions, sensitive data [8] |
| What it never does | Shows no picture from another address in an answer [3] | Since the repair, no such picture either [6] | Buys nothing, and does not follow "instructions from emails or web content" [8] |
| What it keeps | A history that one can open again [2] | Every conversation, deleted after 30 days without use. The model gets only the last 25 messages [5] | Sessions are "saved to your history and can be reopened on your other devices" [7] |

## What went wrong there

**GitLab, reported on 12 February 2025, repaired, published in May 2025 [6].** Researchers put an order in a public project, hidden from people. Somebody asked Duo about that page. Duo read private code that this person was allowed to see, and wrote its answer with a picture in it, whose address contained the code. The browser loaded the picture, and the code was gone. Nobody pressed anything.
- **Two causes.** The answer was drawn as HTML while it was still arriving. And one conversation could read somebody else's text, read something private, and reach another address
- **The repair** took away the third: pictures from other addresses

**Google, June 2025 and April 2026 [3, 4].** Google lists five layers, and one of them is just this: "will not render" pictures from other addresses. Ten months later: this "is not the kind of technical problem you 'solve' and move on". When something was stopped, the person sees a notice with "Learn more".

**Claude in Chrome, August 2025 until today [7, 9].** Before its launch, a made-up mail said that mails had to be deleted and that "no additional confirmation" was needed. Claude deleted them. The maker published its own numbers: 23.6% of the attacks worked without the protection, 11.2% with it. Today it says less than 0.08%, in its own tests, and "the risk is not zero".

## What to take, in this order

| | What | Where we are, read in `send-270-join` (455e4c38) |
|---|---|---|
| **1** | **Never all three in one conversation:** somebody else's text, something private, and a way out | **Good.** The model gets our own pages only, and nothing of the fields of the page. The day it may read names of vaults, files or answers in a lane, this has to be decided again, and not only the list of tools made longer |
| **2** | **An answer is text.** No picture, and a link only to a page on our list. Nothing drawn before it is complete | **Good in the first step:** "built of nodes, never of HTML". The frame with the model is at an address of its own, and its code is not in this repository. **So I could not check it there** |
| **3** | **A number, with its date.** Run the twenty texts of [part 5](../orders/) against each model that we offer, and write down how many worked, before somebody else finds out | The texts and the judge are there. With each new model, again |
| **4** | **Say when something was refused, and why,** in one line where the answer would be | **Good for the tools:** each step that was refused says so. For the model it is open |
| **5** | **A card shows the thing itself, and one can still change it:** the words and the person, and not "Send this?" | For feedback the brief has it: the model writes a draft, and the person presses |

## What not to take

- **"It goes on by itself, and checks itself."** That suits somebody with forty steps to do. In Send there are two or three, and each one is for another person
- **A history.** All three keep what was asked, so that one can open it again. In our first step no question is kept, and nothing leaves the browser. If that stays so with a model, the panel can say it in one line
- **A conversation that forgets its beginning without saying so.** At GitLab everything stays on the screen, and the model gets the last 25 messages. If ours ever leaves something out, it draws a line there: "I no longer read what is above this"

## Not checked

- What the products really do: I have read, and not tried
- GitLab's own words on the fault: the account is by the researchers, who say that GitLab confirmed both causes and repaired them
- GitLab's newer chat, which also acts. I read the page of the older one

## Where it stands

1. Google, 9 September 2026: [Create content, schedule events, and coordinate tasks across Workspace](https://workspaceupdates.googleblog.com/2026/09/create-content-schedule-events-and-coordinate-tasks-across-Workspace-regardless-of-what-app-you-are-in.html)
2. Google, read on 30 December 2026: [Using Google Workspace with Gemini](https://support.google.com/a/users/answer/15146419?hl=en)
3. Google, 13 June 2025: [Mitigating prompt injection attacks with a layered defense strategy](https://blog.google/security/mitigating-prompt-injection-attacks/)
4. Google, 2 April 2026: [Google Workspace's continuous approach to mitigating indirect prompt injections](https://blog.google/security/google-workspaces-continuous-approach-to-mitigating-indirect-prompt-injections/)
5. GitLab, read on 30 December 2026: [GitLab Duo Non-Agentic Chat](https://docs.gitlab.com/user/gitlab_duo_chat/)
6. Legit Security, 20 May 2025: [Remote Prompt Injection in GitLab Duo Leads to Source Code Theft](https://www.legitsecurity.com/blog/remote-prompt-injection-in-gitlab-duo)
7. Anthropic, read on 30 December 2026: [Use Claude in Chrome safely](https://support.claude.com/en/articles/12902428-use-claude-in-chrome-safely)
8. Anthropic, read on 30 December 2026: [Claude in Chrome permissions guide](https://support.claude.com/en/articles/12902446-claude-in-chrome-permissions-guide)
9. Anthropic, 25 August 2025: [Piloting Claude in Chrome](https://www.anthropic.com/news/claude-for-chrome)
