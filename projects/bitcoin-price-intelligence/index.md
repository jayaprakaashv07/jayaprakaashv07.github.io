---
title: Bitcoin Price Intelligence
summary: >-
  A Node.js script that polls the CoinGecko API, keeps a price history in CSV, and reports highs, lows,
  averages and threshold alerts.
category: apis-and-data
difficulty: intermediate
tech:
- Node.js
- JavaScript
- CoinGecko API
- CSV
date: '2026-11-30'
status: tested
statusNote: Runs from the terminal.
number: 9
featured: true
order: 5
problem: >-
  A single price check says little. Seeing a trend needs a history that survives restarts and failed requests.
solution: >-
  The script fetches the price in INR and USD on a repeating schedule, appends each result to a CSV file,
  and compares it with everything recorded so far.
flow:
- app: CoinGecko API
  does: Returns the price in INR and USD
- app: Validation
  does: Rejects failed or invalid responses
- app: CSV file
  does: Stores each price with a timestamp
- app: Analysis
  does: Finds the high, low, average and change
- app: Console alert
  does: Warns when a set threshold is crossed
highlights:
- Keeps the API key and alert levels in an .env file, outside the code.
- Continues running when a request fails.
- Creates the CSV file when missing and upgrades an older file format without deleting it.
limits:
- Alerts appear in the terminal only.
- >-
  Rows upgraded from the older INR-only format are kept in the file but skipped by the statistics.
contribution: >-
  I described the requirements and constraints in a written prompt, an AI assistant wrote the code from
  it, and I ran the program and checked the output. The full prompt is in the write-up.
images:
- src: ./terminal.png
  alt: >-
    Terminal output with the live Bitcoin price and a report of highest, lowest and average prices
  caption: One update and the report built from 98 saved records.
- src: ./price-history.png
  alt: CSV file with timestamps and prices in INR and USD
  caption: The saved price history.
links:
  loom:
  - https://www.loom.com/share/5c1d57cd6b004f2cb5f92023100e7c75
  docs: https://docs.google.com/document/d/1Dx4lQS2S8wUoF5xRbajse6ILDVX5YcMlsAbRneeGetE/edit
---

## How it works

The script waits 2, 5, 8 and then 10 seconds between requests and repeats that cycle. Each valid response becomes one row in the CSV file.

After saving, it reads the history back and calculates the highest, lowest and average price in both currencies, along with the change since the previous record. An alert is printed when the INR price crosses the upper or lower limit set in the environment file.

It uses only the modules built into Node.js.
