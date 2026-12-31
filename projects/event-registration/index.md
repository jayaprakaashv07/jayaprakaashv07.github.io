---
title: Event Registration and Confirmation
summary: Sends a personal confirmation email to everyone who registers for an event.
category: workflow-automation
difficulty: beginner
tech:
- Activepieces
- Tally
- Gmail
date: 2026-12
status: tested
statusNote: Tested with several registrations.
number: 13
problem: Confirming each registration by hand does not scale past a few people.
solution: >-
  Each new form submission triggers a confirmation email filled in with that person’s details.
flow:
- app: Tally form
  does: Someone registers
- app: Activepieces
  does: Picks up the submission
- app: Gmail
  does: Sends the confirmation
highlights:
- First project built in Activepieces, later used for the payment reminder system.
images:
- src: ./flow.png
  alt: Activepieces flow with a Tally trigger and a Gmail step
  caption: The flow in Activepieces.
- src: ./form.png
  alt: AI Automation Workshop Registration form
  caption: The registration form.
---

The form was made with Tally AI. Names and event details are mapped into the email so that each confirmation is personal.
