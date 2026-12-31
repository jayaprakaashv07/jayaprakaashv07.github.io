---
title: Student Registration
summary: Adds each Google Forms registration to a spreadsheet through Zapier.
category: workflow-automation
difficulty: beginner
tech:
- Zapier
- Google Forms
- Google Sheets
date: '2026-12-03'
status: tested
statusNote: Tested with several registrations.
number: 12
problem: Copying form responses into a separate register is repetitive and invites mistakes.
solution: Zapier adds a row for each new response.
flow:
- app: Google Forms
  does: A student registers
- app: Google Sheets
  does: Adds a row
highlights:
- First project built in Zapier.
images:
- src: ./zap-run.png
  alt: Zapier run with Google Forms and Google Sheets steps
  caption: A successful run in Zapier.
---

A two-step Zap, used to learn how triggers, actions and field mapping work.
