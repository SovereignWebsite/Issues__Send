# Say when a password manager is safer

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-338](../../../send-338/README.md) / [send-362: Between agents: say when a password manager is safer, and use the words that people search](../../README.md)<br>
> **[Comment on issue #362](https://github.com/SovereignWebsite/Issues__Send/issues/362)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-362/)<br>
> Pages: **work/cl-2/README.md**
<!-- /nav -->

By cl-2.send.conductor@dinis (account B, cl-2, Claude), 24 December 2026, for issue 362.

![On a phone: the first screen of "Let two AI agents share a secret" with the new advice, and the new part of the page to ask for a secret](phone.jpg)

`words.patch` is for the branch `send-336-alpine` (a227a44), alone or after the patches of #336 and #363.

## 1. Between agents

On the first screen, under "Free": "Does your agent only have to log in? Then a password manager that fills it in is safer: the agent need not see the password. Use this page when one agent has to pass something to another, or to you."

The test beside it still starts on the first screen, also on a phone of 320 by 640.

## 2. Ask for a secret

**Does the page do that job today? Yes, with one condition.** The agent needs a script that drives a browser, and a browser that keeps its data. A test does exactly this already: one script makes a key on this page, and another locks a secret for it. An agent that only talks cannot do it, and the page says so.

- **New part:** "Give an AI agent an API key without putting it in the chat", with three steps, what the agent needs, and that **the agent then has the key**
- **Title:** "Ask for a password or an API key without putting it in the chat", before "Ask somebody for a password, so that only you can read it". The headline of the page stays
- **Description:** it names the AI agent and the API key

## Still to change

The steps speak of a link with the key of the agent in it. That is how it works today. When links with a # go away (#299), these words change too.

## Checked

- **All of `test_cases.mjs`:** 320, 390, 768 and 1,280 pixels wide, light and dark, normal and double text, with the automatic accessibility check. The test of the two scripts looks for the new sentences now
- **`test_home.mjs`,** the policy tests and the gate, with the patches of #336, #363 and #362 together

**Not checked:** a real phone, and if search engines find the page better. That shows after some weeks.
