---
title: Payment Reminder System
summary: >-
  Checks a payment sheet every morning, emails customers whose payment is due or overdue, and tells the
  owner in Slack.
category: workflow-automation
difficulty: intermediate
tech:
- Activepieces
- Google Sheets
- Gmail
- Slack
date: 2026-12
status: tested
statusNote: Tested and published with sample customers.
number: 22
featured: true
order: 4
problem: >-
  Following up on pending payments by hand is easy to forget, and customers who have already paid should
  never receive a reminder.
solution: >-
  A daily flow reads the sheet, checks status and due date, emails only the customers who owe a payment,
  and posts the details to Slack for the owner.
flow:
- app: Schedule
  does: Runs every day at 10:00 AM IST
- app: Google Sheets
  does: Reads the customer records
- app: Conditions
  does: Pending, and due today or overdue
- app: Gmail
  does: Sends a personal reminder
- app: Slack
  does: Notifies the business owner
highlights:
- Skips customers who have paid and payments due in the future.
- Each email carries the customer name, amount and due date.
- The owner sees every reminder in Slack as it goes out.
limits:
- Tested with 10 sample customer records and email aliases, not real customers.
cover: flow
images:
- src: ./reminder-email.png
  alt: Reminder email to a sample customer with the amount and due date
  caption: A reminder sent to a sample customer record.
- src: ./flow-run.png
  alt: Activepieces run view with every step marked as succeeded
  caption: A successful run in Activepieces.
links:
  loom:
  - https://www.loom.com/share/d4740d1f7cab454ca59a6fdbd83b65eb
  docs: https://docs.google.com/document/d/1aPeUd17Dnr0OKRTwr_ZqWZCsSWs-5gqqC6N2tVbGB0k/edit
---

## How it works

The flow starts on a schedule and loops through the rows of the payment sheet. Two conditions decide what happens to each row: the status must be pending, and the due date must be today or earlier. Every other row is skipped.

For each match, Gmail sends a reminder filled in from the row, and Slack posts the same details to the owner.
