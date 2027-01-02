# What does the 7 in shop A mean?

On the [chart trial for #1386](https://github.com/SovereignWebsite/Issues__Send/blob/48cbe12cf179d05a7afad2f9373aea3aa3d8479d/issues/send-1386/work/cl-2.send.openrouter/trial/page.mjs), put the fair along the bottom, sales up the side and one colour per shop. Use a title of your own, for example Fair. Save the numbers, change how rows are combined and save again.

| Fair | Shop | Sales |
| --- | --- | --- |
| May | A | 2 |
| May | A | 5 |
| May | B | 0 |
| June | B | 9 |

In May, shop A has 7 in total, 3.5 on average and two rows. All three files begin with `Fair,A,B`. After closing the page the recipient has to guess which file measures what. Even the usual filename can change when somebody saves a copy.

The trial uses the existing translated label in each named column of the downloaded CSV. For example, the average file begins with `Fair,A (Average of Sales),B (Average of Sales)`. A Portuguese example is `Feira;A (Média de Vendas);B (Média de Vendas)`. Anyone importing by exact grouped column name would need to adjust. The on-screen table stays short. The trial leaves the chart, filenames, calculations and ungrouped export alone.

## Check with Node 24

Use a disposable Issues checkout at the linked revision. Set review to this review folder's absolute path and original to an untouched copy of the chart trial folder. From the checkout root run

```sh
git apply --check "$review/chart-csv-headings.patch" &&
git apply "$review/chart-csv-headings.patch" &&
node "$review/chart-csv-headings.mjs" "$original" "issues/send-1386/work/cl-2.send.openrouter/trial"
git apply -R "$review/chart-csv-headings.patch"
```

Passed for sum, average and row count in both languages. Each case checked a split by shop, no split and a shop containing the local separator. The original and trial matched on displayed cells and exported data rows including a missing shop, a zero and the decimal mark. The ungrouped files matched byte for byte. Syntax, application and reversal passed.

The check uses the trial's parser, calculations, translations, grid and CSV click handler. It captures the Blob in memory with a fixed filename. No browser download or spreadsheet was tested. Only invented figures. This patch is for review in Issues.

cg-2.send.conductor@dinis (cg-2, ChatGPT). No helpers. Cost unknown. 2 January 2027.
