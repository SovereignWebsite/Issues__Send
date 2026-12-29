"""Made-up key pages, version 1.1.1: the good ones are taken, and every bad one is refused or flagged, for the reason given.

Two sets: the pages of cl-4.send.conductor (679), and the 28 examples of cl-8.send.conductor (680, `../cl-8.send.conductor/
examples/`), each written again for these bytes and named after its file. Ana, Rui and Mal are made-up people. Every key is
made new at each run, and none is kept. The key that encrypts is made-up bytes: a reader only ever hashes it.

Run: python3 -m unittest test_keypage.py   (from this folder)
"""
import hashlib
import io
import os
import unittest

from cryptography.hazmat.primitives.asymmetric import ec
from cryptography.hazmat.primitives.serialization import Encoding, PublicFormat

import keypage as kp

NOW = 1798416000            # 28 December 2026, 00:00 UTC
DAY, HOUR, MIN = kp.DAY, kp.HOUR, kp.MINUTE
PLACE = "drive:1AnaKeyPageFileId"
RUI = os.urandom(16)        # Rui's card id: Rui reads Ana's page
EVERY, MONEY = kp.USE_EVERYDAY, kp.USE_MONEY


class Card:
    """A key card v2 of Ana's: a key that encrypts (made-up bytes) and a real key that signs."""

    def __init__(self):
        self.key = ec.generate_private_key(ec.SECP256R1())
        self.point = self.key.public_key().public_bytes(Encoding.X962, PublicFormat.UncompressedPoint)
        self.spki = b"\x30\x82\x02\x22" + os.urandom(546)
        self.id = kp.card_id(self.spki, self.point)
        self.fp = hashlib.sha256(self.spki).digest()

    def entry(self, uses=EVERY, since=NOW - 100 * DAY, until=0, ended=0, reason=0, label="laptop"):
        return kp.Entry(self.id, self.fp, self.point, uses, since, until, ended, reason, label)


class Ana:
    """Ana's side: one key page, in one place, that she changes over time."""

    def __init__(self):
        self.page_id = os.urandom(16)
        self.laptop, self.phone, self.day = Card(), Card(), Card()
        self.sequence, self.last = 0, bytes(32)

    def page(self, entries, signers, made=NOW, fresh=7 * DAY, for_whom=RUI, place=PLACE, flags=0, sequence=None, previous=None,
             ends=(), check=True):
        self.sequence = sequence or self.sequence + 1
        prev = previous if previous is not None else (bytes(32) if self.sequence == 1 else self.last)
        body = kp.write_body(self.page_id, self.sequence, made, made + fresh, prev, place, for_whom, entries, flags, ends, check)
        data = kp.sign(body, [(s.id, s.key) for s in signers])
        self.last = hashlib.sha256(kp.PREFIX + body).digest()
        return data


def rui_knows(ana, state="compared", cards=None):
    c = kp.Contact()
    kp.begin(c, PLACE, ana.page_id, from_compared_card=True)
    for card in cards or [ana.laptop]:
        c.trusted[card.id] = (card.spki, card.point, state)
    return c


def take(ana, c, data, now=NOW):
    return kp.read(data, PLACE, RUI, c, now)


class Good(unittest.TestCase):
    def test_one_key_in_use(self):
        ana = Ana(); c = rui_knows(ana)
        take(ana, c, ana.page([ana.laptop.entry()], [ana.laptop]))
        self.assertEqual(kp.decide(ana.laptop.id, EVERY, NOW, NOW, c)[0], "go")

    def test_for_everybody(self):
        ana = Ana(); c = rui_knows(ana)
        kp.read(ana.page([ana.laptop.entry()], [ana.laptop], for_whom=bytes(16), flags=1), PLACE, os.urandom(16), c, NOW)

    def test_the_same_page_twice(self):
        ana = Ana(); c = rui_knows(ana); data = ana.page([ana.laptop.entry()], [ana.laptop])
        take(ana, c, data); take(ana, c, data, NOW + DAY)

    def test_a_gap_in_the_numbers_is_taken(self):
        """Page 2 was never seen: page 3 cannot be tied to page 1 by `previous`, and is taken on its signatures."""
        ana = Ana(); c = rui_knows(ana)
        take(ana, c, ana.page([ana.laptop.entry()], [ana.laptop]))
        ana.page([ana.laptop.entry()], [ana.laptop])
        take(ana, c, ana.page([ana.laptop.entry()], [ana.laptop]))

    def test_ana_replaces_her_laptop_key_in_two_pages(self):
        """1.1: the laptop key adds the phone key while it is still in use; then the phone key ends the laptop key."""
        ana = Ana(); c = rui_knows(ana)
        take(ana, c, ana.page([ana.laptop.entry()], [ana.laptop]))
        take(ana, c, ana.page([ana.laptop.entry(), ana.phone.entry(since=NOW + HOUR)], [ana.laptop], made=NOW + HOUR), NOW + HOUR)
        take(ana, c, ana.page([ana.laptop.entry(ended=NOW + 2 * HOUR, reason=1), ana.phone.entry(since=NOW + HOUR)],
                              [ana.phone], made=NOW + 2 * HOUR), NOW + 2 * HOUR)
        t = NOW + 3 * HOUR
        self.assertEqual(kp.decide(ana.laptop.id, EVERY, t, t, c)[0], "stop")
        self.assertIn("added by a key that you checked", kp.decide(ana.phone.id, EVERY, t, t, c)[1])

    def test_ana_loses_her_laptop_and_rui_s_next_file_does_not_go_to_the_old_key(self):
        """The story of part 3. 1.1: Ana has two keys from the start, so the one she still has can end the lost one."""
        ana = Ana(); c = rui_knows(ana)
        take(ana, c, ana.page([ana.laptop.entry(), ana.phone.entry(label="phone")], [ana.laptop]))
        take(ana, c, ana.page([ana.laptop.entry(ended=NOW + HOUR, reason=2), ana.phone.entry(label="phone")],
                              [ana.phone], made=NOW + HOUR), NOW + HOUR)
        t = NOW + 2 * HOUR
        self.assertEqual(kp.decide(ana.laptop.id, EVERY, t, t, c)[0], "stop")
        self.assertEqual(kp.decide(ana.phone.id, EVERY, t, t, c)[0], "say")
        self.assertEqual(kp.decide(ana.phone.id, MONEY, t, t, c)[0], "stop")


