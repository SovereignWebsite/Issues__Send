# Two first-time visitors swap keys at send.sgit.ai (a test by an AI agent)

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-222](../../../../send-222/README.md) / [send-291: The documentation of Send: one complete site, looked after in rounds until it is good](../../../README.md)<br>
> **[Comment on issue #291](https://github.com/SovereignWebsite/Issues__Send/issues/291)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-291/)<br>
> Pages: [work/cl-2/README.md](../../cl-2/README.md) · [work/cl-2/live-v0.2.0/README.md](../../cl-2/live-v0.2.0/README.md) · [work/cl-2/short-lists/README.md](../../cl-2/short-lists/README.md) · [work/cl-3.send.conductor/README.md](../README.md) · [work/cl-3.send.conductor/visitor-1-phone.md](../visitor-1-phone.md) · [work/cl-3.send.conductor/visitor-2-computer.md](../visitor-2-computer.md) · [work/cl-3.send.conductor/visitor-3-phone.md](../visitor-3-phone.md) · [work/cl-3.send.conductor/agents/README.md](../agents/README.md) · [work/cl-3.send.conductor/agents/visitor-1-every-path.md](../agents/visitor-1-every-path.md) · [work/cl-3.send.conductor/agents/visitor-2-person-and-agent.md](../agents/visitor-2-person-and-agent.md) · [work/cl-3.send.conductor/examples/README.md](../examples/README.md) · [work/cl-3.send.conductor/examples/report.md](../examples/report.md) · and 22 more
<!-- /nav -->

This test was run by an AI agent, not a person. The agent played Alex (computer, 1280x800) and Bea (phone, 390x844, touch), using Playwright with Chromium. All names, the secret and the file were made up.

- Bea opened the secret: **yes** ("Locker 12 code 3390, made up", shown as from Alex).
- Bea opened the file: **yes** (made-up-notes.txt, 10.0 KB; saved bytes identical to the original). No access key or sign-in was needed: the file went "In a picture".
- Third, empty browser context refused both: **yes** ("This secret is encrypted for one person, and their key is not in this browser." and the same for the file).
- Clock: Mon 28 Dec 2026 23:55:33 UTC to Tue 29 Dec 2026 00:01:26 UTC, about 6 minutes of work. (A pause for a usage limit came after that; nothing was redone.)

## Alex (computer)

| Page's words | What Alex did | Result | Match |
|---|---|---|---|
| "Swap keys with somebody" (/send/) | Pressed it | Panel "1 Your key 2 Their answer 3 Write to them" | yes |
| "What should people call you?" / "To keep, in this browser" / "Make my key" | Typed Alex, chose To keep, pressed Make my key | Key card picture and "Here is my key. Open the picture at send.sgit.ai, and send me yours." | yes |
| "Now is the only moment to save a backup ... Save a backup" | Saved it (kept out of sight, deleted at the end) | Backup file plus eight words shown | yes |
| "Save the picture" | Saved my-key-card.png, handed to Bea in the script | Done | yes |
| "When their answer comes, drop it here." | Dropped Bea's answer on the swap panel | Nothing happened | **no** |
| "Did you get a picture? Open it" | Guessed: went to /open/, chose Bea's answer | "The answer to your key ... Calls themselves Bea, not compared yet" | yes, after a guess |
| "Sending something important? Check on a call that it's really their key." | Opened it, compared the eight groups with Bea's | Same number on both | yes |
| "Keep Bea and write to them" | Pressed it | Back on a plain /send/ page, no sign of Bea | partly |
| "or type a secret" then "More choices" then "One person, with their key" then "Choose somebody" | Typed the secret, chose One person, chose Bea | First time: "This page did not load well, so nothing happens. Load it again." After reloading and redoing: "Ready. This is your message." | no, then yes |
| "Save the picture" | Saved send-secret.png | Done | yes |
| "Choose a file", "In a picture", "One person, with their key", Bea, "Make the picture" | Chose the 10 KB notes file and those options | "Your file is in this picture ... Only the owner of the key ... (Bea) can open it." | yes |
| "Save the picture" | Saved a-file-for-you.png (2.6 MB) | Done | yes |

## Bea (phone)

| Page's words | What Bea did | Result | Match |
|---|---|---|---|
| Alex's message: "Open the picture at send.sgit.ai" | Opened send.sgit.ai | Home page | yes |
| "Did somebody send you something?" / "Choose a picture" | Chose Alex's key card | "Calls themselves Alex, not compared yet ... Or send back only your key" | yes |
| "Your name" / "Answer with my key" | Typed Bea, pressed it | "Your answer, with your key. Send this picture back to them." | yes |
| "Save a backup" / "Save the picture" | Saved both (backup out of sight, deleted at the end) | my-answer.png handed to Alex | yes |
| "Choose a picture" (home) with the secret picture | Chose it | "It is open. From somebody who calls themselves Alex, not compared yet." and the secret | yes |
| "Choose a picture" (home) with the file picture | Chose it, then "Save the file" | "It is open: made-up-notes.txt, Text, 10.0 KB." "Not signed: anybody who has your key card could have made this." | yes |

## Where each hesitated or guessed

- Alex: at "drop it here" on step 2. Dropping did nothing, there was no button or chooser on the panel, and step 2 was not pressable. Alex guessed the "Open it" link further down.
- Alex: after "Keep Bea and write to them" the page showed the plain start, not "Write to Bea". Alex had to guess that typing a secret and opening "More choices" was the way on.
- Alex: the passphrase choice was preselected for the secret and the one-person way was hidden under "More choices".
- Alex: the first try at choosing Bea gave "This page did not load well"; a reload fixed it.
- Bea: never asked whether her key is to keep or for one exchange, unlike Alex. She went on without knowing.
- Bea: the file said "Not signed" while the secret from the same person said it was from Alex. A first-timer may wonder why.

## Faults and proposed words

1. "When their answer comes, drop it here." Dropping on the panel does nothing. Fix the drop, or say: "When their answer comes, choose it here, or open it at Open what you got." and add a "Choose their answer" button.
2. "Keep Bea and write to them" leads to a page that does not mention Bea. Proposed: open the writer with Bea chosen and a heading "Write to Bea: a secret or a file".
3. "This page did not load well, so nothing happens. Load it again." (seen once, after choosing Bea). Proposed: "Something went wrong on this page. Load it again: what you typed will be lost." and find the cause.
4. "Not signed: anybody who has your key card could have made this." on a file from a known contact. Proposed: "This file is not signed, so it may not be from Alex. Check with Alex if it matters." (or sign files as secrets are).
5. Bea's answer step has no choice of how long to keep her key. Proposed: add "How long do you want this key? To keep, in this browser / For one exchange" as Alex gets.
6. With "In a picture" chosen, the page still shows "Where the encrypted file is kept: On the Send server, until it ends ...". Proposed: hide it, or say "In a picture, the file is inside the picture and is kept nowhere else."
7. "One person, with their key" sits inside "More choices" with a passphrase already chosen. Proposed: show "Who can open it?" without opening More choices once you have a contact.

## What I did not try

Copy or paste of pictures (used choose and save only); "Write a letter to Bea/Alex"; the one-exchange key; "Two pictures"; Google Drive, access keys, vaults, sign-in (not allowed); restoring from a backup; sending pictures through a real chat; the Portuguese pages; a real phone.

Screenshots: shots/a1-alex-key.jpg, a2-alex-got-answer.jpg (the failed drop), a3-alex-open-answer.jpg, a8-alex-bea-chosen.jpg, a12-alex-file-made.jpg, b1-opened-alex-card.jpg, b2-bea-answer.jpg, b3-bea-secret.jpg, b4-bea-file.jpg, c-secret.jpg, c-file.jpg (all JPEG quality 70, under 120 KB).

Backup words and files were kept apart and are deleted, as are both browser profiles. Note: once, the agent's own working log showed Alex's backup words (made-up, now deleted); they are not in this report.
