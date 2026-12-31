---
title: API Fetch to CSV
summary: Fetches posts from a public API and saves them as a CSV file.
category: apis-and-data
difficulty: beginner
tech:
- Node.js
- JavaScript
- REST APIs
- CSV
date: '2026-11-28'
status: tested
statusNote: Runs from the terminal.
number: 8
problem: API responses arrive as JSON, which most people cannot open in a spreadsheet.
solution: A short script picks the useful fields and writes them as rows.
flow:
- app: JSONPlaceholder API
  does: Returns sample posts
- app: JavaScript
  does: Takes the first 10 and picks the fields
- app: CSV file
  does: Creates the file or adds rows
highlights:
- Can append new rows without repeating the header.
- Checks the response before using it.
contribution: >-
  I described the requirements and constraints in a written prompt, an AI assistant wrote the code from
  it, and I ran the program and checked the output. The full prompt is in the write-up.
images:
- src: ./terminal.png
  alt: Terminal showing a successful fetch of 10 records
  caption: The script output.
- src: ./sheet.png
  alt: Spreadsheet with the fetched posts
  caption: The CSV opened in Google Sheets.
links:
  loom:
  - https://www.loom.com/share/efc89e2114fa485dac644237b88d6fcc
  docs: https://docs.google.com/document/d/1JGc_MqIb5qEHIGo7B4na0Gcr656_XiyLP6ZBXx22SGI/edit
---

The script records when each post was fetched and gives it a status. The same fetch, check and save pattern is used in the Bitcoin project.