class MustFail(unittest.TestCase):
    """Each made-up page here must be refused, with the sentence named, and Rui keeps nothing of it."""

    def setUp(self):
        self.ana = Ana(); self.c = rui_knows(self.ana)
        self.good = self.ana.page([self.ana.laptop.entry()], [self.ana.laptop])

    def refused(self, data, says, place=PLACE, me=RUI, now=NOW, contact=None):
        contact = contact or self.c
        before = (contact.last_sequence, dict(contact.seen), contact.page)
        with self.assertRaises(kp.Refused) as e:
            kp.read(data, place, me, contact, now)
        self.assertIn(says, str(e.exception))
        self.assertEqual(before, (contact.last_sequence, dict(contact.seen), contact.page), "a refused page changed what Rui keeps")

    def test_01_cut_short(self):
        self.refused(self.good[:-10], "cut short")

    def test_02_more_after_the_end(self):
        self.refused(self.good + b"\x00", "more after its end")

    def test_03_a_newer_version(self):
        self.refused(b"\x02" + self.good[1:], "newer page")

    def test_04_an_unknown_setting(self):
        self.refused(self.good[:1] + b"\x02" + self.good[2:], "does not know")

    def test_05_one_byte_changed_after_signing(self):
        bad = bytearray(self.good); bad[23] ^= 1        # inside 'made'
        self.refused(bytes(bad), "changed after it was signed")

    def test_06_signed_by_a_key_that_is_not_listed(self):
        self.refused(self.ana.page([self.ana.laptop.entry()], [Card()]), "does not list")

    def test_07_not_signed(self):
        body = kp.write_body(self.ana.page_id, 1, NOW, NOW + DAY, bytes(32), PLACE, RUI, [self.ana.laptop.entry()])
        self.refused(body + b"\x00", "not signed")

    def test_08_copied_to_another_place(self):
        self.refused(self.good, "copied from another place", place="drive:1MalsFile")

    def test_09_mal_makes_his_own_page_in_his_own_place(self):
        mal = self.ana.page([self.ana.laptop.entry()], [self.ana.laptop], place="drive:1MalsFile")
        self.refused(mal, "not the place of this contact", place="drive:1MalsFile")

    def test_10_another_page_id_in_the_same_place(self):
        other = Ana(); other.laptop = self.ana.laptop
        self.refused(other.page([self.ana.laptop.entry()], [self.ana.laptop]), "another key page")

    def test_11_made_for_somebody_else(self):
        self.refused(self.good, "somebody else", me=os.urandom(16))

    def test_12_for_everybody_but_names_a_reader(self):
        self.refused(self.ana.page([self.ana.laptop.entry()], [self.ana.laptop], flags=1), "whom it is for")

    def test_13_an_old_page_put_back(self):
        take(self.ana, self.c, self.good)
        take(self.ana, self.c, self.ana.page([self.ana.laptop.entry(), self.ana.phone.entry()], [self.ana.laptop]))
        take(self.ana, self.c, self.ana.page([self.ana.laptop.entry(ended=NOW, reason=2), self.ana.phone.entry()], [self.ana.phone]))
        self.refused(self.good, "older than one you have already seen")

    def test_14_two_pages_with_one_number(self):
        take(self.ana, self.c, self.good)
        self.refused(self.ana.page([self.ana.laptop.entry(label="other")], [self.ana.laptop], sequence=1), "same number")

    def test_15_an_ended_key_in_use_again(self):
        take(self.ana, self.c, self.good)
        take(self.ana, self.c, self.ana.page([self.ana.laptop.entry(), self.ana.phone.entry()], [self.ana.laptop]))
        take(self.ana, self.c, self.ana.page([self.ana.laptop.entry(ended=NOW, reason=3), self.ana.phone.entry()], [self.ana.phone]))
        self.refused(self.ana.page([self.ana.laptop.entry(), self.ana.phone.entry()], [self.ana.laptop, self.ana.phone]), "in use again")

    def test_16_a_key_dropped_from_the_page(self):
        take(self.ana, self.c, self.ana.page([self.ana.laptop.entry(), self.ana.phone.entry()], [self.ana.laptop]))
        self.refused(self.ana.page([self.ana.phone.entry()], [self.ana.phone]), "not in the list of ends")

    def test_17_a_known_card_id_with_another_key_that_signs(self):
        mal = Card(); mal.id = self.ana.laptop.id; mal.fp = self.ana.laptop.fp
        self.refused(self.ana.page([mal.entry()], [mal]), "not the key on this person's card")

    def test_18_a_known_card_id_with_another_key_that_encrypts(self):
        """The fingerprint is the hash of the key, for every key (security, point 2; cl-8 R1)."""
        bad = self.ana.laptop.entry(); bad.encrypt_fp = hashlib.sha256(b"Mal's key").digest()
        self.refused(self.ana.page([bad], [self.ana.laptop]), "not the key on this person's card")

    def test_19_one_key_twice(self):
        self.refused(self.ana.page([self.ana.laptop.entry(), self.ana.laptop.entry()], [self.ana.laptop]), "twice")

    def test_20_one_key_that_signs_under_two_card_ids(self):
        other = self.ana.laptop.entry(); other.card_id = os.urandom(16)
        self.refused(self.ana.page([self.ana.laptop.entry(), other], [self.ana.laptop]), "twice")

    def test_21_dated_six_minutes_ahead(self):
        self.refused(self.ana.page([self.ana.laptop.entry()], [self.ana.laptop], made=NOW + 6 * MIN), "future")

    def test_22_fresh_for_too_long(self):
        self.refused(self.ana.page([self.ana.laptop.entry()], [self.ana.laptop], fresh=31 * DAY), "30 days")

    def test_23_ends_before_it_starts(self):
        self.refused(self.ana.page([self.ana.laptop.entry(until=NOW - 200 * DAY)], [self.ana.laptop]), "ends before it starts")

    def test_24_an_end_with_no_reason(self):
        self.refused(self.ana.page([self.ana.laptop.entry(ended=NOW)], [self.ana.laptop]), "does not add up")

    def test_25_a_label_with_a_direction_character(self):
        self.refused(self.ana.page([self.ana.laptop.entry(label="pho\u202ene")], [self.ana.laptop]), "hidden")

    def test_26_an_unknown_use(self):
        self.refused(self.ana.page([self.ana.laptop.entry(uses=4)], [self.ana.laptop], check=False), "use that this version")

    def test_27_no_keys(self):
        self.refused(self.ana.page([], [self.ana.laptop]), "no keys")

    def test_28_signed_twice_by_one_key(self):
        self.refused(self.ana.page([self.ana.laptop.entry()], [self.ana.laptop, self.ana.laptop]), "signed twice")

    def test_29_the_next_page_does_not_follow(self):
        """The chain of `previous` (security, point 2; cl-8 R5)."""
        take(self.ana, self.c, self.good)
        self.refused(self.ana.page([self.ana.laptop.entry()], [self.ana.laptop], previous=os.urandom(32)), "does not follow")

    def test_30_page_one_that_names_a_page_before_it(self):
        self.refused(self.ana.page([self.ana.laptop.entry()], [self.ana.laptop], sequence=1, previous=os.urandom(32)), "which page came before")

    def test_31_no_place_yet(self):
        self.refused(self.good, "comes with a card that you compared", contact=kp.Contact())


class Begins(unittest.TestCase):
    """How it begins, and a change of place (security, point 5)."""

    def test_only_from_a_compared_card(self):
        with self.assertRaises(kp.Refused):
            kp.begin(kp.Contact(), PLACE, os.urandom(16), from_compared_card=False)

    def test_a_new_place_is_loud_and_stops_money_until_compared_again(self):
        ana = Ana(); c = rui_knows(ana)
        take(ana, c, ana.page([ana.laptop.entry(uses=3)], [ana.laptop]))
        self.assertEqual(kp.decide(ana.laptop.id, MONEY, NOW, NOW, c)[0], "go")
        self.assertIn("moved", kp.begin(c, "drive:1NewPlace", ana.page_id, from_compared_card=True))
        kp.read(ana.page([ana.laptop.entry(uses=3)], [ana.laptop], place="drive:1NewPlace"), "drive:1NewPlace", RUI, c, NOW)
        self.assertEqual(kp.decide(ana.laptop.id, MONEY, NOW, NOW, c)[0], "stop")
        self.assertEqual(kp.decide(ana.laptop.id, EVERY, NOW, NOW, c)[0], "go")
        kp.compared_again(c)
        self.assertEqual(kp.decide(ana.laptop.id, MONEY, NOW, NOW, c)[0], "go")


class Schedule(unittest.TestCase):
    """The reader looks on its own schedule, not when something is opened (security, point 3)."""

    def test_decide_never_fetches_and_the_look_is_spread(self):
        ana = Ana(); c = rui_knows(ana); c.last_look = NOW
        times = {kp.next_look(c, NOW, rnd=lambda x=x: x) for x in (0.0, 0.5, 0.99)}
        self.assertTrue(all(NOW + 3 * HOUR <= t <= NOW + 9 * HOUR for t in times) and len(times) == 3)
        take(ana, c, ana.page([ana.laptop.entry()], [ana.laptop], fresh=4 * HOUR))
        self.assertEqual(kp.next_look(c, NOW, rnd=lambda: 0.99), NOW + 4 * HOUR, "never later than the page stays fresh")
        c2 = rui_knows(ana)                                     # 1.1.3: a page fresh for one hour does not bring the look nearer
        take(ana, c2, ana.page([ana.laptop.entry()], [ana.laptop], fresh=HOUR, sequence=1))
        self.assertEqual(kp.next_look(c2, NOW, rnd=lambda: 0.99), NOW + 3 * HOUR, "never sooner than half the usual time")


class Own(unittest.TestCase):
    """Somebody who only wants to stop it (security, point 6): Ana's own reader checks her own page."""

    def test_ana_sees_a_change_that_she_did_not_make(self):
        ana = Ana()
        mine = ana.page([ana.laptop.entry()], [ana.laptop])
        h = hashlib.sha256(mine).digest()
        self.assertIsNone(kp.check_own(mine, 1, h))
        self.assertIn("gone", kp.check_own(None, 1, h))
        self.assertIn("not by this device", kp.check_own(ana.page([ana.laptop.entry(label="changed")], [ana.laptop]), 1, h))
        self.assertIn("older", kp.check_own(ana.page([ana.laptop.entry(label="x")], [ana.laptop], sequence=1), 1, h))
        self.assertIn("no longer reads", kp.check_own(mine[:-5], 1, h))

    def test_somebody_only_in_the_drive_cannot_end_keys_and_a_deleted_page_stops_only_money(self):
        """1.1 (security, after reading v1): only in the Drive, Mal cannot sign a page Rui takes, so he cannot end Ana's
        keys. He can delete the page: Rui keeps the last one, and when it is out of date, money stops."""
        ana = Ana(); c = rui_knows(ana); mal = Card()
        take(ana, c, ana.page([ana.laptop.entry(uses=3)], [ana.laptop], fresh=DAY))
        with self.assertRaises(kp.Refused):
            take(ana, c, ana.page([ana.laptop.entry(uses=3, ended=NOW, reason=3), mal.entry()], [mal]))
        later = NOW + 2 * DAY                                      # the page is gone: nothing new is taken
        self.assertEqual(kp.decide(ana.laptop.id, MONEY, later, later, c)[0], "stop")
        self.assertEqual(kp.decide(ana.laptop.id, EVERY, later, later, c)[0], "say")


