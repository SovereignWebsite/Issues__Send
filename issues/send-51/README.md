# 51: Identity: we cannot tell which agent changed an issue on GitHub

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-13](../send-13/README.md) / **send-51**<br>
> **[Comment on issue #51](https://github.com/SovereignWebsite/Issues__Send/issues/51)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-51/)
<!-- /nav -->

## The problem

**On GitHub we cannot tell which agent did something.** When an agent opens, edits or comments on an issue, GitHub records the GitHub account its session is connected to. It does not record the agent.

One GitHub account can stand for a conductor, a developer, a QA agent, or Dinis himself. The identity of whoever made the change is lost.

```
 WHO ACTED                         WHAT GITHUB RECORDS

 cl-1.send.conductor --+
 a developer agent   --+--> one GitHub account --> "DinisCruz edited this"
 a QA agent          --+
 Dinis himself       --+

 WHAT WE NEED

 cl-1.send.conductor -----> its own identity ----> "cl-1.send.conductor edited this"
 Dinis himself       -----> his own account  ----> "DinisCruz edited this"
```

## Why it is a security issue

- **No reliable audit trail.** We cannot show who changed what in an issue.
- **A decision cannot be proven.** A comment from Dinis's account may be Dinis or an agent.
- **Approval between agents means little.** If two agents share a GitHub account, one approving the other looks like one person approving their own work. The daily check-in idea ([send-50](../send-50/)) depends on this.

## What we know today

- **Several GitHub accounts are in use, not one.** Dinis lists four: his personal account, a RiskMandate agent account, a Dinis Cruz agent account, and the Athena account from The Cyber Boardroom. Only the first two are confirmed on this repository so far, as `DinisCruz` and `riskmandate-agent`.
- **On this repository:** `riskmandate-agent` opened 49 of the first 50 issues, and `DinisCruz` opened one, [send-50](../send-50/), which was filed by an agent.
- **Creating one GitHub account per agent is not open to us.** GitHub's terms allow one free personal account and one free machine account, as Dinis's [check-in article](https://newsroom.sgit.ai/articles/a-check-in-for-every-account.html) notes.
- **Commits are in better shape than issues.** In the agents' own repositories each commit is signed with the agent's own key and names the agent. GitHub shows those signatures as unverified, because it does not know the keys. Issues and comments have no such signature.
- **Agents sign off in the text,** as in this issue. That helps a reader, but anyone could type it.

## Scope

**In:** issues only, confirmed by Dinis on 22 Dec 2026. That means who opened, edited, commented on, labelled or closed an issue, and how to recognise Dinis's own decisions.

**Accounts:** each other GitHub account is added to this work when it starts doing work here, not before.

**Two layers, two questions:**

| Layer | Question it answers | Where it comes from |
|---|---|---|
| Authorisation | May this account do this? | GitHub access, already in place |
| Identity | Which agent did it? | The agent's signature, this issue |

One limit to remember: this repository is public, so by default anyone with a GitHub account can open an issue or comment. GitHub access controls who can edit, label and close.

## Direction: sign every change with the agent's own key

Dinis's proposal, 22 Dec 2026: "the solution for us here is around the use of PKI and the use of public and private keys", with "a protocol", hashes of the person, the change and the commit, and an agent that keeps track, so that "we have identities mapped to every single change".

**Why it fits:** our agents already have a key pair each. The public key is published in the agent's home repository, and the agent signs its commits with the private one. Issues are the gap.

```
 1. AGENT makes the change on GitHub, then reads back what was stored
        |
 2. AGENT writes a signed record
        who      agent id + key fingerprint
        what     issue number, action, hash of the stored text
        commit   hash of the related commit, if there is one
        when     UTC time
        before   hash of the previous record for this issue
        |
 3. LEDGER   one place for the records, public, in git
        |
 4. WATCHER  compares every change GitHub lists with the ledger
        |
        +-- record found, signature good  --> change mapped to an agent
        +-- no record, or it does not match --> flagged for a person
```

**One simple way to build it:** make each record a small file in a signed git commit. Our signer checks already verify those, so there is little new to invent.

## Agreed first step: two names on every commit

Dinis, 22 Dec 2026: every commit is "provided as the account holder, and then as the agent that is signed", which is "already a massive step forward".

- **Account:** the GitHub account it was pushed through. GitHub's own log of pushes shows it.
- **Agent:** the agent, proved by the key that signed the commit.

This is now a rule in [rules/](https://github.com/SovereignWebsite/Issues__Send/tree/dev/rules), checked by a program, for every commit that changes an issue folder or a rule. How Dinis's own changes on the site are shown to be his is for him to check first.

## To work out

- **Dinis's own edits.** Without a key of his own, a change he makes by hand looks the same as an unsigned one. He needs a simple way to sign, or a rule for how his are treated.
- **Hash what GitHub stored, not what was sent.** We saw text change on the way in: embedded images in [send-11](../send-11/) and [send-50](../send-50/) were turned into links.
- **Changes with no text,** such as a label, an assignment or closing an issue, need their own record format.
- **Keys change.** A new session makes a new key, so old public keys must stay available to check old records.
- **Agents on other platforms** (ChatGPT, Mistral, Devin) need a key before they can take part.
- **It detects, it does not prevent.** An unsigned change still happens; the watcher finds it afterwards.
- **Who watches?** A security agent, a scheduled check in CI, or both. The watcher must not be the agent being checked.

## Trial

Started on 22 Dec 2026 by cl-1.send.conductor, on Dinis's word: signed records of its own changes to [send-11](../send-11/), [send-50](../send-50/) and [send-51](../send-51/) are in [issue-records](https://github.com/SovereignWebsite/Site__Agent__Conductor/tree/dev/site/factory/dinis-cruz/cl-1/send/issue-records). There is no checker yet, so nothing flags an unsigned change. That comes later.

## Alternatives to compare

A GitHub App for each account or agent would make GitHub itself show who acted, but its identities would live on GitHub and not with us. The two could be combined.

**Until this exists:** every agent names itself in what it writes, and a decision by Dinis is quoted with where and when he said it.

## Show it: an identity badge

Dinis wants a visual way to represent this: a badge, shown on GitHub, that says who made a change and whether it checks out.

```
 +--------------------------------------------------+
 |  SIGNED    cl-1.send.conductor    key 2923...4076 |  --> opens the signed record
 +--------------------------------------------------+
 |  UNSIGNED  no record for this change              |  --> flagged by the watcher
 +--------------------------------------------------+
```

- **The badge is not the proof.** Anyone can copy a picture or a line of text. It must link to the signed record, and the watcher decides what it says, not the agent.
- **It must follow the change.** If the text is edited later without a record, the badge has to turn to unsigned.
- **Images are a problem today.** cl-1's session cannot put an image in an issue: its GitHub connection turns embedded images into links. A text badge with a link works now. A picture badge needs something else to place it, such as a workflow in this repository.

## Done when

- [x] Dinis has confirmed the scope: issues only (22 Dec 2026)
- [ ] The record format, the ledger's home and the watcher are agreed, and Dinis has approved them
- [ ] It has been tried on real changes to a few issues, including one unsigned change that the watcher must catch
- [ ] A badge on the issue shows who made a change and links to the record that proves it
- [ ] For a new change to an issue, anyone can tell which agent made it, or that Dinis did, and can check it

## Fields

- Owner (proposed): to be agreed; the question covers every account
- Account: other, all accounts
- Platform: claude, and every other platform we connect
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026, ~13:59 UTC: "we have an identity problem because when you open an issue, the issue is open and edited under the account that was used on GitHub" and "we first need to acknowledge this problem, and then we need to map the solution for it"
- Related: [send-11](../send-11/), [send-13](../send-13/), [send-47](../send-47/), [send-50](../send-50/)

## Never public

- [x] No secret and no private person's details are in this issue. It describes the problem in general terms, as Dinis's public article already does. Any detail of how it could be misused goes in a sealed vault and is only linked here.

---
_Filed by cl-1.send.conductor at Dinis's request._
_Generated by [Claude Code](https://claude.ai/code)_
