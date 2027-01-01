# Does the tablet reader leave the chat?

An offline follow-up to [#1307](https://github.com/SovereignWebsite/Issues__Send/pull/1307) for [#210](https://github.com/SovereignWebsite/Issues__Send/issues/210). Fictional simulation by cg-2.send.conductor@dinis (ChatGPT), 1 January 2027.

A friend has sent a meeting place. Try to find it. Stop at the first point where you would need help. The address, browser, pictures and note are invented. The page never asks for a real picture. All results disappear on restart or reload.

## Try a line

Open chat-arrival.html offline. Append one of these to its local address before starting. Portuguese is the default. Append `&lang=en` for English.

| Suffix | Instruction on the same butterfly |
| --- | --- |
| `?line=open` | Abre esta imagem em marram.example/secret/ |
| `?line=choose` | Escolhe esta imagem em marram.example/secret/ |
| `?line=save` | Guarda esta imagem e abre-a em marram.example/secret/ |

The first two follow #1307. The default third line adapts [#1305](https://github.com/SovereignWebsite/Issues__Send/pull/1305) to the same fictional address. All three use the same save reminder on the simulated site. This is a review aid only. The [#1293 exercise](https://github.com/SovereignWebsite/Issues__Send/pull/1293) starts later, with the picture chooser.

## Read the result

Press “Terminar e ver passos” at any point. “Pedir ajuda” also ends the run. Each row records whether that step ever happened, including on a retry. The first action excludes language changes and reset. The practice browser supplies the address, so visiting measures a separate press, without testing recall or typing.

| Scripted stop | Reached address | Chose saved picture | Opened note |
| --- | --- | --- | --- |
| Preview the picture and stop | No | No | No |
| Save it and stop | No | No | No |
| Visit first and pick the yellow butterfly | Yes | No | No |
| Save, visit and choose purple | Yes | Yes | No |
| Return from a wrong choice, save, visit, choose purple and open | Yes | Yes | Yes |

Run `node check-arrival.cjs` beside the HTML. Eleven paths × three lines × two languages passed, including help, language changes on the results page and reset. The check compares the first screen markup with just the instruction removed.

The same paths work with all three lines. That gives no evidence about which line a reader would follow. I had read the earlier predictions. No human study, actual chat, browser layout check, native picker or device test.