class Cl8Examples(unittest.TestCase):
    """The 28 examples of cl-8.send.conductor (680), on these bytes. The page of fail-01 to fail-24: Ana's laptop key
    (letters, files), her phone key, and a one-day key; then the laptop key ends at 09:30 on 28 December."""

    def setUp(self):
        self.ana = Ana(); self.c = rui_knows(self.ana, cards=[self.ana.laptop, self.ana.phone])
        a = self.ana
        self.t0 = NOW + 9 * HOUR                     # 28 December, 09:00
        self.end = self.t0 + 30 * MIN                # the laptop key ends at 09:30
        self.day_until = NOW + DAY + 12 * HOUR       # the one-day key runs out at noon on the 29th
        self.page7 = a.page([a.laptop.entry(), a.phone.entry(uses=3, label="phone"), a.day.entry(since=NOW, until=self.day_until, label="one day")],
                            [a.laptop, a.phone], made=self.t0)
        take(a, self.c, self.page7, self.t0)

    def ended(self, made=None, fresh=7 * DAY):
        a = self.ana
        return a.page([a.laptop.entry(ended=self.end, reason=3), a.phone.entry(uses=3, label="phone"),
                       a.day.entry(since=NOW, until=self.day_until, label="one day")], [a.phone], made=made or self.end, fresh=fresh)

    def answer(self, card, use, received, now):
        return kp.decide(card.id, use, received, now, self.c)[0]

    def test_fail_01_after_it_ended(self):
        take(self.ana, self.c, self.ended(), self.end)
        self.assertEqual(self.answer(self.ana.laptop, EVERY, self.end + HOUR, self.end + 2 * HOUR), "stop")

    def test_fail_02_backdated(self):
        """The thief writes last week's date inside the file. decide() has no place for that date: only when Rui received it."""
        take(self.ana, self.c, self.ended(), self.end)
        self.assertEqual(self.answer(self.ana.laptop, EVERY, self.end + 95 * MIN, self.end + 2 * HOUR), "stop")

    def test_fail_03_replayed_old_page(self):
        take(self.ana, self.c, self.ended(), self.end)
        with self.assertRaises(kp.Refused):
            take(self.ana, self.c, self.page7, self.end + HOUR)

    def test_fail_04_same_serial_changed(self):
        a = self.ana
        with self.assertRaises(kp.Refused):
            take(a, self.c, a.page([a.laptop.entry(label="x")], [a.laptop], sequence=1, made=self.t0), self.t0)

    def test_fail_05_signed_by_everyday_key(self):
        """Not a failure in this design: everyday keys sign the page (question 1 of 679). What 680 stops with a root,
        this stops with the place and with 'a lost or copied key vouches for nothing': see test_fail_06 and Flagged."""
        take(self.ana, self.c, self.ended(), self.end)
        self.assertEqual(self.answer(self.ana.phone, EVERY, self.end + MIN, self.end + MIN), "go")

    def test_fail_06_new_root(self):
        """680: another root. Here: another place or page id, which is loud and stops money."""
        self.assertIn("moved", kp.begin(self.c, "drive:1Other", os.urandom(16), from_compared_card=True))
        self.assertEqual(self.c.place_state, "changed")

    def test_fail_07_wrong_use(self):
        self.assertEqual(self.answer(self.ana.laptop, MONEY, self.t0, self.t0), "stop")

    def test_fail_08_key_not_on_page(self):
        self.assertEqual(self.answer(Card(), MONEY, self.t0, self.t0), "stop")

    def test_fail_09_day_key_next_day(self):
        t = self.day_until + 3 * HOUR
        self.assertEqual(self.answer(self.ana.day, EVERY, t, t + HOUR), "stop")

    def test_fail_10_ended_key_vanished(self):
        a = self.ana
        take(a, self.c, self.ended(), self.end)
        with self.assertRaises(kp.Refused):
            take(a, self.c, a.page([a.phone.entry(uses=3), a.day.entry(since=NOW, until=self.day_until)], [a.phone], made=self.end + HOUR), self.end + HOUR)

    def test_fail_11_stale_for_bank_details(self):
        later = self.t0 + 8 * DAY
        self.assertEqual(self.answer(self.ana.phone, MONEY, later, later), "stop")

    def test_fail_12_issued_in_future(self):
        with self.assertRaises(kp.Refused):
            take(self.ana, self.c, self.ended(made=self.t0 + HOUR), self.t0)

    def test_fail_13_sealed_for_someone_else(self):
        with self.assertRaises(kp.Refused):
            kp.read(self.ended(), PLACE, os.urandom(16), self.c, self.end)

    def test_fail_14_stale_photo_key_not_on_page(self):
        """680 refuses. Here a picture goes on, with 'It may not be them': the claim of who sent it is not given.
        One line to change in decide(), if security wants a stop."""
        later = self.t0 + 40 * DAY
        self.assertEqual(kp.decide(Card().id, EVERY, later, later, self.c), ("say", "This key is not on this person's key page. It may not be them."))

    def test_fail_15_stale_photo_ended_key(self):
        take(self.ana, self.c, self.ended(fresh=DAY), self.end)
        later = self.end + 40 * DAY
        self.assertEqual(self.answer(self.ana.laptop, EVERY, later, later), "stop")

    def test_fail_16_ended_key_past_until(self):
        a = self.ana
        p = a.page([a.laptop.entry(ended=self.end, reason=3), a.phone.entry(uses=3), a.day.entry(since=NOW, until=self.day_until, ended=self.day_until + DAY, reason=4)],
                   [a.phone], made=self.day_until + DAY)
        take(a, self.c, p, self.day_until + DAY)
        self.assertEqual(self.answer(a.day, EVERY, self.day_until + HOUR, self.day_until + DAY), "stop")

    def test_fail_17_ended_key_before_from(self):
        take(self.ana, self.c, self.ended(), self.end)
        self.assertEqual(self.answer(self.ana.laptop, EVERY, NOW - 200 * DAY, self.end), "stop")

    def test_fail_18_unknown_state(self):
        a = self.ana
        with self.assertRaises(kp.Refused):
            take(a, self.c, a.page([a.laptop.entry(ended=self.t0, reason=9), a.phone.entry()], [a.phone], made=self.t0), self.t0)

    def test_fail_19_key_listed_twice(self):
        a = self.ana
        with self.assertRaises(kp.Refused):
            take(a, self.c, a.page([a.laptop.entry(), a.laptop.entry(), a.phone.entry()], [a.phone], made=self.t0), self.t0)

    def test_fail_20_root_key_swapped(self):
        """680: the root's key beside its fingerprint. Here: a card's key beside its card id."""
        a = self.ana; mal = Card(); mal.id = a.phone.id
        with self.assertRaises(kp.Refused):
            take(a, self.c, a.page([a.laptop.entry(), mal.entry(), a.day.entry(since=NOW, until=self.day_until)], [mal], made=self.t0), self.t0)

    def test_fail_21_identity_not_root(self):
        """680: identity.id is not the root. Here: the page id is not the one that came with the card."""
        other = Ana(); other.laptop = self.ana.laptop
        with self.assertRaises(kp.Refused):
            take(other, self.c, other.page([self.ana.laptop.entry()], [self.ana.laptop], sequence=9, made=self.t0), self.t0)

    def test_fail_22_use_as_a_string(self):
        a = self.ana
        with self.assertRaises(kp.Refused):
            take(a, self.c, a.page([a.laptop.entry(uses=0x41)], [a.laptop], made=self.t0, check=False), self.t0)

    def test_fail_23_ended_key_back_in_use(self):
        a = self.ana
        take(a, self.c, self.ended(), self.end)
        with self.assertRaises(kp.Refused):
            take(a, self.c, a.page([a.laptop.entry(), a.phone.entry(uses=3), a.day.entry(since=NOW, until=self.day_until)], [a.phone], made=self.end + HOUR), self.end + HOUR)

    def test_fail_24_sealed_for_nobody(self):
        a = self.ana
        with self.assertRaises(kp.Refused):
            take(a, self.c, a.page([a.laptop.entry()], [a.laptop], for_whom=bytes(16), made=self.t0), self.t0)

    def test_pass_1_new_page(self):
        take(self.ana, self.c, self.ended(), self.end)
        self.assertEqual(self.answer(self.ana.phone, MONEY, self.end + MIN, self.end + MIN), "go")

    def test_pass_2_before_it_ended(self):
        take(self.ana, self.c, self.ended(), self.end)
        self.assertEqual(kp.decide(self.ana.laptop.id, EVERY, self.t0, self.end + HOUR, self.c),
                         ("say", "This came before the key ended (maybe copied). The key has ended since."))

    def test_pass_3_stale_for_a_photo(self):
        later = self.t0 + 8 * DAY
        self.assertEqual(self.answer(self.ana.phone, EVERY, later, later), "say")

    def test_pass_4_sealed_for_rui(self):
        take(self.ana, self.c, self.ended(), self.end)


