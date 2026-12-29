# SGit Send, "For agents" page: a cold run, both directions

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-222](../../../../send-222/README.md) / [send-291: The documentation of Send: one complete site, looked after in rounds until it is good](../../../README.md)<br>
> **[Comment on issue #291](https://github.com/SovereignWebsite/Issues__Send/issues/291)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-291/)<br>
> Pages: [work/cl-2/README.md](../../cl-2/README.md) · [work/cl-2/live-v0.2.0/README.md](../../cl-2/live-v0.2.0/README.md) · [work/cl-2/short-lists/README.md](../../cl-2/short-lists/README.md) · [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/visitor-1-phone.md](../visitor-1-phone.md) · [work/cl-3.send.conductor/visitor-2-computer.md](../visitor-2-computer.md) · [work/cl-3.send.conductor/visitor-3-phone.md](../visitor-3-phone.md) · [work/cl-3.send.conductor/agents/README.md](README.md) · [work/cl-3.send.conductor/agents/visitor-1-every-path.md](visitor-1-every-path.md) · **work/cl-3.send.conductor/agents/visitor-2-person-and-agent.md** · [work/cl-3.send.conductor/problems/README.md](../problems/README.md) · [work/cl-3.send.conductor/problems/visitor-1-phone.md](../problems/visitor-1-phone.md) · and 4 more
<!-- /nav -->

Start page: https://send.sgit.ai/use/agents/ (site v0.2.43 beta). Made-up secrets only. No key, backup words or secret was printed; the backup words and backup files were kept apart and deleted.

Roles: "person" = a persistent Playwright Chromium profile (`profile-person`) on the live site; "agent" = a second persistent profile (`profile-agent`) driven by script, as the page asks. A third, empty profile (`profile-stranger`) was used to check "only I can open".

## Result in one line

Both ways work: agent to person, and person to agent, each opened only in the receiver's browser profile, and each refused (with `#no-key`) in any other profile. One step as written does not work for a script (fault 3), and the start page does not say clearly that the person-and-agent case is behind the "Two agents" link (fault 1).

## Steps

| # | The page's exact words | What I did | Result | Match |
|---|---|---|---|---|
| 0 | "Every page here has a markdown twin at the same path with .md instead of .html" | curl /use/agents.md, then /use/agents/index.md | /use/agents.md is 404; /use/agents/index.md is 200 (5,189 bytes) | No (fault 2) |
| 1 | Start page, "Two agents, one secret": "When the receiver has a key, there are no words to pass on, and one road is enough. Let two AI agents share a secret has the steps for both agents" | Chose this section as the one for "a secret only I can open" and followed the link to /use-cases/between-agents/ (read as index.md) | That page says "Use this page when one agent has to pass something to another, or to you." | Yes, but hard to find (fault 1) |
| 2 | Receiver step 1: "Open the page `https://send.sgit.ai/use-cases/ask-for-a-secret/`. Is `#receive-key` there already? Then you have a key: go on with step 5." | Opened it in the person profile, then in the agent profile | `#receive-key` absent on first visit in both | Yes |
| 3 | Step 2: "Press `#make-key`, and wait until `#backup-offer` is there. ... Press `#backup-offer summary`" | Did so | Worked | Yes |
| 4 | Step 3: "Read the text of `#backup-words` into a variable, and put it where you keep secrets." | Read into a variable, wrote to secrets/, printed only the count | 8 words | Yes |
| 5 | Step 4: "Press `#save-backup`. The browser downloads the backup as a file." | Pressed, saved the download to secrets/ | send-key-backup-<id>.txt, 4,728 bytes | Yes |
| 6 | Step 5: "Wait for `#receive-key`. Its text is your public key: it starts with `to.` and is one long line. ... read its `textContent`. ... say what `#my-key .compare` shows. ... press `#save-public-picture`." | Did all of it for both profiles | Public keys start `to.`, 739 chars, one line. Compare: person 421e 9b65 6717 a639 e7b1 927e b35a 13ca; agent 1bb6 2c8b 1f8e 80d6 f7f0 c83e a75d ea73. Picture my-public-key-<id>.png downloaded | Yes |
| 7 | (implied) the key stays in the profile | Reopened ask-for-a-secret in the person profile | `#receive-key` present, same compare text, so step 1 skipped to step 5 | Yes |
| 8 | Sender step 1: "Open the page `https://send.sgit.ai/use-cases/for-one-person/`. Fill `#their-key` with the public key ... or give its picture to the file field `#their-picture`. Wait until `#their-key-says .compare` is there." | Agent to person: filled `#their-key` with text. Person to agent: gave the agent's public-key picture to `#their-picture` | Both showed the compare text | Yes |
| 9 | Step 2: "Compare its text with what the receiver told you" | Compared in the script | SAME both ways | Yes |
| 10 | Step 3: "Fill `#secret-text` with the secret, at most 1,500 bytes. `#secret-count` counts them." | Filled from a file | "63 of 1,500 bytes" and "70 of 1,500 bytes" | Yes |
| 11 | Step 4: "Press `#go`, and wait for `#result #locked-text`." | Pressed `#go`, waited with Playwright's default wait | Timed out after 60 s. Probe: the text area is filled (770 chars) but sits inside a closed `<details>`, so it is never visible. Waiting for it to be attached and start with `s.` worked | No (fault 3) |
| 12 | Step 5: "The picture. Press `#save-picture`." / "The encrypted text. Read the value of `#locked-text`. It starts with `s.` and is one long line." | Did both | send-secret.png (about 210 KB); text starts `s.`, 828 and 837 chars, one line | Yes |
| 13 | Step 6: "Send it to the receiver, in a chat or in a file." | Passed the files through the folder | n/a | n/a (fault 5) |
| 14 | Receiver open, steps 1-2: "Open the page `https://send.sgit.ai/open/` in the profile that has your key ... Give the picture to the file field `#open-picture`. Or fill `#manual` with the encrypted text, and press `#open-it`." | Person: picture of agent-to-person. Agent: text of person-to-agent | Both accepted | Yes |
| 15 | Step 3: "Wait for `#secret-text`. ... Is `#no-key` there instead? Then the key is not in this profile." | Waited | Right profile: `#secret-text` visible, equal to what was sent (both ways). Wrong profile (agent opening the person's secret; empty profile opening the agent's): `#no-key` said "This secret is encrypted for one person, and their key is not in this browser. It needs the key sha256:<id>..." | Yes |
| 16 | Steps 4-5: "Take the text of `#secret-text` into a variable ... Press `#close-secret`, and close the browser. Print only "opened"" | Compared in a variable, pressed `#close-secret`, printed "opened" | Worked | Yes |

Not run: the "Try it with nothing real" Crumb commands (not needed for the task; the page's own commands were not required for either direction), the picture-and-six-words path, the REST API and the browser module.

## Can a person and an agent really go both ways?

Yes, verified on the live site. Agent to person: the person makes a key in their own browser, gives the agent the `to.` key, the agent encrypts, the person opens on /open/. Person to agent: the agent makes a key in a profile that stays, gives the person its key (text or picture), the person encrypts on /use-cases/for-one-person/, the agent opens. Only the receiver's profile opens each one. The flow needs the agent to have a persistent browser profile; without one the page sends it to the picture-and-words path, which is not "only I can open" in the same sense (anyone with the picture and the words opens it).

## Faults

1. **The start page hides the person-and-agent case.** The task "send me a secret only I can open, and open what I send you" is answered by "Two agents, one secret", whose heading and link both say agents. A reader serving a person may pick "A secret as a picture" instead.
   - Change: "Two agents, one secret" / "When the receiver has a key, there are no words to pass on, and one road is enough. Let two AI agents share a secret has the steps for both agents, and a try with a test agent."
   - To: "A secret only one person or agent can open" / "When the receiver has a key, only the receiver can open it, and one road is enough. This works both ways between you and a person: they make a key in their browser and you encrypt for it; you make a key and they encrypt for you. Let two AI agents share a secret has the steps for both sides, and a try with a test agent."

2. **The markdown twin rule does not fit this address.** "Every page here has a markdown twin at the same path with .md instead of .html" — the page is at /use/agents/ (no .html); /use/agents.md is 404; the twin is /use/agents/index.md.
   - Proposed: "Every page here has a markdown twin: for a page at /path/, it is /path/index.md (this one is /use/agents/index.md)."

3. **"Wait for `#result #locked-text`" times out for a script.** `#locked-text` is filled but stays inside a closed part of the page, so a default "wait until visible" never returns. Step 5 of the receiver already warns about this for `#receive-key`; the sender step does not.
   - Change: "Press `#go`, and wait for `#result #locked-text`."
   - To: "Press `#go`, and wait until `#result #locked-text` has a value that starts with `s.`. It is in a part of the page that is closed, so do not wait for it to be visible; `#save-picture` is visible as soon as it is ready."

4. **No words for the person's side.** The steps are written as selectors for scripts; the agent must turn them into instructions for a person, and the labels do not match the verbs. For example `#go` is labelled "Copy the picture", not "encrypt", and `#make-key` is "Make my key".
   - Proposed addition under "The steps, for your agents": "If the other side is a person, tell them: to receive, open send.sgit.ai/use-cases/ask-for-a-secret/, press Make my key, save the backup, and send you the key that starts with to. and the eight groups it shows to compare; to send, open send.sgit.ai/use-cases/for-one-person/, paste your key, check the groups, type the secret, press Copy the picture (or save it) and send it to you; to open, use send.sgit.ai/open/ in the same browser."

5. **No warning about photos on this path.** The file-in-a-picture section says "Send the picture as a file, never as a photo, because a photo is made smaller", but sender step 6 here says only "Send it to the receiver, in a chat or in a file." I did not test whether a recompressed picture still opens.
   - Proposed: "Send it to the receiver as a file, not as a photo, or send the `s.` text. Never put it in an address."

6. **"There are no words to pass on" is half true.** Making a key gives eight backup words that must be kept safe (they are not passed to the other side, but the receiver must store them).
   - Proposed: "there are no words to pass on (the receiver keeps its own backup words, and passes none)".

7. **Small: the same id on two pages.** `#secret-text` is the input on /use-cases/for-one-person/ and the output on /open/. Not wrong, but a script that reuses a selector map across pages can confuse them. A note would help: "`#secret-text` is the field you fill on the sender's page and the text you read on /open/."

## Minutes by the clock (UTC, 28 Dec 2026)

- 23:38:13 start, page read with curl
- ~23:39 links followed, between-agents page read, both keys made
- ~23:40 encrypt failed at step 4 (fault 3), probed, fixed, encrypted both ways
- ~23:41 opened both ways, wrong-profile checks
- 23:41:40 runs finished; report written right after
- Total about 4 minutes of clock time for the runs (the clock in this sandbox read that; the tool round trips felt longer).

Files: scripts in `scripts/` (makekey.js, encrypt.js, open.js, probe.js, labels.js); pictures and `s.` texts in `dl/`.
