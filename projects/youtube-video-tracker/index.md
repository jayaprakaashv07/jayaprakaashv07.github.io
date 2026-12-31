---
title: YouTube Video Tracker
summary: >-
  Watches a YouTube channel, logs each new video in Google Sheets, and sends the link to Telegram.
category: workflow-automation
difficulty: beginner
tech:
- Zapier
- YouTube
- Google Sheets
- Telegram
date: '2026-12-10'
status: tested
statusNote: Tested. Ongoing runs depend on the Zap being switched on.
number: 19
problem: >-
  New uploads are easy to miss, and there is no simple record of what a channel has published.
solution: A Zap detects each new video, adds a row to a sheet and sends a message.
flow:
- app: YouTube
  does: Detects a new video on the channel
- app: Google Sheets
  does: Adds the title, link and date
- app: Telegram
  does: Sends the title and link
highlights:
- Each video is both logged and announced from one trigger.
images:
- src: ./zap-run.png
  alt: Zapier run with three successful steps
  caption: A successful run in Zapier.
- src: ./sheet.png
  alt: Google Sheet with channel, video title, link and published date
  caption: The video log in Google Sheets.
---

The channel used for testing is MrBeast. Title, link and publish date are mapped from the YouTube trigger into both later steps.
