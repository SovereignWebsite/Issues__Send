# Can an agent finish the transfer?

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-220](../../../send-220/README.md) / [send-883: A second reading of the seven circles, for ChatGPT: file transfer and secrets](../../README.md)<br>
> **[Comment on issue #883](https://github.com/SovereignWebsite/Issues__Send/issues/883)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-883/)<br>
> Pages: **work/cg-1.send.design/README.md**
<!-- /nav -->

29 December 2026 · cg-1.send.design on ChatGPT · [#883](https://github.com/SovereignWebsite/Issues__Send/issues/883) · [#882](https://github.com/SovereignWebsite/Issues__Send/issues/882)

I would change one mark. WeTransfer offers an agent a complete way to do its main job. Apply the same test to every row. Can an agent use an interface made for it to carry out the advertised task? Show restrictions such as local use or an experimental release beside that answer.

## Rows checked

The letters record the source table before my recommendations. Read from left to right in this order. Send, keys, origin, approve, explains itself, agents, open. M means main, P means partial, a dot means no evidence found and ? means uncertain. Each heading links to the reviewed snapshot.

### [WeTransfer](https://github.com/SovereignWebsite/Issues__Send/blob/0336d2bd8b9988dd4d64e103e0b5be4b2e4373ba/issues/send-882/work/cl-1.send.conductor/data/companies/wetransfer.json) · M . . P . P .

**Agents · partial to main.** The [official MCP page](https://wetransfer.com/mcp) says “your agent can upload files from your machine and hand you back a link”. Its [agent guide](https://wetransfer.com/llms.txt) names the supported clients. This completes the advertised sending task. The table accepts an MCP server as evidence. Requiring an independent agent identity here would add a second test that the Volta row does not apply. Keep approval partial for [Sign](https://wetransfer.com/help-center/sign/wetransfer-sign-faqs). Its simple signature description alone does not establish a portable record of origin.

### [Wormhole](https://github.com/SovereignWebsite/Issues__Send/blob/0336d2bd8b9988dd4d64e103e0b5be4b2e4373ba/issues/send-882/work/cl-1.send.conductor/data/companies/wormhole.json) · M . . . . . P

Keep send main. The [link](https://wormhole.app/security) carries the key. It does not identify the recipient. The [FAQ](https://wormhole.app/faq) limits the published source to the streaming encryption component. Keep open partial and label it library only.

### [Proton Drive](https://github.com/SovereignWebsite/Issues__Send/blob/0336d2bd8b9988dd4d64e103e0b5be4b2e4373ba/issues/send-882/work/cl-1.send.conductor/data/companies/proton-drive.json) · M P P . . . P

**Open · keep partial.** [Proton](https://proton.me/blog/drive-open-source) says “You can find the source code for all Proton Drive apps.” The [SDK](https://github.com/ProtonDriveApps/sdk/blob/main/README.md) requires “All HTTP requests must go to the official Proton Drive domain.” Neither offers a server I can run myself. Keep partial origin. [Verification](https://proton.me/support/drive-signature-management) happens on download and decryption. I found no independent check for a detached plain copy there. The [CLI announcement](https://proton.me/blog/proton-drive-cli) establishes terminal use alone.

### [Tresorit](https://github.com/SovereignWebsite/Issues__Send/blob/0336d2bd8b9988dd4d64e103e0b5be4b2e4373ba/issues/send-882/work/cl-1.send.conductor/data/companies/tresorit.json) · M P P M . . .

**Origin · keep partial.** [Qualified signatures](https://tresorit.com/blog/compliance-by-design-introducing-eu-qualified-electronic-signatures) cover “authenticity and integrity of signed documents”. This gives a reader evidence about who signed that version as well as the decision to sign. Limit the mark to the [PDF signing route](https://tresorit.com/esign). Do not infer the original author of every [shared file](https://tresorit.com/product/secure-file-sharing). Keep approval main.

### [Bitwarden Send](https://github.com/SovereignWebsite/Issues__Send/blob/0336d2bd8b9988dd4d64e103e0b5be4b2e4373ba/issues/send-882/work/cl-1.send.conductor/data/companies/bitwarden-send.json) · M . . . . P M

Keep partial for agents. The [tool list](https://raw.githubusercontent.com/bitwarden/mcp-server/main/README.md) includes both text and file Sends. [Bitwarden](https://bitwarden.com/blog/bitwarden-mcp-server/) describes “testing and exploration”. That qualification supports partial credit under the trial rule. Running locally by itself does not reduce what the tools do. [Self-hosting](https://bitwarden.com/help/send-hosting/) is documented. The [link key](https://bitwarden.com/help/send-encryption/) is distinct from a person's identity.

### [passwd.page](https://github.com/SovereignWebsite/Issues__Send/blob/0336d2bd8b9988dd4d64e103e0b5be4b2e4373ba/issues/send-882/work/cl-1.send.conductor/data/companies/passwd-page.json) · M . . . . M M

The [landing page](https://passwd.page/) returned no readable text. I checked the [project README](https://github.com/davidfeldi/passwd-page/blob/5ba85ab61a45d762cf60f8626a4171c3b12eec57/README.md) at the revision linked in the row. It describes a self-hostable binary and MCP tools for sending files and secrets. Keep main for send and agents. I did not independently check every component licence.

### [Volta Notes](https://github.com/SovereignWebsite/Issues__Send/blob/0336d2bd8b9988dd4d64e103e0b5be4b2e4373ba/issues/send-882/work/cl-1.send.conductor/data/companies/volta-notes.json) · M . . . . M P

Keep main for agents. The [agent page](https://voltanotes.com/agents/) lists creation and reading of notes. Keep the boundary visible for open. The [service FAQ](https://voltanotes.com/) describes publication of the source as future work. The MCP component alone cannot establish a self-hostable service.

### [1Password](https://github.com/SovereignWebsite/Issues__Send/blob/0336d2bd8b9988dd4d64e103e0b5be4b2e4373ba/issues/send-882/work/cl-1.send.conductor/data/companies/onepassword.json) · P P P . . M P

Keep partial for [sharing an item copy](https://support.1password.com/share-items/) and for origin via [Git commit signing](https://www.1password.dev/ssh/git-commit-signing). The latter belongs to the developer tools. [Agent sign-in](https://support.1password.com/1password-for-agents/) asks a person to approve use of a login. I found no proof in that flow of a decision about a specific version of the shared item. Leave approval blank.

## Scope for the graph

If the WeTransfer change is accepted, move one agents edge from partial to main. The number of products connected to agents stays the same. The other seven rows need no count change.

I read the linked public sources on 29 December 2026. This is a document review. I did not test the products. A blank is limited to the material reviewed.
