"""Synthetic settings only. Run with python3 tools/test_toggles.py."""
from copy import deepcopy
from datetime import date
from itertools import product
import json
import unittest

from check_toggles import SOURCE, STATES, preview, unique, validate

TODAY = date(2026, 12, 23)


class Toggles(unittest.TestCase):
    def setUp(self):
        self.data = validate(json.loads(SOURCE.read_text(encoding='utf8'), object_pairs_hook=unique))
        self.row = self.data['toggles']['vaults']

    def test_one_file_different_deployments(self):
        for place, answer in [('production', False), ('dev', True), ('ternfold', True), ('orchard', False)]:
            self.assertEqual(preview(self.data, 'brand-examples', place, 'tab', True, TODAY), answer)
        self.assertFalse(preview(self.data, 'brand-examples', 'dev', 'tab', False, TODAY))
        self.assertFalse(preview(self.data, 'vaults', 'dev', 'device', True, TODAY))

    def test_all_state_combinations(self):
        for a, b, c, person in product(STATES, STATES, STATES, [False, True]):
            self.row['deployment']['dev'], self.row['mode']['service'], self.row['audience'] = a, b, c
            expected = min(map(STATES.index, [a, b, c])) >= (1 if person else 2)
            self.assertEqual(preview(self.data, 'vaults', 'dev', 'service', person, TODAY), expected)

    def test_invalid_catalogues(self):
        for field, bad in [('owner', '  '), ('removeBy', '2027-02-29'), ('audience', True),
                           ('mode', {}), ('deployment', {}), ('extra', 'anything')]:
            data = deepcopy(self.data)
            data['toggles']['vaults'][field] = bad
            with self.assertRaises(ValueError):
                validate(data)
        for field in ('owner', 'removeBy'):
            data = deepcopy(self.data)
            del data['toggles']['vaults'][field]
            with self.assertRaises(ValueError):
                validate(data)
        with self.assertRaises(ValueError):
            validate(self.data, {'vaults'})
        with self.assertRaises(ValueError):
            json.loads('{"mode":1,"mode":2}', object_pairs_hook=unique)

    def test_unknown_or_expired(self):
        for feature, place, mode, day in [('absent','dev','service',TODAY), ('vaults','new','service',TODAY),
                                         ('vaults','dev','new',TODAY), ('vaults','dev','service',date(2027,2,1))]:
            self.assertFalse(preview(self.data, feature, place, mode, True, day))


if __name__ == '__main__':
    unittest.main()
