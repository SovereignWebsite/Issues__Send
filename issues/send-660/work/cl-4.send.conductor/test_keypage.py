"""Made-up key pages: the good ones must be taken, and every bad one refused or flagged, for the reason given.

Ana and Rui are made-up people. Every key is made fresh at each run, and none is kept.
Run: python3 -m unittest test_keypage.py   (from this folder)
"""
import os
import unittest

from cryptography.hazmat.primitives.asymmetric import ec
from cryptography.hazmat.primitives.serialization import Encoding, PublicFormat

import keypage as kp

NOW = 1798416000            # 28 December 2026, 00:00 UTC
DAY = kp.DAY
PLACE = "drive:1AnaKeyPageFileId"
RUI = os.urandom(16)        # Rui's card id: Rui reads Ana's page


def key():
    k = ec.generate_private_key(ec.SECP256R1())
    point = k.public_key().public_bytes(Encoding.X962, PublicFormat.UncompressedPoint)
    return os.urandom(16), point, k


def entry(card, uses=kp.USE_EVERYDAY, since=NOW - 100 * DAY, until=0, ended=0, reason=0, label="laptop"):
    return kp.Entry(card[0], card[1], uses, since, until, ended, reason, label)


class Ana:
    """Ana's side: one key page, in one place, that she changes over time."""

    def __init__(self):
        self.page_id = os.urandom(16)
        self.laptop = key()
        self.phone = key()
        self.sequence = 0

    def page(self, entries, signers, made=NOW, fresh=7 * DAY, for_whom=RUI, place=PLACE, flags=0, sequence=None):
        self.sequence = sequence or self.sequence + 1
        body = kp.write_body(self.page_id, self.sequence, made, made + fresh, place, for_whom, entries, flags)
        return kp.sign(body, [(s[0], s[2]) for s in signers])


def rui_knows(ana, state="compared"):
    c = kp.Contact()
    c.trusted[ana.laptop[0]] = (ana.laptop[1], state)
    return c


class Good(unittest.TestCase):
    def test_one_key_in_use(self):
        ana = Ana()
        c = rui_knows(ana)
        result = kp.read(ana.page([entry(ana.laptop)], [ana.laptop]), PLACE, RUI, c, NOW)
        self.assertEqual(result["facts"][ana.laptop[0]], ["in use", "compared"])
        self.assertEqual(kp.decide(ana.laptop[0], kp.USE_EVERYDAY, result, c)[0], "go")

    def test_for_everybody(self):
        ana = Ana()
        data = ana.page([entry(ana.laptop)], [ana.laptop], for_whom=bytes(16), flags=1)
        self.assertTrue(kp.read(data, PLACE, os.urandom(16), kp.Contact(), NOW)["fresh"])

    def test_the_same_page_twice(self):
        ana = Ana()
        c = rui_knows(ana)
        data = ana.page([entry(ana.laptop)], [ana.laptop])
        kp.read(data, PLACE, RUI, c, NOW)
        kp.read(data, PLACE, RUI, c, NOW + DAY)

    def test_ana_replaces_her_laptop_key_and_the_old_one_vouches(self):
        """The usual change: the old key still works, ends as 'replaced', and signs the page beside the new one."""
        ana = Ana()
        c = rui_knows(ana)
        kp.read(ana.page([entry(ana.laptop)], [ana.laptop]), PLACE, RUI, c, NOW)
        page = ana.page([entry(ana.laptop, ended=NOW + DAY, reason=1), entry(ana.phone, since=NOW + DAY)],
                        [ana.laptop, ana.phone], made=NOW + DAY)
        result = kp.read(page, PLACE, RUI, c, NOW + DAY)
        self.assertEqual(result["facts"][ana.laptop[0]][0], "ended:replaced")
        self.assertIn("vouched for by a key that you know", result["facts"][ana.phone[0]])
        self.assertEqual(kp.decide(ana.laptop[0], kp.USE_EVERYDAY, result, c)[0], "stop")

    def test_ana_loses_her_laptop_and_rui_s_next_file_does_not_go_to_the_old_key(self):
        """The story of part 3. The lost key vouches for nothing, so the new key stays 'new' until it is compared."""
        ana = Ana()
        c = rui_knows(ana)
        kp.read(ana.page([entry(ana.laptop)], [ana.laptop]), PLACE, RUI, c, NOW)
        page = ana.page([entry(ana.laptop, ended=NOW + DAY, reason=2), entry(ana.phone, since=NOW + DAY)],
                        [ana.phone], made=NOW + DAY)
        result = kp.read(page, PLACE, RUI, c, NOW + DAY)
        self.assertEqual(kp.decide(ana.laptop[0], kp.USE_EVERYDAY, result, c)[0], "stop")
        self.assertEqual(result["facts"][ana.phone[0]], ["in use", "new on this page"])
        self.assertEqual(kp.decide(ana.phone[0], kp.USE_EVERYDAY, result, c)[0], "say")
        self.assertEqual(kp.decide(ana.phone[0], kp.USE_MONEY, result, c)[0], "stop")


