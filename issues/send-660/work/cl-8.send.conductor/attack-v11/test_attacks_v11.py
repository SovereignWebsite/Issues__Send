"""Attacks on version 1.1 of the key page (cl-4.send.conductor, on dev from #701), by cl-8.send.conductor.

Each test PASSES while the hole is there, so a fix makes it fail: then turn it
into a test that expects the refusal. Made-up names and keys only.
Run from this folder:  python3 -m pytest -q -p no:cacheprovider
"""
import pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "cl-4.send.conductor"))
import unittest

import keypage as kp
from test_keypage import Ana, Card, rui_knows, take, NOW, DAY, HOUR, EVERY, MONEY, PLACE, RUI


class HolesV11(unittest.TestCase):

    def test_1_a_look_with_the_clock_set_back_forgets_the_last_look_and_money_goes_on_a_stale_page(self):
        """G: read() sets last_look = now, so a look made after the clock is set back lowers it again."""
        ana = Ana(); c = rui_knows(ana)
        data = ana.page([ana.laptop.entry(uses=EVERY | MONEY)], [ana.laptop])      # fresh until NOW + 7 days
        take(ana, c, data)
        later = NOW + 20 * DAY                                                    # Rui looks: the page is stale
        take(ana, c, data, later)
        self.assertEqual(kp.decide(ana.laptop.id, MONEY, later, later, c)[0], "stop")
        back = NOW + 6 * DAY                                                      # clock set back
        self.assertEqual(kp.decide(ana.laptop.id, MONEY, back, back, c)[0], "stop")   # G catches it ...
        take(ana, c, data, back)                                                  # ... until one more look, same stale page
        self.assertEqual(kp.decide(ana.laptop.id, MONEY, back, back, c)[0], "go")     # money goes on a page 20 days stale

    def test_1b_even_a_refused_look_lowers_the_last_look(self):
        ana = Ana(); c = rui_knows(ana)
        take(ana, c, ana.page([ana.laptop.entry(uses=EVERY | MONEY)], [ana.laptop]))
        c.last_look = NOW + 20 * DAY
        back = NOW + 6 * DAY
        with self.assertRaises(kp.Refused):
            kp.read(b"junk", PLACE, RUI, c, back)
        self.assertEqual(kp.decide(ana.laptop.id, MONEY, back, back, c)[0], "go")

    def test_2_a_copied_key_fills_the_page_and_ana_can_never_add_a_key_again(self):
        """Keys never leave, and a page lists at most 16: one page from a copied key locks the page for good."""
        ana = Ana(); c = rui_knows(ana)
        take(ana, c, ana.page([ana.laptop.entry(), ana.phone.entry(label="phone")], [ana.laptop]))
        junk = [Card().entry(since=NOW, label="x") for _ in range(14)]
        take(ana, c, ana.page([ana.laptop.entry(), ana.phone.entry(label="phone")] + junk, [ana.laptop], made=NOW + HOUR), NOW + HOUR)
        ended = [kp.Entry(j.card_id, j.encrypt_fp, j.point, j.uses, j.since, j.until, NOW + 2 * HOUR, 3, j.label) for j in junk]
        new = Card()
        mine = [ana.laptop.entry(ended=NOW + 2 * HOUR, reason=3), ana.phone.entry(label="phone")]
        with self.assertRaises(kp.Refused) as e:            # 17 keys: too many
            take(ana, c, ana.page(mine + ended + [new.entry(since=NOW + 2 * HOUR)], [ana.phone], made=NOW + 2 * HOUR), NOW + 2 * HOUR)
        self.assertIn("too many", str(e.exception))
        with self.assertRaises(kp.Refused) as e:            # dropping an ended junk key to make room: refused
            take(ana, c, ana.page(mine + ended[1:] + [new.entry(since=NOW + 2 * HOUR)], [ana.phone], made=NOW + 2 * HOUR), NOW + 2 * HOUR)
        self.assertIn("never drops", str(e.exception))

    def test_3_a_key_past_its_until_date_still_signs_and_adds_keys(self):
        """'Only keys in use sign': a key whose until has passed is refused by decide(), yet it still signs pages."""
        ana = Ana(); c = rui_knows(ana)
        take(ana, c, ana.page([ana.laptop.entry(until=NOW + HOUR), ana.phone.entry(label="phone")], [ana.laptop]))
        t = NOW + 10 * DAY
        self.assertEqual(kp.decide(ana.laptop.id, EVERY, t, t, c)[0], "stop")       # the key is over for everything
        mal = Card()
        take(ana, c, ana.page([ana.laptop.entry(until=NOW + HOUR), ana.phone.entry(label="phone", ended=t, reason=2),
                               mal.entry(since=t)], [ana.laptop], made=t), t)
        self.assertEqual(kp.decide(ana.phone.id, EVERY, t + 1, t + 1, c)[0], "stop")  # Ana's good key ended by the old one
        self.assertEqual(kp.decide(mal.id, EVERY, t + 1, t + 1, c)[0], "say")         # Mal's key goes for everyday

    def test_4_a_key_for_money_only_opens_pictures(self):
        """The uses bit for everyday is never read by decide(): narrowing a key to money only does not stop everyday."""
        ana = Ana(); c = rui_knows(ana)
        take(ana, c, ana.page([ana.laptop.entry(uses=MONEY)], [ana.laptop]))
        self.assertEqual(kp.decide(ana.laptop.id, EVERY, NOW, NOW, c)[0], "go")


if __name__ == "__main__":
    unittest.main()
