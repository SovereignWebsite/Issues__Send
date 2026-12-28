"""A key page, version 1.1: write one, read one, and say what it shows. Issues__Send #660, part 1, on paper.

This is the format of README.md written as code, so that the made-up pages in test_keypage.py can prove that each rule
refuses what it should. It is not code for the site (security, point 10). It needs Python 3 and `cryptography`.

Every page is hostile. The first check that fails refuses all of it, with one sentence, and the reader keeps nothing of it.
"""
import hashlib
import random
import struct
import unicodedata
from dataclasses import dataclass, field

from cryptography.exceptions import InvalidSignature
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.asymmetric import ec
from cryptography.hazmat.primitives.asymmetric.utils import decode_dss_signature, encode_dss_signature

PREFIX = b"send.sgit.ai key page v1\n"
CARD = b"send.sgit.ai compare v2\n"         # the card id of key card v2 (send-410/work/key-card/format-2.md)
P256_SPKI = bytes.fromhex("3059301306072a8648ce3d020106082a8648ce3d030107034200")   # the fixed prefix of a P-256 SPKI, as in format 2
VERSION = 1
MINUTE, HOUR, DAY = 60, 3600, 86400
AHEAD = 5 * MINUTE                      # a date at most five minutes ahead of the reader's clock (security, point 2; cl-8 R6)
MAX_FRESH = 30 * DAY                    # a page says it is fresh for at most 30 days
LOOK_EVERY = 6 * HOUR                   # the reader looks on its own schedule, about four times a day (security, point 3)
MAX_SIZE = 3500
MAX_ENTRIES = 16
MAX_SIGNATURES = 4
MAX_JUMP = 1000                         # a page number may jump at most this far past the last one seen (B)
N_P256 = 0xFFFFFFFF00000000FFFFFFFFFFFFFFFFBCE6FAADA7179E84F3B9CAC2FC632551

USE_EVERYDAY = 1                        # pictures, files, letters
USE_MONEY = 2                           # new bank details, a payment, anything that moves money
USES = USE_EVERYDAY | USE_MONEY

REASONS = {0: "in use", 1: "replaced", 2: "lost", 3: "maybe copied", 4: "no longer used"}

FORBIDDEN = {"\u200e", "\u200f", "\u202a", "\u202b", "\u202c", "\u202d", "\u202e",
             "\u2066", "\u2067", "\u2068", "\u2069", "\u061c"}


class Refused(Exception):
    """The page is refused. str(e) is the sentence that the page shows."""


def card_id(encrypt_spki, point):
    """The id of key card v2: the first 16 bytes of SHA-256 over its label and both public keys."""
    return hashlib.sha256(CARD + encrypt_spki + P256_SPKI + point).digest()[:16]


@dataclass
class Entry:
    card_id: bytes
    encrypt_fp: bytes       # SHA-256 of the SPKI of the key that encrypts, 32 bytes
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
    previous: bytes         # SHA-256 of the signed part of the page before this one, or zeros for page 1 (F)
    place: str
    for_whom: bytes
    entries: list
    signatures: list        # (card id of the signer, 64-byte signature)
    body_hash: bytes = b""  # SHA-256 of the label and the signed part: what `previous` names
    digest: bytes = b""     # SHA-256 of body_hash and who signed: what "the same page" means (F)

    @property
    def for_everybody(self):
        return bool(self.flags & 1)


@dataclass
class Contact:
    """What a reader keeps for one contact. Nothing in it comes from a page that was refused."""
    place: str = None
    page_id: bytes = None
    place_state: str = None             # "compared", or "changed" until the person compares again
    last_sequence: int = 0
    last_hash: bytes = None
    last_body: bytes = None
    seen: dict = field(default_factory=dict)        # card id -> (point, encrypt fp, ended, reason, uses, since, until)
    trusted: dict = field(default_factory=dict)     # card id -> (encrypt SPKI, point, "compared" or "together")
    vouched: set = field(default_factory=set)       # card ids that first came on a page signed by a key this reader had compared
    page: Page = None                   # the last page taken, kept until it is out of date
    last_look: int = 0
    latest: int = 0                     # the latest time this reader has seen a page made: its clock never goes behind it


# ---- writing (for the made-up examples, and for the owner) -------------------------------------------------------------

