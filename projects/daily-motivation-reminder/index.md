---
title: Daily Motivation Reminder
summary: An IFTTT applet that sends a motivational email every morning at 8:00.
category: workflow-automation
difficulty: beginner
tech:
- IFTTT
- Gmail
date: '2026-12-08'
status: tested
statusNote: Tested and running at the time of the write-up.
number: 18
problem: A small daily habit is easy to drop without a prompt.
solution: A two-step applet sends an email at the same time each day.
flow:
- app: Date and time
  does: Every day at 8:00 AM
- app: Gmail
  does: Sends the message
highlights:
- 'Found and fixed a delivery problem: Gmail had put the first email in spam.'
images:
- src: ./applet-run.png
  alt: IFTTT activity view showing the applet ran successfully
  caption: A successful test run in IFTTT.
links:
  docs: https://docs.google.com/document/d/15aWP_5llky9t7fOaD6e7bcszYo6msmDPXF2kHyMIHhw/edit
---

This was a first look at IFTTT. The useful lesson was checking delivery as well as execution. The applet reported success while the email was sitting in the spam folder.
