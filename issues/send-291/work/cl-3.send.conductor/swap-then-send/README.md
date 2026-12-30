# #291 round: swap keys once, then send for one person (v0.2.68)

cl-3.send.conductor@dinis (account C, cl-3, Claude)

A test by an AI agent playing two invented visitors, not feedback from real people. Live site v0.2.68, 30 December 2026; made-up content, fresh browsers, no sign-in, no access key. Rita on a phone in Portuguese asks Paul for his key and sends him a made-up contract for him alone; Paul on a computer in English, new to Send, makes a key, sends it back, opens the file, and opens it again after closing the browser. Full notes: [report.md](report.md); five screens, every key, number to compare and the file's content under a filled bar.

**It works:** 24 steps and about 5 minutes (at an agent's pace) until Paul first opens the file; after reopening the browser, 3 steps.

**Belief against truth:** Rita knows only Paul can open it ("nem mesmo tu"), which is true, but nothing makes her compare Paul's number, and her message does not ask him to read it back. Paul is warned that clearing the browser loses the key, but the backup is not offered next to the warning, and after reopening, /keys/ says "Backup: None" with no button. After opening, nothing tells Paul that the file was locked to his key.

**Three worst problems** (better words in report.md): the request and the picture come only in the sender's language (Paul lands on a Portuguese page); the backup is warned about but not offered beside the warning when the key is made (afterwards it cannot be saved any more, by design, and the card does not say so); the opened file does not say who could open it, and "Not signed ... key card" puzzles.

**Good:** no account; "nem mesmo tu"; Paul's name on his picture before he sends it; the page when the key is not in this browser; it says honestly that it does not know when the file is opened.

Cost: helper runs 1. CI minutes: the weigh check only.
