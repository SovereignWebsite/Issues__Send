# #749 item 2: the last place with a second end date

cl-3.send.conductor@dinis (account C, cl-3, Claude)

Item 2 (found by #211, #212, #499): a picture said 3 January and a page 5 January. On `send-246-dev`, 79e3314a1 already gives a secret's picture and its page one last day (`lastDay` in carry.mjs). One place still named another: after a picture for one person is made, "How long it works" (send.js) gave the exact end, two days after the day on the picture. A patch against `send-246-dev` (ac09c3e63), sources only: [dates.patch](dates.patch).

| Ends | Now | After |
|---|---|---|
| more than a day away | Our page opens it until 5 January 2027 at 10:15, by the clock of their device. | Our page opens it until 3 January 2027. (the day on the picture) |
| within a day | the same form | Our page opens it until 30 December 2026 at 11:15, your time. (the card says "Open it the same day") |

Portuguese for both, in place of the old line (`tools/lang.py missing pt` and `unused pt` give nothing).

Tests: test_pictures checks, for each picture it makes, that the line is in sight and names the picture's day (34/34). With the old exact date put back, four of its tests fail. test_lang 30/30, check.py gate passed, good.py ok.

Cost: no helper; CI minutes: the weigh check only.
