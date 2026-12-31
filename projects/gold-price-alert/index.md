---
title: Daily Gold Price Alert
summary: >-
  Fetches the 22K gold price each morning, works out the price per Pavan, and sends both to Telegram.
category: workflow-automation
difficulty: intermediate
tech:
- Zapier
- Webhooks
- goldprice.dev API
- Telegram
date: '2026-12-10'
status: tested
statusNote: Tested. The Zap is switched off.
number: 21
problem: >-
  Checking the gold price every day means opening a site and converting grams to Pavan by hand.
solution: >-
  A scheduled Zap calls a price API, multiplies the gram price by eight, and sends a short message.
flow:
- app: Schedule
  does: Every day at 8:00 AM IST
- app: Webhook
  does: Gets the 22K price in INR
- app: Formatter
  does: Calculates the price for 8 grams
- app: Telegram
  does: Sends the message
highlights:
- Calls an external price API directly through a webhook step.
- The message states its source and that the price is delayed.
limits:
- The free API plan returns prices delayed by about 15 minutes.
contribution: I configured and tested the Zap with help from Zapier Copilot.
images:
- src: ./telegram.png
  alt: Telegram messages with the gold price per gram and per Pavan
  caption: The alert in Telegram.
- src: ./zap-run.png
  alt: Zapier run with four successful steps
  caption: A successful test run in Zapier.
---

The webhook step returns the price per gram. A formatter step multiplies it by eight to get the price per Pavan, the unit commonly used for gold in Tamil Nadu. Both values go into the Telegram message with the source and update time.
