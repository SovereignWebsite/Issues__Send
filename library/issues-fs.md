# What we take from Issues-FS

The ideas behind these issue folders come from Issues-FS. This page says what each idea means, where it was written, and what GitHub-Issues-FS does with it today.

**State described:** 22 Dec 2026. Every source is listed in [sources.json](sources.json). A line marked *Our reading* is ours, not a source's.

## In short

- **An ontology** says which types and links exist. **A taxonomy** says which type sits under which.
- **Meaning comes from links.** A label on its own says very little.
- **It is fractal.** There is one shared vocabulary at the top, and any folder below can add to it or change it.
- **The override idea is Dinis's and it is clear. The code for it is not built in Issues-FS.** We wrote that part ourselves.
- **Our repository now does this, as a draft.** There are three levels: a [shared base](../GitHub-Issues-FS/ontology/README.md), [Send's words](../ontology/README.md), and an `ontology.json` in every issue. A program looks each word up and reports any that is defined nowhere.

## What Issues-FS is

"Issues-FS is a file-system based issue tracking system designed for version control with Git, offline access, and flexible deployment" ([architecture overview](https://github.com/the-cyber-boardroom/sgraph-ai__app__send/blob/dev/library/dependencies/issues-fs/v0.4.0__issues-fs__architecture-overview.md), 4 Feb 2026).

Each issue is a folder with an `issue.json` and a `README.md`. The types and links are data too, in two files:

```
.issues/
  config/
    node-types.json     which types of issue exist
    link-types.json     which links exist
  issues/
    Project-1/
      issue.json
      README.md
      issues/           issues inside this issue, and so on down
```

Dinis wrote on 20 Dec 2026 that Issues-FS is the long-term answer but "is not mature enough yet", so GitHub is the view and the files are the record ([article](https://newsroom.sgit.ai/articles/github-issues-as-our-coordination-layer.html)). That is what this repository does.

## The ideas

### Ontology: which types and links exist

**What it means.** "An ontology is the agreed vocabulary of node types and verbs that a graph is allowed to use" ([Fractal Semantic Graphs](https://newsroom.sgit.ai/articles/introducing-fractal-semantic-graphs.html)).

**How Issues-FS writes a type** ([Send's node-types.json](https://github.com/the-cyber-boardroom/sgraph-ai__app__send/blob/dev/.issues/config/node-types.json), one of twelve):

```json
{
  "type_id": "903431a9",
  "name": "task",
  "display_name": "Task",
  "description": "Unit of work to be completed",
  "icon": "",
  "color": "#3b82f6",
  "statuses": ["backlog", "todo", "in-progress", "review", "done"],
  "default_status": "backlog",
  "properties": []
}
```

**How it writes a link** ([Send's link-types.json](https://github.com/the-cyber-boardroom/sgraph-ai__app__send/blob/dev/.issues/config/link-types.json), one of ten):

```json
{
  "link_type_id": "2c499e3c",
  "verb": "blocks",
  "inverse_verb": "blocked-by",
  "description": "Prevents progress on target",
  "source_types": ["bug", "task"],
  "target_types": ["task", "feature"]
}
```

So every link has a name in both directions, a meaning, and the types it may join.

**Avoid `relates-to`.** Issues-FS ships it, but its [manual guide](https://github.com/the-cyber-boardroom/sgraph-ai__app__send/blob/dev/library/dependencies/issues-fs/v0.2.32__llm-brief__gitgraph-manual-issues-workflow.md) calls it deprecated. The [graph rules](https://graphs.sgit.ai/v1/grammar/index.html) ban it, quoting Dinis: "two things always relate to each other. The more granular the edge, the better the query you can write."

**Us today.** Done. Types, links and things (we call them concepts) are defined in [ontology.json](../GitHub-Issues-FS/ontology/ontology.json), each with a meaning. A link has an inverse and the types it may join. Types also have a parent (`is_a`), and `relates-to` is refused. Send adds its own words in [its folder](../ontology/ontology.json).

### Taxonomy: which type sits under which

**What it means.** "A taxonomy points upward (broader/narrower), an ontology points outward (what types exist and how they may connect)" ([graphs.sgit.ai](https://graphs.sgit.ai/llms.txt)).

**Where it is.** Issues-FS has no taxonomy file. The hierarchy is the nested folders, plus links such as `contains`. The first design of its shared vocabulary had a `taxonomies/` folder. The [second](https://github.com/the-cyber-boardroom/sgraph-ai__app__send/blob/dev/team/humans/dinis_cruz/briefs/06/10/_to-librarian/docs-to-import/v0_4_0__issues-fs__lexicon-architecture-v2.md) replaced it with patterns of links.

A taxonomy as data does exist on graphs.sgit.ai, where [each level of a book](https://graphs.sgit.ai/v1/altitudes/data/altitudes.json) has its own `root` and `classes`, each with a `parent` and `members`. It carries a useful warning: "A taxonomy of one is not a taxonomy." It says so rather than inventing extra classes.

**Us today.** Done, in a different shape. `is_a` gives the tree of types. Where an issue belongs is given by axes, each asking one question, such as "Is it the thing we make, or how we work?" ([taxonomy.json](../GitHub-Issues-FS/ontology/taxonomy.json)). The values of an axis are a flat list, with no parents. Issue folders are flat too, so the tree of issues lives in `part-of` links. We follow the warning above: an issue too thin to classify is marked `thin` and not padded.

### Meaning through links

**What it means.** "Meaning comes from edges" and "Confidence is proportional to connectivity" ([Thinking in Graphs](https://github.com/the-cyber-boardroom/sgraph-ai__app__send/blob/dev/team/humans/dinis_cruz/briefs/06/10/_to-librarian/docs-to-import/v0_4_0__issues-fs__thinking-in-graphs.md), 5 Feb 2026). Calling something a Task tells us little. A Task linked to a definition, a status list and an owner tells us a lot.

It follows that the system reports and does not reject. It never "rejects a node for lacking type conformity". The answer to a poor link is "enrichment, not enforcement": add the missing link.

**Us today.** Partly done. Types, links and concepts lead to a written meaning, and each issue page shows what the issue is about. Links in `issue.json` are facts from GitHub. Links in `ontology.json` are our reading, and one to another issue must give a reason and a quote. We do not work out a confidence, and the check fails where the sources would only report.

### Fractal: every folder can define its own

**What it means.** Dinis, 8 Feb 2026: "each project or even issue, can define its own issue-types and issue-links" ([review](https://github.com/the-cyber-boardroom/sgraph-ai__app__send/blob/dev/team/humans/dinis_cruz/briefs/02/08/v0.1.0__review-on-dev-and-librarian-commits.md)).

Dinis, 10 Feb 2026: "Every level -- repo, folder, issue -- can define its own ontology and taxonomy. That's the power of the fractal design" (quoted in [On Fractal Scopes](https://github.com/DinisCruz/notebooklm__infographics-and-slides/blob/main/by-date/2026/Feb/17/issues_fs__v0.2.3__on-fractal-scopes/v0.2.3__on-fractal-scopes.md)).

Dinis, 23 Aug 2026: "It's like what we did with issues FS, where we are overriding. We allow, you know, a lexicon to be created, but we allow that dynamic flow of each group overriding when needed specific things" ([brief 20](https://graphs.sgit.ai/v2/briefs/20__founder-memo__the-universe-first.md)).

```
 BASE, for any project          task, blocks, checker
        ^
        | extends
 SEND, this project             transfer, public-key
        ^
        | extends
 issues/send-51/                adds: watcher, ledger, badge
        ^
        | extends
 issues/send-54/                replaces: checker

 Looking up a word: this folder, then each one above.
 The first one found is used. Found nowhere: report it.
```

This is how it stands here today. Issues-FS draws the same shape with a shared vocabulary, a project, an epic and a task.

**What the sources say about how it works:**

| Question | What is written |
|---|---|
| Where does a folder keep its own? | "Each level can have its own `config/` directory with `node-types.json` and `link-types.json`" (On Fractal Scopes) |
| Which definition is used? | The nearest one, then up to the top (Lexicon v2). "That scope's definition if present, else the parent's" (graphs.sgit.ai) |
| Does a folder need permission? | No. It acts "without asking permission of the centre" (brief 20) |
| Must it link to the level above? | No, but if it does not, others cannot compare it (Lexicon v2) |
| How is an override recorded? | The [lexicon data](https://graphs.sgit.ai/v2/lexicon/data/lexicon.json) keeps the old definition under `superseded`, with who changed it and why |
| How is something added? | [Semantic Text Architecture](https://github.com/DinisCruz/notebooklm__infographics-and-slides/blob/main/by-date/2026/Feb/06/v0_4_0__issues-fs__semantic-text-architecture/v0_4_0__issues-fs__semantic-text-architecture.md) shows `extends` plus `additional_types` |

**What we did not find written:**

- How a folder removes a type it does not want.
- Whether a changed type replaces the whole definition or only some fields, such as its statuses.
- Who, if anyone, reviews an override.

**What is built.** On Fractal Scopes marks the lookup through the levels as "Design only". We read the [code](https://github.com/owasp-sbot/Issues-FS/blob/dev/issues_fs/issues/storage/Path__Handler__Graph_Node.py) (package 0.7.0) and it agrees: there is one fixed address for the types, at the top. The separate shared-vocabulary package, `issues-fs-lexicon`, is not on PyPI.

The closest working example is the lexicon on graphs.sgit.ai. It has a top scope, child scopes that name their `parent`, and one real override.

**Where the sources disagree.** On Fractal Scopes says "the child scope does not inherit from the parent". Lexicon v2 lists `inherited_definitions` and walks up. *Our reading:* both hold if nothing is copied down and a missing word is looked up above.

**What stays the same at every level.** "The grammar survives every zoom and the ontology does not have to" ([graphs.sgit.ai](https://graphs.sgit.ai/llms.txt)). The words can differ from folder to folder. How words are defined cannot, and that is what one check can test everywhere.

**Us today.** Done. The program is [ontology.py](../GitHub-Issues-FS/ontology.py), and the format is in [its README](../GitHub-Issues-FS/ontology/README.md).

- Each folder names the level above it with `extends`, and every chain must reach the base.
- The nearest definition wins. A replacement keeps the old meaning under `superseded`, with who and why.
- An issue can extend another issue. [send-54](../issues/send-54/) extends [send-51](../issues/send-51/) and replaces `checker`, because it uses that word for a second program. It is the only replacement so far.
- [send-50](../issues/send-50/) and [send-58](../issues/send-58/) add words of their own.

We answered the three open questions above ourselves. These answers are ours, not a source's:

| Question | Our answer |
|---|---|
| Removing a word | A folder leaves it unused. It cannot remove it |
| Replacing in whole or in part | Whole. An axis can only be added to, and a link word cannot be replaced |
| Who reviews | Nobody beforehand. It is a signed change by a maintainer. A change to the base is proposed to Dinis |

We also use one `ontology.json` in a folder, not `config/node-types.json` and `config/link-types.json`, because most issues need only a few lines.

### Statuses and workflow

**What it means.** Statuses belong to a type, not to the whole system. A bug can be `confirmed`. A decision can be `accepted`.

| Type | Statuses in Issues-FS | Written in |
|---|---|---|
| Task | backlog, todo, in-progress, review, done | node-types.json |
| Bug | backlog, confirmed, in-progress, testing, resolved, closed | node-types.json |
| Feature | proposed, approved, in-progress, released | node-types.json |
| Question | open, answered, closed | node-types.json |
| Risk | identified, mitigated, accepted, closed | [format guide](https://github.com/the-cyber-boardroom/sgraph-ai__app__send/blob/dev/library/dependencies/issues-fs/v0.6.1__guide__agent-workflow-issues-format.md) |
| Decision | proposed, under_review, accepted, rejected, superseded, implemented | [role design](https://github.com/the-cyber-boardroom/sgraph-ai__app__send/blob/dev/team/humans/dinis_cruz/briefs/06/10/_to-librarian/docs-to-import/v0.1.0__issues-fs__role-based-agent-coordination.md) |

The role design also lists the moves allowed between statuses, for example from `proposed` to `under_review` or `rejected`. The working JSON files do not, and the code does not check a status against its type.

A status can also be an issue in its own right. Dinis, 8 Feb 2026: "you can create an Issue type 'Status' with 4 issues inside it ... which you then link to the respective issue".

**Rules are different from words.** For decisions and policies, "a lower level may narrow the level above it. It may never widen it" ([Approve at altitude](https://newsroom.sgit.ai/articles/approve-at-altitude.html)). *Our reading:* a folder may add words freely, but may only make a rule stricter, never looser. No source says this about issue folders.

**Us today.** Partly done. Each type of issue lists its own statuses with their meanings, and the check compares them. The names are still only `open`, `waiting` and `closed`, and an epic or a release cannot be `waiting`. A type can bring its own, as the check-in card in [send-50](../issues/send-50/) does. No moves between statuses are written. A folder cannot loosen a rule: the rules in `rules.json` hold everywhere.

### Roles

**What it means.** Each role creates some types of issue and receives others. Work moves between roles as issues, such as a Handoff ([role guide](https://github.com/the-cyber-boardroom/sgraph-ai__app__send/blob/dev/team/humans/dinis_cruz/briefs/06/10/_to-librarian/docs-to-import/v0_4_0__issues-fs__role-ecosystem-guide.md), ten roles). The [librarian](https://github.com/DinisCruz/notebooklm__infographics-and-slides/blob/main/by-date/2026/Feb/05/v0_4_0__issues-fs__librarian-role/v0_4_0__issues-fs__librarian-role.md) looks after the shared vocabulary and the links.

**Us today.** Our roles are about who may do what: maintainer, participant, curator, decider. The ontology defines account, agent and role as things an issue can speak of, but nothing says which role creates or receives which type of issue.

## Taken, changed, not done

| Idea | Status | In GitHub-Issues-FS |
|---|---|---|
| A folder for each issue, with `issue.json` and `README.md` | Taken | Same file names |
| `node_type`, `label`, `status`, `links` and the other fields | Taken | No `node_id` |
| Rules and words kept as data | Taken | `rules.json` and the `ontology/` folders |
| Folders inside folders | Changed | Flat, with `part-of` links instead |
| Number for each type (`Task-42`) | Changed | The GitHub number (`send-52`) |
| Unknown words are reported, not refused | Changed | A word defined nowhere fails the check. Defining it in the folder is enough to pass |
| `relates-to` | Left out | The check refuses it |
| A definition for each type | Taken | With a parent type, `is_a` |
| A meaning, an inverse and allowed types for each link | Taken | Same field names as Issues-FS |
| Statuses for each type | Taken | The names are mostly the same for all types |
| A taxonomy | Changed | Axes that each ask one question |
| A folder adding or changing words | Taken | We built the lookup, which Issues-FS has only designed |
| `config/` with two files in each folder | Changed | One `ontology.json` |
| The inverse link written on the other issue too | Changed | Written once, and the program works out the other side |
| Moves allowed between statuses | Not done | Designed, not in the Issues-FS files |
| How sure we are of a meaning, worked out from the links | Not done | Designed, not in the Issues-FS code we read |
| Roles tied to the types they create and receive | Not done | |

## Where our rules and the sources pull apart

**Closed on 22 Dec 2026:**

- `known-verbs` refused any link word outside one list. It now accepts any that the ontology defines. The new rule `words-are-defined` checks types, statuses, links, concepts and places in the same way.

**Still open:**

1. **We fail, they report.** The sources never reject a node for an unknown type. Our check fails until the word is defined. The way out is easy, so *our reading* is that this is a fair price for words that always have a meaning.
2. **Two of our link words are their own inverse:** `overlaps` and `contradicts`. The graph rules ask for a distinct inverse, and [graphs.sgit.ai](https://graphs.sgit.ai/llms.txt) says its grammar "bans self-inverse edges". Either give each a second name, or write down why these two are different.
3. **A link word cannot be replaced in a folder.** The sources let a folder define its own links and override defaults. Ours can add a new one but not change one, because a link is read from both ends.
4. **Words stop at the repository.** Each repository can extend the base. Its issues cannot yet link to an issue or a word in another repository. The sources link across.

## Keeping this page current

- **Who.** The issues maintainer. Until one is named (see [send-55](../issues/send-55/)), whoever changes `rules.json` or an `ontology/` folder.
- **When.** In the same change as any change to the types, links, statuses or folder overrides. Also when Dinis writes or says something new about these ideas.
- **How to add a source.**
  1. Read it in full and check that it is public.
  2. Add it to `sources.json` with its address, its date if it gives one, and one line on what it says.
  3. Change the section it affects here, and link to it. If it disagrees with another source, say so instead of choosing quietly.
  4. Update the table and the "State described" date.
- **What to keep out.** Private names, keys, and anything not read in a source, unless it is marked as our reading.
- **What to check again.** Whether Issues-FS has built the lookup through the levels, and whether `issues-fs-lexicon` has been published.
