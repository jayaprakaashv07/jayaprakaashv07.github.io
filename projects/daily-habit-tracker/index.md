---
title: Daily Habit Tracker
summary: Finds unfinished habits in Airtable each morning and posts them to Slack.
category: workflow-automation
difficulty: beginner
tech:
- Pabbly Connect
- Airtable
- Slack
date: 2026-12
status: tested
statusNote: Built and tested.
number: 11
problem: A habit list only helps if someone looks at it.
solution: A scheduled workflow reads the list, keeps the pending items and sends a reminder.
flow:
- app: Schedule
  does: Every day at 8:00 AM
- app: Airtable
  does: Searches the habit list
- app: Filter
  does: Keeps pending habits
- app: Slack
  does: Posts the reminder
highlights:
- The reminder lists only what is still pending.
images:
- src: ./workflow.png
  alt: Pabbly Connect diagram with schedule, Airtable, filter and Slack
  caption: The workflow steps.
- src: ./slack.png
  alt: Slack message listing pending habits
  caption: The reminder in Slack.
links:
  docs: https://docs.google.com/document/d/1fs-e3Sh3Tcc-_Gv22c2jrgs3hAEeqWWGV5BXK5aj29w/edit
---

The status column in Airtable decides what is sent. Marking a habit as done removes it from the next reminder.
