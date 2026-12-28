#!/usr/bin/env python3
"""send-660, part 1: the reader's rules for a key page, run over made-up examples.

On paper only. Signatures are stand-ins: a page "is signed by" the fingerprint
written in signature.by, and signature.value must read "made-up-valid". A real
reader checks a real signature at that step; nothing else changes.

Each example in examples/ says what the reader already knew (what it pinned and
saw before), what it is checking now, and what the answer must be. Run:

    python3 check.py

It prints one line per example and exits 1 if any answer differs from the one
the example expects.
"""
import hashlib
import json
import pathlib
import sys
from datetime import datetime, timedelta

SKEW = timedelta(minutes=5)
USES = {"letters", "files", "agreements", "one-file", "photos"}


def t(s):
    return datetime.fromisoformat(s.replace("Z", "+00:00"))


def page_hash(page):
    body = json.dumps(page, sort_keys=True, separators=(",", ":")).encode()
    return "sha256:" + hashlib.sha256(body).hexdigest()[:16]


def fp(public_key):
    """Stand-in fingerprint: the hash of the public key, so the two cannot be swapped apart."""
    return "sha256:" + hashlib.sha256(public_key.encode()).hexdigest()[:16]


WORSE = {"accept": 0, "warn": 1, "refuse": 2}


def read(example):
    """Return (answer, rule). answer is 'accept', 'warn' or 'refuse'.

    A refusal stops at once. A warning is kept, and the other rules still run:
    the answer is the worst seen, with the first rule that gave it.
    """
    known, now, page = example["reader_knew"], t(example["now"]), example["page"]
    check = example["check"]
    worst = ("accept", "all rules pass")

    def warn(rule):
        nonlocal worst
        if WORSE["warn"] > WORSE[worst[0]]:
            worst = ("warn", rule)

    # Sealed form: open it only if it is for this reader.
    if page.get("schema") == "sgit.keypage.sealed/0":
        if not page.get("for") or page.get("for") != known.get("reader_fingerprint"):
            return "refuse", "R10 sealed for another reader"
        page = page.get("inside", {})

    # R1: the shape. Unknown schema, states, uses or a key listed twice are refused.
    if page.get("schema") != "sgit.keypage/0":
        return "refuse", "R1 unknown schema"
    keys = page.get("keys", [])
    fps = [k.get("fingerprint") for k in keys]
    if len(fps) != len(set(fps)):
        return "refuse", "R1 a key is listed twice"
    for k in keys:
        if k.get("state") not in ("in-use", "ended"):
            return "refuse", "R1 unknown key state"
        if not isinstance(k.get("use"), list) or not set(k["use"]) <= USES:
            return "refuse", "R1 use must be a list of known uses"
        if k.get("fingerprint") != fp(k.get("public_key", "")):
            return "refuse", "R1 key fingerprint is not the hash of its public key"

    # R2 and R3: who signed, and is it the root this reader pinned?
    sig = page.get("signature", {})
    root = page.get("root", {})
    if sig.get("by") in set(fps):
        return "refuse", "R3 signed by an everyday key, not the root"
    if root.get("fingerprint") != fp(root.get("public_key", "")):
        return "refuse", "R2 root fingerprint is not the hash of its public key"
    if page.get("identity", {}).get("id") != root.get("fingerprint"):
        return "refuse", "R2 identity id is not the root"
    if sig.get("by") != root.get("fingerprint") or sig.get("value") != "made-up-valid":
        return "refuse", "R2 signature does not check with the page's root"
    pinned = known.get("pinned_root")
    if pinned and pinned != root.get("fingerprint"):
        return "refuse", "R2 root is not the one pinned at first contact"

    # R4, R5, R11: compared with what this reader saw before.
    unsigned = {k: v for k, v in page.items() if k != "signature"}
    seen = known.get("last_seen")
    if seen:
        if page["serial"] < seen["serial"]:
            return "refuse", "R4 older page than the one seen before"
        if page["serial"] == seen["serial"] and page_hash(unsigned) != seen["hash"]:
            return "refuse", "R4 same serial, different page"
        if page["serial"] == seen["serial"] + 1 and page.get("previous") != seen["hash"]:
            return "refuse", "R5 does not follow the page seen before"
        now_keys = {k["fingerprint"]: k for k in keys}
        for f, before in seen.get("keys", {}).items():
            if f not in now_keys:
                return "refuse", "R11 a key seen before has vanished from the page"
            if before.get("state") == "ended" and (
                now_keys[f]["state"] != "ended" or now_keys[f].get("ended_at") != before.get("ended_at")
            ):
                return "refuse", "R11 an ended key came back, or its end date moved"

    # R6, R7: the page's own dates.
    if t(page["issued_at"]) > now + SKEW:
        return "refuse", "R6 issued in the future"
    if now > t(page["next_update_by"]):
        if check["use"] in ("photos", "one-file"):
            warn("R7 page is out of date")
        else:
            return "refuse", "R7 page is out of date"

    # R8, R9: the key used for this thing.
    key = next((k for k in keys if k["fingerprint"] == check["key"]), None)
    if key is None:
        return "refuse", "R8 key is not on the page"
    if check["use"] not in key["use"]:
        return "refuse", "R8 key is not for this use"
    received = t(check["received_at"])
    if received < t(key["from"]) or ("until" in key and received > t(key["until"])):
        return "refuse", "R8 outside the key's dates"
    if key["state"] == "ended":
        if received >= t(key["ended_at"]):
            return "refuse", "R9 received after the key ended"
        warn("R9 received before the key ended")
    return worst


def main():
    here = pathlib.Path(__file__).parent / "examples"
    bad = 0
    for f in sorted(here.glob("*.json")):
        ex = json.loads(f.read_text())
        answer, rule = read(ex)
        ok = answer == ex["expect"]["answer"] and rule.split()[0] == ex["expect"]["rule"].split()[0]
        bad += not ok
        print(f"{'ok ' if ok else 'BAD'} {f.name:34} {answer:7} {rule}")
    print(f"{bad} wrong")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
