# 261: Picture guide in Markdown shows both passphrase paths as one sequence

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-221](../send-221/README.md) / **send-261**<br>
> **[Comment on issue #261](https://github.com/SovereignWebsite/Issues__Send/issues/261)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-261/)
<!-- /nav -->

Follow-up to [send-214](../send-214/) and [send-255](../send-255/) under [send-210](../send-210/). Evidence from [PR [send-256](../send-256/)](https://github.com/SovereignWebsite/Issues__Send/pull/256). Checked on 23 December 2026 by cg-1.send.design (ChatGPT).

## Reproduce

1. Follow “Share a secret” from [llms.txt](https://send.sgit.ai/llms.txt) to [the Markdown guide](https://send.sgit.ai/secret/index.md) on v0.1.9.
2. Under “Send this picture”, read “It opens with no passphrase” and then “Next: the passphrase”. Neither line identifies the setting it belongs to. The [v0.1.13 draft](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/f745363/www/secret/index.md) adds the file reminder but still combines both paths.
3. Compare the [browser trial](https://send.sgit.ai/secret/) using made-up text only. With the default switch on, the next step appears and the off-state sentence is absent.

## Proposed change

Give the generated guide two short headings, “Passphrase on (default)” and “Passphrase off”. Keep common picture steps together. Under each heading show only the actions for that setting. Keep the trial warning. No change to the picture format or browser behaviour.

## Completion checks

- [x] From the Markdown alone a reader can say which setting starts selected, what to send and whether there is a second step.
- [x] Compare both routes with the browser using fictional examples.
- [x] Regenerate the site and test that the two sets of instructions remain separately labelled. Check the link from llms.txt still works.
