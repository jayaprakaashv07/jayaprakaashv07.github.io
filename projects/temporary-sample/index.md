---
# HOW TO USE: copy this whole file into projects/your-project-name/index.md
# Lines that start with # are notes. They never appear on the website.
# If a text contains a colon ( : ) or a # sign, keep it inside "double quotes".

# ---------- REQUIRED ----------

title: "Temporary sample project"

# One sentence that says what it does. At most 200 characters.
summary: "A short-lived test entry that proves new projects publish by themselves."

# Choose one: ai-automation, workflow-automation, apis-and-data, web-apps, javascript-foundations
category: workflow-automation

# Choose one: beginner, intermediate, advanced
difficulty: beginner

# One tool per line. Spell tools the same way each time, so the filter groups them.
tech:
  - Sample tool
  - Google Sheets

# Year and month, or year, month and day: 2027-01 or 2027-01-15
date: 2027-01

# Choose one: tested, prototype, in-progress
status: prototype

problem: "What was slow, repeated or unreliable."
solution: "What the project does about it."

# ---------- OPTIONAL ----------

# What exactly was tested, in one sentence.
statusNote: ""

# true shows the project on the home page. The lowest order number comes first.
featured: false
order: 10

# Links. Leave the quotes empty when a link does not exist.
links:
  github: ""
  loom: ""
  demo: ""
  docs: ""

# The steps, in order. They draw the workflow diagram.
# Delete this part, or replace the examples.
flow:
  - app: "Google Forms"
    does: "Receives the response"
  - app: "Slack"
    does: "Notifies the team"

# Facts you can show.
highlights:
  - "Something that works, and how you know."

# What it does not do yet.
limits:
  - "Uses sample data."

# How it was made, including help from an AI assistant.
contribution: ""

# true hides the project from the website while you are still writing.
draft: false
---

## How it works

Write the full overview here. Explain the steps, the decisions you made and what you learned.

## What was tested

- First test and its result.
- Second test and its result.
