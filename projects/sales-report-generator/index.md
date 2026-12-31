---
title: Sales Report Generator
summary: >-
  Generates sample sales records, analyses them, and writes a ranked product report to files.
category: apis-and-data
difficulty: intermediate
tech:
- Node.js
- JavaScript
- CSV
date: 2026-12
status: tested
statusNote: Runs from the terminal.
number: 10
problem: Raw order rows do not show which products earn money.
solution: Three scripts create the data, analyse it, and write a report that can be shared.
flow:
- app: Generator
  does: Creates 100 sample orders
- app: CSV file
  does: Stores the records
- app: Analysis
  does: Calculates revenue, cost, profit and margin
- app: Report files
  does: Ranked CSV and a text summary
highlights:
- Ranks 10 products by revenue.
- 'Writes two outputs: a CSV for further work and a plain text summary for reading.'
limits:
- The sales data is randomly generated.
contribution: >-
  I described the requirements and constraints in a written prompt, an AI assistant wrote the code from
  it, and I ran the program and checked the output. The full prompt is in the write-up.
images:
- src: ./analysis.png
  alt: Terminal showing total orders, revenue, profit and margin
  caption: The analysis in the terminal.
- src: ./summary.png
  alt: Text report with sales overview and best and worst products
  caption: The generated business summary.
links:
  loom:
  - https://www.loom.com/share/5a977072940142bd9f81cd291f1fe4f3
  docs: https://docs.google.com/document/d/1eE40DoIOiJAc97yQKfEOyji2ZcEs9gYCJfgpR9m3w_8/edit
---

The project was built in three phases. The first creates the data, the second analyses it in the console, and the third turns the analysis into files.
