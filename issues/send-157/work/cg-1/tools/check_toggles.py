"""Validate a public proposal. Preview decisions without reading browser state."""
import argparse
from datetime import date
import json
from pathlib import Path
import re

SOURCE = Path(__file__).resolve().parents[1] / 'website/data/toggles.json'
MODES = {'tab', 'device', 'google', 'service'}
STANDARD = {'dev', 'qa', 'production'}
STATES = ('off', 'some', 'all')


def require(ok, message):
    if not ok:
        raise ValueError(message)


def unique(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result, 'Duplicate field: ' + key)
        result[key] = value
    return result


def fields(obj, names, label):
    require(isinstance(obj, dict) and set(obj) == names, label + ': check fields')


def slug(value):
    return isinstance(value, str) and re.fullmatch('[a-z][a-z0-9-]*', value)


def validate(data, features=None):
    fields(data, {'schema', 'customers', 'toggles'}, 'catalogue')
    require(type(data['schema']) is int and data['schema'] == 1, 'Unknown schema')
    customers = data['customers']
    require(isinstance(customers, list) and all(map(slug, customers)), 'Bad customer names')
    require(len(set(customers)) == len(customers) and STANDARD.isdisjoint(customers),
            'A deployment name is used twice')
    rows = data['toggles']
    require(isinstance(rows, dict) and len(rows) >= 3, 'Expected at least three toggles')
    for name, row in rows.items():
        require(slug(name) and (features is None or name in features), 'Unknown feature: ' + name)
        fields(row, {'purpose', 'owner', 'removeBy', 'deployment', 'mode', 'audience'}, name)
        for key in ('purpose', 'owner', 'removeBy'):
            require(isinstance(row[key], str) and row[key].strip(), name + ': missing ' + key)
        try:
            day = date.fromisoformat(row['removeBy'])
            require(day.isoformat() == row['removeBy'], 'Expected YYYY-MM-DD')
        except ValueError as error:
            raise ValueError(name + ': invalid removal date') from error
        fields(row['deployment'], STANDARD.union(customers), name + ' deployment')
        fields(row['mode'], MODES, name + ' mode')
        states = [row['audience'], *row['deployment'].values(), *row['mode'].values()]
        require(all(v in STATES for v in states), name + ': unknown state')
    return data


def preview(data, feature, deployment, mode, opted_in, today):
    """Use validated data. The same preview group applies to all three axes."""
    row = data['toggles'].get(feature)
    if not row or today >= date.fromisoformat(row['removeBy']):
        return False
    states = [row['deployment'].get(deployment, 'off'), row['mode'].get(mode, 'off'), row['audience']]
    return all(s == 'all' or (s == 'some' and opted_in is True) for s in states)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--file', type=Path, default=SOURCE)
    parser.add_argument('--features', type=Path)
    parser.add_argument('--on', type=date.fromisoformat, default=date.today())
    args = parser.parse_args()
    names = None
    if args.features:
        sections = json.loads(args.features.read_text(encoding='utf8'))['sections']
        names = {f['id'] for section in sections for f in section['features'] if 'id' in f}
    data = validate(json.loads(args.file.read_text(encoding='utf8'), object_pairs_hook=unique), names)
    for name, row in data['toggles'].items():
        require(args.on < date.fromisoformat(row['removeBy']), name + ': removal due')
        for place in row['deployment']:
            for mode in row['mode']:
                flags = [preview(data, name, place, mode, group, args.on) for group in (False, True)]
                print(name, place, mode, STATES[sum(flags)])


if __name__ == '__main__':
    try:
        main()
    except ValueError as error:
        raise SystemExit(str(error))
