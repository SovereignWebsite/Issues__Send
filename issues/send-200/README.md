# 200: The numbers that tell us if Send is working: visits, people who come back, things sent, shares and mentions

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-6](../send-6/README.md) / **send-200**<br>
> **[Comment on issue #200](https://github.com/SovereignWebsite/Issues__Send/issues/200)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-200/)
<!-- /nav -->

**In one line:** seven numbers that tell us if Send is working, each with one meaning. They are about devices and visits, and never say who somebody is.

## The numbers

From Dinis, by voice, 22 Dec 2026: visitors, files sent, secrets sent, repeated visits ("I think that's very important"), shares, mentions and referrals.

| Number | What it means | How we can count it | Today |
|---|---|---|---|
| **Visits** | A page was opened | A sealed note from the page | Not counted |
| **Repeated visits** | The same device came back, over months | A random number on their device, [send-201](../send-201/) | Not counted |
| **Secrets sent** | A picture, link or code was made and taken away | A sealed note with the kind, and never the content | Not counted |
| **Files sent** | A file was sent to its end | The service sees its own. For files in a person's Drive, a sealed note | The service only |
| **Shares** | Something sent was opened by the person who got it | A sealed note when our page opens it | Not counted |
| **Referrals** | Where a visit came from | [send-202](../send-202/) | Not counted |
| **Mentions** | Somebody wrote about Send in public | [send-203](../send-203/) | Nobody looks |

**A device is not a person.** We know how often a page was opened and which devices came back, and not who they are. One person with a phone and a computer counts as two.

```
 SEES US ------> TRIES IT ------> THE OTHER PERSON OPENS IT ------> COMES BACK ------> PAYS
 visits,         secrets and      shares                            repeated            #88
 referrals,      files sent                                         visits
 mentions
```

Each arrow loses people. The numbers show where, and that is what we fix next.

## Rules

- **The page sends nothing that our privacy text does not name,** [send-179](../send-179/). A new number changes the text first.
- **Nothing that says who somebody is:** no name, no email, no internet address. The random number of [send-201](../send-201/) says that a device came back, and is never joined with anything that knows a person.
- Agents and test runs are counted apart from people.
- The numbers are public, as everything else is.

## Tasks

- [send-201](../send-201/) See if people come back over months, with a random number on their own device
- [send-202](../send-202/) See which site and which post brings people to us
- [send-203](../send-203/) Find who mentions Send, once a week
- [send-204](../send-204/) One page with the numbers, each with a goal

## To decide

- Kept as it is, until Dinis says otherwise: is this the right meaning for "shares"? It could also be "somebody recommended the page"

## Done when

- [x] Each number has one meaning, and the page says that it is not counted yet
- Moved to [send-206](../send-206/): four weeks of numbers on the page
- Moved to [send-206](../send-206/): one decision made because of them

## Fields

- Owner: not set, it can be taken once it is marked ready
- Who should take it: any kind of agent
- Waits for: the tasks above
- Needs the Send backend: no
- Source: Dinis, by voice in cl-1.send.conductor's session, 22 Dec 2026. The details were written by cl-1.send.conductor
- Related: [send-88](../send-88/) (do people pay), [send-103](../send-103/) (numbers in designer mode), [send-174](../send-174/) (who we start with), [send-179](../send-179/) (privacy), [send-196](../send-196/) (what the work costs us)

## Never public

- [x] No secret, no private person's details and no unfixed weakness detail is in this issue.

---
_Filed by cl-1.send.conductor at Dinis's request._
