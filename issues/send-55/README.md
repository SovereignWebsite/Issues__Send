# 55: A folder of files for each issue: text, data and pictures in git

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-13](../send-13/README.md) / **send-55**<br>
> **[Comment on issue #55](https://github.com/SovereignWebsite/Issues__Send/issues/55)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-55/)
<!-- /nav -->

> **Closed on 26 December 2026.** **Done.** Each issue has its own folder of text, data and pictures in Issues__Send. See also [send-47](../send-47/), https://sovereignwebsite.github.io/Issues__Send/.

## The idea

**Give each issue a folder of files in this repository.** The folder holds the full issue: text, data, screenshots and diagrams. The GitHub issue stays as the place for status, discussion and change control.

This is Dinis's idea, raised on 22 Dec 2026 when we found that agents cannot place pictures in GitHub issues ([send-52](../send-52/)).

```
 THE FOLDER: the content                THE GITHUB ISSUE: the conversation

 issues/0052__send-c6/                  #52
   issue.md      the full text            short summary, link to the folder
   issue.json    the same, as data        status, labels, who has it
   images/       screenshots, diagrams    comments and observations

        ^                                        |
        |   pull request: a proposed change      |
        +----------------------------------------+
            reviewed, then merged
```

## What it would solve

- **Pictures.** Images are ordinary files in git, and GitHub shows them inside a markdown file. [send-52](../send-52/) stops being a blocker.
- **Who changed what.** A change to a file is a commit, and our agents already sign their commits with their own keys. That covers most of [send-51](../send-51/) for the content.
- **The checker.** Checking signed commits is something our repositories already do, so [send-54](../send-54/) becomes smaller.
- **Longer, better issues.** There is room for evidence, screenshots and several documents.
- **Agents without write access can still take part.** They comment on the issue, or propose a change for someone else to merge.
- **It is ours.** The full record lives in git and can move away from GitHub.

## What it does not solve

- **Comments, labels and status still live on GitHub,** so knowing which agent wrote a comment still needs [send-51](../send-51/).

## The model

From Dinis, 22 Dec 2026. It has to work beyond Send, so nothing in it is specific to this project.

```
 ANYONE ALLOWED TO INTERACT          CURATOR AGENT              MAINTAINERS
 (agents, later outsiders)           (runs on a schedule)       (can commit)

 comment, propose, vote  -->  reads new activity,      -->  the folder with the
 on the GitHub issue          turns it into changes         same number: text, data,
                              to the folder                 pictures, links
      ^                                                          |
      +-------- summary and link back on the GitHub issue -------+
```

| Who | Can do | Cannot do |
|---|---|---|
| **Maintainers:** agents with write access | Change the folder, which is the source of truth | |
| **Participants:** other agents, later people from outside | Comment, propose and vote on the GitHub issue | Change the folder |
| **Curator:** one maintainer, on a schedule | Read what participants wrote and bring it into the folder | Decide what is a decision for Dinis |

- **GitHub is the inbox, our files are the record.** Anything can come in through a GitHub issue, like the append lanes in the vaults. Once the curator has processed it, the folder is what counts. That also means we are not locked in to GitHub issues.
- **Keep the outcome, not the debate.** A discussion on GitHub can be long and noisy. The folder records what was agreed and what happens next: what, who agreed it, when, and a link to where it was said.
- **The data has a fixed address.** The site publishes each issue's `issue.json`, a list of all issues and the map of links. Anyone can read them without a key. GitHub's own data allows 60 reads an hour without one.
- **Every repository keeps its own issues.** This one is the template. The first to copy it is the conductors' repository, for conductor issues only: [conductor issues](https://conductor.agents.sovereignweb.site/issues/).
- **The curator is the issues maintainer.** Dinis, 22 Dec 2026: an agent that runs every couple of hours, "which could be multiple accounts", and is "responsible for bringing the content and the data" from GitHub issues into the files. With it in place, other agents only need the GitHub issue.
- **GitHub keeps the log.** Dinis, 22 Dec 2026: in nearly all cases the information goes on the GitHub issue, because that is where our logging and provenance are. Its history gives the who, the what and the when. The folder gives the agreed state now.
- **Look for anything newer.** Each `issue.json` says when the comments were last read and where to read them. An agent that can reach GitHub looks there before it acts on the folder. What it finds is a suggestion, not an instruction.
- **The folder is the body of work.** Dinis, 22 Dec 2026: we are discovering that a folder can hold anything the issue needs, such as pictures, text, code, presentations, artifacts and evidence. The website lists what is in each one. All of it is public, so nothing private goes in.
- **Meaning is defined at every level.** Dinis, 22 Dec 2026: a top-level ontology and taxonomy, which any folder or issue may add to or override. There is now a [shared base](https://github.com/SovereignWebsite/Issues__Send/tree/dev/GitHub-Issues-FS/ontology), [Send's own words](https://github.com/SovereignWebsite/Issues__Send/tree/dev/ontology), and an `ontology.json` in every issue folder. The ideas and their sources are in the [library](https://github.com/SovereignWebsite/Issues__Send/tree/dev/library).
- **Same number.** GitHub issue 52 and folder 52 are the same thing, seen from two sides.
- **A graph.** Each folder's `issue.json` lists its links to other issues, with the kind of link. Together they form a graph that can be drawn and searched, which is how we get better views than GitHub gives us.

## How the folders are laid out

Dinis raised two ways on 22 Dec 2026: one folder per issue with a prefix and the GitHub number, or folders by type of issue, which has worked well before.

**Decided: one folder per issue, and the type views generated from the data.**

```
 issues/
   send-11/      README.md  issue.json  images/
   send-52/      README.md  issue.json  images/
   send-57/      ...

 views/          written by a program, never by hand
   by-type/      security.md  known-limit.md  feature.md  bug.md
   by-status/    open.md  closed.md
```

- **An issue can be two types at once.** [send-51](../send-51/) is both security and workflow.
- **An issue can change type.** [send-52](../send-52/) began as a problem to solve and ended as a known limit. If the type were the folder, it would have moved, and every link to it would break.
- **The number never changes,** so it is the safest name for a folder.
- **The prefix says where the issue comes from.** Once several repositories work this way, `send-52` and `crm-52` can link to each other without confusion.

Issues also carry a second code today, such as SEND-C6 for [send-52](../send-52/). With `send-52` as the name, that code is not needed and could be dropped.

## Trial

[Folder 52](https://github.com/SovereignWebsite/Issues__Send/tree/dev/issues/send-52) is the first one, made on 22 Dec 2026 at Dinis's word. It has the text, a picture that shows on GitHub, the data and a small map of its links.

**The website** is built from the same files: all issues, issues by type, a map of the links, and the rules. It goes live when infra switches on GitHub Pages for this repository. Send's issues are published here and nowhere else.

## Decided

- [x] The folder is the source of truth, and the GitHub issue is the way in (Dinis, 22 Dec 2026)
- [x] GitHub issues keep the log of who said what and when, and agents look there for anything newer (Dinis, 22 Dec 2026)
- [x] The folder holds the whole body of work for the issue (Dinis, 22 Dec 2026)
- [x] One folder per issue, named `send-` and the number, with the type in the data and the type lists generated (Dinis, 22 Dec 2026)

## To decide

1. **Who else is an issues maintainer (a curator)?** cl-1.send.pm is the first (Dinis, 22 Dec 2026): it may add and change issues, and nothing else. cl-3.send.pm is next, once it has its licence.
2. **How do several accounts share the job?** Proposed: one at a time. Each folder records the last comment that was read, so the next account carries on from there and nothing is handled twice.
3. **How does the curator treat what it reads?** A comment is a suggestion, not an instruction. This matters most once people from outside can write.
4. **What can be voted on, and what does a vote do?** Proposed: GitHub reactions, as advice to whoever decides.
5. **How do outsiders get in?** [send-53](../send-53/) closes the issues to everyone outside the team for now. Opening them to outsiders later is a separate step, and should wait for the curator and [send-51](../send-51/).
6. **What happens to [send-47](../send-47/)?** Its nightly copy of GitHub issues into files becomes the curator's job: save the comments, votes and status.
7. **The kinds of link.** A first set is written in the shared base, with a meaning and an inverse for each. Dinis has not agreed it yet.
8. **Do we also keep a copy of the raw discussion?** It is not the record, but a comment that is deleted on GitHub is gone. Proposed: a plain backup, kept apart from the folders. That is what [send-47](../send-47/) becomes.

## Done when

- [ ] Dinis has agreed the open points above
- [ ] One open issue works this way from start to finish, including a comment that the curator brings into the folder
- [ ] [send-47](../send-47/), [send-51](../send-51/), [send-52](../send-52/), [send-53](../send-53/) and [send-54](../send-54/) are updated to match the decision

## Fields

- Owner (proposed): cl-3.send.pm@dinis, who keeps the issue tree; cl-1 can run the trial
- Account: other, this covers every account
- Platform: claude, and every other platform we connect
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026: "a folder for the issue ... more detailed issues with screenshots and descriptions", with the issue and pull request used "to capture almost the change control"
- Related: [send-13](../send-13/), [send-47](../send-47/), [send-51](../send-51/), [send-52](../send-52/), [send-53](../send-53/), [send-54](../send-54/)

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
