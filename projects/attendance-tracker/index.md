---
title: Employee Attendance Tracker
summary: >-
  Receives attendance from a form through a Retool webhook and notifies a team channel in Slack.
category: workflow-automation
difficulty: intermediate
tech:
- Retool
- Tally
- Webhooks
- Slack
- JavaScript
date: 2026-12
status: in-progress
statusNote: >-
  The form and webhook work. The final field mapping to Slack still needs an end-to-end test.
number: 17
problem: Attendance sent through chats and calls is hard to follow.
solution: A form posts to a Retool workflow, which prepares the data and sends a Slack message.
flow:
- app: Tally form
  does: An employee submits attendance
- app: Retool webhook
  does: Receives the submission
- app: Process Data
  does: Prepares the fields
- app: Slack
  does: Notifies the team channel
highlights:
- Real form submissions were received by the webhook.
limits:
- Employee details are not yet confirmed to appear correctly in the Slack message.
images:
- src: ./workflow.png
  alt: Retool workflow with a trigger, a JavaScript step and a Slack step
  caption: The workflow in Retool.
- src: ./form.png
  alt: Employee Attendance Tracker form with name, ID and department fields
  caption: The attendance form.
links:
  loom:
  - https://www.loom.com/share/6d6bfdb33f944acdab3127d20c74de04
  docs: https://docs.google.com/document/d/1ey73-76S-Gq6oc8rRUEON7cscelpqZd-Cy76R-WC9E4/edit
---

The workflow began from a Retool webhook template and was adapted for attendance. A JavaScript step sits between the webhook and Slack to handle the incoming details.
