# Every review Send needs

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-124](../../send-124/README.md) / [send-128: Map every review we need: what, how often, and by which kind of agent](../README.md)<br>
> **[Comment on issue #128](https://github.com/SovereignWebsite/Issues__Send/issues/128)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-128/)<br>
> Pages: **work/README.md**
<!-- /nav -->

_Made from [reviews.json](reviews.json) by [reviews.py](reviews.py). Change the data, not this page._

**Status:** decided: every review runs daily for now. Dinis, in the session of cl-2.send.conductor, 23 Dec 2026, 19:28 UTC, event d9af531c: "And the reviews, we should run them, I think, for now daily.".

## The table

| Review | What starts it | How often | Proposed before | Who | Cost | Today |
|---|---|---|---|---|---|---|
| **The gate** | Every push and every pull request | **daily** | every change | program | free | running |
| **The browser test** | Every push and every pull request | **daily** | every change | program | free | running |
| **Is it live and right?** | Every release, and once a day | **daily** | daily | program | free | partly |
| **Static analysis** | Every pull request | **daily** | every change | program | free | planned |
| **Before going live** | A change to core or components. For blocks a quick look, for pages the programs are enough, for custom the customer's own yes | **daily** | every such change | agent, another kind than the author; for core: three kinds of agent, and Dinis | small | planned |
| **Fresh eyes on what changed** | Every working day with changes. On a day without, skip it | **daily** | every working day with changes | agent, a different kind each day | small | planned |
| **One target in depth** | Every week | **daily** | weekly | agent, another kind than last time | medium | planned |
| **The running site** | Before a release to main | **daily** | each release to main | program; then an agent | medium | planned |
| **People who are not us** | A changed flow, and before a release to main | **daily** | each release to main | synthetic users; agent to collect the results | medium | planned |
| **Can everybody use it?** | A new block or component, and each release to main | **daily** | each release to main | program; then an agent | small | missing |
| **Do our words match what is there?** | Each release to main | **daily** | each release to main | agent | small | missing |
| **Can people and agents find it?** | Each release to main | **daily** | each release to main | program; then an agent | small | planned |
| **Code that is not ours** | A changed version, and every month | **daily** | monthly | program; then an agent | medium | missing |
| **The threat model** | A change to how code is loaded or where keys are kept, and every three months | **daily** | every three months | agent; Dinis for an accepted risk | medium | planned |
| **Can we bring it back?** | Every three months | **daily** | every three months | agent; infra | medium | missing |
| **Everything, from the start** | A new model from any company, and a major release | **daily** | a new model or a major release | three kinds of agent, or the new model alone | large | planned |
| **The reviews themselves** | Every month | **daily** | monthly | agent | small | missing |

**Today:** *running*: it works today; *partly*: part of it works today; *planned*: an issue exists for it; *missing*: no issue plans it as a review that comes back.

**Cost:** *free*: a program in the pipeline, no agent; *small*: up to about 25,000 tokens to read; *medium*: up to about 50,000 tokens to read; *large*: more than that, for each agent. Only the reading is measured, and for a change it depends on the size of the change. Tokens are a rough count: bytes divided by four. The price of a run is not known until the first one, and then it goes here from the cost on its issue (send-198).

## Rules for all of them

- Every review runs once a day, for now. What starts it (a change, a release) still starts it as well.
- Nobody reviews the same version of the same thing twice, so on a day with no change, a review that has seen everything has nothing to do.
- The reviewer is another kind of agent than the author.
- A review is one short issue that opens, runs and closes (send-129).
- A weakness that is not fixed goes where send-138 says, and never in public.
- A review that finds nothing worth its cost for three months stops.

## What each one checks

### The gate

The built site is what is committed, links and pages resolve, nothing loads from another origin, no key or token is in a file, and the version is one number.

- **Against:** [tools/check.py in the site's repository, eight checks](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/dev/tools/check.py); [CI pipelines](https://nfrs.sgit.ai/ci/index.html); [Coding rules 12 and 13: no credentials and no vault keys in git](https://coding.sgit.ai/rules/)
- **Gives:** A failed run stops the change
- **Task:** [send-219](https://github.com/SovereignWebsite/Issues__Send/issues/219)

### The browser test

The whole journey works in a real browser: seal, send, open, with a server in memory.

- **Against:** [Testing: no mocks, assert on contracts, a real Chromium](https://nfrs.sgit.ai/testing/index.html)
- **Gives:** A failed run stops the change
- **Task:** [send-219](https://github.com/SovereignWebsite/Issues__Send/issues/219)

### Is it live and right?

The live site answers and serves the version we released.

- **Against:** [Resilience: design for the failure you had](https://nfrs.sgit.ai/resilience/index.html)
- **Gives:** An alert to the conductor. After a release this runs today; the daily run does not exist yet

### Static analysis

Known kinds of mistake in the code, and our own: a key written to storage, a script from another site, a secret before the # in a link.

- **Against:** [send-135, with rules of our own](https://github.com/SovereignWebsite/Issues__Send/issues/135); [The coding settings, ready to use](https://coding.sgit.ai/enforce/index.html)
- **Gives:** A serious finding stops the change. Results go where send-138 says
- **Task:** [send-135](https://github.com/SovereignWebsite/Issues__Send/issues/135)

### Before going live

The change does what it says, breaks nothing, and fits the level of the code it touches.

- **Against:** [The five levels, send-152](https://github.com/SovereignWebsite/Issues__Send/issues/152); [The checks for Send, send-133](https://github.com/SovereignWebsite/Issues__Send/issues/133)
- **Gives:** A yes or no with the version it looked at
- **Reads:** the change
- **Task:** [send-130](https://github.com/SovereignWebsite/Issues__Send/issues/130), [send-152](https://github.com/SovereignWebsite/Issues__Send/issues/152), [send-154](https://github.com/SovereignWebsite/Issues__Send/issues/154)

### Fresh eyes on what changed

What looks wrong, unclear or forgotten to somebody new. At most five findings, the most important first.

- **Against:** [send-131](https://github.com/SovereignWebsite/Issues__Send/issues/131); [Documentation: if it is not written down, it does not exist](https://nfrs.sgit.ai/documentation/index.html)
- **Gives:** One short report. Each finding is an issue, or has a reason why not
- **Reads:** the changes of the day
- **Task:** [send-131](https://github.com/SovereignWebsite/Issues__Send/issues/131)

### One target in depth

One page, one flow or one part of the code, read in full, in turn. The target that has waited longest goes first.

- **Against:** [Code: the JavaScript conventions](https://coding.sgit.ai/javascript/index.html); [Code: the CSS conventions](https://coding.sgit.ai/css/index.html); [Code: the HTML conventions](https://coding.sgit.ai/html/index.html); [A page: its page file, send-91](https://github.com/SovereignWebsite/Issues__Send/issues/91); [Reviews on the record](https://newsroom.sgit.ai/articles/reviews-on-the-record.html)
- **Gives:** A report in the review's own issue folder
- **Reads:** one part of the code or the words
- **Task:** [send-129](https://github.com/SovereignWebsite/Issues__Send/issues/129)

### The running site

Wrong keys, changed links, huge files, closed tabs, and scripts that should not run. Only on a copy that we run ourselves.

- **Against:** [The threat model for Send](https://newsroom.sgit.ai/articles/a-threat-model-for-send.html); [send-136](https://github.com/SovereignWebsite/Issues__Send/issues/136)
- **Gives:** A test for each threat. Weaknesses go where send-138 says
- **Reads:** the site code
- **Task:** [send-136](https://github.com/SovereignWebsite/Issues__Send/issues/136)

### People who are not us

Whether a persona can do what they came for, and whether old bugs stay fixed.

- **Against:** [The user types, send-90](https://github.com/SovereignWebsite/Issues__Send/issues/90); [The synthetic users model, send-49](https://github.com/SovereignWebsite/Issues__Send/issues/49)
- **Gives:** One recorded run for each persona, on test files
- **Reads:** the flow on screen
- **Task:** [send-49](https://github.com/SovereignWebsite/Issues__Send/issues/49), [send-210](https://github.com/SovereignWebsite/Issues__Send/issues/210)

### Can everybody use it?

Keyboard, screen reader, contrast, zoom and a small phone.

- **Against:** [WCAG 2.2, level AA](https://www.w3.org/TR/WCAG22/); [HTML: every control is a real control with a name](https://coding.sgit.ai/html/index.html)
- **Gives:** A list by page. Not in the draft of send-124. The two tasks check it once, for what they make
- **Reads:** the pages on screen
- **Task:** [send-100](https://github.com/SovereignWebsite/Issues__Send/issues/100), [send-222](https://github.com/SovereignWebsite/Issues__Send/issues/222)

### Do our words match what is there?

Every claim, limit and price on the site is true today, and is the same everywhere we say it.

- **Against:** [Documentation as a truth system](https://nfrs.sgit.ai/documentation/index.html); [Consistency: one source of truth for each fact](https://nfrs.sgit.ai/map/index.html)
- **Gives:** A list of claims, each with its proof. Not in the draft of send-124. The two tasks ask for it once, for what they make
- **Reads:** the words of the site
- **Task:** [send-194](https://github.com/SovereignWebsite/Issues__Send/issues/194), [send-220](https://github.com/SovereignWebsite/Issues__Send/issues/220)

### Can people and agents find it?

Each site's llms.txt, its index and its links lead to what is really there.

- **Against:** [send-127](https://github.com/SovereignWebsite/Issues__Send/issues/127); [Documentation: every page has a markdown twin](https://nfrs.sgit.ai/map/index.html)
- **Gives:** What could not be found, and where it should be. send-127 says that this job comes back
- **Reads:** the words of the site
- **Task:** [send-127](https://github.com/SovereignWebsite/Issues__Send/issues/127)

### Code that is not ours

The version of the encryption API the site uses, the libraries inside it, and the ready-made steps in our pipelines: known problems, licence, and a fixed version.

- **Against:** [Using GitHub Actions safely](https://docs.github.com/en/actions/reference/security/secure-use); [The release the site is fixed to, tools/api.json](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/dev/tools/api.json)
- **Gives:** A list with version, licence and answer for each. Not in the draft of send-124
- **Reads:** the libraries inside the API

### The threat model

What we protect, from whom, how, and what is still open, for each of the four modes.

- **Against:** [The threat model for Send](https://newsroom.sgit.ai/articles/a-threat-model-for-send.html); [send-134](https://github.com/SovereignWebsite/Issues__Send/issues/134)
- **Gives:** An updated threat model
- **Reads:** the site code, the API's own code
- **Task:** [send-134](https://github.com/SovereignWebsite/Issues__Send/issues/134)

### Can we bring it back?

From git alone, rebuild and publish the site, the API and these issues somewhere else, and time it.

- **Against:** [Backups: the gap. Our guidance says that no rule exists yet](https://nfrs.sgit.ai/backups/index.html)
- **Gives:** How long it took and what was missing. The first run writes the rule. Not in the draft of send-124
- **Reads:** how the sites are built

### Everything, from the start

Code, quality and security, read in full by three kinds of agent that do not see each other's work.

- **Against:** [The checks for Send, send-133](https://github.com/SovereignWebsite/Issues__Send/issues/133); [The threat model, send-134](https://github.com/SovereignWebsite/Issues__Send/issues/134); [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/)
- **Gives:** One report for each agent, and a table of who found what
- **Reads:** the site code, the API's own code, the libraries inside the API, the words of the site
- **Task:** [send-132](https://github.com/SovereignWebsite/Issues__Send/issues/132), [send-137](https://github.com/SovereignWebsite/Issues__Send/issues/137)

### The reviews themselves

Which reviews found something, what each finding cost, which kind of agent finds what, and which review to stop.

- **Against:** [Budgets: a budget on each step](https://nfrs.sgit.ai/budgets/index.html); [Know what a task costs, send-198](https://github.com/SovereignWebsite/Issues__Send/issues/198)
- **Gives:** A new version of this table, for Dinis. Not in the draft of send-124
- **Reads:** the reports of the month
- **Task:** [send-124](https://github.com/SovereignWebsite/Issues__Send/issues/124), [send-198](https://github.com/SovereignWebsite/Issues__Send/issues/198)

## What there is to read

Measured: 22 Dec 2026, site 9926be3, API release v0.1.1 in a5cbd82.

| Part | Bytes | Tokens, roughly |
|---|---|---|
| the site code | 157,293 | 39,000 |
| the words of the site | 96,647 | 24,000 |
| the API's own code | 47,020 | 12,000 |
| the libraries inside the API | 129,712 | 32,000 |

## Is our own guidance covered?

**The eight topics of [nfrs.sgit.ai](https://nfrs.sgit.ai/):**

- **version control:** The gate
- **reliability:** The browser test, Is it live and right?
- **resilience:** Is it live and right?, The running site
- **security:** Static analysis, Before going live, The running site, The threat model, Code that is not ours, Everything, from the start
- **backups:** Can we bring it back?
- **consistency:** Do our words match what is there?, One target in depth
- **explainability:** The reviews themselves
- **documentation:** Do our words match what is there?, Fresh eyes on what changed, Can people and agents find it?

**The rules of [coding.sgit.ai](https://coding.sgit.ai/rules/):**

| Rules | About | Review, or why not |
|---|---|---|
| 1 to 6 | Python classes, types, schemas and routes | **None.** Written for the estate's Python with Type_Safe and Fast_API. Send's site and API repositories use neither. |
| 7 to 9 | Python file headers, comments and names | One target in depth. Only for the few Python tools that build the site |
| 10 | Evaluating code from outside is off unless allowed | Static analysis, The running site. The rule is about another program. The idea fits: nothing from a file or a link runs as code |
| 11 | No way to run any code from outside | Static analysis, The running site. |
| 12 and 13 | No credentials and no vault keys in git | The gate, Static analysis. |
| 14 and 15 | AWS names | **None.** Neither repository creates anything on AWS. |
| 16 to 19 | One owner for each capability | One target in depth, Before going live. The classes named are another program's. The idea fits: one place that encrypts, one that talks to the server |
| 20 and 22 | Python names and packages | **None.** There is no Python package in either repository. |
| 21 | One class for each file, with the same name | One target in depth. As one component for each file |
| 23 to 31 | How agents work: folders only for people, debriefs, handover, branch names, no direct push to dev | Before going live, The reviews themselves. coding.sgit.ai has five of these nine. Trusted agents do push to dev here (send-11), so that rule needs a decision, not a check |
| T1 to T3 | Tests: no mocks, contracts, a real browser | The browser test, Before going live. |
| T4 | Deploy with pytest | **None.** The site is published by its pipeline, and has no pytest. |
| not numbered | JavaScript, CSS and HTML conventions | One target in depth, Can everybody use it?. coding.sgit.ai calls them candidate rules. send-133 decides which ones we hold Send to |
| not numbered | Bash conventions | **None.** There is no shell script in either repository. |

## Not covered, on purpose

- **The server of SG/Send.** A review of its own, says send-132. It needs its own owner.
- **How fast a page opens for a user.** Nobody has set a target yet. send-219 covers the speed of the pipelines.
- **Law: privacy, terms, cookies.** An agent can prepare it. A person has to answer for it.
- **Load tests.** Left out in send-136. Nothing runs against the live service without Dinis's yes.
