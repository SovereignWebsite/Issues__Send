"""Attacks on version 1.1.1 of the key page (cl-4.send.conductor, dev 10f0523), by cl-8.send.conductor.

Each test PASSES while the hole is there, so a fix makes it fail: then turn it
into a test that expects the refusal. Made-up names and keys only.
Run from this folder:  python3 -m pytest -q -p no:cacheprovider
"""
import pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "cl-4.send.conductor"))
import unittest

import keypage as kp
from test_keypage import Ana, Card, rui_knows, take, NOW, DAY, HOUR, PLACE, RUI, EVERY, MONEY


class AttacksV111(unittest.TestCase):

    def test_1_refused_looks_do_not_count_so_a_clock_set_back_revives_a_stale_page_for_money(self):
        """Mal has the copied laptop key and Ana's Drive. Ana ends the laptop key; Mal breaks every page after that. Rui's
        device keeps looking (and failing) for 20 days, but only a taken page moves last_look. Then Rui's clock is set back
        to day 3: nothing looks wrong, the page of day 0 looks fresh, and the ended key moves money."""
        a = Ana(); c = rui_knows(a)
        take(a, c, a.page([a.laptop.entry(uses=EVERY | MONEY), a.phone.entry(label="phone")], [a.laptop]))
        a.page([a.laptop.entry(uses=EVERY | MONEY, ended=NOW + DAY, reason=3), a.phone.entry(label="phone")],
               [a.phone], made=NOW + DAY)                        # Ana's end: Mal replaces it in the Drive with junk
        for d in range(1, 21):
            with self.assertRaises(kp.Refused):
                kp.read(b"junk", PLACE, RUI, c, NOW + d * DAY)
        self.assertEqual(c.last_try, NOW + 20 * DAY)              # the device did look on day 20
        real = NOW + 20 * DAY
        self.assertEqual(kp.decide(a.laptop.id, MONEY, real, real, c)[0], "stop")
        back = NOW + 3 * DAY                                      # the clock set back, after the looks
        self.assertEqual(kp.decide(a.laptop.id, MONEY, back, back, c)[0], "go")

    def test_2_a_money_only_key_opens_a_picture_when_the_clock_looks_wrong(self):
        a = Ana(); c = rui_knows(a)
        take(a, c, a.page([a.laptop.entry(), a.phone.entry(uses=MONEY, label="bank")], [a.laptop]))
        c.last_look = NOW + 30 * DAY                              # a look once made with the clock far ahead
        self.assertEqual(kp.decide(a.phone.id, EVERY, NOW, NOW, c)[0], "say")

    def test_3_an_ended_money_only_key_opens_a_picture_received_before_its_end(self):
        a = Ana(); c = rui_knows(a)
        take(a, c, a.page([a.laptop.entry(), a.phone.entry(uses=MONEY, label="bank")], [a.laptop]))
        t = NOW + HOUR
        take(a, c, a.page([a.laptop.entry(), a.phone.entry(uses=MONEY, label="bank", ended=t, reason=3)], [a.laptop], made=t), t)
        self.assertEqual(kp.decide(a.phone.id, EVERY, t - 1, t + 1, c)[0], "say")

    def test_4_a_key_that_was_never_compared_vouches_as_if_compared(self):
        """The phone card came 'together', not compared. Once seen, the phone signs a page adding Mal's key, and Rui is
        told that a key he checked with Ana added it."""
        a = Ana(); c = rui_knows(a)
        c.trusted[a.phone.id] = (a.phone.spki, a.phone.point, "together")
        take(a, c, a.page([a.laptop.entry(), a.phone.entry(label="phone")], [a.laptop]))
        mal, t = Card(), NOW + HOUR
        take(a, c, a.page([a.laptop.entry(), a.phone.entry(label="phone"), mal.entry(since=t, label="new")],
                          [a.phone], made=t), t)
        self.assertIn("added by a key that you checked", kp.decide(mal.id, EVERY, t, t, c)[1])


if __name__ == "__main__":
    unittest.main()
