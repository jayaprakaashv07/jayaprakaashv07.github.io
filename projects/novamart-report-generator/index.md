---
title: NovaMart Business Report Generator
summary: >-
  Joins orders from Google Sheets with customers from Airtable, works out the key figures, and writes
  a business report into Google Docs.
category: workflow-automation
difficulty: intermediate
tech:
- n8n
- Google Sheets
- Airtable
- Google Docs API
- HTML
date: 2026-12
status: in-progress
statusNote: >-
  The workflow runs and creates the report. Styling of the final document is still being improved.
number: 24
featured: true
order: 2
problem: >-
  Orders sit in one tool and customer records in another. Building a report means joining the two by hand
  and recalculating the totals each time.
solution: >-
  An n8n workflow reads both sources, keeps the paid orders, joins them on customer ID, calculates totals
  and creates a Google Docs report through the API.
flow:
- app: Manual trigger
  does: Starts the run
- app: Google Sheets and Airtable
  does: Read 15 orders and 10 customers
- app: Filter
  does: Keeps the 9 paid orders
- app: Merge
  does: Joins orders and customers on customer ID
- app: Summarize
  does: Calculates total, average and count
- app: HTML
  does: Builds the report
- app: Google Docs API
  does: Creates the document and inserts the content
highlights:
- Two different data sources joined on a shared customer ID.
- Google Docs is driven directly with HTTP requests to its API.
- The sample run reports ₹73,387 from 9 paid orders, an average of ₹8,154.11.
limits:
- Uses sample data and a manual trigger.
- Document styling is not finished.
images:
- src: ./workflow.png
  alt: >-
    n8n canvas showing Google Sheets and Airtable branches merging, then summarise, HTML and three HTTP
    request nodes
  caption: The complete workflow in n8n.
- src: ./totals.png
  alt: n8n Summarize node with the calculated total, average and count
  caption: The Summarize node calculates the totals.
- src: ./report-template.png
  alt: n8n HTML node with the report template and its preview
  caption: The HTML report template and preview.
- src: ./google-doc.png
  alt: Google Docs page titled NovaMart Business Intelligence Report
  caption: The report content in Google Docs.
links:
  loom:
  - https://www.loom.com/share/6867a4a941c04dac91aa7af66fb965c3
  docs: https://docs.google.com/document/d/17hgjuW8Aa9N2mjszmSXQG2KcQbv7k8LJ9VNXR1Y3GPc/edit
---

## How it works

The order sheet and the customer table are read in parallel. A Filter node removes unpaid orders before the join, so later steps only handle records that count towards revenue.

The Merge node matches each paid order to its customer by ID. A Summarize node then calculates the total revenue, average order value and number of paid orders, and an HTML node places those figures in the report.

Three HTTP Request nodes talk to the Google Docs API to create the document, insert the content and apply formatting.