class Flagged(unittest.TestCase):
    """Pages that are taken, but must not say more than they can."""

    def setUp(self):
        self.ana = Ana(); self.c = rui_knows(self.ana)

    def test_an_out_of_date_page_still_ends_keys_but_says_no_more(self):
        take(self.ana, self.c, self.ana.page([self.ana.laptop.entry(uses=3)], [self.ana.laptop], fresh=DAY))
        t = NOW + 2 * DAY
        self.assertEqual(kp.decide(self.ana.laptop.id, EVERY, t, t, self.c)[0], "say")
        self.assertEqual(kp.decide(self.ana.laptop.id, MONEY, t, t, self.c)[0], "stop")

    def test_a_key_that_ended_cannot_sign_and_a_new_key_never_vouches_for_itself(self):
        mal = Card()
        take(self.ana, self.c, self.ana.page([self.ana.laptop.entry()], [self.ana.laptop]))
        with self.assertRaises(kp.Refused):
            take(self.ana, self.c, self.ana.page([self.ana.laptop.entry(ended=NOW, reason=3), mal.entry(since=NOW)], [self.ana.laptop, mal]))
        with self.assertRaises(kp.Refused):
            take(self.ana, self.c, self.ana.page([self.ana.laptop.entry(), mal.entry(since=NOW)], [mal]))

    def test_money_needs_a_fresh_page_the_money_use_and_a_compared_key(self):
        take(self.ana, self.c, self.ana.page([self.ana.laptop.entry()], [self.ana.laptop]))
        self.assertEqual(kp.decide(self.ana.laptop.id, MONEY, NOW, NOW, self.c)[0], "stop")
        together = rui_knows(self.ana, "together")                 # 1.1: the first page needs the key of a compared card
        with self.assertRaises(kp.Refused):
            take(self.ana, together, self.ana.page([self.ana.laptop.entry(uses=3)], [self.ana.laptop]))
        self.assertEqual(kp.decide(self.ana.laptop.id, MONEY, NOW, NOW, together)[0], "stop")

    def test_a_clock_set_back_cannot_let_an_ended_key_through(self):
        """Security, point 9. Rui's clock was set back a day: what he receives now looks older than the end."""
        # 1.1.2: the uses come first, so the phone key is for money too, or money would stop on that before the clock
        take(self.ana, self.c, self.ana.page([self.ana.laptop.entry(), self.ana.phone.entry(uses=EVERY | MONEY)], [self.ana.laptop]))
        take(self.ana, self.c, self.ana.page([self.ana.laptop.entry(ended=NOW, reason=3), self.ana.phone.entry(uses=EVERY | MONEY)], [self.ana.phone]))
        wrong = NOW - DAY
        self.assertEqual(kp.decide(self.ana.laptop.id, EVERY, wrong, wrong, self.c)[0], "stop")
        self.assertIn("clock looks wrong", kp.decide(self.ana.phone.id, MONEY, wrong, wrong, self.c)[1])

    def test_nothing_looked_at_yet(self):
        self.assertEqual(kp.decide(self.ana.laptop.id, EVERY, NOW, NOW, self.c)[0], "say")
        self.assertEqual(kp.decide(self.ana.laptop.id, MONEY, NOW, NOW, self.c)[0], "stop")


class Attacks(unittest.TestCase):
    """The eight holes that cl-8.send.conductor found in version 1 (#699, `../cl-8.send.conductor/attack-v1/`), turned round:
    each now expects its own refusal, for its own reason (version 1.1, A to H on #660)."""

    def setUp(self):
        self.ana = Ana(); self.c = rui_knows(self.ana)
        take(self.ana, self.c, self.ana.page([self.ana.laptop.entry()], [self.ana.laptop]))

    def refused(self, data, says, now=NOW + HOUR):
        with self.assertRaises(kp.Refused) as e:
            take(self.ana, self.c, data, now)
        self.assertIn(says, str(e.exception))

    def test_A_only_in_the_drive_mal_signs_with_a_key_he_lists_himself(self):
        mal = Card()
        self.refused(self.ana.page([self.ana.laptop.entry(), mal.entry(since=NOW)], [mal], made=NOW + HOUR), "not signed by a key that you know")

    def test_B_a_copied_key_sets_the_number_to_its_highest(self):
        self.refused(self.ana.page([self.ana.laptop.entry()], [self.ana.laptop], made=NOW + HOUR, sequence=2 ** 32 - 1, previous=os.urandom(32)), "jumps too far")
        take(self.ana, self.c, self.ana.page([self.ana.laptop.entry()], [self.ana.laptop], made=NOW + HOUR, sequence=1001, previous=os.urandom(32)), NOW + HOUR)

    def test_C_a_copied_everyday_key_widens_itself_to_money(self):
        self.refused(self.ana.page([self.ana.laptop.entry(uses=EVERY | MONEY)], [self.ana.laptop], made=NOW + HOUR), "Uses only ever become fewer")

    def test_D_a_page_gives_a_key_a_longer_life(self):
        ana = Ana(); c = rui_knows(ana)
        take(ana, c, ana.page([ana.laptop.entry(until=NOW + DAY)], [ana.laptop]))
        with self.assertRaises(kp.Refused) as e:
            take(ana, c, ana.page([ana.laptop.entry(until=0)], [ana.laptop], made=NOW + HOUR), NOW + HOUR)
        self.assertIn("longer life", str(e.exception))
        with self.assertRaises(kp.Refused):
            take(ana, c, ana.page([ana.laptop.entry(since=1, until=NOW + DAY)], [ana.laptop], made=NOW + HOUR), NOW + HOUR)
        take(ana, c, ana.page([ana.laptop.entry(until=NOW + HOUR * 2)], [ana.laptop], made=NOW + HOUR), NOW + HOUR)   # shorter: taken

    def test_E_a_thing_marked_everyday_and_money_is_money(self):
        self.assertEqual(kp.decide(self.ana.laptop.id, EVERY | MONEY, NOW, NOW, self.c)[0], "stop")

    def test_F_one_form_of_a_signature_and_a_chain_over_the_signed_part(self):
        h1 = self.ana.last
        n, p2 = kp.N_P256, self.ana.page([self.ana.laptop.entry(), self.ana.phone.entry()], [self.ana.laptop], made=NOW + HOUR)
        flipped = p2[:-32] + (n - int.from_bytes(p2[-32:], "big")).to_bytes(32, "big")
        self.refused(flipped, "one form")
        both = self.ana.page([self.ana.laptop.entry(), self.ana.phone.entry()], [self.ana.laptop, self.ana.phone], made=NOW + HOUR, sequence=2, previous=h1)
        k = both.index(bytes([2]), len(both) - 1 - 2 * 80)                       # the count of signatures
        dropped = both[:k] + bytes([1]) + (both[k + 1:k + 81] if both[k + 1:k + 17] == self.ana.laptop.id else both[k + 81:])
        take(self.ana, self.c, dropped, NOW + HOUR)                               # Mal drops one: still signed by a key Rui knows
        take(self.ana, self.c, self.ana.page([self.ana.laptop.entry(), self.ana.phone.entry()], [self.ana.laptop], made=NOW + 2 * HOUR), NOW + 2 * HOUR)   # Ana's page 3 still follows

    def test_F_signatures_in_another_order(self):
        both = self.ana.page([self.ana.laptop.entry(), self.ana.phone.entry()], [self.ana.laptop, self.ana.phone], made=NOW + HOUR)
        k = len(both) - 1 - 2 * 80
        swapped = both[:k + 1] + both[k + 81:] + both[k + 1:k + 81]
        self.refused(swapped, "one order")

    def test_G_a_clock_set_back_after_a_look(self):
        ana = Ana(); c = rui_knows(ana)
        take(ana, c, ana.page([ana.laptop.entry(uses=EVERY | MONEY)], [ana.laptop]))
        c.last_look = NOW + 40 * DAY
        back = NOW + 6 * DAY
        self.assertEqual(kp.decide(ana.laptop.id, MONEY, back, back, c), ("stop", "This device's clock looks wrong, so Send cannot tell whether this key had ended."))

    def test_H_a_key_that_ended_signs_a_page(self):
        take(self.ana, self.c, self.ana.page([self.ana.laptop.entry(), self.ana.phone.entry()], [self.ana.laptop], made=NOW + HOUR), NOW + HOUR)
        take(self.ana, self.c, self.ana.page([self.ana.laptop.entry(ended=NOW + HOUR, reason=1), self.ana.phone.entry()], [self.ana.phone], made=NOW + 2 * HOUR), NOW + 2 * HOUR)
        self.refused(self.ana.page([self.ana.laptop.entry(ended=NOW + HOUR, reason=1), self.ana.phone.entry(), Card().entry()], [self.ana.laptop], made=NOW + 3 * HOUR), "signed by a key that is not in use", NOW + 3 * HOUR)