def _text(value, limit):
    raw = value.encode("utf-8")
    if len(raw) > limit:
        raise ValueError("too long")
    return bytes([len(raw)]) + raw


def write_body(page_id, sequence, made, fresh_until, previous, place, for_whom, entries, flags=0):
    out = struct.pack(">BB16sIII32s", VERSION, flags, page_id, sequence, made, fresh_until, previous)
    out += _text(place, 100) + for_whom + bytes([len(entries)])
    for e in entries:
        out += e.card_id + e.encrypt_fp + e.point + struct.pack(">BIIIB", e.uses, e.since, e.until, e.ended, e.reason)
        out += _text(e.label, 32)
    return out


def sign(body, signers):
    """signers: list of (card id, private key). Returns the whole page."""
    out = body + bytes([len(signers)])
    for cid, key in sorted(signers, key=lambda x: x[0]):          # one order: by card id (F)
        r, s = decode_dss_signature(key.sign(PREFIX + body, ec.ECDSA(hashes.SHA256())))
        s = min(s, N_P256 - s)                                     # one form: the low s (F)
        out += cid + r.to_bytes(32, "big") + s.to_bytes(32, "big")
    return out


# ---- reading the bytes ---------------------------------------------------------------------------------------------------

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
        try:
            return self.take(n).decode("utf-8")
        except UnicodeDecodeError:
            raise Refused(f"The {what} on this key page is not readable text.")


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
        raise Refused("This key page was made by a newer page of Send." if version > VERSION else "This is not a key page.")
    flags = r.byte()
    if flags & ~1:
        raise Refused("This key page has a setting that this version does not know.")
    page_id, sequence, made, fresh_until, previous = r.take(16), r.u32(), r.u32(), r.u32(), r.take(32)
    if sequence == 0:
        raise Refused("This key page has no number.")
    if (sequence == 1) != (previous == bytes(32)):
        raise Refused("This key page does not say clearly which page came before it.")
    if made > now + AHEAD:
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
    entries, ids, points = [], set(), set()
    for _ in range(count):
        cid, efp, point = r.take(16), r.take(32), r.take(65)
        uses, since, until, ended, reason = r.byte(), r.u32(), r.u32(), r.u32(), r.byte()
        label = r.text(32, True, "label")
        if cid in ids or point in points:
            raise Refused("This key page lists one key twice.")
        ids.add(cid)
        points.add(point)
        if uses == 0 or uses & ~USES:
            raise Refused("A key on this key page has a use that this version does not know.")
        if until and until <= since:
            raise Refused("A key on this key page ends before it starts.")
        if since > made + AHEAD:
            raise Refused("A key on this key page starts after the page was made.")
        if (ended == 0) != (reason == 0) or reason not in REASONS:
            raise Refused("A key on this key page has an end that does not add up.")
        if ended and (ended < since or ended > made + AHEAD):
            raise Refused("A key on this key page has an end that does not add up.")
        _clean_label(label)
        _public_key(point)
        entries.append(Entry(cid, efp, point, uses, since, until, ended, reason, label))
    body = data[:r.at]
    n = r.byte()
    if not 1 <= n <= MAX_SIGNATURES:
        raise Refused("This key page is not signed.")
    signatures = [(r.take(16), r.take(64)) for _ in range(n)]
    if r.at != len(data):
        raise Refused("This key page has more after its end.")
    by_id = {e.card_id: e for e in entries}
    ids_signed = [x for x, _ in signatures]
    if len(set(ids_signed)) != len(ids_signed):
        raise Refused("This key page is signed twice by one key.")
    if ids_signed != sorted(ids_signed):
        raise Refused("The signatures on this key page are not in their one order.")
    for signer, sig in signatures:
        if signer not in by_id:
            raise Refused("This key page is signed by a key that it does not list.")
        if by_id[signer].ended:
            raise Refused("This key page is signed by a key that has ended.")              # H
        if int.from_bytes(sig[32:], "big") > N_P256 // 2:
            raise Refused("A signature on this key page is not in its one form.")           # F
        der = encode_dss_signature(int.from_bytes(sig[:32], "big"), int.from_bytes(sig[32:], "big"))
        try:
            _public_key(by_id[signer].point).verify(der, PREFIX + body, ec.ECDSA(hashes.SHA256()))
        except InvalidSignature:
            raise Refused("This key page was changed after it was signed.")
    body_hash = hashlib.sha256(PREFIX + body).digest()
    return Page(flags, page_id, sequence, made, fresh_until, previous, place, for_whom, entries, signatures,
                body_hash, hashlib.sha256(body_hash + b"".join(ids_signed)).digest())


