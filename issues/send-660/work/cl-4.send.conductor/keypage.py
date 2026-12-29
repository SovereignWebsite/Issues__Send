"""A key page, version 1.1.4: write one, read one, and say what it shows. Issues__Send #660, part 1, on paper.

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
MAX_SIZE = 8000                         # room for 16 keys in use and 200 ends (1.1.1)
MAX_ENTRIES = 32                        # full entries on the page; ended ones may leave (1.1.1)
MAX_IN_USE = 16                         # the limit of 16 counts keys in use (1.1.1)
MAX_ENDS = 200                          # the list of ends: card id, time and reason, 21 bytes each, never dropped
MAX_FIRST = 1_000_000                   # the first page a reader takes has a number of at most this (1.1.1)
MAX_ADDED = 4                           # at most this many keys new to the reader on one page (1.1.3)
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
    ends: dict              # card id -> (time, reason): the list of ends, signed with the page (1.1.1)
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
    last_try: int = 0                   # the reader's own clock at every look, taken or refused: max(last_try, now) (1.1.2)
    last_page: int = 0                  # when the last page that was taken was fetched, by this reader's clock (1.1.2)
    latest: int = 0                     # the latest time this reader has seen a page made: its clock never goes behind it
    clock_put_right: int = 0            # when the owner of this device said its clock is right now; money waits until a later page

    @property
    def last_look(self):
        """The name of 1.1 and 1.1.1, kept so that older tests and attacks still mean what they meant: the last try."""
        return self.last_try

    @last_look.setter
    def last_look(self, value):
        self.last_try = value


# ---- writing (for the made-up examples, and for the owner) -------------------------------------------------------------

def _text(value, limit):
    raw = value.encode("utf-8")
    if len(raw) > limit:
        raise ValueError("too long")
    return bytes([len(raw)]) + raw


def write_body(page_id, sequence, made, fresh_until, previous, place, for_whom, entries, flags=0, ends=(), check=True):
    """ends: lines (card id, time, reason) of keys that have left the page. Every ended entry gets its line too.
    check=False only lets the tests write a page that a reader must refuse."""
    out = struct.pack(">BB16sIII32s", VERSION, flags, page_id, sequence, made, fresh_until, previous)
    out += _text(place, 100) + for_whom + bytes([len(entries)])
    for e in entries:
        if check and (e.uses == 0 or e.uses & ~USES):
            raise ValueError("a use that this version does not know")      # when writing as when reading (1.1.1)
        out += e.card_id + e.encrypt_fp + e.point + struct.pack(">BIIIB", e.uses, e.since, e.until, e.ended, e.reason)
        out += _text(e.label, 32)
    lines = {cid: (t, why) for cid, t, why in ends}
    lines.update({e.card_id: (e.ended, e.reason) for e in entries if e.ended})
    out += bytes([len(lines)])
    for cid in sorted(lines):
        out += cid + struct.pack(">IB", *lines[cid])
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


def in_use(e, made, now=None):
    """One rule for signing and for vouching (1.1.1): not ended, begun by the time the page was made, and not past its
    "until" then, nor by the reader's own clock."""
    if e.ended or e.since > made:
        return False
    if until_passed(e.until, made) or (now is not None and until_passed(e.until, now)):
        return False
    return True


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
    if sum(1 for e in entries if not e.ended) > MAX_IN_USE:
        raise Refused("This key page lists too many keys in use.")
    n_ends = r.byte()
    if n_ends > MAX_ENDS:
        raise Refused("This key page lists too many ends.")
    ends, order = {}, []
    for _ in range(n_ends):
        cid, t, why = r.take(16), r.u32(), r.byte()
        if cid in ends:
            raise Refused("This key page lists one end twice.")
        if why not in REASONS or why == 0 or t == 0 or t > made + AHEAD:
            raise Refused("An end on this key page does not add up.")
        ends[cid] = (t, why)
        order.append(cid)
    if order != sorted(order):
        raise Refused("The ends on this key page are not in their one order.")
    if n_ends + sum(1 for e in entries if not e.ended) > MAX_ENDS:
        # 1.1.3: of the 200 lines, room is kept for the end of every key in use, so that the end of a key always fits
        raise Refused("This key page lists too many ends to leave room for the end of every key in use.")
    for e in entries:
        if e.ended and ends.get(e.card_id) != (e.ended, e.reason):
            raise Refused("A key that ended is missing from the list of ends, or its end there is not the same.")
        if not e.ended and e.card_id in ends:
            raise Refused("A key in use is also in the list of ends.")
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
        if not in_use(by_id[signer], made):
            raise Refused("This key page is signed by a key that is not in use.")          # H, and its dates (1.1.1)
        if int.from_bytes(sig[32:], "big") > N_P256 // 2:
            raise Refused("A signature on this key page is not in its one form.")           # F
        der = encode_dss_signature(int.from_bytes(sig[:32], "big"), int.from_bytes(sig[32:], "big"))
        try:
            _public_key(by_id[signer].point).verify(der, PREFIX + body, ec.ECDSA(hashes.SHA256()))
        except InvalidSignature:
            raise Refused("This key page was changed after it was signed.")
    body_hash = hashlib.sha256(PREFIX + body).digest()
    return Page(flags, page_id, sequence, made, fresh_until, previous, place, for_whom, entries, ends, signatures,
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
    due = contact.last_try + int(LOOK_EVERY * (0.5 + rnd()))
    if contact.page is not None:
        due = min(due, contact.page.fresh_until)
    return max(due, contact.last_try + LOOK_EVERY // 2, now)      # 1.1.3: never sooner than half the usual time


# The order of the checks in read(), written once (1.1.2, security). A change must keep this order, and the list in README.md.
READ_ORDER = (
    "0. no compared card for this person: nothing to read",
    "1. the format (parse): size, version, flags, lengths, dates, uses, ends with room for every key in use, labels, keys listed once",
    "2. the signatures (parse): signers on the page and in use, once each, in one order, low s, each one good",
    "3. the place: where it was fetched from, and the place of the compared card",
    "4. the page id",
    "5. for whom: me, or everybody",
    "6. the number: not lower, not the same with another page, at most 1,000,000 on a first page, a jump of at most 1,000",
    "7. the chain: previous names the page seen before, when the number is one higher",
    "8. a key that the reader knows, in use, signed it (A, H)",
    "9. at most 4 keys new to this reader (1.1.3)",
    "10. nothing taken back: keys, ends, uses and dates, or an end in the list of ends",
    "11. the cards: a key with a card matches it",
)


def read(data, fetched_from, my_card_id, contact, now):
    """Every check of a page that the reader fetched. Keeps it only when it is taken. Returns the Page."""
    contact.last_try = max(contact.last_try, now)         # every look counts, taken or refused; it never comes from a page (1.1.2)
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
    if not contact.last_sequence and page.sequence > MAX_FIRST:
        raise Refused("This key page has a number far too high for a first page. Check with this person another way.")   # 1.1.1
    if contact.last_sequence and page.sequence > contact.last_sequence + MAX_JUMP:
        raise Refused("This key page jumps too far ahead of the one you saw. Check with this person another way.")    # B
    if page.sequence == contact.last_sequence + 1 and contact.last_body and page.previous != contact.last_body:
        raise Refused("This key page does not follow the one you saw before it. Check with this person another way.")
    by_id = {e.card_id: e for e in page.entries}
    # A and H: at least one signer is a key that this reader knew already, in use, from an earlier page, or, before any
    # page, the key of a card that the reader compared. A new key's own signature never counts on the page that adds it.
    # One function, in_use(), for signing and for vouching: in use on this page, by its dates, and by the reader's clock.
    def known(cid):
        if not in_use(by_id[cid], page.made, now):
            return False
        if contact.seen:
            return cid in contact.seen and contact.seen[cid][2] == 0
        return contact.trusted.get(cid, (None, None, None))[2] == "compared"
    counted = [s for s, _ in page.signatures if known(s)]
    if not counted:
        raise Refused("This key page is not signed by a key that you know for this person. Check with them another way.")
    added = [e for e in page.entries if e.card_id not in contact.seen]
    if contact.seen and len(added) > MAX_ADDED:
        raise Refused(f"This key page adds more than {MAX_ADDED} keys since you last looked. Compare a card with this person "
                      "again, by a call or in person: then Send follows their page from there.")   # 1.1.3; words 1.1.4
    taken_ends = {}
    for cid, (point, efp, ended, reason, uses, since, until) in contact.seen.items():
        e = by_id.get(cid)
        if e is None:
            # 1.1.1: an entry may leave once its key has ended, but its line in the list of ends stays. A reader who
            # missed the page where it ended takes the end from the list, as if it had seen it.
            line = page.ends.get(cid)
            if line is None:
                raise Refused("A key that was on this person's page before is missing now, and not in the list of ends.")
            if ended and line != (ended, reason):
                raise Refused("A key that had ended is shown as in use again, or its end changed.")
            if line[0] < since:
                raise Refused("An end on this key page does not add up.")
            taken_ends[cid] = line
            continue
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
        if e.card_id not in contact.seen and any(contact.trusted.get(s, (0, 0, ""))[2] == "compared" and s != e.card_id
                                                 for s in counted):     # 4 of 1.1.2: only a compared card vouches
            contact.vouched.add(e.card_id)
    contact.last_sequence, contact.last_hash, contact.last_body, contact.page = page.sequence, page.digest, page.body_hash, page
    contact.latest = max(contact.latest, page.made)
    contact.last_page = now                                  # 1.1.2: for "the last time we looked", not for the clock
    if contact.clock_put_right and page.made > contact.clock_put_right:
        contact.clock_put_right = 0                          # a page made after the clock was put right lifts the stop
    for e in page.entries:
        contact.seen[e.card_id] = (e.point, e.encrypt_fp, e.ended, e.reason, e.uses, e.since, e.until)
    for cid, (t, why) in taken_ends.items():                 # the reader is now the memory of these ends
        point, efp, _, _, uses, since, until = contact.seen[cid]
        contact.seen[cid] = (point, efp, t, why, uses, since, until)
    return page


def put_clock_right(contact, now):
    """The button "This device's clock is right now" (1.1.1). It only helps if the clock is right now. The last try
    becomes now, and money to this contact waits for a page made after now: an old page put back cannot be one."""
    contact.last_try = now                                   # the one way down for last_try (1.1.2)
    contact.clock_put_right = now
    return ("This helps only if this device's clock is right now. Money to this person waits for their next key page; "
            "everyday things go on.")


@dataclass
class Owner:
    """What Ana's own device keeps to write her next page (1.1.2, security on the choice of 1.1.1; 1.1.3).

    It cannot know which keys another reader saw. So it keeps the id of every key that ever stood on her page in full,
    on a page that it took, and never drops their lines. A line may be dropped only for a key that never stood on the
    page in full: the made-up ends of a copied key are just that.

    1.1.3: it takes a page only when a key signed it that her own devices hold as theirs, from her own record
    (`own_keys`) and never from the page. And it never replaces the line of an end that it has.

    1.1.4 (security): the page itself says which signing key belongs to a card id. So a card id alone proves nothing: Mal
    can write Ana's card id beside his own signing key. Her record holds each card id with its signing point and the
    fingerprint of its key that encrypts, and the signer's entry must have exactly these. parse() has checked the
    signature with the point of that entry, so it was checked with her point."""
    own_keys: dict = field(default_factory=dict)     # card id -> (signing point, encrypt fp): her record, not the page's
    ever_in_full: set = field(default_factory=set)
    lines: dict = field(default_factory=dict)       # card id -> (time, reason)

    def saw(self, page):
        """Returns True when the page was taken. A page signed by no key of hers is not: check_own() says so to her."""
        if not own_signers(page, self.own_keys):
            return False
        self.ever_in_full.update(e.card_id for e in page.entries)
        for cid, line in page.ends.items():
            self.lines.setdefault(cid, line)            # never replaced
        return True

    def ends_for(self, entries):
        """The lines for her next page: every line of a key that ever stood in full. The writer adds those of ended entries."""
        self.ever_in_full.update(e.card_id for e in entries)
        on_page = {e.card_id for e in entries}
        return [(cid, t, why) for cid, (t, why) in sorted(self.lines.items())
                if cid in self.ever_in_full and cid not in on_page]


def own_signers(page, own_keys):
    """The signers of a page that are Ana's own keys: card id, signing point and encrypt fp all as in her record (1.1.4)."""
    by_id = {e.card_id: e for e in page.entries}
    return [s for s, _ in page.signatures
            if s in own_keys and s in by_id and (by_id[s].point, by_id[s].encrypt_fp) == own_keys[s]]


def check_own(data, wrote_sequence, wrote_hash, own_keys=None):
    """Ana's own reader looks at her own page on the same schedule (security, point 6).

    Returns None when it is what one of her devices wrote last, or the sentence that she sees. With own_keys (her own
    record, 1.1.3), a change signed by one of her keys leads straight to ending that key: it may be a copied one."""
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
    if own_keys is not None:
        labels = {e.card_id: e.label for e in page.entries}
        mine = own_signers(page, own_keys)          # 1.1.4: named only on a full match, so a real key is never blamed
        if not mine:
            return ("Your key page was changed by a key that is not yours. Your contacts do not take that page. "
                    "Put your page back, and check your Google account.")
        names = ", ".join(f'"{labels.get(s) or "a key of yours"}"' for s in mine)
        return (f"Your key page was changed with your key {names}, and not by this device. If that was not you, "
                "that key may be copied: end it now. Then check your Google account.")
    return "Your key page was changed, and not by this device. If that was not you, end the keys on it and check your Google account."


# ---- what the page that opens something does ---------------------------------------------------------------------------

# The order of the checks in decide(), written once (1.1.2). A change must keep this order, and the list in README.md.
DECIDE_ORDER = (
    "1. a use that this version does not know: stop",
    "2. no page looked at yet: say, or stop for money",
    "3. find the key: on the page, remembered as ended, named in the list of ends, or not there at all",
    "4. the uses of the key, before everything else about it: money only, or not for money",
    "5. its dates: received before since, or at or after until",
    "6. its end: received at or after it, or the clock looks wrong, or money",
    "7. the clock looks wrong",
    "8. money: clock put right, page moved, page out of date, key not compared",
    "9. everyday: page out of date, key not compared (added by a compared key, or not), or the same key",
)


def until_passed(until, t):
    """One meaning for "until", everywhere: a key is valid while t < until (1.1.2)."""
    return bool(until) and t >= until


def decide(cid, use, received_at, now, contact):
    """For one thing, signed by the key `cid`, that this reader received at `received_at` (its own clock, never a date
    written inside the thing: security, point 2). Uses the page kept from the last look, and fetches nothing.

    Returns (what to do, the sentence). What to do: "go", "say" (go on, and say the sentence), or "stop". No score.
    The checks run in the order of DECIDE_ORDER, and the first that answers ends it."""
    # 1
    if use == 0 or use & ~USES:
        return "stop", "This asks for a use that this version of Send does not know."
    money = bool(use & USE_MONEY)                                      # E: anything with the sign for money
    clock_wrong = now + AHEAD < max(contact.latest, contact.last_try) or received_at > now + AHEAD     # G, with last_try
    # 2
    page = contact.page
    if page is None:
        if money:
            return "stop", "We could not look at this person's key page. Before any money moves, check with them another way."
        return "say", "We could not look at this person's key page."
    # 3
    e = next((x for x in page.entries if x.card_id == cid), None)
    if e is None and cid in contact.seen and contact.seen[cid][2]:
        point, efp, ended, reason, uses, since, until = contact.seen[cid]         # gone from the page; the reader remembers its end
        e = Entry(cid, efp, point, uses, since, until, ended, reason, "")
    if e is None and cid in page.ends:
        return "stop", f"This person ended this key ({REASONS[page.ends[cid][1]]}). Ask them for their new one."
    if e is None:
        if money:
            return "stop", "This key is not on this person's key page. Check with them another way."
        return "say", "This key is not on this person's key page. It may not be them."
    # 4
    if money and not e.uses & USE_MONEY:
        return "stop", "This person does not use this key for money. Check with them another way."
    if not money and not e.uses & USE_EVERYDAY:
        return "stop", "This key is only for money."
    # 5
    if received_at < e.since:
        return "stop", "This came before this key began."
    if until_passed(e.until, received_at):
        return "stop", "This came after the end date that its owner gave this key."
    # 6
    if e.ended:
        if received_at >= e.ended or clock_wrong or money:
            return "stop", f"This person ended this key ({REASONS[e.reason]}). Ask them for their new one."
        return "say", f"This came before the key ended ({REASONS[e.reason]}). The key has ended since."
    # 7
    if clock_wrong:
        return ("stop" if money else "say"), "This device's clock looks wrong, so Send cannot tell whether this key had ended."
    fresh = now <= page.fresh_until
    known = contact.trusted.get(cid)
    # 8
    if money:
        if contact.clock_put_right:
            return "stop", "This device's clock was put right. Money waits for this person's next key page."
        if contact.place_state != "compared":
            return "stop", "This person's key page moved. Compare with them again before any money moves."
        if not fresh:
            return "stop", "This person's key page is out of date. Before any money moves, check with them another way."
        if not known or known[2] != "compared":
            return "stop", "You have not compared this key with this person yet. Do that before any money moves."
        return "go", "The same key as last time, on this person's key page today, and for money too."
    # 9
    if not fresh:
        return "say", "This person's key page is out of date. It said this key was in use."
    if not known:
        return "say", ("A key on this person's key page, added by a key that you checked with them. You have not compared it yet."
                       if cid in contact.vouched else "A key on this person's key page. You have not compared it yet.")
    return "go", "The same key as last time, and on this person's key page today."
