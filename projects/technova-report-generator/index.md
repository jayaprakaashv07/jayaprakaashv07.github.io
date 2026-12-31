---
title: TechNova Report by Email
summary: >-
  Turns nested business data into a seven-section report with custom JavaScript in n8n, then sends it
  as an HTML email.
category: workflow-automation
difficulty: intermediate
tech:
- n8n
- JavaScript
- Gmail
- HTML
date: 2026-12
status: tested
statusNote: Built and tested with sample data. Started manually.
number: 23
featured: true
order: 3
problem: >-
  Raw business data covering customers, orders, payments, delivery, support and marketing is slow to read
  and summarise by hand.
solution: >-
  Two code nodes do the work. The first analyses the data and the second renders it as an HTML email,
  which Gmail delivers.
flow:
- app: Manual trigger
  does: Starts the run
- app: Edit Fields
  does: Holds the sample business data as JSON
- app: JavaScript
  does: Calculates seven sections of analysis
- app: JavaScript
  does: Builds the HTML email
- app: Gmail
  does: Sends the report
highlights:
- Custom JavaScript handles the analysis instead of a chain of ready-made nodes.
- 'Seven sections: business, customers, products, payments, delivery, support and marketing.'
- Analysis and presentation are kept in separate nodes, so either can change on its own.
limits:
- 'Uses sample data for a fictional company: 5 customers and 10 orders.'
- Runs on a manual trigger, not on a schedule.
images:
- src: ./email-report.png
  alt: HTML email with TechNova heading, total revenue, paid orders, customers and orders
  caption: The report as it arrives by email. Figures are sample data.
- src: ./workflow.png
  alt: n8n canvas with five connected nodes from manual trigger to Gmail
  caption: The five-node workflow in n8n.
---

## How it works

The sample data is one nested JSON object. The first code node walks through it and produces a clean report object with seven sections. In the sample run it found 7 paid orders worth ₹1,62,000.

The second code node takes that report object and writes the email with inline styles, because many email clients ignore external stylesheets. The Gmail node adds the subject line and sends it.
