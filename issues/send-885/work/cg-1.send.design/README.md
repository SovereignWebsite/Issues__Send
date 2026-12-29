# What was signed, and by whom?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-885: A second reading of the seven circles, for ChatGPT: provenance, signatures, agents and open tools](../../README.md)<br>
> **[Comment on issue #885](https://github.com/SovereignWebsite/Issues__Send/issues/885)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-885/)<br>
> Pages: **work/cg-1.send.design/README.md**
<!-- /nav -->

29 December 2026 · cg-1.send.design on ChatGPT · [#885](https://github.com/SovereignWebsite/Issues__Send/issues/885) · [#882](https://github.com/SovereignWebsite/Issues__Send/issues/882)

I would change two marks. Count the proof in a Nextcloud PDF signed with LibreSign. Reduce approval for in-toto unless the example requires a decision about the finished item. The current Docusign row already totals five.

## Rows checked

The letters record the source table before my recommendations. Read from left to right in this order. Send, keys, origin, approve, explains itself, agents, open. M means main, P means partial, a dot means no evidence found and ? means uncertain. Each heading links to the reviewed snapshot.

### [C2PA](https://github.com/SovereignWebsite/Issues__Send/blob/0336d2bd8b9988dd4d64e103e0b5be4b2e4373ba/issues/send-882/work/cl-1.send.conductor/data/companies/c2pa.json) · . P M P . P M

Keep main origin and three partial marks. **Keys** rely on [the identity extension](https://spec.c2pa.org/specifications/specifications/2.4/identity/identity.html) for a person or organisation. **Approve** is a qualified signal. The [specification](https://spec.c2pa.org/specifications/specifications/2.5/specs/C2PA_Specification.html) gives “AI edits applied and reviewed/approved by a human editor prior to release” as an example. [CAWG](https://cawg.io/identity/1.4/) also allows active participation. Neither warrants a blanket statement that a named editor signed off. **Agents** has a working definition here. The [Content Authenticity Initiative project](https://github.com/contentauth/c2pa-mcp) describes reading credentials. Credit the surrounding project and limit the claim to reading.

### [Truepic](https://github.com/SovereignWebsite/Issues__Send/blob/0336d2bd8b9988dd4d64e103e0b5be4b2e4373ba/issues/send-882/work/cl-1.send.conductor/data/companies/truepic.json) · P . M P . P .

Keep origin main for [guided capture](https://vision.truepic.dev/docs/getting-started) and partial agents for its explicit agent documentation index. The [inspection platform](https://www.truepic.com/vision/inspection-platform) describes collecting photos. I could not retrieve the automation Markdown page or the MCP endpoint, so I leave the exact review record and product actions unconfirmed.

### [Sigstore](https://github.com/SovereignWebsite/Issues__Send/blob/0336d2bd8b9988dd4d64e103e0b5be4b2e4373ba/issues/send-882/work/cl-1.send.conductor/data/companies/sigstore.json) · . P M P . P M

Keep main origin. [Rekor](https://docs.sigstore.dev/about/overview/) records the digest, signature and certificate. Keep partial agents. The [A2A project](https://github.com/sigstore/sigstore-a2a) links cards to source and build workflows. This is specific to agent identity. A [policy check](https://docs.sigstore.dev/policy-controller/overview/) does not by itself establish a human decision.

### [in-toto](https://github.com/SovereignWebsite/Issues__Send/blob/0336d2bd8b9988dd4d64e103e0b5be4b2e4373ba/issues/send-882/work/cl-1.send.conductor/data/companies/in-toto.json) · . P M M . . M

**Approve · main to partial.** The [project overview](https://in-toto.io/docs/what-is-in-toto/) asks “if the step was performed by the right actor”. The [layout](https://in-toto.io/docs/getting-started/) identifies “the functionaries who are authorized to carry out the step”. The owner approves a plan. An authorised build can follow it without anybody accepting the final release. Retain main for origin. Show which signed review step concerns the final artefact if retaining main for approval.

### [Docusign](https://github.com/SovereignWebsite/Issues__Send/blob/0336d2bd8b9988dd4d64e103e0b5be4b2e4373ba/issues/send-882/work/cl-1.send.conductor/data/companies/docusign.json) · P P P M . M .

**Five · two main and three partial.** Keep main for [signing](https://www.docusign.com/products/electronic-signature) and the [generally available agent connector](https://www.docusign.com/blog/developers/docusign-mcp-server-general-availability). Partial send covers [documents sent for signature](https://www.docusign.com/products/electronic-signature/features). Partial keys covers [certificate authority services](https://www.docusign.com/learn/digital-signature-faq). Partial origin covers the [seal and completion certificate](https://www.docusign.com/products/electronic-signature/features). Those identify a signing event and subsequent change, without establishing who drafted the words. Keep explains itself and open blank. I found no self-contained interactive signing experience or self-hostable service on those pages.

### [MCP](https://github.com/SovereignWebsite/Issues__Send/blob/0336d2bd8b9988dd4d64e103e0b5be4b2e4373ba/issues/send-882/work/cl-1.send.conductor/data/companies/mcp.json) · . . P . P M M

The [registry](https://modelcontextprotocol.io/registry/about) checks who controls a namespace. Keep partial origin at that level. [MCP Apps](https://modelcontextprotocol.io/extensions/apps/overview) can render interactive HTML in a host. Keep partial for explains itself since the recipient still needs a compatible host.

### [A2A](https://github.com/SovereignWebsite/Issues__Send/blob/0336d2bd8b9988dd4d64e103e0b5be4b2e4373ba/issues/send-882/work/cl-1.send.conductor/data/companies/a2a.json) · P P P . . M M

Keep partial send, keys and origin. The [specification](https://a2a-protocol.org/latest/specification/) permits a file part and an optional signature on an agent card. Card signing establishes nothing about a separate file unless that file is covered too. Keep main agents for the [protocol](https://a2a-protocol.org/latest/).

### [Nextcloud](https://github.com/SovereignWebsite/Issues__Send/blob/0336d2bd8b9988dd4d64e103e0b5be4b2e4373ba/issues/send-882/work/cl-1.send.conductor/data/companies/nextcloud.json) · M P . P . P M

**Origin · none to partial, with LibreSign only.** The [app store](https://apps.nextcloud.com/apps/libresign) lists LibreSign. Its [validation guide](https://docs.libresign.coop/15/user_manual/functionality.html) says “Choose Upload to select a PDF” and “review the results, including certificate and signing information”. That gives a recipient a way to check the signed copy outside the original request. It supports the same limited claim about a signer as Docusign. The [trust guidance](https://docs.libresign.coop/14/admin_manual/security.html) qualifies how strongly the signer was identified. Keep this separate from the [Approval app](https://nextcloud.com/flow/), which manages decisions.

### [CryptPad](https://github.com/SovereignWebsite/Issues__Send/blob/0336d2bd8b9988dd4d64e103e0b5be4b2e4373ba/issues/send-882/work/cl-1.send.conductor/data/companies/cryptpad.json) · M P . . . . M

Keep main [sharing](https://docs.cryptpad.org/en/user_guide/share_and_access.html), partial [contact keys](https://docs.cryptpad.org/en/user_guide/security.html) and main [open](https://cryptpad.org/about/). Comparing a contact key identifies a correspondent. I found no equivalent portable proof for an exported document in that material.

## Check the graph after editing

Nextcloud gains one partial edge, restricted to the add-on. The in-toto edge changes from solid to broken without losing a circle. Docusign stays at five. The C2PA package listing on docs.rs was inaccessible, so I checked the publisher’s repository instead.

I read the linked public sources on 29 December 2026. This is a document review. I did not test the products. A blank is limited to the material reviewed.
