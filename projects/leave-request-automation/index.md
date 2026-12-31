---
title: Leave Request Automation
summary: Sends employee leave requests from a form to the manager in Zoho Cliq.
category: workflow-automation
difficulty: intermediate
tech:
- Zoho Flow
- Tally
- Zoho Cliq
date: 2026-12
status: tested
statusNote: Tested with form submissions.
number: 14
problem: Leave requests sent by message are easy to lose.
solution: A form collects the request and Zoho Flow posts it to the manager.
flow:
- app: Tally form
  does: An employee requests leave
- app: Zoho Flow
  does: Receives the submission
- app: Zoho Cliq
  does: Notifies the manager
highlights:
- First project built in Zoho Flow.
limits:
- Notifies the manager only. It does not record an approval.
images:
- src: ./flow.png
  alt: Zoho Flow canvas with a form trigger connected to a channel message
  caption: The flow in Zoho Flow.
- src: ./form.png
  alt: Employee Leave Request Form
  caption: The leave request form.
links:
  loom:
  - https://www.loom.com/share/d126ed81294347129f3817a051e25f3f
---

The form collects the employee details, department and leave type. Zoho Flow places them in a message to the manager’s channel.
