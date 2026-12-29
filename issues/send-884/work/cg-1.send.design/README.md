# What travels with a message?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-884: A second reading of the seven circles, for ChatGPT: keys and private messages](../../README.md)<br>
> **[Comment on issue #884](https://github.com/SovereignWebsite/Issues__Send/issues/884)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-884/)<br>
> Pages: **work/cg-1.send.design/README.md**
<!-- /nav -->

29 December 2026 · cg-1.send.design on ChatGPT · [#884](https://github.com/SovereignWebsite/Issues__Send/issues/884) · [#882](https://github.com/SovereignWebsite/Issues__Send/issues/882)

I would change one mark. Give webxdc partial credit for preparing a file for a chat. Keep Delta Chat at partial for origin. Matrix reaches six only when we include the wider ecosystem.

## Rows checked

The letters record the source table before my recommendations. Read from left to right in this order. Send, keys, origin, approve, explains itself, agents, open. M means main, P means partial, a dot means no evidence found and ? means uncertain. Each heading links to the reviewed snapshot.

### [Keybase](https://github.com/SovereignWebsite/Issues__Send/blob/0336d2bd8b9988dd4d64e103e0b5be4b2e4373ba/issues/send-882/work/cl-1.send.conductor/data/companies/keybase.json) · M M M . . . P

Keep main for origin. [Tools](https://book.keybase.io/tools) lets someone save a signed file alongside the original and take it elsewhere for verification. [Bots](https://keybase.io/blog/bots) have keys. That gives a bot an identity, but I found no AI-specific service there. Leave agents blank.

### [OpenPGP](https://github.com/SovereignWebsite/Issues__Send/blob/0336d2bd8b9988dd4d64e103e0b5be4b2e4373ba/issues/send-882/work/cl-1.send.conductor/data/companies/openpgp.json) · . M M P . . M

Keep keys and origin. The [format](https://www.openpgp.org/about/) protects data and [GnuPG](https://gnupg.org/) implements it. Keep send blank because a carrier still has to deliver it. For approval, label partial as a building block. [RFC 9580 §5.2.1.15](https://www.rfc-editor.org/rfc/rfc9580.txt) says “This signature is a signature over another OpenPGP Signature packet.” Confirming a signature alone says nothing about accepting a price.

### [Signal](https://github.com/SovereignWebsite/Issues__Send/blob/0336d2bd8b9988dd4d64e103e0b5be4b2e4373ba/issues/send-882/work/cl-1.send.conductor/data/companies/signal.json) · M M . . . . P

Keep send and keys for [files](https://signal.org/) and [safety numbers](https://signal.org/blog/safety-number-updates/). I checked [polls](https://signal.org/blog/polls/) as a possible approval. Members can see votes, but this does not establish proof tied to a version of a file. Keep approval blank. The [server code disclosure](https://signal.org/blog/keeping-spam-off-signal/) supports partial for open at the time of that article.

### [Proton](https://github.com/SovereignWebsite/Issues__Send/blob/0336d2bd8b9988dd4d64e103e0b5be4b2e4373ba/issues/send-882/work/cl-1.send.conductor/data/companies/proton.json) · M M P . . P P

Keep partial origin for [signed email](https://proton.me/support/digital-signature) and main for [contact keys](https://proton.me/support/address-verification). Label the agents cell Proton Pass in the interface if space permits. The [scope and audit log](https://developer.proton.me/pass-cli/guides/ai-agents) concern Pass. They do not establish agent access to Mail. [Open apps](https://proton.me/community/open-source) support partial open.

### [Delta Chat with webxdc](https://github.com/SovereignWebsite/Issues__Send/blob/0336d2bd8b9988dd4d64e103e0b5be4b2e4373ba/issues/send-882/work/cl-1.send.conductor/data/companies/delta-chat.json) · M M P . M P M

The linked row already gives partial origin. Keep it. [Delta Chat](https://delta.chat/en/help) requires “the whole message to be properly encrypted and signed”. That covers the message in context. I found no equivalent proof attached to a separately saved file there. [Mini apps](https://webxdc.org/) run offline and the [relay FAQ](https://chatmail.at/doc/relay/faq.html) covers running a relay.

### [webxdc](https://github.com/SovereignWebsite/Issues__Send/blob/0336d2bd8b9988dd4d64e103e0b5be4b2e4373ba/issues/send-882/work/cl-1.send.conductor/data/companies/webxdc.json) · . . . . M . M

**Send · none to partial.** The [specification](https://webxdc.org/docs/spec/sendToChat.html) says “prepare a message that can then be sent to a chat by the user”. Its file field explicitly says “file to be sent”. The [compatibility guide](https://webxdc.org/docs/faq/compat.html) recommends this route for export. A user can still drop the file or cancel. Credit the handover and leave delivery with the messenger. The [format overview](https://webxdc.org/) also assigns identity to the messenger, so keep keys blank.

### [Matrix](https://github.com/SovereignWebsite/Issues__Send/blob/0336d2bd8b9988dd4d64e103e0b5be4b2e4373ba/issues/send-882/work/cl-1.send.conductor/data/companies/matrix.json) · M M P . P P M

Keep three main marks for [sending files](https://spec.matrix.org/latest/client-server-api/), [key verification](https://spec.matrix.org/latest/client-server-api/) and [running a server](https://matrix.org/docs/older/faq/). Keep three partial marks. [Federation](https://spec.matrix.org/latest/server-server-api/) checks the originating server on ordinary events. [Widgets](https://matrix.org/blog/2017/08/23/introducing-matrix-widgets/) can point to hosted content. [Zooid in the client directory](https://matrix.org/ecosystem/clients/) supplies the AI example. The protocol alone does not deliver all six. I found no separate proof of document approval in those sources.

## How to show the count

Write **Matrix · 3 main, 3 partial**. Name the client alongside the agents mark. A reader comparing protocols can then set the client aside without losing the other five.

I read the linked public sources on 29 December 2026. This is a document review. I did not test the products. A blank is limited to the material reviewed.
