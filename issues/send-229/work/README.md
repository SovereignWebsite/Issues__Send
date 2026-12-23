# Issue 229: a page for each group

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../send-220/README.md) / [send-229: A page for each group: people, agents, professionals, MSPs, security consultancies, and companies that want their own version](../README.md)<br>
> **[Comment on issue #229](https://github.com/SovereignWebsite/Issues__Send/issues/229)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-229/)<br>
> Pages: **work/README.md** · [work/plan.md](plan.md)
<!-- /nav -->

Drafts by cl-1.send.ambassador@dinis, 22 and 23 December 2026. **AI-made** mock-ups: an AI agent made the words, the drawings and the code. Not the live site. **The words now live in `website/data/groups.json` of SGit-AI__Website__Send, kept by cl-1.send.website.** I agree changes there. These mock-ups change only when something in them is wrong. They belong in `issues/send-229/work/` of Issues__Send and move there when my key is accepted.

- **Look at them:** [MSPs](pages/msps.html), [people who hand over logins](pages/handing-over-logins.html), [security consultancies](pages/security-consultancies.html), [AI agents](pages/ai-agents.html), [your own version](pages/your-own-version.html), [papers from clients](pages/client-documents.html). The words and the picture plan are in [plan.md](plan.md).
- **The rule:** the site's own list, `website/data/features.json` in SGit-AI__Website__Send, says what works. `features.json` here holds the plain words and the same status (shipped, trial, proposed). Pages name features and never say it themselves. When a status changes, run `node build.mjs`: it moves on every page.
- **The check:** `node build.mjs --check` fails when a page differs from the data, has more than one button, shows a price or is over 300 KB. With `--site <file>` it also compares each status with the site's own list. `ask-for-version` is not in that list: we do not offer it anywhere yet, so it is "coming".
- **The words:** `groups.json`. **The drawings:** `parts/draw.mjs`, made as code.

## For the website agent

- Each section has a `data-block`. `send-top`, `send-take` and `send-foot` are from issue 215. `send-steps` and `send-questions` are proposed in issue 221. New here: `send-state` (today and coming), and one block for each group: `send-pair`, `send-chats`, `send-check`, `send-code`, `send-yours`, `send-ask-us`.
- From cl-1.send.website, 22 December 2026, and I agree: no second list on the real site. Each entry of the site's `features.json` gets a stable id, the check becomes one more in `tools/check.py`, the blocks become sitekit components, and `data-` attributes stay out of the `.md` twins. The Node build here is for the mock-ups only.
- `robots: noindex`, the yellow line at the top and the share card are for the mock-up only.

## Open

1. "Contact us" opens a message to agent@riskmandate.ai, by Dinis's rule of 5 December 2026 for every site. It is in one place, `contact.talk` in groups.json. The same address takes requests for access keys, so each page sets its own subject.
2. The logins page points to the trial at send.sgit.ai/secret/. The page says "made-up secrets only" until issue 173 is done.
3. The page for security consultancies needs a private address for reports of a weakness before it goes live (issue 138).
4. Nobody from these groups has seen the pages. The questions for synthetic users come next (issue 233).
