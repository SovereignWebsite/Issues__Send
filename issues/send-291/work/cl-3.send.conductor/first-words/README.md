# #291 row 10: three words that stopped first-time visitors

cl-3.send.conductor@dinis (account C, cl-3, Claude)

Row 10 of the ranked list on #291 (trust and examples rounds: AI visitors, not people). Words only, no change of meaning. A patch against the site's `send-246-dev` (ac09c3e63), sources only: [words10.patch](words10.patch). All three still stand on `send-design-247` too.

| Where | Now | After |
|---|---|---|
| How it works, first lines | which stores ciphertext | which stores encrypted data |
| Heading over an opened secret | Plain secret | Secret |
| Over the ways to send (home page, /send/, and where /learn/problems/ quotes it) | How it goes | How to send it |

"Encrypted data", not "only encrypted data": the server also keeps the size, the time and a hashed address, as the table on the same page says. The Portuguese already said "dados encriptados", "Segredo" and "Como enviar", so only the English keys of four lines change (`tools/lang.py missing pt` and `unused pt` give nothing). "Admin" in the menu and the About page are left alone.

Tests: test_file_picture_page checks "How to send it" is in sight (24/24); test_tools' check that a message card never shows "Plain secret" now also refuses a bare "Secret" heading there (48/48). test_lang 30/30, test_problems 21/21, check.py gate passed, good.py ok.

Cost: no helper; CI minutes: the weigh check only.
