#!/usr/bin/env python3
"""Check reviews.json, and write README.md from it. Use: python3 reviews.py [--check]   (--check writes nothing)"""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(HERE, "reviews.json"), encoding="utf-8"))
R, COV, COST = D["reviews"], D["coverage"], D["cost"]
IDS = [r["id"] for r in R]
NAME = {r["id"]: r["name"] for r in R}
NFRS = "version control, reliability, resilience, security, backups, consistency, explainability, documentation".split(", ")

def problems():
    if len(set(IDS)) != len(IDS): yield "two reviews have the same id"
    for r in R:
        for k in ("name", "checks", "criteria", "starts", "how_often", "how_often_proposed", "runs_a_month", "who", "cost", "state", "result"):
            if not r.get(k): yield f"{r['id']}: {k} is missing"
        if r["cost"] not in COST["words"]: yield f"{r['id']}: unknown cost {r['cost']}"
        if r["state"] not in D["state_words"]: yield f"{r['id']}: unknown state {r['state']}"
        if (r["cost"] == "free") != (r["who"] == ["program"]): yield f"{r['id']}: only a program is free"
        for c in r["criteria"]:
            if not c["url"].startswith("https://"): yield f"{r['id']}: criteria without an address"
    if sorted(COV["nfrs"]) != sorted(NFRS): yield "the eight non-functional topics are not all there"
    for topic, ids in COV["nfrs"].items():
        if not ids: yield f"{topic}: no review"
    for row in COV["coding_rules"]:
        if bool(row["reviews"]) == bool(row.get("why_not")): yield f"rules {row['rules']}: needs a review, or a reason, and not both"
    for i in [i for v in COV["nfrs"].values() for i in v] + [i for c in COV["coding_rules"] for i in c["reviews"]]:
        if i not in IDS: yield f"unknown review {i}"

def page():
    short = lambda u: "send-" + u.rsplit("/", 1)[1]
    names = lambda ids: ", ".join(NAME[i] for i in ids)
    o = ["# Every review Send needs", "",
         "_Made from [reviews.json](reviews.json) by [reviews.py](reviews.py). Change the data, not this page._", "",
         f"**Status:** {D['status']}.", "", "## The table", "",
         "| Review | What starts it | How often | Proposed before | Who | Cost | Today |", "|---|---|---|---|---|---|---|"]
    o += [f"| **{r['name']}** | {r['starts']} | **{r['how_often']}** | {r['how_often_proposed']} | {'; '.join(r['who'])} | {r['cost']} | {r['state']} |" for r in R]
    o += ["", "**Today:** " + "; ".join(f"*{k}*: {v}" for k, v in D["state_words"].items()) + ".", "",
          "**Cost:** " + "; ".join(f"*{k}*: {v}" for k, v in COST["words"].items()) + ". " + COST["how"], "",
          "## Rules for all of them", ""] + [f"- {x}" for x in D["rules"]]
    o += ["", "## What each one checks", ""]
    for r in R:
        o += [f"### {r['name']}", "", r["checks"] + ".", "",
              "- **Against:** " + "; ".join(f"[{c['name']}]({c['url']})" for c in r["criteria"]),
              "- **Gives:** " + r["result"]]
        if r["reads"]: o.append("- **Reads:** " + ", ".join(r["reads"]))
        if r["task"]: o.append("- **Task:** " + ", ".join(f"[{short(u)}]({u})" for u in r["task"]))
        o.append("")
    o += ["## What there is to read", "", f"Measured: {COST['measured']}.", "", "| Part | Bytes | Tokens, roughly |", "|---|---|---|"]
    o += [f"| {k} | {v:,} | {round(v / 4000)},000 |" for k, v in COST["bytes"].items()]
    o += ["", "## Is our own guidance covered?", "", "**The eight topics of [nfrs.sgit.ai](https://nfrs.sgit.ai/):**", ""]
    o += [f"- **{t}:** {names(COV['nfrs'][t])}" for t in NFRS]
    o += ["", "**The rules of [coding.sgit.ai](https://coding.sgit.ai/rules/):**", "", "| Rules | About | Review, or why not |", "|---|---|---|"]
    for c in COV["coding_rules"]:
        text = f"{names(c['reviews'])}. {c.get('note', '')}".strip() if c["reviews"] else "**None.** " + c["why_not"]
        o.append(f"| {c['rules']} | {c['topic']} | {text} |")
    o += ["", "## Not covered, on purpose", ""] + [f"- **{x['what']}.** {x['why']}" for x in D["not_covered"]]
    return "\n".join(o) + "\n"

bad = list(problems())
path = os.path.join(HERE, "README.md")
if "--check" in sys.argv:
    if not os.path.isfile(path) or open(path, encoding="utf-8").read() != page(): bad.append("README.md is not what reviews.json gives: run reviews.py")
elif not bad:
    open(path, "w", encoding="utf-8").write(page())
print("\n".join(bad) or f"{len(R)} reviews, all complete; 8 topics and {len(COV['coding_rules'])} groups of rules covered or explained")
sys.exit(bool(bad))
