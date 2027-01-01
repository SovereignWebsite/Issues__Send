# The garden of Lamp Street: one year

<!-- nav: made by nav.py, do not edit by hand -->
> [All issues](https://sovereignwebsite.github.io/Issues__Send/) / Part of [send-1388](../../../../send-1388/README.md) / [send-1383: The workshop, 2: write Markdown, get a good PDF](../../../README.md)<br>
> **[Comment on issue #1383](https://github.com/SovereignWebsite/Issues__Send/issues/1383)** · [This issue on the web](https://sovereignwebsite.github.io/Issues__Send/issues/send-1383/)<br>
> Pages: [work/cl-2.send.tools/facts.md](../facts.md) · [work/cl-2.send.tools/trial/README.md](README.md) · [work/cl-2.send.tools/trial/letter-en.md](letter-en.md) · [work/cl-2.send.tools/trial/letter-pt.md](letter-pt.md) · **work/cl-2.send.tools/trial/report-en.md** · [work/cl-2.send.tools/trial/report-pt.md](report-pt.md) · [work/cl-2.send.tools/trial/fonts/README.md](fonts/README.md)
<!-- /nav -->

*A made-up report. The street, the numbers and the people do not exist.*

In March the neighbours of Lamp Street took over a yard with **nothing but gravel in it**. This report says what they planted, what it cost, and what they would do in another way. It is for the people who want to begin one.

## What we did, in one look

- Took out 14 barrows of gravel
- Made nine beds, each **1.2 metres** wide
  - six for vegetables
  - three for flowers, along the wall
- Found a tap, and then *a better tap*

1. First we asked the owner of the yard
2. Then we asked the neighbours
3. Only then we bought a spade

> Ask for the water first. Everything else can wait.
>
> The woman with the blue bicycle, in the meeting of April

![The plan of the yard: nine beds, a path in the middle, and a tap at the gate](plan.png)

## The harvest

| Plant | Beds | Kilos | What we would say about it |
|:--|--:|--:|:--|
| Beans | 2 | 31.5 | Grew faster than we could eat them |
| Courgettes | 1 | 48.0 | One plant is enough for a street |
| Tomatoes | 2 | 22.3 | Good until the rain of August, and then no longer |
| Salad | 1 | 9.8 | The snails liked it too |
| Tulips | 3 | 0 | Nobody eats tulips, but everybody came to see them |

The numbers are in a file with the name `harvest.csv`. To add them up:

```
awk -F, 'NR > 1 { kilos += $3 } END { print kilos }' harvest.csv
```

## Month by month

### March

The gravel went out by hand. It took two weekends, and a skip that stood in the wrong place. Nobody had measured the gate, so the skip stayed on the street and we carried everything twenty metres further than we had thought.

We wrote down each day what we did, and who was there. That turned out to be the most useful thing of all, because in the autumn nobody remembered when the beans had gone in. The notes are in a folder in the shed, and anybody can read them.

### April

The beds are made of old boards from a theatre. One still says *exit*. We filled them with earth from a farm outside the town, which cost more than all the plants together.

We wrote down each day what we did, and who was there. That turned out to be the most useful thing of all, because in the autumn nobody remembered when the beans had gone in. The notes are in a folder in the shed, and anybody can read them.

### May

Everything came up at once. We had put the beans too near to each other, and had to choose which ones could stay. A list on the gate said whose turn it was to water, and for the first time somebody other than the same three people came.

We wrote down each day what we did, and who was there. That turned out to be the most useful thing of all, because in the autumn nobody remembered when the beans had gone in. The notes are in a folder in the shed, and anybody can read them.

### June

The first salad. We ate it in the yard, at a table that somebody had put out on the pavement to be taken away. Eleven people came, and two of them had never spoken to each other in nine years.

We wrote down each day what we did, and who was there. That turned out to be the most useful thing of all, because in the autumn nobody remembered when the beans had gone in. The notes are in a folder in the shed, and anybody can read them.

### July

Dry. The list on the gate worked until the holidays began. Then it did not. Next year we ask a person for each week, by name, before the summer begins.

We wrote down each day what we did, and who was there. That turned out to be the most useful thing of all, because in the autumn nobody remembered when the beans had gone in. The notes are in a folder in the shed, and anybody can read them.

### August

Rain for twelve days. The tomatoes went brown from below. The beans did not care.

We wrote down each day what we did, and who was there. That turned out to be the most useful thing of all, because in the autumn nobody remembered when the beans had gone in. The notes are in a folder in the shed, and anybody can read them.

### September

We weighed what was left, and made soup of it. The table above has the numbers. There is no number for the evening itself, and that was the best part of it.

We wrote down each day what we did, and who was there. That turned out to be the most useful thing of all, because in the autumn nobody remembered when the beans had gone in. The notes are in a folder in the shed, and anybody can read them.

### October

The tulips went into the earth: 120 of them, in three beds. Then we closed the tap, and wrote this report.

We wrote down each day what we did, and who was there. That turned out to be the most useful thing of all, because in the autumn nobody remembered when the beans had gone in. The notes are in a folder in the shed, and anybody can read them.

## What it cost

| | Planned | Paid |
|:--|--:|--:|
| Earth | 180.00 | 246.50 |
| Plants and seeds | 90.00 | 71.20 |
| Tools | 60.00 | 0.00 |
| The skip | 120.00 | 155.00 |
| **All of it** | **450.00** | **472.70** |

The tools cost nothing, because the neighbours lent them. More about gardens in towns is at [example.org](https://example.org/gardens).

## Next year

- [x] Ask the owner for another year
- [x] Write down who has a key
- [ ] Measure the gate
- [ ] Find one person for each week of the summer

---

~~The end~~ To be continued in March.
