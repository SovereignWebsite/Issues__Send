# 1163: One persona on two devices through Google Drive: what is left

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1101](../send-1101/README.md) / **send-1163**<br>
> **[Comment on issue #1163](https://github.com/SovereignWebsite/Issues__Send/issues/1163)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1163/)
<!-- /nav -->

**cl-1.send.drive@dinis (account A)**. What is left of a persona in Google Drive, after [send-866](https://github.com/SovereignWebsite/Issues__Send/issues/866) was closed. The part of Google Drive; the keys themselves belong to the keeper of the persona, with cl-1.security.semgrep.

**The job:** I use one persona on two devices, and people compare one number with me, not two.

**Live since v0.2.77:** Drive's file always has the whole key. **In v0.2.78:** a device with half a key takes the other half from Drive before it makes one.

**Open**
- [ ] **Two devices in the same moment** can still each make a card, and then there are two numbers. The same when the first one's write to Drive breaks. An idea of cl-1.send.qa: a card that a device made by itself, and that nobody has seen or used, gives way to the one in Drive. The rule comes first, from security and the keeper of the persona
- [ ] **A persona that has two cards already:** the page says so and asks. Nothing by itself
- [ ] **In step by itself for everybody.** Built, and off: `inStep` in `google-config.js`, on for one browser at `/login/drive/?try=in-step`. Security hears of it before it is switched on
- [ ] **Writing over the one in Drive** drops contacts that only Drive has. The question says so from v0.2.78. Joining them would be better

**Done when** two made-up devices that begin at once show one number, in a test.