class MustFail(unittest.TestCase):
    """Each made-up page here must be refused, with the sentence named."""

    def setUp(self):
        self.ana = Ana()
        self.c = rui_knows(self.ana)
        self.good = self.ana.page([entry(self.ana.laptop)], [self.ana.laptop])

    def refused(self, data, says, place=PLACE, me=RUI, now=NOW, contact=None):
        contact = contact or self.c
        before = (contact.last_sequence, dict(contact.seen))
        with self.assertRaises(kp.Refused) as e:
            kp.read(data, place, me, contact, now)
        self.assertIn(says, str(e.exception))
        self.assertEqual(before, (contact.last_sequence, dict(contact.seen)), "a refused page changed what Rui keeps")

    def test_01_cut_short(self):
        self.refused(self.good[:-10], "cut short")

    def test_02_more_after_the_end(self):
        self.refused(self.good + b"\x00", "more after its end")

    def test_03_a_newer_version(self):
        self.refused(b"\x02" + self.good[1:], "newer page")

    def test_04_an_unknown_setting(self):
        self.refused(self.good[:1] + b"\x02" + self.good[2:], "does not know")

    def test_05_one_byte_changed_after_signing(self):
        bad = bytearray(self.good)
        bad[20] ^= 1                            # inside the sequence number
        self.refused(bytes(bad), "changed after it was signed")

    def test_06_signed_by_a_key_that_is_not_listed(self):
        mal = key()
        self.refused(self.ana.page([entry(self.ana.laptop)], [mal]), "does not list")

    def test_07_not_signed(self):
        body = kp.write_body(self.ana.page_id, 1, NOW, NOW + DAY, PLACE, RUI, [entry(self.ana.laptop)])
        self.refused(body + b"\x00", "not signed")

    def test_08_copied_to_another_place(self):
        self.refused(self.good, "copied from another place", place="drive:1MalsFile")

    def test_09_mal_makes_his_own_page_in_his_own_place(self):
        """Mal has the copied key: he can sign, but not write in Ana's place, and Rui only reads Ana's place."""
        kp.read(self.good, PLACE, RUI, self.c, NOW)
        mal_page = self.ana.page([entry(self.ana.laptop)], [self.ana.laptop], place="drive:1MalsFile")
        self.refused(mal_page, "not the place of this contact", place="drive:1MalsFile")

    def test_10_another_page_id_in_the_same_place(self):
        kp.read(self.good, PLACE, RUI, self.c, NOW)
        other = Ana()
        other.laptop = self.ana.laptop
        self.refused(other.page([entry(self.ana.laptop)], [self.ana.laptop], sequence=5), "another key page")

    def test_11_made_for_somebody_else(self):
        self.refused(self.good, "somebody else", me=os.urandom(16))

    def test_12_for_everybody_but_names_a_reader(self):
        self.refused(self.ana.page([entry(self.ana.laptop)], [self.ana.laptop], flags=1), "whom it is for")

    def test_13_an_old_page_put_back(self):
        """Question 2: whoever can write in Ana's Drive puts back the page from before the laptop was lost."""
        old = self.good
        kp.read(old, PLACE, RUI, self.c, NOW)
        new = self.ana.page([entry(self.ana.laptop, ended=NOW + DAY, reason=2), entry(self.ana.phone)],
                            [self.ana.phone], made=NOW + DAY)
        kp.read(new, PLACE, RUI, self.c, NOW + DAY)
        self.refused(old, "older than one you have already seen", now=NOW + 2 * DAY)

    def test_14_two_pages_with_one_number(self):
        kp.read(self.good, PLACE, RUI, self.c, NOW)
        fork = self.ana.page([entry(self.ana.laptop, label="other")], [self.ana.laptop], sequence=1)
        self.refused(fork, "same number")

    def test_15_an_ended_key_in_use_again(self):
        ended = self.ana.page([entry(self.ana.laptop, ended=NOW, reason=3), entry(self.ana.phone)], [self.ana.phone])
        kp.read(ended, PLACE, RUI, self.c, NOW)
        self.refused(self.ana.page([entry(self.ana.laptop), entry(self.ana.phone)], [self.ana.laptop]),
                     "in use again")

    def test_16_a_key_dropped_from_the_page(self):
        both = self.ana.page([entry(self.ana.laptop), entry(self.ana.phone)], [self.ana.laptop])
        kp.read(both, PLACE, RUI, self.c, NOW)
        self.refused(self.ana.page([entry(self.ana.phone)], [self.ana.phone]), "never drops one")

    def test_17_a_known_key_with_another_point(self):
        mal = key()
        self.refused(self.ana.page([(entry((self.ana.laptop[0], mal[1], None)))], [(self.ana.laptop[0], None, mal[2])]),
                     "not the key on this person's card")

    def test_18_one_key_twice(self):
        self.refused(self.ana.page([entry(self.ana.laptop), entry(self.ana.laptop)], [self.ana.laptop]), "twice")

    def test_19_dated_in_the_future(self):
        self.refused(self.ana.page([entry(self.ana.laptop)], [self.ana.laptop], made=NOW + 3 * DAY), "future")

    def test_20_fresh_for_too_long(self):
        self.refused(self.ana.page([entry(self.ana.laptop)], [self.ana.laptop], fresh=31 * DAY), "30 days")

    def test_21_ends_before_it_starts(self):
        self.refused(self.ana.page([entry(self.ana.laptop, until=NOW - 200 * DAY)], [self.ana.laptop]),
                     "ends before it starts")

    def test_22_an_end_with_no_reason(self):
        self.refused(self.ana.page([entry(self.ana.laptop, ended=NOW)], [self.ana.laptop]), "does not add up")

    def test_23_a_label_with_a_direction_character(self):
        self.refused(self.ana.page([entry(self.ana.laptop, label="pho\u202ene")], [self.ana.laptop]), "hidden")

    def test_24_an_unknown_use(self):
        self.refused(self.ana.page([entry(self.ana.laptop, uses=4)], [self.ana.laptop]), "use that this version")

    def test_25_no_keys(self):
        self.refused(self.ana.page([], [self.ana.laptop]), "no keys")

    def test_26_signed_twice_by_one_key(self):
        self.refused(self.ana.page([entry(self.ana.laptop)], [self.ana.laptop, self.ana.laptop]), "signed twice")


