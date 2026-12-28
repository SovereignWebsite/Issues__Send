"""Attacks on version 1 of the key page (cl-4.send.conductor, #692), by cl-8.send.conductor.

Each test PASSES while the hole is there, so a fix makes it fail: then turn it
into a test that expects the refusal. Made-up names and keys only.
Run from this folder:  python3 -m pytest -q
"""
import pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "cl-4.send.conductor"))
import hashlib, os
import keypage as kp
from test_keypage import Ana, Card, rui_knows, take, NOW, DAY, HOUR, MIN, PLACE, RUI, EVERY, MONEY

def mal_page(ana, c, entries, mal, sequence, made=NOW + HOUR):
    """Mal has only write access to Ana's Drive file: he signs with a key of his own that he lists himself."""
    body = kp.write_body(ana.page_id, sequence, made, made + 7 * DAY, c.last_hash if sequence == c.last_sequence + 1 else os.urandom(32),
                         PLACE, RUI, entries)
    return kp.sign(body, [(mal.id, mal.key)])

def test_A_drive_only_self_signed_page_is_taken():
    ana = Ana(); c = rui_knows(ana)
    take(ana, c, ana.page([ana.laptop.entry()], [ana.laptop]))
    mal = Card()
    data = mal_page(ana, c, [ana.laptop.entry(), mal.entry(since=NOW)], mal, 2)
    take(ana, c, data, NOW + HOUR)                       # no signer known to Rui, still taken
    assert kp.decide(mal.id, EVERY, NOW + 2 * HOUR, NOW + 2 * HOUR, c)[0] == "say"

def test_B_drive_only_max_number_locks_ana_out():
    ana = Ana(); c = rui_knows(ana)
    take(ana, c, ana.page([ana.laptop.entry()], [ana.laptop]))
    mal = Card()
    take(ana, c, mal_page(ana, c, [ana.laptop.entry(ended=NOW, reason=3), mal.entry(since=NOW)], mal, 2 ** 32 - 1), NOW + HOUR)
    # Ana notices and writes a good page: Rui can never take it again
    good = ana.page([ana.laptop.entry(ended=NOW, reason=3), mal.entry(since=NOW, ended=NOW + 2 * HOUR, reason=3), ana.phone.entry(since=NOW)],
                    [ana.phone], made=NOW + 2 * HOUR, sequence=5, previous=os.urandom(32))
    try:
        take(ana, c, good, NOW + 2 * HOUR); assert False
    except kp.Refused as e:
        assert "older" in str(e)

def test_C_copied_everyday_key_widens_itself_to_money():
    ana = Ana(); c = rui_knows(ana)                      # Rui compared the laptop key, everyday only
    take(ana, c, ana.page([ana.laptop.entry(uses=EVERY)], [ana.laptop]))
    assert kp.decide(ana.laptop.id, MONEY, NOW, NOW, c)[0] == "stop"
    # whoever holds a copy of the laptop key (or Mal, as in A, signing with his own listed key) widens its uses
    take(ana, c, ana.page([ana.laptop.entry(uses=EVERY | MONEY)], [ana.laptop], made=NOW + HOUR), NOW + HOUR)
    assert kp.decide(ana.laptop.id, MONEY, NOW + HOUR, NOW + HOUR, c)[0] == "go"

def test_D_since_and_until_are_not_pinned():
    ana = Ana(); c = rui_knows(ana)
    take(ana, c, ana.page([ana.laptop.entry(until=NOW + DAY)], [ana.laptop]))
    take(ana, c, ana.page([ana.laptop.entry(until=0, since=1)], [ana.laptop], made=NOW + HOUR), NOW + HOUR)
    assert kp.decide(ana.laptop.id, EVERY, NOW + 2 * DAY, NOW + 2 * DAY, c)[0] in ("go", "say")

def test_E_use_with_both_bits_skips_every_money_rule():
    ana = Ana(); c = rui_knows(ana, state="together")   # not compared, everyday-only key
    take(ana, c, ana.page([ana.laptop.entry(uses=EVERY)], [ana.laptop]))
    assert kp.decide(ana.laptop.id, MONEY, NOW, NOW, c)[0] == "stop"
    assert kp.decide(ana.laptop.id, EVERY | MONEY, NOW, NOW, c)[0] == "go"

def test_H_lost_key_still_signs_pages():
    ana = Ana(); c = rui_knows(ana)
    take(ana, c, ana.page([ana.laptop.entry()], [ana.laptop]))
    take(ana, c, ana.page([ana.laptop.entry(ended=NOW, reason=2), ana.phone.entry(since=NOW)], [ana.phone], made=NOW + HOUR), NOW + HOUR)
    mal = Card()   # the thief of the lost laptop, with Drive access, signs page 3 with the lost key
    take(ana, c, ana.page([ana.laptop.entry(ended=NOW, reason=2), ana.phone.entry(since=NOW, ended=NOW + HOUR, reason=3), mal.entry(since=NOW)],
                          [ana.laptop], made=NOW + 2 * HOUR), NOW + 2 * HOUR)

def _flip_s(data):
    n = 0xFFFFFFFF00000000FFFFFFFFFFFFFFFFBCE6FAADA7179E84F3B9CAC2FC632551
    s = int.from_bytes(data[-32:], "big")
    return data[:-32] + (n - s).to_bytes(32, "big")

def test_F_malleable_signature_breaks_the_chain():
    ana = Ana(); c = rui_knows(ana)
    take(ana, c, ana.page([ana.laptop.entry()], [ana.laptop]))
    p2 = ana.page([ana.laptop.entry()], [ana.laptop], made=NOW + HOUR)
    take(ana, c, _flip_s(p2), NOW + HOUR)                 # Mal swaps s for n - s in the file: still valid, other hash
    p3 = ana.page([ana.laptop.entry()], [ana.laptop], made=NOW + 2 * HOUR)
    try:
        take(ana, c, p3, NOW + 2 * HOUR); assert False
    except kp.Refused as e:
        assert "does not follow" in str(e)
    # the same for Rui's other devices: the honest page 2 now differs from the one Rui kept
    try:
        take(ana, c, p2, NOW + 2 * HOUR); assert False
    except kp.Refused as e:
        assert "same number" in str(e)

def test_G_clock_set_back_after_a_look_revives_a_stale_page_for_money():
    ana = Ana(); c = rui_knows(ana)
    take(ana, c, ana.page([ana.laptop.entry(uses=EVERY | MONEY)], [ana.laptop], fresh=7 * DAY))
    real = NOW + 40 * DAY
    assert kp.decide(ana.laptop.id, MONEY, real, real, c)[0] == "stop"
    c.last_look = real                                   # the reader looked (fetch blocked) at the real time
    back = NOW + 6 * DAY                                 # clock set back, still after the latest "made"
    assert kp.decide(ana.laptop.id, MONEY, back, back, c)[0] == "go"