# ---- how it begins, and when it changes (security, point 5) -----------------------------------------------------------

def begin(contact, place, page_id, from_compared_card):
    """The place and the page id come with a card. Only a card that was compared may give them.

    A second place, or another page id, is a change: loud, and money stops until the two compare again."""
    if not from_compared_card:
        raise Refused("A key page is only followed from a card that you compared with its owner.")
    if contact.place is None:
        contact.place, contact.page_id, contact.place_state = place, page_id, "compared"
        return "Send now looks at this person's key page."
    if (place, page_id) == (contact.place, contact.page_id):
        return "Nothing changed."
    contact.place, contact.page_id, contact.place_state = place, page_id, "changed"
    contact.last_sequence, contact.last_hash, contact.last_body, contact.page = 0, None, None, None     # a new page starts at 1; what was seen stays
    return "This person's key page moved. Compare with them again before any money moves."


def compared_again(contact):
    if contact.place_state == "changed":
        contact.place_state = "compared"


# ---- reading a page, on the reader's own schedule (security, point 3) -------------------------------------------------

def next_look(contact, now, rnd=random.random):
    """When to look again: about every six hours, at a time of the reader's own, and never at the moment something is opened."""
    due = contact.last_look + int(LOOK_EVERY * (0.5 + rnd()))
    if contact.page is not None:
        due = min(due, contact.page.fresh_until)
    return max(due, now)


def read(data, fetched_from, my_card_id, contact, now):
    """Every check of a page that the reader fetched. Keeps it only when it is taken. Returns the Page."""
    contact.last_look = now
    if contact.place is None:
        raise Refused("You have no key page for this person yet. It comes with a card that you compared.")
    page = parse(data, now)
    if page.place != fetched_from:
        raise Refused("This key page was copied from another place.")
    if fetched_from != contact.place:
        raise Refused("This is not the place of this contact's key page.")
    if page.page_id != contact.page_id:
        raise Refused("This is another key page than the one of this contact.")
    if not page.for_everybody and page.for_whom != my_card_id:
        raise Refused("This key page was made for somebody else.")
    if page.sequence < contact.last_sequence:
        raise Refused("This key page is older than one you have already seen. Somebody may have put an old one back.")
    if page.sequence == contact.last_sequence and page.digest != contact.last_hash:
        raise Refused("There are two different key pages with the same number. Check with this person another way.")
    if contact.last_sequence and page.sequence > contact.last_sequence + MAX_JUMP:
        raise Refused("This key page jumps too far ahead of the one you saw. Check with this person another way.")    # B
    if page.sequence == contact.last_sequence + 1 and contact.last_body and page.previous != contact.last_body:
        raise Refused("This key page does not follow the one you saw before it. Check with this person another way.")
    by_id = {e.card_id: e for e in page.entries}
    # A and H: at least one signer is a key that this reader knew already, in use, from an earlier page, or, before any
    # page, the key of a card that the reader compared. A new key's own signature never counts on the page that adds it.
    def known(cid):
        if contact.seen:
            return cid in contact.seen and contact.seen[cid][2] == 0
        return contact.trusted.get(cid, (None, None, None))[2] == "compared"
    if not any(known(s) for s, _ in page.signatures):
        raise Refused("This key page is not signed by a key that you know for this person. Check with them another way.")
    for cid, (point, efp, ended, reason, uses, since, until) in contact.seen.items():
        e = by_id.get(cid)
        if e is None:
            raise Refused("A key that was on this person's page before is missing now. A key page never drops one.")
        if (e.point, e.encrypt_fp) != (point, efp):
            raise Refused("A key on this key page changed since you last saw it.")
        if ended and (e.ended != ended or e.reason != reason):
            raise Refused("A key that had ended is shown as in use again, or its end changed.")
        if e.uses & ~uses:
            raise Refused("A key on this key page was given a use that it did not have. Uses only ever become fewer.")   # C
        if e.since < since or (until and (e.until == 0 or e.until > until)):
            raise Refused("A key on this key page was given a longer life than before. Its dates only ever become shorter.")   # D
    for cid, (spki, point, _) in contact.trusted.items():
        e = by_id.get(cid)
        if e and (e.point != point or e.encrypt_fp != hashlib.sha256(spki).digest() or card_id(spki, e.point) != cid):
            raise Refused("A key on this key page is not the key on this person's card.")
    for e in page.entries:
        if e.card_id not in contact.seen and any(s in contact.trusted and s != e.card_id for s, _ in page.signatures):
            contact.vouched.add(e.card_id)
    contact.last_sequence, contact.last_hash, contact.last_body, contact.page = page.sequence, page.digest, page.body_hash, page
    contact.latest = max(contact.latest, page.made)
    for e in page.entries:
        contact.seen[e.card_id] = (e.point, e.encrypt_fp, e.ended, e.reason, e.uses, e.since, e.until)
    return page