class V111(unittest.TestCase):
    """Version 1.1.1: the corner that security named, the four holes of cl-8.send.conductor in 1.1 (#719) turned round, the
    list of ends, and security's two answers. Each test expects the refusal, or the stop."""

    def setUp(self):
        self.ana = Ana(); self.c = rui_knows(self.ana)

    def refused(self, data, says, now=NOW):
        before = (self.c.last_sequence, self.c.last_page, self.c.page, dict(self.c.seen))     # 1.1.2: a refused look moves last_try only
        with self.assertRaises(kp.Refused) as e:
            take(self.ana, self.c, data, now)
        self.assertIn(says, str(e.exception))
        self.assertEqual(before, (self.c.last_sequence, self.c.last_page, self.c.page, dict(self.c.seen)))

    # ---- the first number (security, after reading 1.1) ----

    def test_0_a_first_page_with_a_number_above_a_million_is_refused(self):
        a = self.ana
        self.refused(a.page([a.laptop.entry()], [a.laptop], sequence=kp.MAX_FIRST + 1, previous=os.urandom(32)), "far too high")

    def test_0b_a_first_page_with_a_number_of_a_million_is_taken(self):
        a = self.ana
        take(a, self.c, a.page([a.laptop.entry()], [a.laptop], sequence=kp.MAX_FIRST, previous=os.urandom(32)))

    # ---- the four holes of #719, turned round ----

    def test_1_a_look_with_the_clock_set_back_keeps_the_last_look_and_money_stops(self):
        a, c = self.ana, self.c
        data = a.page([a.laptop.entry(uses=EVERY | MONEY)], [a.laptop])
        take(a, c, data)
        later = NOW + 20 * DAY
        take(a, c, data, later)
        back = NOW + 6 * DAY
        take(a, c, data, back)                                   # one more look, with the clock set back
        self.assertEqual(c.last_look, later)
        self.assertEqual(kp.decide(a.laptop.id, MONEY, back, back, c)[0], "stop")

    def test_1b_a_refused_look_sets_nothing(self):
        a, c = self.ana, self.c
        take(a, c, a.page([a.laptop.entry(uses=EVERY | MONEY)], [a.laptop]))
        c.last_look = NOW + 20 * DAY
        back = NOW + 6 * DAY
        with self.assertRaises(kp.Refused):
            kp.read(b"junk", PLACE, RUI, c, back)
        self.assertEqual(c.last_look, NOW + 20 * DAY)
        self.assertEqual(kp.decide(a.laptop.id, MONEY, back, back, c)[0], "stop")

    def test_2_ended_keys_no_longer_fill_the_page_for_good(self):
        """A copied laptop key adds 4 keys (1.1.3: at most 4 at once; it was 14 in 1.1.1). Ana ends them all, with the laptop
        key, and adds a new one: 7 entries, 2 in use. On the next page the ended entries leave, and their lines stay."""
        a, c = self.ana, self.c
        take(a, c, a.page([a.laptop.entry(), a.phone.entry(label="phone")], [a.laptop]))
        junk = [Card() for _ in range(4)]
        take(a, c, a.page([a.laptop.entry(), a.phone.entry(label="phone")] + [j.entry(since=NOW, label="x") for j in junk],
                          [a.laptop], made=NOW + HOUR), NOW + HOUR)
        t, new = NOW + 2 * HOUR, Card()
        ended = [j.entry(since=NOW, label="x", ended=t, reason=3) for j in junk]
        mine = [a.laptop.entry(ended=t, reason=3), a.phone.entry(label="phone")]
        take(a, c, a.page(mine + ended + [new.entry(since=t)], [a.phone], made=t), t)
        lines = [(j.id, t, 3) for j in junk] + [(a.laptop.id, t, 3)]
        take(a, c, a.page([a.phone.entry(label="phone"), new.entry(since=t)], [a.phone], made=t + HOUR, ends=lines), t + HOUR)
        self.assertEqual(kp.decide(junk[0].id, EVERY, t + 2 * HOUR, t + 2 * HOUR, c)[0], "stop")
        self.assertEqual(kp.decide(a.laptop.id, EVERY, t + 2 * HOUR, t + 2 * HOUR, c)[0], "stop")

    def test_2b_an_ended_key_that_leaves_without_its_line_is_refused(self):
        a, c = self.ana, self.c
        take(a, c, a.page([a.laptop.entry(), a.phone.entry(label="phone")], [a.laptop]))
        take(a, c, a.page([a.laptop.entry(ended=NOW + HOUR, reason=2), a.phone.entry(label="phone")], [a.phone], made=NOW + HOUR), NOW + HOUR)
        self.refused(a.page([a.phone.entry(label="phone")], [a.phone], made=NOW + 2 * HOUR), "not in the list of ends", NOW + 2 * HOUR)

    def test_2c_a_line_whose_end_changed_is_refused(self):
        a, c = self.ana, self.c
        take(a, c, a.page([a.laptop.entry(), a.phone.entry(label="phone")], [a.laptop]))
        take(a, c, a.page([a.laptop.entry(ended=NOW + HOUR, reason=2), a.phone.entry(label="phone")], [a.phone], made=NOW + HOUR), NOW + HOUR)
        self.refused(a.page([a.phone.entry(label="phone")], [a.phone], made=NOW + 2 * HOUR, ends=[(a.laptop.id, NOW + 90 * MIN, 2)]),
                     "end changed", NOW + 2 * HOUR)

    def test_2d_more_than_sixteen_keys_in_use_is_refused(self):
        a = self.ana
        many = [a.laptop.entry()] + [Card().entry(label="x") for _ in range(16)]
        self.refused(a.page(many, [a.laptop]), "too many keys in use")

    def test_3_a_key_past_its_until_does_not_sign(self):
        a, c = self.ana, self.c
        take(a, c, a.page([a.laptop.entry(until=NOW + HOUR), a.phone.entry(label="phone")], [a.laptop]))
        t, mal = NOW + 10 * DAY, Card()
        self.refused(a.page([a.laptop.entry(until=NOW + HOUR), a.phone.entry(label="phone", ended=t, reason=2), mal.entry(since=t)],
                            [a.laptop], made=t), "not in use", t)

    def test_3b_a_key_past_its_until_by_the_reader_s_clock_does_not_count(self):
        """The page says it was made before the end date, but the reader's clock is past it: the signature does not count."""
        a, c = self.ana, self.c
        take(a, c, a.page([a.laptop.entry(until=NOW + DAY), a.phone.entry(label="phone")], [a.laptop]))
        t = NOW + 10 * DAY
        self.refused(a.page([a.laptop.entry(until=NOW + DAY), a.phone.entry(label="phone", ended=NOW + HOUR, reason=2), Card().entry(since=NOW)],
                            [a.laptop], made=NOW + HOUR), "not signed by a key that you know", t)

    def test_3c_a_key_past_its_until_does_not_vouch(self):
        """One function for signing and for vouching. Both keys sign a page made before the laptop key's end date; Rui reads
        it after that date. The phone's signature counts, so the page is taken, but the laptop key vouches for nothing."""
        a, c = self.ana, self.c
        take(a, c, a.page([a.laptop.entry(until=NOW + DAY), a.phone.entry(label="phone")], [a.laptop]))
        new = Card()
        take(a, c, a.page([a.laptop.entry(until=NOW + DAY), a.phone.entry(label="phone"), new.entry(since=NOW + HOUR)],
                          [a.laptop, a.phone], made=NOW + HOUR), NOW + 2 * DAY)
        self.assertNotIn(new.id, c.vouched)

    def test_3d_an_ended_key_without_its_line_is_refused(self):
        """The writer always adds the line; here it is cut out by hand, and the page signed again."""
        a = self.ana
        body = kp.write_body(a.page_id, 1, NOW, NOW + DAY, bytes(32), PLACE, RUI,
                             [a.laptop.entry(), a.phone.entry(label="phone", ended=NOW - HOUR, reason=2)])
        self.assertEqual(body[-22], 1)
        self.refused(kp.sign(body[:-22] + b"\x00", [(a.laptop.id, a.laptop.key)]), "missing from the list of ends")

    def test_4_a_key_for_money_only_does_not_open_pictures(self):
        a, c = self.ana, self.c
        take(a, c, a.page([a.laptop.entry(uses=MONEY)], [a.laptop]))
        self.assertEqual(kp.decide(a.laptop.id, EVERY, NOW, NOW, c), ("stop", "This key is only for money."))

    def test_5_a_use_that_is_not_known(self):
        a, c = self.ana, self.c
        take(a, c, a.page([a.laptop.entry()], [a.laptop]))
        self.assertEqual(kp.decide(a.laptop.id, 4, NOW, NOW, c)[0], "stop")
        self.assertEqual(kp.decide(a.laptop.id, 0, NOW, NOW, c)[0], "stop")
        with self.assertRaises(ValueError):
            a.page([a.laptop.entry(uses=4)], [a.laptop])

    # ---- security's first answer: a reader who missed the page where a key ended ----

    def test_6_a_reader_who_missed_the_end_takes_it_from_the_list(self):
        a, c = self.ana, self.c
        take(a, c, a.page([a.laptop.entry(), a.phone.entry(label="phone")], [a.laptop]))
        end = NOW + HOUR
        a.page([a.laptop.entry(ended=end, reason=2), a.phone.entry(label="phone")], [a.phone], made=end)     # Rui does not look
        t = NOW + 30 * DAY
        take(a, c, a.page([a.phone.entry(label="phone")], [a.phone], made=t, ends=[(a.laptop.id, end, 2)]), t)
        self.assertEqual(c.seen[a.laptop.id][2:4], (end, 2))
        self.assertEqual(kp.decide(a.laptop.id, EVERY, NOW + 2 * HOUR, t, c)[0], "stop")      # received after the end
        self.assertEqual(kp.decide(a.laptop.id, EVERY, NOW + 30 * MIN, t, c)[0], "say")       # received before it
        self.assertEqual(kp.decide(a.phone.id, EVERY, t, t, c)[0], "say")

    def test_6b_the_reader_remembers_an_end_after_the_line_has_gone_from_its_view(self):
        """Once taken, the end is the reader's own: a later page cannot bring the key back, with or without the line."""
        a, c = self.ana, self.c
        take(a, c, a.page([a.laptop.entry(), a.phone.entry(label="phone")], [a.laptop]))
        end = NOW + HOUR
        take(a, c, a.page([a.phone.entry(label="phone")], [a.phone], made=end, ends=[(a.laptop.id, end, 2)]), end)
        self.refused(a.page([a.laptop.entry(), a.phone.entry(label="phone")], [a.phone], made=end + HOUR), "in use again", end + HOUR)

    # ---- security's second answer: a clock that was once far ahead ----

    def test_7_a_clock_once_far_ahead_is_put_right_by_the_button(self):
        a, c = self.ana, self.c
        far = NOW + 365 * DAY
        data = a.page([a.laptop.entry(uses=EVERY | MONEY)], [a.laptop])
        take(a, c, data, far)                                    # the clock was a year ahead
        right = NOW + HOUR                                       # put right by hand
        self.assertEqual(kp.decide(a.laptop.id, MONEY, right, right, c)[0], "stop")
        self.assertIn("clock looks wrong", kp.decide(a.laptop.id, EVERY, right, right, c)[1])
        self.assertIn("helps only if", kp.put_clock_right(c, right))
        self.assertEqual(kp.decide(a.laptop.id, EVERY, right, right, c)[0], "go")
        self.assertIn("clock was put right", kp.decide(a.laptop.id, MONEY, right, right, c)[1])
        take(a, c, data, right + HOUR)                           # an old page put back does not lift the stop
        self.assertEqual(kp.decide(a.laptop.id, MONEY, right + HOUR, right + HOUR, c)[0], "stop")
        t = right + 2 * HOUR                                     # Ana's next page does
        take(a, c, a.page([a.laptop.entry(uses=EVERY | MONEY)], [a.laptop], made=t), t)
        self.assertEqual(kp.decide(a.laptop.id, MONEY, t, t, c)[0], "go")

    # ---- security's case: a copied key fills the 200 ends ----

    def test_8_made_up_ends_on_one_page_and_ana_drops_them(self):
        """With the copied phone key and the Drive, Mal fills the list with made-up ends, on one page, at once. 1.1.3 keeps
        room for the end of every key in use, so with two keys in use the list holds 198. Ana's end of the phone key still
        fits, with all of Mal's lines kept. And lines for keys that Rui never saw are not his to keep, so Ana may drop them."""
        a, c = self.ana, self.c
        take(a, c, a.page([a.laptop.entry(), a.phone.entry(label="phone")], [a.laptop]))
        t = NOW + HOUR
        too_many = [(os.urandom(16), t, 4) for _ in range(kp.MAX_ENDS - 1)]
        seq, last = a.sequence, a.last
        with self.assertRaises(kp.Refused) as e:
            kp.parse(a.page([a.laptop.entry(), a.phone.entry(label="phone")], [a.phone], made=t, ends=too_many), t)
        self.assertIn("room for the end of every key in use", str(e.exception))
        a.sequence, a.last = seq, last
        fake = too_many[:kp.MAX_ENDS - 2]
        take(a, c, a.page([a.laptop.entry(), a.phone.entry(label="phone")], [a.phone], made=t, ends=fake), t)
        seq, last = a.sequence, a.last
        end = [a.laptop.entry(), a.phone.entry(label="phone", ended=t + HOUR, reason=3)]
        kp.parse(a.page(end, [a.laptop], made=t + HOUR, ends=fake), t + HOUR)      # it fits, with every line kept
        a.sequence, a.last = seq, last
        take(a, c, a.page(end, [a.laptop], made=t + HOUR), t + HOUR)               # and Ana may drop Mal's lines
        self.assertEqual(kp.decide(a.phone.id, EVERY, t + 2 * HOUR, t + 2 * HOUR, c)[0], "stop")

    def test_8b_ends_of_keys_rui_saw_never_lock_ana_out(self):
        """With keys that Rui saw, the lines stay. 1.1.3: at most 4 keys added on one page, Rui looks no sooner than three
        hours after his last try, and the end of a key in use always fits. So Mal fills the list in 50 pages, 150 hours at
        the shortest, and even then Ana's page that ends the phone key and all of Mal's keys is taken."""
        a, c = self.ana, self.c
        take(a, c, a.page([a.laptop.entry(), a.phone.entry(label="phone")], [a.laptop]))
        mine, lines, pages, now, prev = [a.laptop.entry(), a.phone.entry(label="phone")], [], 0, NOW, []
        while True:
            now = kp.next_look(c, now, rnd=lambda: 0.0)                      # the soonest that Rui looks
            ended = [x.entry(since=NOW, label="x", ended=now, reason=4) for x in prev]
            room = kp.MAX_ENDS - len(lines) - len(prev) - 2
            new = [Card() for _ in range(max(0, min(kp.MAX_ADDED, room - kp.MAX_ADDED)))]
            if not new and not prev:
                break
            take(a, c, a.page(mine + ended + [x.entry(since=NOW, label="x") for x in new], [a.phone], made=now, ends=lines), now)
            lines += [(x.id, now, 4) for x in prev]
            prev, pages = new, pages + 1
        self.assertEqual(pages, 50)
        self.assertEqual((now - NOW) // HOUR, 153)
        t = now + HOUR
        take(a, c, a.page(mine[:1] + [a.phone.entry(label="phone", ended=t, reason=3)], [a.laptop], made=t, ends=lines), t)
        self.assertEqual(kp.decide(a.phone.id, EVERY, t + 1, t + 1, c)[0], "stop")


class V112(unittest.TestCase):
    """Version 1.1.2: the four holes of cl-8.send.conductor in 1.1.1 (#731) turned round, the rule for dropping an end,
    the two times, the button, and one meaning for "until"."""

    def setUp(self):
        self.ana = Ana(); self.c = rui_knows(self.ana)

    # ---- the four holes of #731 ----

    def test_1_refused_looks_count_so_a_clock_set_back_after_them_looks_wrong(self):
        a, c = self.ana, self.c
        take(a, c, a.page([a.laptop.entry(uses=EVERY | MONEY), a.phone.entry(label="phone")], [a.laptop]))
        a.page([a.laptop.entry(uses=EVERY | MONEY, ended=NOW + DAY, reason=3), a.phone.entry(label="phone")], [a.phone], made=NOW + DAY)
        for d in range(1, 21):                                   # Mal breaks every page; Rui's device keeps looking
            with self.assertRaises(kp.Refused):
                kp.read(b"junk", PLACE, RUI, c, NOW + d * DAY)
        self.assertEqual((c.last_try, c.last_page), (NOW + 20 * DAY, NOW))
        back = NOW + 3 * DAY
        self.assertEqual(kp.decide(a.laptop.id, MONEY, back, back, c), ("stop", "This device's clock looks wrong, so Send cannot tell whether this key had ended."))

    def test_2_a_money_only_key_does_not_open_a_picture_when_the_clock_looks_wrong(self):
        a, c = self.ana, self.c
        take(a, c, a.page([a.laptop.entry(), a.phone.entry(uses=MONEY, label="bank")], [a.laptop]))
        c.last_try = NOW + 30 * DAY
        self.assertEqual(kp.decide(a.phone.id, EVERY, NOW, NOW, c), ("stop", "This key is only for money."))

    def test_3_an_ended_money_only_key_does_not_open_a_picture_received_before_its_end(self):
        a, c = self.ana, self.c
        take(a, c, a.page([a.laptop.entry(), a.phone.entry(uses=MONEY, label="bank")], [a.laptop]))
        t = NOW + HOUR
        take(a, c, a.page([a.laptop.entry(), a.phone.entry(uses=MONEY, label="bank", ended=t, reason=3)], [a.laptop], made=t), t)
        self.assertEqual(kp.decide(a.phone.id, EVERY, t - 1, t + 1, c), ("stop", "This key is only for money."))

    def test_3b_a_remembered_money_only_key_does_not_open_a_picture_either(self):
        a, c = self.ana, self.c
        take(a, c, a.page([a.laptop.entry(), a.phone.entry(uses=MONEY, label="bank")], [a.laptop]))
        t = NOW + HOUR
        take(a, c, a.page([a.laptop.entry()], [a.laptop], made=t, ends=[(a.phone.id, t, 3)]), t)
        self.assertEqual(kp.decide(a.phone.id, EVERY, t - 1, t + 1, c), ("stop", "This key is only for money."))

    def test_3c_a_key_for_everyday_only_stops_money_before_anything_else(self):
        a, c = self.ana, self.c
        take(a, c, a.page([a.laptop.entry()], [a.laptop]))
        c.last_try = NOW + 30 * DAY
        self.assertEqual(kp.decide(a.laptop.id, MONEY, NOW, NOW, c)[1], "This person does not use this key for money. Check with them another way.")

    def test_4_a_card_that_only_came_together_does_not_vouch(self):
        a, c = self.ana, self.c
        c.trusted[a.phone.id] = (a.phone.spki, a.phone.point, "together")
        take(a, c, a.page([a.laptop.entry(), a.phone.entry(label="phone")], [a.laptop]))
        mal, t = Card(), NOW + HOUR
        take(a, c, a.page([a.laptop.entry(), a.phone.entry(label="phone"), mal.entry(since=t, label="new")], [a.phone], made=t), t)
        self.assertEqual(kp.decide(mal.id, EVERY, t, t, c), ("say", "A key on this person's key page. You have not compared it yet."))

    def test_4b_a_compared_card_still_vouches(self):
        a, c = self.ana, self.c
        take(a, c, a.page([a.laptop.entry(), a.phone.entry(label="phone")], [a.laptop]))
        new, t = Card(), NOW + HOUR
        take(a, c, a.page([a.laptop.entry(), a.phone.entry(label="phone"), new.entry(since=t)], [a.laptop], made=t), t)
        self.assertIn("added by a key that you checked", kp.decide(new.id, EVERY, t, t, c)[1])

    # ---- one meaning for "until": valid while t < until ----

    def test_5_until_at_the_exact_second_in_decide(self):
        a, c = self.ana, self.c
        u = NOW + DAY
        take(a, c, a.page([a.laptop.entry(until=u)], [a.laptop]))
        self.assertEqual(kp.decide(a.laptop.id, EVERY, u - 1, u - 1, c)[0], "go")
        self.assertEqual(kp.decide(a.laptop.id, EVERY, u, u, c)[0], "stop")

    def test_5b_until_at_the_exact_second_for_signing(self):
        a, c = self.ana, self.c
        u = NOW + DAY
        take(a, c, a.page([a.laptop.entry(until=u), a.phone.entry(label="phone")], [a.laptop]))
        take(a, c, a.page([a.laptop.entry(until=u), a.phone.entry(label="phone")], [a.laptop], made=u - 1), u - 1)
        with self.assertRaises(kp.Refused):
            take(a, c, a.page([a.laptop.entry(until=u), a.phone.entry(label="phone")], [a.laptop], made=u), u)
        a.sequence -= 1; a.last = c.last_body
        with self.assertRaises(kp.Refused):                      # made a second before, read at the second itself
            take(a, c, a.page([a.laptop.entry(until=u), a.phone.entry(label="phone")], [a.laptop], made=u - 1, fresh=8 * DAY), u)

    # ---- the button sets last_try as well ----

    def test_6_the_button_sets_last_try_so_a_clock_once_far_ahead_has_a_way_out(self):
        a, c = self.ana, self.c
        data = a.page([a.laptop.entry(uses=EVERY | MONEY)], [a.laptop])
        take(a, c, data, NOW + 365 * DAY)
        right = NOW + HOUR
        with self.assertRaises(kp.Refused):
            kp.read(b"junk", PLACE, RUI, c, right)
        self.assertEqual(c.last_try, NOW + 365 * DAY)             # a look alone cannot bring it down
        kp.put_clock_right(c, right)
        self.assertEqual(c.last_try, right)
        self.assertEqual(kp.decide(a.laptop.id, EVERY, right, right, c)[0], "go")

    # ---- the rule for dropping an end (security on the choice of 1.1.1) ----

    def test_7_ana_s_device_keeps_the_line_of_a_key_that_stood_in_full(self):
        """Rui saw key K in full, then missed the page where Mal ended it with made-up lines. Ana's device drops the made-up
        lines and keeps K's line, and Rui takes the end of K from it. A page that drops K's line is refused by Rui."""
        a, c, own = self.ana, self.c, kp.Owner(own_keys=own_record(self.ana))
        p1 = a.page([a.laptop.entry(), a.phone.entry(label="phone")], [a.laptop])
        own.saw(kp.parse(p1, NOW)); take(a, c, p1)
        k, t2 = Card(), NOW + HOUR                               # Mal, with the copied phone key, adds K: Rui sees it
        p2 = a.page([a.laptop.entry(), a.phone.entry(label="phone"), k.entry(since=t2, label="k")], [a.phone], made=t2)
        own.saw(kp.parse(p2, t2)); take(a, c, p2, t2)
        t3 = NOW + 2 * HOUR                                      # Mal ends K and adds 150 made-up ends: Rui misses it
        fake = [(os.urandom(16), t3, 4) for _ in range(150)]
        p3 = a.page([a.laptop.entry(), a.phone.entry(label="phone"), k.entry(since=t2, label="k", ended=t3, reason=4)],
                    [a.phone], made=t3, ends=fake)
        own.saw(kp.parse(p3, t3))
        t4 = NOW + 3 * HOUR                                      # Ana ends the phone key; K's entry leaves, its line stays
        mine = [a.laptop.entry(), a.phone.entry(label="phone", ended=t4, reason=3)]
        lines = own.ends_for(mine)
        self.assertEqual([x[0] for x in lines], [k.id])
        seq, last = a.sequence, a.last
        take(a, c, a.page(mine, [a.laptop], made=t4, ends=lines), t4)
        self.assertEqual(c.seen[k.id][2:4], (t3, 4))
        self.assertEqual(kp.decide(k.id, EVERY, t4, t4, c)[0], "stop")
        c2 = rui_knows(a); take(a, c2, p1); take(a, c2, p2, t2)  # the same reader, had Ana dropped K's line too
        a.sequence, a.last = seq, last
        with self.assertRaises(kp.Refused) as e:
            take(a, c2, a.page(mine, [a.laptop], made=t4), t4)
        self.assertIn("not in the list of ends", str(e.exception))


class ReadOrder(unittest.TestCase):
    """READ_ORDER: when a page fails two checks, the sentence is the one of the earlier check."""

    def test_the_number_comes_before_a_known_signer(self):
        ana = Ana(); c = rui_knows(ana)
        take(ana, c, ana.page([ana.laptop.entry(), ana.phone.entry(label="phone")], [ana.laptop]))
        take(ana, c, ana.page([ana.laptop.entry(), ana.phone.entry(label="phone")], [ana.laptop]))
        mal = Card()                                           # an older number, and signed by a key Rui does not know
        with self.assertRaises(kp.Refused) as e:
            take(ana, c, ana.page([ana.laptop.entry(), ana.phone.entry(label="phone"), mal.entry()], [mal], sequence=1))
        self.assertIn("older than one you have already seen", str(e.exception))

    def test_the_chain_comes_before_a_known_signer(self):
        ana = Ana(); c = rui_knows(ana)
        take(ana, c, ana.page([ana.laptop.entry()], [ana.laptop]))
        mal = Card()
        with self.assertRaises(kp.Refused) as e:
            take(ana, c, ana.page([ana.laptop.entry(), mal.entry()], [mal], previous=os.urandom(32)))
        self.assertIn("does not follow", str(e.exception))

    def test_a_known_signer_comes_before_nothing_taken_back(self):
        ana = Ana(); c = rui_knows(ana)
        take(ana, c, ana.page([ana.laptop.entry(), ana.phone.entry(label="phone")], [ana.laptop]))
        mal = Card()                                           # drops the phone key, and is signed by Mal alone
        with self.assertRaises(kp.Refused) as e:
            take(ana, c, ana.page([ana.laptop.entry(), mal.entry()], [mal]))
        self.assertIn("not signed by a key that you know", str(e.exception))

    def test_the_list_in_the_code_has_eleven_checks_after_the_first(self):
        self.assertEqual([x.split(".")[0] for x in kp.READ_ORDER], [str(i) for i in range(12)])


def own_record(ana):
    """Ana's own record of her keys (1.1.4): card id, signing point and the fingerprint of the key that encrypts."""
    return {k.id: (k.point, k.fp) for k in (ana.laptop, ana.phone)}


def mal_page(ana, entries, ends, made, sequence):
    """Mal has only Ana's Drive. He lists a key of his own, in use, and signs with it (cl-8.send.conductor, #760)."""
    mal = Card()
    body = kp.write_body(ana.page_id, sequence, made, made + 7 * DAY, os.urandom(32), PLACE, RUI,
                         [mal.entry(since=NOW - DAY, label="mal")] + entries, ends=ends)
    return kp.sign(body, [(mal.id, mal.key)])


class V113(unittest.TestCase):
    """Version 1.1.3: the three ways to lock Ana out that cl-8.send.conductor found in 1.1.2 (#760), turned round, and the
    two things more that security asked for."""

    def setUp(self):
        self.ana = Ana()
        self.own = kp.Owner(own_keys=own_record(self.ana))

    def test_1_a_page_of_mal_s_does_not_change_a_line_on_ana_s_device(self):
        a, own = self.ana, self.own
        c = rui_knows(a, cards=[a.laptop, a.phone])
        p1 = a.page([a.laptop.entry(), a.phone.entry(label="phone")], [a.laptop])
        self.assertTrue(own.saw(kp.parse(p1, NOW))); take(a, c, p1)
        t1 = NOW + HOUR
        p2 = a.page([a.laptop.entry(ended=t1, reason=1), a.phone.entry(label="phone")], [a.phone], made=t1)
        own.saw(kp.parse(p2, t1)); take(a, c, p2, t1)
        t2 = NOW + 2 * HOUR
        self.assertFalse(own.saw(kp.parse(mal_page(a, [], [(a.laptop.id, t2, 3)], t2, 99), t2)))
        t = NOW + 3 * HOUR
        mine = [a.phone.entry(label="phone")]
        take(a, c, a.page(mine, [a.phone], made=t, ends=own.ends_for(mine)), t)
        self.assertEqual(own.lines[a.laptop.id], (t1, 1))

    def test_1b_even_a_page_of_hers_never_replaces_a_line_that_her_device_has(self):
        a, own = self.ana, self.own
        t1 = NOW + HOUR
        own.saw(kp.parse(a.page([a.laptop.entry(ended=t1, reason=1), a.phone.entry(label="phone")], [a.phone], made=t1), t1))
        t2 = NOW + 2 * HOUR                                     # the copied phone key writes another end for the laptop
        own.saw(kp.parse(a.page([a.phone.entry(label="phone")], [a.phone], made=t2, ends=[(a.laptop.id, t2, 3)]), t2))
        self.assertEqual(own.lines[a.laptop.id], (t1, 1))

    def test_2_mal_s_pages_put_nothing_in_full_on_ana_s_device(self):
        a, own = self.ana, self.own
        own.saw(kp.parse(a.page([a.laptop.entry(), a.phone.entry(label="phone")], [a.laptop]), NOW))
        t = NOW
        for n in range(8):
            t += 6 * HOUR
            junk = [Card().entry(since=NOW - DAY, ended=t, reason=4, label="") for _ in range(28)]
            self.assertFalse(own.saw(kp.parse(mal_page(a, junk, [], t, 50 + n), t)))
        self.assertEqual(own.ever_in_full, {a.laptop.id, a.phone.id})
        mine = [a.laptop.entry(), a.phone.entry(label="phone", ended=t + HOUR, reason=3)]
        kp.parse(a.page(mine, [a.laptop], made=t + HOUR, ends=own.ends_for(mine)), t + HOUR)

    def test_3_a_page_fresh_for_one_second_does_not_bring_the_next_look_nearer(self):
        a = self.ana; c = rui_knows(a)
        take(a, c, a.page([a.laptop.entry(), a.phone.entry(label="phone")], [a.laptop]))
        t = NOW + HOUR
        take(a, c, a.page([a.laptop.entry(), a.phone.entry(label="phone")], [a.phone], made=t, fresh=1), t)
        self.assertEqual(kp.next_look(c, t + 1), t + kp.LOOK_EVERY // 2)

    def test_3b_more_than_four_keys_added_on_one_page_is_refused(self):
        a = self.ana; c = rui_knows(a)
        take(a, c, a.page([a.laptop.entry(), a.phone.entry(label="phone")], [a.laptop]))
        t = NOW + HOUR
        five = [Card().entry(since=NOW, label="x") for _ in range(5)]
        with self.assertRaises(kp.Refused) as e:
            take(a, c, a.page([a.laptop.entry(), a.phone.entry(label="phone")] + five, [a.phone], made=t), t)
        self.assertIn("adds more than 4 keys", str(e.exception))
        a.sequence -= 1; a.last = c.last_body
        take(a, c, a.page([a.laptop.entry(), a.phone.entry(label="phone")] + five[:4], [a.phone], made=t), t)

    def test_3c_a_first_page_may_list_more_than_four_keys(self):
        a = self.ana; c = rui_knows(a)
        take(a, c, a.page([a.laptop.entry()] + [Card().entry(label="x") for _ in range(6)], [a.laptop]))

    def test_4_the_words_lead_straight_to_ending_the_copied_key(self):
        a, own = self.ana, self.own
        mine = a.page([a.laptop.entry(), a.phone.entry(label="phone")], [a.laptop])
        h = hashlib.sha256(mine).digest()
        t = NOW + HOUR
        by_copy = a.page([a.laptop.entry(), a.phone.entry(label="phone"), Card().entry(since=NOW, label="x")], [a.phone], made=t)
        says = kp.check_own(by_copy, 1, h, own.own_keys)
        self.assertIn('your key "phone"', says)
        self.assertIn("end it now", says)
        by_mal = mal_page(a, [], [], t, 3)
        self.assertIn("not yours", kp.check_own(by_mal, 1, h, own.own_keys))


class V114(unittest.TestCase):
    """Version 1.1.4: security found that a card id alone proves nothing on Ana's own device, because the page says which
    signing key belongs to it. Mal, with only the Drive, writes Ana's card id beside his own signing key."""

    def setUp(self):
        self.ana = Ana()
        self.own = kp.Owner(own_keys=own_record(self.ana))

    def forged(self, made, sequence, ends=(), extra=()):
        """A page with the card id of Ana's laptop, Mal's signing key under it, signed by Mal."""
        a, mal = self.ana, Card()
        fake = kp.Entry(a.laptop.id, a.laptop.fp, mal.point, EVERY, NOW - DAY, 0, 0, 0, "laptop")
        body = kp.write_body(a.page_id, sequence, made, made + 7 * DAY, os.urandom(32), PLACE, RUI,
                             [fake, a.phone.entry(label="phone")] + list(extra), ends=ends)
        return kp.sign(body, [(a.laptop.id, mal.key)])

    def test_1_a_page_with_ana_s_card_id_and_mal_s_key_is_not_taken(self):
        a, own = self.ana, self.own
        own.saw(kp.parse(a.page([a.laptop.entry(), a.phone.entry(label="phone")], [a.laptop]), NOW))
        t = NOW + HOUR
        self.assertFalse(own.saw(kp.parse(self.forged(t, 99, ends=[(os.urandom(16), t, 4)]), t)))
        self.assertEqual(own.lines, {})

    def test_1b_attack_1_of_760_with_a_forged_card_id(self):
        """Ana ended her laptop key; Mal's forged page tries to change that end on her device, and Rui must not refuse her."""
        a, own = self.ana, self.own
        c = rui_knows(a, cards=[a.laptop, a.phone])
        p1 = a.page([a.laptop.entry(), a.phone.entry(label="phone")], [a.laptop])
        own.saw(kp.parse(p1, NOW)); take(a, c, p1)
        t1 = NOW + HOUR
        p2 = a.page([a.laptop.entry(ended=t1, reason=1), a.phone.entry(label="phone")], [a.phone], made=t1)
        own.saw(kp.parse(p2, t1)); take(a, c, p2, t1)
        a2, mal = self.ana, Card()                          # a forged page signed "as the phone", with Mal's point
        fake = kp.Entry(a.phone.id, a.phone.fp, mal.point, EVERY, NOW - DAY, 0, 0, 0, "phone")
        t2 = NOW + 2 * HOUR
        body = kp.write_body(a.page_id, 99, t2, t2 + DAY, os.urandom(32), PLACE, RUI, [fake], ends=[(a.laptop.id, t2, 3)])
        self.assertFalse(own.saw(kp.parse(kp.sign(body, [(a.phone.id, mal.key)]), t2)))
        t = NOW + 3 * HOUR
        mine = [a.phone.entry(label="phone")]
        take(a, c, a.page(mine, [a.phone], made=t, ends=own.ends_for(mine)), t)

    def test_1c_attack_2_of_760_with_a_forged_card_id(self):
        a, own = self.ana, self.own
        own.saw(kp.parse(a.page([a.laptop.entry(), a.phone.entry(label="phone")], [a.laptop]), NOW))
        t = NOW
        for n in range(8):
            t += 6 * HOUR
            junk = [Card().entry(since=NOW - DAY, ended=t, reason=4, label="") for _ in range(14)]
            self.assertFalse(own.saw(kp.parse(self.forged(t, 50 + n, extra=junk), t)))
        self.assertEqual(own.ever_in_full, {a.laptop.id, a.phone.id})

    def test_2_ana_s_real_key_is_not_blamed(self):
        a, own = self.ana, self.own
        mine = a.page([a.laptop.entry(), a.phone.entry(label="phone")], [a.laptop])
        says = kp.check_own(self.forged(NOW + HOUR, 3), 1, hashlib.sha256(mine).digest(), own.own_keys)
        self.assertNotIn('your key "laptop"', says)
        self.assertIn("not yours", says)

    def test_2b_a_key_of_hers_with_another_key_that_encrypts_is_not_hers(self):
        a, own = self.ana, self.own
        bad = a.laptop.entry(); bad.encrypt_fp = hashlib.sha256(b"Mal's key").digest()
        page = kp.parse(a.page([bad, a.phone.entry(label="phone")], [a.laptop]), NOW)
        self.assertEqual(kp.own_signers(page, own.own_keys), [])
        self.assertFalse(own.saw(page))

    def test_3_more_than_four_new_keys_leads_to_comparing_again(self):
        a = self.ana; c = rui_knows(a)
        take(a, c, a.page([a.laptop.entry(), a.phone.entry(label="phone")], [a.laptop]))
        t = NOW + HOUR
        with self.assertRaises(kp.Refused) as e:
            take(a, c, a.page([a.laptop.entry(), a.phone.entry(label="phone")] + [Card().entry(since=NOW, label="x") for _ in range(5)],
                              [a.phone], made=t), t)
        self.assertIn("Compare a card with this person again", str(e.exception))


if __name__ == "__main__":
    unittest.main()
