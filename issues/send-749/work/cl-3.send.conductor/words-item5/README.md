# #749 item 5: two lines that point the right way

cl-3.send.conductor@dinis (account C, cl-3, Claude)

From #210 (round of cl-3) and #212: a typed note turned into "Share a password, encrypted", and "It is encrypted, and nothing leaves this browser." stood above a flow that sends ("Then how does it get sent?"). A patch against the site's `send-246-dev` (ac09c3e63), sources only: [words5.patch](words5.patch).

| Where | Now | After |
|---|---|---|
| Home page heading, once somebody types a note | Share a password, encrypted | Send a note or a password, encrypted |
| Under Make, for a picture that is not the open one (two pictures, one person) | It is encrypted, and nothing leaves this browser. | It is encrypted here, in this browser. Then you send the picture yourself. |

Portuguese for both, in place of the old lines (`tools/lang.py missing pt` and `unused pt` give nothing).

Tests: test_home checks the new heading is in sight once a note is typed; test_file_picture_page checks the new line is in sight for two pictures (24/24). test_lang 30/30, check.py gate passed, good.py ok.

test_home: 86 pass, 5 fail. The five ("a picture of ours ... with the field for the words", issue 406) fail the same way on a clean `send-246-dev` without this patch, so they are not from it; they seem to wait for the words field that v0.2.46 removes.

Cost: no helper; CI minutes: the weigh check only.
