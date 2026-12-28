"""A key page, version 1: read one, and say what it shows. Issues__Send #660, part 1, on paper.

This is the format of README.md written as code, so that the made-up pages in test_keypage.py can prove
that each rule refuses what it should. It is not code for the site. It needs Python 3 and `cryptography`.

Every page is hostile. The first check that fails refuses all of it, with one sentence.
"""
import hashlib
import struct
import unicodedata
from dataclasses import dataclass, field

from cryptography.exceptions import InvalidSignature
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.asymmetric import ec
from cryptography.hazmat.primitives.asymmetric.utils import decode_dss_signature, encode_dss_signature

PREFIX = b"send.sgit.ai key page v1\n"
VERSION = 1
DAY = 86400
MAX_FRESH = 30 * DAY        # a page says it is fresh for at most 30 days
MAX_AHEAD = 2 * DAY         # a date at most two days ahead of this device's clock, as for a card
MAX_SIZE = 3000
MAX_ENTRIES = 16
MAX_SIGNATURES = 4

USE_EVERYDAY = 1            # pictures, files, letters
USE_MONEY = 2               # new bank details, a payment, anything that moves money
USES = USE_EVERYDAY | USE_MONEY

REASONS = {0: "in use", 1: "replaced", 2: "lost", 3: "maybe copied", 4: "no longer used"}
NO_VOUCH = {2, 3}           # a key that was lost or maybe copied vouches for nothing

FORBIDDEN = {"\u200e", "\u200f", "\u202a", "\u202b", "\u202c", "\u202d", "\u202e",
             "\u2066", "\u2067", "\u2068", "\u2069", "\u061c"}


class Refused(Exception):
    """The page is refused. str(e) is the sentence that the page shows."""


@dataclass
class Entry:
    card_id: bytes
    point: bytes            # the key that signs: an uncompressed P-256 point, 65 bytes
    uses: int
    since: int
    until: int              # 0: no end date
    ended: int              # 0: in use
    reason: int
    label: str


@dataclass
class Page:
    flags: int
    page_id: bytes
    sequence: int
    made: int
    fresh_until: int
    place: str
    for_whom: bytes
    entries: list
    signatures: list        # (card id of the signer, 64-byte signature)
    body: bytes             # every byte that the signatures cover, after PREFIX

    @property
    def for_everybody(self):
        return bool(self.flags & 1)


@dataclass
class Contact:
    """What a reader keeps for one contact. Nothing in it comes from a page that was refused."""
    page_id: bytes = None
    place: str = None
    last_sequence: int = 0
    last_hash: bytes = None
    seen: dict = field(default_factory=dict)        # card id -> (point, ended, reason)
    trusted: dict = field(default_factory=dict)     # card id -> (point, "compared" or "together")


# ---- writing (for the made-up examples only) -------------------------------------------------------

def _text(value, limit, what, allow_empty):
    raw = value.encode("utf-8")
    if not allow_empty and not raw:
        raise ValueError(what)
    if len(raw) > limit:
        raise ValueError(what)
    return bytes([len(raw)]) + raw


def write_body(page_id, sequence, made, fresh_until, place, for_whom, entries, flags=0):
    out = struct.pack(">BB16sIII", VERSION, flags, page_id, sequence, made, fresh_until)
    out += _text(place, 100, "place", False) + for_whom + bytes([len(entries)])
    for e in entries:
        out += e.card_id + e.point + struct.pack(">BIIIB", e.uses, e.since, e.until, e.ended, e.reason)
        out += _text(e.label, 32, "label", True)
    return out


def sign(body, signers):
    """signers: list of (card id, private key). Returns the whole page."""
    out = body + bytes([len(signers)])
    for card_id, key in signers:
        r, s = decode_dss_signature(key.sign(PREFIX + body, ec.ECDSA(hashes.SHA256())))
        out += card_id + r.to_bytes(32, "big") + s.to_bytes(32, "big")
    return out


# ---- reading ------------------------------------------------------------------------------------------

