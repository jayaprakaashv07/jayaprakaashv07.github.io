---
title: Smart LeadFlow
summary: Saves each customer enquiry to a sheet and alerts the business owner in Telegram.
category: workflow-automation
difficulty: beginner
tech:
- Integrately
- Google Forms
- Google Sheets
- Telegram
date: 2026-12
status: tested
statusNote: Tested with form submissions.
number: 16
problem: Enquiries that sit in a form inbox get slow replies.
solution: Every form response is stored and announced straight away.
flow:
- app: Google Forms
  does: A customer submits an enquiry
- app: Google Sheets
  does: Saves the details
- app: Telegram
  does: Alerts the owner
highlights:
- One response feeds both the record and the alert.
images:
- src: ./workflow.png
  alt: Integrately automation with Google Forms, Google Sheets and Telegram steps
  caption: The automation in Integrately.
---

The form fields are mapped into the sheet and into the Telegram message. The nine-workflow lead system later takes on the same enquiry problem, with validation, consent checks and scoring added.
