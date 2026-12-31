---
title: Daily Expense Tracker
summary: Records expenses from a form in Google Sheets and confirms each one in Telegram.
category: workflow-automation
difficulty: beginner
tech:
- Make.com
- Tally
- Google Sheets
- Telegram
date: 2026-12
status: tested
statusNote: Tested with form submissions.
number: 15
problem: Small daily expenses are forgotten when writing them down takes effort.
solution: A short form does the recording, and Make.com handles the rest.
flow:
- app: Tally form
  does: An expense is submitted
- app: Google Sheets
  does: Adds a row
- app: Telegram
  does: Sends a confirmation
highlights:
- First project built in Make.com.
images:
- src: ./scenario.png
  alt: Make.com scenario linking Tally, Google Sheets and Telegram
  caption: The scenario in Make.com.
- src: ./form.png
  alt: Smart Daily Expense Tracker form
  caption: The expense form.
---

Make.com watches the Tally form for new responses. The person, date, category and description are mapped into a sheet row and a Telegram message.
