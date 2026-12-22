#!/usr/bin/env python3
"""Write rules/README.md from rules.json and roles.json, so the readable version cannot drift from the data."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
load = lambda n: json.load(open(os.path.join(HERE, n), encoding="utf-8"))
R, P = load("rules.json"), load("roles.json")
o = [f"# {R['name']}: how issues work here", "", "_Generated from [rules.json](rules.json) and [roles.json](roles.json) by build.py. Change those, not this page._", "",
     f"**Status: {R['status']}.** {R['about'].split('.')[0]}. {R['family']} {R['scope']}", "", "## Principles", ""]
for n, q in enumerate(R["principles"], 1): o.append(f"{n}. **{q['title']}.** {q['means']}")
o += ["", "## Rules", "", "| Rule | What must be true | Checked by a program | Status |", "|---|---|---|---|"]
for r in R["rules"]:
    o.append(f"| **{r['title']}** | {r['must']} | {'yes' if r['check'] else 'no: ' + r['not_checked_because']} | {r['status']} |")
o += ["", "## Roles", "", P["about"], "", "| Role | May | Members, by key |", "|---|---|---|"]
for n, r in P["roles"].items():
    m = "<br>".join(f"{x['agent']} (`{x['fingerprint']}`)" for x in r["members"]) or r.get("note", "nobody yet")
    o.append(f"| **{n}** | {', '.join(r['may'])} | {m} |")
o += ["", "## Check it", "", "`python3 rules/check.py` checks every issue folder and every commit that changed one. It uses only the files here, so it gives the same answer to everyone.", ""]
open(os.path.join(HERE, "README.md"), "w", encoding="utf-8").write("\n".join(o))
