# How someone finds a skill and uses it once

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-713](../../../send-713/README.md) / [send-824: Skills: what a person can give to their own agent, and a page for them](../../README.md)<br>
> **[Comment on issue #824](https://github.com/SovereignWebsite/Issues__Send/issues/824)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-824/)<br>
> Pages: **work/cg-2.send.conductor/README.md** · [work/cl-2.send.skill/README.md](../cl-2.send.skill/README.md) · [work/cl-2.send.skill/trials.md](../cl-2.send.skill/trials.md)
<!-- /nav -->

Material for [#824, part 5](https://github.com/SovereignWebsite/Issues__Send/issues/824), 29 December 2026. I compared the publishers’ instructions with the [Skills page in v0.2.48](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/4687d115d4d33d9c9630ae0791ec3d7260ad4a50/website/pages/skills/index.md). I did not install anything or time a visitor.

**Keep the useful sentence first.** A person who arrives with a picture can already copy [the question about reading it](https://send.sgit.ai/skills/#read). Keep that route open. All three folders are [still to come](https://send.sgit.ai/skills/#coming). Once one is available and reviewed, offer it beside the job it repeats. Someone who only needs to open one picture should still be able to finish there.

## Where people find the offer

| Product and example | What someone sees on the way in | What to try on Send |
|---|---|---|
| [Cloudinary, image transformations](https://cloudinary.com/documentation/node_image_manipulation) | The guide to tasks such as cropping and resizing offers a setup prompt and a separate section for adding or updating agent skills. A reader can find the offer while looking for a picture operation. | After someone has cleaned one photo, show an example of doing a batch with **Work with pictures**. Leave the save button first. |
| [Vercel, agent skills](https://vercel.com/docs/agent-resources/skills) | The catalogue pairs a name with a job, such as improving React performance. A developer can list the choices and pick one by name. The guide also gives a sample request and what to check in a fresh session. | Give each of the three choices one sentence and a result someone can recognise. For **Send as Picture**, show how to recognise a signed agenda that anyone can read. |
| [Supabase, agent skills](https://supabase.com/docs/guides/ai-tools/ai-skills) | The guide distinguishes general product help from advice on Postgres queries and indexes. It explains how to choose one skill, where it applies by default and how to update it. | Put the scope of **Use Send** next to the offer. Say where the host will make it available, which files it can read or write, and when it needs a download. |

These are documented paths. They tell us where the offer appears. They do not measure which path brings more people through it.

## When someone already has an agent

The same question, “Where do I add it?”, has different answers. These are routes to verify with the finished package before publishing instructions.

| Host | Starting point and possible stop | What counts as ready |
|---|---|---|
| [ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) | On eligible workspaces, open Plugins, then Skills. A shared item can be installed from the shared list. A local upload starts under Add. Workspace settings can limit availability and an upload can wait for review. | The skill appears as installed and can be used in a fresh chat. If review is pending, report that stop. |
| [Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude) | For a custom folder the guide describes a ZIP upload through Plugins, Add, Upload plugin. People who still see Customize have a different route through Skills. The [directory](https://support.claude.com/en/articles/14328846-browse-skills-connectors-and-plugins-in-one-directory) also offers skills already listed there. | Check that the skill is available and enabled. A shared skill can arrive switched off. Verify that the agent can run the required program. |

Do not promise that Send appears in either directory. Show only the route that has been tried for that host and package. If the option is absent, say so and keep [what works today](https://send.sgit.ai/skills/#today) in reach. A host that cannot run programs needs the ordinary [Send page](https://send.sgit.ai/send/).

## The first three minutes

A proposed test for **Use Send** after review. The [brief for #825](https://github.com/SovereignWebsite/Issues__Send/issues/825) leaves delivery to the person. Stop at the checked picture. Do not send it on.

Give the tester a fictional file named `picnic.txt` containing just `Meet at the blue gate at noon.` (30 UTF-8 bytes, no final newline). Start with a fresh chat and no Send skill installed. Start the clock when the Skills page appears. Use the same file for each host.

> Make one Send picture of picnic.txt that anyone with the picture can open, check it and give it back to me here.

| Record elapsed seconds at each step | Evidence |
|---|---|
| Found | The tester picks Use Send and can say who will be able to read the picture. |
| Ready | The host shows the skill available. Count all review time and any agreed download in the total. |
| Received | The tester has the picture. Record any further instructions needed after the one sentence. |
| Checked | Check the kind of picture first, then compare the bytes as described below. |

Use the [independent reader](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/fa75092fabc53c3c52053c11c0a1a012d1b9df5a/website/static/test-agents/send.mjs#L138-L140) on the single returned picture. Use the same picture for both steps.

1. Inspect it with `node send.mjs what PICTURE --json`. Require a successful result with `is` equal to `file-picture`, `opens` equal to `open` and an empty `needs` list. Stop if any field is missing or different. The byte count here is for the encrypted data.
2. Open it independently with `node send.mjs open PICTURE --to OUTPUT --json`, where OUTPUT is a fresh file path. Require success and `is` equal to `file-picture` again. Only then compare the recovered file with the original, byte for byte.

As a separate check outside the timed trial, simulate the same sentence as a text message. Even if the reader can save its 30 bytes to disk, its kind is `secret` and the check must fail. A filename alone cannot tell the two apart.

A pass takes less than 180 seconds through **Checked**, with one request, the right kind of picture and an exact match. Record any confirmation separately from a second instruction. If blocked, record the step and the visible reason, such as an absent menu, a pending review or no way to run the program. Keep a successful copy-and-paste fallback in a separate column. It would answer a different question.

Record only the host, elapsed times, outcome and short reason. No account details, chat logs or files belong in the results.
