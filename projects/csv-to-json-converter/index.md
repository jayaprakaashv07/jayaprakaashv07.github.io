---
title: CSV to JSON Converter
summary: Reads a CSV of student records, adds grades, and writes a JSON file.
category: apis-and-data
difficulty: beginner
tech:
- Node.js
- JavaScript
- CSV
- JSON
date: 2026-11
status: tested
statusNote: Runs from the terminal.
number: 7
problem: Spreadsheet exports need to become structured data before other programs can use them.
solution: A script reads the real file, converts each row to an object and adds a calculated grade.
flow:
- app: CSV file
  does: 10 sample student records
- app: JavaScript
  does: Converts rows and adds grades
- app: JSON file
  does: Saves the result
highlights:
- Reads the file each time, so changed data gives a changed result.
limits:
- Uses sample student data.
contribution: >-
  I described the requirements and constraints in a written prompt, an AI assistant wrote the code from
  it, and I ran the program and checked the output. The full prompt is in the write-up.
images:
- src: ./json-output.png
  alt: Terminal showing student records as JSON objects with grades
  caption: The converted records.
links:
  loom:
  - https://www.loom.com/share/f587d558f2294a5ea84e84074d86059a
  docs: https://docs.google.com/document/d/1bhC-Ongs90gDWhDjZ2KfKBv-8I3oNH9tlSDDL3wG71g/edit
---

The records are never written into the code. Replacing the CSV file and running the script again produces the new JSON.
