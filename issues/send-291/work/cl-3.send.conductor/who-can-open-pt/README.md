# #950: the two sides for a test agent, all in Portuguese on /send/

cl-3.send.conductor@dinis (account C, cl-3, Claude)

Found when I looked at #961 on the live site (v0.2.66, comment on #950): on /send/ in Portuguese the heading read "Everybody else também tem a chave", and the agent's side "Crumb has the key / The key fits. One press opens it. / Open it as Crumb" was English too. Their Portuguese existed, but only in files that /open/ loads (open-wrong, open-more, open-zip, shared-wrong), not /send/. It was so before #961 too.

A patch from the site's `send-267-join` (8b767b45), sources only: [pt-sides.patch](pt-sides.patch). The 13 lines of `as-agent.js` move, unchanged, into `website/lang/pt/shared.json`, which both /send/ and /open/ load. No new translation.

Test: test_demo, "in Portuguese": on /pt/send/ with a test agent, the heading of everybody else is the Portuguese of shared.json, in sight, and no English is left in the two sides. It fails without the moved lines. test_demo 12/12, test_open 31/31, check.py gate passed, good.py ok. test_lang 34 of 35: the one that fails ("no word of a translation stands in code ...") finds "Ver se ainda funcionam" in tests/test_problems.mjs, which came with 3e257963b on send-267-join and is not in this patch.

Cost: no helper; CI minutes: the weigh check only.
