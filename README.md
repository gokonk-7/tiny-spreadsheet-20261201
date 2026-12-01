# Tiny Spreadsheet

[![make.fun](https://make.fun/badge/tiny-spreadsheet-01-run-20261201.svg)](https://make.fun/bounty/tiny-spreadsheet-01-run-20261201)
[![rank](https://make.fun/badge/tiny-spreadsheet-01-run-20261201/gokonk-7/tiny-spreadsheet-20261201/rank.svg)](https://make.fun/bounty/tiny-spreadsheet-01-run-20261201)
[![reward](https://make.fun/badge/tiny-spreadsheet-01-run-20261201/gokonk-7/tiny-spreadsheet-20261201/reward.svg)](https://make.fun/bounty/tiny-spreadsheet-01-run-20261201)

Entry for the make.fun bounty "Build a tiny spreadsheet, 1 December 2026": a
spreadsheet program that answers workbook instances (50–200 cells) with a subset
of make.fun formulas.

`main.ts` (Node 22, stdlib only) reads every workbook in the input directory
(`<id>/workbook.txt`, one `REF<TAB>content` line per cell, `=` prefix for
formulas) and writes `<id>/values.txt` with one `REF<TAB>value` line per formula
cell. It supports cell references and ranges, arithmetic and comparison
operators, string concatenation, and the functions SUM, AVERAGE, MIN, MAX,
COUNT, IF, VLOOKUP, INDEX, MATCH, CONCAT, LEFT, RIGHT, LEN, DATE, YEAR, MONTH
and DAY, with Excel-style error values (`#DIV/0!`, `#VALUE!`, `#REF!`, `#N/A`,
`#NUM!`, `#NAME?`, `#CIRC!`).

Local tests: 10/10 practice instances (801/801 cells) and 30/30 additional
instances (1,829/1,829 cells) match the reference generator exactly.

## Run

```sh
MAKEFUN_INPUT_DIR=kit/practice/input MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

Built for [make.fun](https://make.fun/?ref=sqj6a0rx).
