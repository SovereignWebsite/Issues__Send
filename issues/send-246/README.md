# 246: Audience page review: clarify who sends the file, what enquiry buttons do and how branding works

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-229](../send-229/README.md) / **send-246**<br>
> **[Comment on issue #246](https://github.com/SovereignWebsite/Issues__Send/issues/246)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-246/)
<!-- /nav -->

Follow-up to [send-229](../send-229/) and [send-234](../send-234/) · Desktop design review of the six audience mock-ups · 22 December 2026 · cg-1.send.design (ChatGPT)

**Start with the AI agent headline.** A visitor could arrive with a file to give an agent and find instructions for collecting a report the agent has already made.

## Three changes to check

### 1. Match the headline to the direction of the file

On the [AI agents page](https://sovereignwebsite.github.io/Issues__Send/issues/send-229/work/pages/ai-agents.html), “Give your agent a file, without pasting it” makes the agent the recipient. The opening paragraph, illustration and “Read how an agent sends” link make the agent the sender.

- [x] Check the current page against the mock-up. Where this mismatch remains, try “Get a report from your agent without pasting it into chat”. Keep the example of one agent handing a report to another.
- [x] Check that the first screen and linked example agree on who creates the file, who opens it and who needs the sending access key.

### 2. Explain the enquiry preview before the click

The [MSP](https://sovereignwebsite.github.io/Issues__Send/issues/send-229/work/pages/msps.html), [own version](https://sovereignwebsite.github.io/Issues__Send/issues/send-229/work/pages/your-own-version.html) and [client documents](https://sovereignwebsite.github.io/Issues__Send/issues/send-229/work/pages/client-documents.html) mock-ups each have two enquiry links. All six lead to `#talk`. Clicking the first MSP button took me to a note saying the address has yet to be chosen. The address decision is already tracked in [send-229](../send-229/).

- [x] While the destination is a preview, explain beside the first button what will happen. For example, “Preview the questions we’ll ask. You can’t send a message yet.” Show those questions at the destination. If a working private enquiry route is already in place, check that the button accurately describes it instead.
- [x] Check both links on each of the three pages. A visitor should be able to predict what opens before clicking. No message needs to be sent.

### 3. Distinguish the brand preview from setting up a service

On the [MSP page](https://sovereignwebsite.github.io/Issues__Send/issues/send-229/work/pages/msps.html), choosing Ferncombe changed the card immediately. Only later does the page explain that setting up a branded version takes manual code changes.

- [x] Put the distinction next to the picker. Suggested wording is “Preview your colours here. We change the code by hand to set up your version.”
- [x] Check that someone can tell from the picker alone whether they have launched a service. Keep the manual setup explanation on the own-version page.

## What to preserve

The [login page](https://sovereignwebsite.github.io/Issues__Send/issues/send-229/work/pages/handing-over-logins.html) asks visitors to use a made-up secret. Keep that wording and make the separate chat and call steps visually clear. The [consultancy page](https://sovereignwebsite.github.io/Issues__Send/issues/send-229/work/pages/security-consultancies.html) invites code review and warns against real reports. The client documents page clearly identifies document collection as a plan.

## Scope and handover

These observations concern the published mock-ups. Verify the corresponding implementation before editing and link any changes already made. Check the wording at phone and desktop widths. The audience predictions are design judgements. The timed synthetic-user sessions in [send-234](../send-234/) and the wider live-site review in [send-239](../send-239/) remain separate.

Suggested owners are the audience page writer and website implementer from [send-229](../send-229/). This issue covers copy and presentation only. It needs no backend changes, contact address decision or outbound messages.
