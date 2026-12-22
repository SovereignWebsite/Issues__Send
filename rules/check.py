#!/usr/bin/env python3
"""Check issues/ against rules.json and roles.json. Same files in, same answer out: no network, no judgement.

Use: python3 rules/check.py        (exit code 0 when every checked rule passes)
"""
import json, os, re, subprocess, sys, tempfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
load = lambda *p: json.load(open(os.path.join(ROOT, *p), encoding="utf-8"))
RULES, ROLES = load("rules", "rules.json"), load("rules", "roles.json")
exists = lambda *p: os.path.isfile(os.path.join(ROOT, *p))
git = lambda *a: subprocess.run(["git", "-C", ROOT, *a], capture_output=True, text=True)

def folders():
    base = os.path.join(ROOT, "issues")
    return sorted((d for d in os.listdir(base) if os.path.isdir(os.path.join(base, d))), key=lambda d: (len(d), d))

def issue(f):
    return load("issues", f, "issue.json") if exists("issues", f, "issue.json") else {}

def each(test):
    def run():
        for f in folders():
            for problem in test(f, issue(f)):
                yield f"issues/{f}: {problem}"
    return run

def folder_number(f, i):
    if not re.fullmatch(r"[1-9][0-9]*", f): yield "the folder name is not an issue number"; return
    if [i.get("node_index"), i.get("properties", {}).get("github", {}).get("number")] != [int(f)] * 2: yield "issue.json has another number"

def required_files(f, i):
    for name in ("README.md", "issue.json"):
        if not exists("issues", f, name): yield f"{name} is missing"

def link_verbs(f, i):
    for link in i.get("links", []):
        if link.get("verb") not in RULES["link_verbs"]: yield f"unknown link verb {link.get('verb')!r}"

def images(f, i):
    for im in i.get("properties", {}).get("images", []):
        for part in ("file", "source"):
            if not im.get(part) or not exists("issues", f, im[part]): yield f"picture {part} {im.get(part)!r} is missing"
        if not im.get("alt"): yield f"picture {im.get('file')!r} has no description"

def known_limit(f, i):
    if "known-limit" in i.get("tags", []):
        if i.get("status") != "closed": yield "known limit, but not closed"
        for k in ("instead", "reopen_when", "last_checked"):
            if not i.get("properties", {}).get(k): yield f"known limit without {k}"

def security_limit(f, i):
    if {"known-limit", "security"} <= set(i.get("tags", [])):
        for k in ("accepted_by", "review_on"):
            if not i.get("properties", {}).get(k): yield f"security limit without {k}"

def commit_signatures():
    """Each commit is judged by the roles that stood before it, so nobody can add their own key and approve themselves."""
    if git("rev-parse", "--is-shallow-repository").stdout.strip() == "true": yield "the history is incomplete, so signatures cannot all be checked"
    first = git("log", "--reverse", "--format=%H", "--", "rules/roles.json").stdout.split()
    for c in git("log", "--format=%H", "--", "issues", "rules").stdout.split():
        before = git("show", f"{c}^:rules/roles.json")
        if before.returncode: before = git("show", f"{first[0]}:rules/roles.json")
        with tempfile.NamedTemporaryFile("w", suffix=".signers") as t:
            for m in json.loads(before.stdout)["roles"]["maintainer"]["members"]: t.write(f"{m['agent']} {m['ssh']}\n")
            t.flush()
            v = git("-c", "gpg.ssh.program=ssh-keygen", "-c", f"gpg.ssh.allowedSignersFile={t.name}", "verify-commit", c)
        if v.returncode: yield f"commit {c[:8]} is not signed by a key that was a maintainer's at the time"

CHECKS = {f.__name__: each(f) for f in (folder_number, required_files, link_verbs, images, known_limit, security_limit)}
CHECKS["commit_signatures"] = commit_signatures

def main():
    bad = 0
    for r in RULES["rules"]:
        if not r["check"]: print(f"  --   {r['id']}: not checked"); continue
        problems = list(CHECKS[r["check"]]())
        bad += bool(problems)
        print(f"{'FAIL' if problems else 'pass':>4}   {r['id']}")
        for p in problems: print(f"         {p}")
    return 1 if bad else 0

if __name__ == "__main__": sys.exit(main())