class Flagged(unittest.TestCase):
    """Pages that are taken, but must not say more than they can."""

    def setUp(self):
        self.ana = Ana()
        self.c = rui_knows(self.ana)

    def test_an_out_of_date_page_still_ends_keys_but_says_no_more(self):
        page = self.ana.page([entry(self.ana.laptop, uses=3)], [self.ana.laptop], fresh=DAY)
        result = kp.read(page, PLACE, RUI, self.c, NOW + 2 * DAY)
        self.assertFalse(result["fresh"])
        self.assertEqual(kp.decide(self.ana.laptop[0], kp.USE_EVERYDAY, result, self.c)[0], "say")
        self.assertEqual(kp.decide(self.ana.laptop[0], kp.USE_MONEY, result, self.c)[0], "stop")

    def test_a_handover_by_a_key_that_may_be_copied_vouches_for_nothing(self):
        """Mal has the copied laptop key and Ana's Drive: he adds his key and signs with the copied one."""
        mal = key()
        page = self.ana.page([entry(self.ana.laptop, ended=NOW, reason=3), entry(mal)], [self.ana.laptop, mal])
        result = kp.read(page, PLACE, RUI, self.c, NOW)
        self.assertNotIn("vouched for by a key that you know", result["facts"][mal[0]])
        self.assertEqual(kp.decide(mal[0], kp.USE_MONEY, result, self.c)[0], "stop")

    def test_money_needs_a_fresh_page_the_money_use_and_a_compared_key(self):
        page = self.ana.page([entry(self.ana.laptop)], [self.ana.laptop])
        result = kp.read(page, PLACE, RUI, self.c, NOW)
        self.assertEqual(kp.decide(self.ana.laptop[0], kp.USE_MONEY, result, self.c)[0], "stop")
        together = rui_knows(self.ana, "together")
        page = self.ana.page([entry(self.ana.laptop, uses=3)], [self.ana.laptop])
        result = kp.read(page, PLACE, RUI, together, NOW)
        self.assertEqual(kp.decide(self.ana.laptop[0], kp.USE_MONEY, result, together)[0], "stop")
        result = kp.read(page, PLACE, RUI, self.c, NOW)
        self.assertEqual(kp.decide(self.ana.laptop[0], kp.USE_MONEY, result, self.c)[0], "go")

    def test_past_its_end_date(self):
        page = self.ana.page([entry(self.ana.laptop, until=NOW - DAY)], [self.ana.laptop])
        result = kp.read(page, PLACE, RUI, self.c, NOW)
        self.assertEqual(kp.decide(self.ana.laptop[0], kp.USE_EVERYDAY, result, self.c)[0], "stop")

    def test_offline(self):
        """Question 3: the page does not answer. A picture goes on, with a sentence. Money stops."""
        self.assertEqual(kp.decide(self.ana.laptop[0], kp.USE_EVERYDAY, None, self.c)[0], "say")
        self.assertEqual(kp.decide(self.ana.laptop[0], kp.USE_MONEY, None, self.c)[0], "stop")

    def test_a_key_not_on_the_page(self):
        page = self.ana.page([entry(self.ana.laptop)], [self.ana.laptop])
        result = kp.read(page, PLACE, RUI, self.c, NOW)
        self.assertEqual(kp.decide(os.urandom(16), kp.USE_MONEY, result, self.c)[0], "stop")


if __name__ == "__main__":
    unittest.main()