class _Reader:
    def __init__(self, data):
        self.data, self.at = data, 0

    def take(self, n):
        if self.at + n > len(self.data):
            raise Refused("This key page is cut short.")
        part = self.data[self.at:self.at + n]
        self.at += n
        return part

    def byte(self):
        return self.take(1)[0]

    def u32(self):
        return struct.unpack(">I", self.take(4))[0]

    def text(self, limit, allow_empty, what):
        n = self.byte()
        if n > limit or (n == 0 and not allow_empty):
            raise Refused(f"The {what} on this key page is too long or empty.")
        raw = self.take(n)
        try:
            value = raw.decode("utf-8")
        except UnicodeDecodeError:
            raise Refused(f"The {what} on this key page is not readable text.")
        return value


def _clean_label(label):
    if unicodedata.normalize("NFC", label) != label:
        raise Refused("A label on this key page is not written in the usual form.")
    for ch in label:
        if ch in FORBIDDEN or unicodedata.category(ch) in ("Cc", "Cf"):
            raise Refused("A label on this key page has hidden or control characters.")


def _public_key(point):
    try:
        return ec.EllipticCurvePublicKey.from_encoded_point(ec.SECP256R1(), point)
    except ValueError:
        raise Refused("A key on this key page is not a key that signs.")


def parse(data, now):
    """The checks of the format alone, in this order. Returns a Page."""
    if len(data) > MAX_SIZE:
        raise Refused("This key page is too large.")
    r = _Reader(data)
    version = r.byte()
    if version != VERSION:
        raise Refused("This key page was made by a newer page of Send." if version > VERSION
                      else "This is not a key page.")
    flags = r.byte()
    if flags & ~1:
        raise Refused("This key page has a setting that this version does not know.")
    page_id, sequence, made, fresh_until = r.take(16), r.u32(), r.u32(), r.u32()
    if sequence == 0:
        raise Refused("This key page has no number.")
    if made > now + MAX_AHEAD:
        raise Refused("This key page is dated in the future.")
    if not made < fresh_until <= made + MAX_FRESH:
        raise Refused("This key page says it stays fresh for longer than 30 days.")
    place = r.text(100, False, "place")
    if not all(33 <= ord(c) < 127 for c in place):
        raise Refused("The place on this key page is not a plain address.")
    for_whom = r.take(16)
    if (flags & 1) != (for_whom == bytes(16)):
        raise Refused("This key page does not say clearly whom it is for.")
    count = r.byte()
    if not 1 <= count <= MAX_ENTRIES:
        raise Refused("This key page lists no keys, or too many.")
    entries, ids = [], set()
    for _ in range(count):
        card_id, point = r.take(16), r.take(65)
        uses, since, until, ended, reason = r.byte(), r.u32(), r.u32(), r.u32(), r.byte()
        label = r.text(32, True, "label")
        if card_id in ids:
            raise Refused("This key page lists one key twice.")
        ids.add(card_id)
        if uses == 0 or uses & ~USES:
            raise Refused("A key on this key page has a use that this version does not know.")
        if until and until <= since:
            raise Refused("A key on this key page ends before it starts.")
        if since > made + MAX_AHEAD:
            raise Refused("A key on this key page starts after the page was made.")
        if (ended == 0) != (reason == 0) or reason not in REASONS:
            raise Refused("A key on this key page has an end that does not add up.")
        if ended and (ended < since or ended > made + MAX_AHEAD):
            raise Refused("A key on this key page has an end that does not add up.")
        _clean_label(label)
        _public_key(point)
        entries.append(Entry(card_id, point, uses, since, until, ended, reason, label))
    body = data[:r.at]
    n = r.byte()
    if not 1 <= n <= MAX_SIGNATURES:
        raise Refused("This key page is not signed.")
    signatures = []
    for _ in range(n):
        signatures.append((r.take(16), r.take(64)))
    if r.at != len(data):
        raise Refused("This key page has more after its end.")
    page = Page(flags, page_id, sequence, made, fresh_until, place, for_whom, entries, signatures, body)
    by_id = {e.card_id: e for e in entries}
    signers = set()
    for signer, sig in signatures:
        if signer in signers:
            raise Refused("This key page is signed twice by one key.")
        signers.add(signer)
        if signer not in by_id:
            raise Refused("This key page is signed by a key that it does not list.")
        der = encode_dss_signature(int.from_bytes(sig[:32], "big"), int.from_bytes(sig[32:], "big"))
        try:
            _public_key(by_id[signer].point).verify(der, PREFIX + body, ec.ECDSA(hashes.SHA256()))
        except InvalidSignature:
            raise Refused("This key page was changed after it was signed.")
    return page


