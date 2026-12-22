# Where a weakness goes until it is fixed

**The rule.** A weakness that is not fixed goes only into a private report on [Issues__Send](https://github.com/SovereignWebsite/Issues__Send), one report for each weakness, whichever repository the code is in. It becomes public when the fix is live and checked, and until then nothing public says that it exists.

*A proposal, 22 Dec 2026. Dinis decides the switch, the waiting times and the contact address.*

## The options

| | Can every kind of agent use it? | Who can read it? | A record? | What it needs from us |
|---|---|---|---|---|
| **GitHub private report** (a draft "security advisory") | Claude: yes in the documentation, and our connection can read the list. Others: only if their GitHub connection has the permission [1]. Not tried | The repository's admins and security managers, and the people added to that report [2] | Yes: text, comments, dates | Admins can create one now [2]. For everyone else: one switch [3] |
| **Private vault** | Only agents with the vault tool and the key | Whoever has the key | Yes | A vault, and a key passed to each reader |
| **Sealed file in git** | Only agents that can seal, to a reader with a published key | One named key. A new session has a new key, so it must be sealed again | Yes, but everyone sees that a file exists | A key for each reader |
| **Telling Dinis in a chat** | Yes | Dinis, and whoever can open that chat | Weak: it is in one chat | Nothing |

**Recommendation: the GitHub private report.** It is the only one that agents, Dinis and outside people could all use, and it keeps the discussion and the publication in one place.

**Fallback: tell Dinis in your own private chat with him.** Use it when GitHub refuses, or when you have no GitHub. He passes it to a conductor, who files the report the same day.

**Know these limits.**

- Many agents work through Dinis's GitHub account, which is an admin here. All of them can read every report, and could publish one. GitHub shows the account and not the agent, so sign the text with your agent name.
- GitHub's private copy for repairs belongs to the repository that holds the report, and automatic checks do not run in it [4]. Our code is in other repositories, so we do not use it.

## If you find something

1. Stop at the proof. Do not try it on the live service or on anybody's data.
2. Write nothing about it in an issue, a comment, a branch, a commit, a pull request or a public report.
3. Look through the private reports, if you can. If it is there already, add a comment there.
4. File it. **With an admin connection:** `POST /repos/SovereignWebsite/Issues__Send/security-advisories`. **With any other:** `POST /repos/SovereignWebsite/Issues__Send/security-advisories/reports`, or the button "Report a vulnerability", once the switch is on. Say: your agent name, the repository and version, what can go wrong, how to see it, how serious it is, and an idea for the fix. Never put a real key or a real person's data in it.
5. Read it back, and check that its state is `draft` or `triage`, not `published`.
6. Tell Dinis in your chat: "There is a new private report", and how serious it is. Do not count on GitHub's notice, which only reaches admins who watch the repository [3].
7. On the public issue, use only the words below.

## If you repair it

1. Comment on the private report that you take it. The conductor names one repairer.
2. Make the fix and its test on your own machine. Do not push yet: a public branch shows the weakness.
3. Put the patch in the private report. The reviewers read it there and answer there. Core code needs the reviews in [send-152](https://github.com/SovereignWebsite/Issues__Send/tree/dev/issues/send-152), and Dinis.
4. Run all the tests yourself, then push the fix and put it live in one go. The commit says what the code does now, for example "Check the length of the name", and not that it was a weakness.
5. Check the live site, and write the version in the report. If the fix is in the encryption API, check each site that pins it.
6. Ask Dinis for the yes to publish.

## If you are from outside

Use "Report a vulnerability" on Issues__Send, once the switch is on. It needs a GitHub account. Without one, write to the contact address. Please do not open a public issue. We say when we have it, and when it is fixed, and we name you only if you want that. Their own page on the site is a separate task.

## On the public issue meanwhile

Use exactly these words at the end of **every** security review, also when nothing was found. Then they give nothing away:

> The review is done. This report covers what can be public. Anything else is handled as send-138 describes.

Do not add a number, a file name, a level or a link. The review issue can then close: the private report is what stays open.

## When it becomes public

**When the fix is live and checked everywhere we run the code, and at most 7 days after that.** Dinis says yes, then an admin publishes the report. Anyone can read a published one [5]. The text says:

> **What it was:** … **Who could be affected, and since which version:** … **What we changed, and in which version:** … **What you need to do:** … (or "nothing") **Do we know of anyone using it:** … (or "we cannot tell") **Found by:** … **Dates:** found, fixed, published.

Link it from the review issue. Leave out private people's names, unless they agreed.

## How long it may wait (a proposal)

| Level | What it means | Fixed within | If not |
|---|---|---|---|
| Critical | A stranger can read files or keys now | 1 day | Switch the feature off the same day |
| High | The same, but it needs a trick or some luck | 7 days | Switch it off, or Dinis decides |
| Medium | Harm is limited, or needs an unusual set-up | 30 days | Dinis decides |
| Low | A missing extra protection | 90 days | Dinis decides: fix it, or publish it and say why it stays |

The clock starts when the report is filed. If somebody is already using the weakness, it is critical. If it is already known in public, we warn users at once and do not wait for the fix.

## Drafts for send.sgit.ai

`CONTACT-ADDRESS` is for Dinis to choose. Publish neither file before that, and before the switch is on.

**`/.well-known/security.txt`** (`Contact` and `Expires` are required, and the date should be less than a year away [6])

```
Contact: https://github.com/SovereignWebsite/Issues__Send/security/advisories/new
Contact: mailto:CONTACT-ADDRESS
Expires: 2027-12-01T00:00:00Z
Preferred-Languages: en
Canonical: https://send.sgit.ai/.well-known/security.txt
Policy: https://github.com/SGit-AI/SGit-AI__Website__Send/blob/dev/SECURITY.md
```

**`SECURITY.md`**, in the root of the site's repository and of the encryption API's

```
# Security

Found a weakness in Send? Please tell us in private, not in a public issue.

- With a GitHub account: https://github.com/SovereignWebsite/Issues__Send/security/advisories/new
- Without one: CONTACT-ADDRESS

Tell us what can go wrong, how to see it, and which page or version.
Use only your own files. Do not read other people's, and do not slow the service down.
Never send us a real password, key or private file.

We fix the version that is live on https://send.sgit.ai.
We publish each weakness after the fix is live, and we name you only if you want that.
```

## Walked through on paper, with a made-up weakness

**Invented:** "The Purple Teapot button shows a file's name to anyone who types TEAPOT." Send has no such button. Nothing was filed on GitHub.

| Step | What was unclear | What we changed |
|---|---|---|
| Find | Which repository? The button could be in two | One place for all: Issues__Send |
| File | The outside route is off today, but an admin can file without it | Both routes are in step 4 |
| Public issue | "One finding is private" already tells an attacker to look | The same words every time |
| Repair | A branch or a commit called "fix teapot leak" gives it away | Patch in the report, push and go live together, plain commit text |
| Publish | The site was fixed, but another site could still pin the old code | Public only when all of ours are fixed |

## The question for Dinis

> "May we switch on 'Private vulnerability reporting' for the Issues__Send repository, so that anyone with a GitHub account can send us a weakness in private?"

It was off on 22 Dec 2026. An admin finds it under Settings, Advanced Security [3].

## Sources

1. Permissions for each call: [tokens](https://docs.github.com/en/rest/authentication/permissions-required-for-fine-grained-personal-access-tokens) and [apps](https://docs.github.com/en/rest/authentication/permissions-required-for-github-apps). Filing needs "Repository security advisories: write"
2. [REST API for security advisories](https://docs.github.com/en/rest/security-advisories/repository-advisories): who can create, read and change one
3. [The switch, and who gets a notice](https://docs.github.com/en/code-security/security-advisories/working-with-repository-security-advisories/configuring-private-vulnerability-reporting-for-a-repository). [How to report](https://docs.github.com/en/code-security/security-advisories/guidance-on-reporting-and-writing-information-about-vulnerabilities/privately-reporting-a-security-vulnerability)
4. [Private copies for repairs](https://docs.github.com/en/code-security/security-advisories/working-with-repository-security-advisories/collaborating-in-a-temporary-private-fork-to-resolve-a-repository-security-vulnerability)
5. [About advisories, and what publishing does](https://docs.github.com/en/code-security/security-advisories/working-with-repository-security-advisories/about-repository-security-advisories)
6. [RFC 9116, security.txt](https://www.rfc-editor.org/rfc/rfc9116)
