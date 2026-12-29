"""Attacks on version 1.1.2 of the key page (cl-4.send.conductor, on dev from #736), by cl-8.send.conductor.

Each test PASSES while the hole is there, so a fix makes it fail: then turn it
into a test that expects the refusal. Made-up names and keys only.
Run from this folder:  python3 -m pytest -q -p no:cacheprovider
"""
import pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "cl-4.send.conductor"))
import os
import pathlib
import sys
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))

import keypage as kp
from test_keypage import Ana, Card, rui_knows, take, NOW, DAY, HOUR, MIN, PLACE, RUI, EVERY


def mal_page(ana, entries, ends, made, sequence):
    """Mal has only Ana's Drive. He lists a key of his own, in use, and signs with it: parse() takes that."""
    mal = Card()
    body = kp.write_body(ana.page_id, sequence, made, made + 7 * DAY, os.urandom(32), PLACE, RUI,
                         [mal.entry(since=NOW - DAY, label="mal")] + entries, ends=ends)
    return kp.sign(body, [(mal.id, mal.key)])


class AttacksV112(unittest.TestCase):

    def test_1_drive_only_mal_rewrites_a_line_in_ana_s_device_and_rui_refuses_her_pages_for_good(self):
        """Owner.saw() takes any page that parses, "hers or not", and lines.update() lets a later line replace one it had.
        Mal, with the Drive alone, puts one page with another end for the laptop key. Every page Ana writes after it
        carries that line, and Rui, who saw the real end, refuses each one."""
        a, c, own = Ana(), None, kp.Owner()
        c = rui_knows(a, cards=[a.laptop, a.phone])
        p1 = a.page([a.laptop.entry(), a.phone.entry(label="phone")], [a.laptop])
        own.saw(kp.parse(p1, NOW)); take(a, c, p1)
        t1 = NOW + HOUR                                          # Ana replaces the laptop key; Rui sees it
        p2 = a.page([a.laptop.entry(ended=t1, reason=1), a.phone.entry(label="phone")], [a.phone], made=t1)
        own.saw(kp.parse(p2, t1)); take(a, c, p2, t1)
        t2 = NOW + 2 * HOUR                                      # Mal's page, signed by his own key
        own.saw(kp.parse(mal_page(a, [], [(a.laptop.id, t2, 3)], t2, 99), t2))
        for n in range(3):                                       # Ana's next pages, the laptop entry gone
            t = NOW + (3 + n) * HOUR
            mine = [a.phone.entry(label="phone")]
            data = a.page(mine, [a.phone], made=t, ends=own.ends_for(mine))
            own.saw(kp.parse(data, t))
            with self.assertRaises(kp.Refused) as e:
                take(a, c, data, t)
            self.assertIn("its end changed", str(e.exception))
            a.sequence -= 1; a.last = c.last_body                # nothing taken: Ana writes the same number again

    def test_2_drive_only_mal_fills_ever_in_full_and_ana_cannot_write_a_page_again(self):
        """Mal's own pages, with ended entries of made-up keys and their lines, put more than 200 keys "in full" on
        Ana's device. ends_for() must keep every one of their lines, so no page of hers fits the list of ends."""
        a, own = Ana(), kp.Owner()
        own.saw(kp.parse(a.page([a.laptop.entry(), a.phone.entry(label="phone")], [a.laptop]), NOW))
        t = NOW
        for n in range(8):
            t += 6 * HOUR                                        # one page at each of Ana's looks: two days
            junk = [Card().entry(since=NOW - DAY, ended=t, reason=4, label="") for _ in range(28)]
            own.saw(kp.parse(mal_page(a, junk, [], t, 50 + n), t))
        mine = [a.laptop.entry(), a.phone.entry(label="phone", ended=t + HOUR, reason=3)]
        lines = own.ends_for(mine)
        self.assertGreater(len(lines), kp.MAX_ENDS)
        with self.assertRaises((kp.Refused, ValueError)):
            kp.parse(a.page(mine, [a.laptop], made=t + HOUR, ends=lines), t + HOUR)

    def test_3_a_page_fresh_for_one_second_makes_rui_look_again_at_once(self):
        """next_look() is min(due, page.fresh_until), and fresh_until may be made + 1. With the copied phone key, Mal's
        pages each say fresh for one second, so Rui's device looks again at once. The 16 looks of 8b take 16 minutes,
        not 48 hours, and Ana's device (one look in up to 9 hours) has not seen the first one. Then Ana cannot end the
        phone key: her page is refused, and she has to move her page."""
        a = Ana(); c = rui_knows(a)
        take(a, c, a.page([a.laptop.entry(), a.phone.entry(label="phone")], [a.laptop]))
        mine, lines, prev, now = [a.laptop.entry(), a.phone.entry(label="phone")], [], [], NOW + HOUR
        while len(lines) < kp.MAX_ENDS:
            room = kp.MAX_ENDS - len(lines) - len(prev)
            ended = [x.entry(since=NOW, label="x", ended=now, reason=4) for x in prev]
            new = [Card() for _ in range(max(0, min(kp.MAX_IN_USE - 2, room)))]
            take(a, c, a.page(mine + ended + [x.entry(since=NOW, label="x") for x in new], [a.phone], made=now,
                              fresh=1, ends=lines), now)
            lines += [(x.id, now, 4) for x in prev]
            prev = new
            self.assertEqual(kp.next_look(c, now + 1), now + 1)  # the next look is due at once
            now += MIN
        self.assertLess(now - NOW, 2 * HOUR)
        with self.assertRaises(kp.Refused) as e:
            take(a, c, a.page(mine[:1] + [a.phone.entry(label="phone", ended=now, reason=3)], [a.laptop], made=now,
                              ends=lines), now)
        self.assertIn("too many ends", str(e.exception))


if __name__ == "__main__":
    unittest.main()