def read(data, fetched_from, my_card_id, contact, now):
    """Every check, then what the page shows. Changes `contact` only when the page is taken.

    Returns a dict: fresh (bool), made, and for each card id on the page: a list of plain facts."""
    page = parse(data, now)
    if page.place != fetched_from:
        raise Refused("This key page was copied from another place.")
    if contact.place is not None and fetched_from != contact.place:
        raise Refused("This is not the place of this contact's key page.")
    if contact.page_id is not None and page.page_id != contact.page_id:
        raise Refused("This is another key page than the one of this contact.")
    if not page.for_everybody and page.for_whom != my_card_id:
        raise Refused("This key page was made for somebody else.")
    digest = hashlib.sha256(data).digest()
    if page.sequence < contact.last_sequence:
        raise Refused("This key page is older than one you have already seen. Somebody may have put an old one back.")
    if page.sequence == contact.last_sequence and contact.last_hash not in (None, digest):
        raise Refused("There are two different key pages with the same number. Check with this person another way.")
    by_id = {e.card_id: e for e in page.entries}
    for card_id, (point, ended, reason) in contact.seen.items():
        e = by_id.get(card_id)
        if e is None:
            raise Refused("A key that was on this person's page before is missing now. A key page never drops one.")
        if e.point != point:
            raise Refused("A key on this key page changed since you last saw it.")
        if ended and (e.ended != ended or e.reason != reason):
            raise Refused("A key that had ended is shown as in use again, or its end changed.")
    for card_id, (point, _) in contact.trusted.items():
        if card_id in by_id and by_id[card_id].point != point:
            raise Refused("A key on this key page is not the key on this person's card.")

    fresh = now <= page.fresh_until
    vouchers = set()
    for signer, _ in page.signatures:
        e = by_id[signer]
        if signer in contact.trusted and e.reason not in NO_VOUCH:
            vouchers.add(signer)
    facts = {}
    for e in page.entries:
        said = []
        if e.ended:
            said.append(f"ended:{REASONS[e.reason]}")
        elif e.until and now > e.until:
            said.append("past its end date")
        else:
            said.append("in use" if fresh else "in use when the page was made")
        if e.card_id in contact.trusted:
            said.append(contact.trusted[e.card_id][1])
        elif e.card_id in contact.seen:
            said.append("seen on this page before")
        else:
            said.append("new on this page")
            if vouchers - {e.card_id}:
                said.append("vouched for by a key that you know")
        if e.uses & USE_MONEY:
            said.append("for money too")
        facts[e.card_id] = said

    contact.page_id, contact.place = page.page_id, fetched_from
    contact.last_sequence, contact.last_hash = page.sequence, digest
    for e in page.entries:
        contact.seen[e.card_id] = (e.point, e.ended, e.reason)
    return {"fresh": fresh, "made": page.made, "facts": facts}


def decide(card_id, use, result, contact):
    """What the page that opens something does, for one use. There is no score.

    result: what read() returned today, or None when the page could not be looked at.
    Returns (what to do, the sentence). What to do: "go", "say" (go on, and say the sentence), or "stop"."""
    if result is None:
        if use == USE_MONEY:
            return "stop", "We could not look at this person's key page today. Before any money moves, check with them another way."
        return "say", "We could not look at this person's key page today."
    said = result["facts"].get(card_id)
    if said is None:
        if use == USE_MONEY:
            return "stop", "This key is not on this person's key page. Check with them another way."
        return "say", "This key is not on this person's key page."
    if said[0].startswith("ended:"):
        return "stop", f"This person ended this key ({said[0][6:]}). Ask them for their new one."
    if said[0] == "past its end date":
        return "stop", "This key is past the end date that its owner gave it."
    if use == USE_MONEY:
        if not result["fresh"]:
            return "stop", "This person's key page is out of date. Before any money moves, check with them another way."
        if "for money too" not in said:
            return "stop", "This person does not use this key for money. Check with them another way."
        if "compared" not in said:
            return "stop", "You have not compared this key with this person yet. Do that before any money moves."
        return "go", "The same key as last time, on this person's key page today, and for money too."
    if not result["fresh"]:
        return "say", "This person's key page is out of date. It said this key was in use."
    if "new on this page" in said:
        return "say", "A new key on this person's key page. You have not compared it yet."
    return "go", "The same key as last time, and on this person's key page today."