def check_own(data, wrote_sequence, wrote_hash):
    """Ana's own reader looks at her own page on the same schedule (security, point 6).

    Returns None when it is what one of her devices wrote last, or the sentence that she sees."""
    if data is None:
        return "Your key page is gone. Your contacts cannot check your keys, and money to you stops. Make it again."
    digest = hashlib.sha256(data).digest()
    if digest == wrote_hash:
        return None
    try:
        page = parse(data, 2 ** 32 - 1)
    except Refused:
        return "Your key page was changed, and it no longer reads. Make it again, and check your Google account."
    if page.sequence <= wrote_sequence:
        return "An older or another version of your key page was put in its place. Make it again, and check your Google account."
    return "Your key page was changed, and not by this device. If that was not you, end the keys on it and check your Google account."


# ---- what the page that opens something does ---------------------------------------------------------------------------

def decide(cid, use, received_at, now, contact):
    """For one thing, signed by the key `cid`, that this reader received at `received_at` (its own clock, never a date
    written inside the thing: security, point 2). Uses the page kept from the last look, and fetches nothing.

    Returns (what to do, the sentence). What to do: "go", "say" (go on, and say the sentence), or "stop". No score."""
    money = bool(use & USE_MONEY)                                      # E: anything with the sign for money
    clock_wrong = now + AHEAD < max(contact.latest, contact.last_look) or received_at > now + AHEAD     # G
    page = contact.page
    if page is None:
        if money:
            return "stop", "We could not look at this person's key page. Before any money moves, check with them another way."
        return "say", "We could not look at this person's key page."
    fresh = now <= page.fresh_until
    e = next((x for x in page.entries if x.card_id == cid), None)
    if e is None:
        if money:
            return "stop", "This key is not on this person's key page. Check with them another way."
        return "say", "This key is not on this person's key page. It may not be them."
    if received_at < e.since:                   # the dates first, for an ended key too (680, fail-16 and fail-17)
        return "stop", "This came before this key began."
    if e.until and received_at > e.until:
        return "stop", "This came after the end date that its owner gave this key."
    if e.ended:
        if received_at >= e.ended or clock_wrong or money:
            return "stop", f"This person ended this key ({REASONS[e.reason]}). Ask them for their new one."
        return "say", f"This came before the key ended ({REASONS[e.reason]}). The key has ended since."
    if clock_wrong:
        return ("stop" if money else "say"), "This device's clock looks wrong, so Send cannot tell whether this key had ended."
    known = contact.trusted.get(cid)
    if money:
        if contact.place_state != "compared":
            return "stop", "This person's key page moved. Compare with them again before any money moves."
        if not fresh:
            return "stop", "This person's key page is out of date. Before any money moves, check with them another way."
        if not e.uses & USE_MONEY:
            return "stop", "This person does not use this key for money. Check with them another way."
        if not known or known[2] != "compared":
            return "stop", "You have not compared this key with this person yet. Do that before any money moves."
        return "go", "The same key as last time, on this person's key page today, and for money too."
    if not fresh:
        return "say", "This person's key page is out of date. It said this key was in use."
    if not known:
        return "say", ("A key on this person's key page, added by a key that you checked with them. You have not compared it yet."
                       if cid in contact.vouched else "A key on this person's key page. You have not compared it yet.")
    return "go", "The same key as last time, and on this person's key page today."
