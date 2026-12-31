---
title: LinkedIn Auto-Posting
summary: >-
  Publishes a caption from Airtable to LinkedIn when its status is Ready, then marks it as published.
category: workflow-automation
difficulty: intermediate
tech:
- Zapier
- Airtable
- LinkedIn
- Telegram
date: 2026-12
status: tested
statusNote: Tested. Ongoing publishing depends on the Zap being switched on.
number: 20
problem: >-
  Posting regularly means copying captions between tools and remembering which ones have already gone
  out.
solution: >-
  Airtable holds the content calendar. Zapier posts whatever is marked Ready and writes the new status
  back.
flow:
- app: Airtable
  does: A record is added or updated
- app: Filter
  does: Continues only if the status is Ready
- app: LinkedIn
  does: Publishes the caption
- app: Filter
  does: Continues only if a post link came back
- app: Airtable
  does: Sets the status to Published
- app: Telegram
  does: Confirms with the post link
highlights:
- >-
  A second filter stops the status update when LinkedIn does not return a post link, so a failed post
  is not marked as published.
limits:
- Posts text only. Images in the table are not published.
cover: flow
images:
- src: ./airtable.png
  alt: Airtable grid with post titles, captions and status labels
  caption: The content table in Airtable.
- src: ./zap-run.png
  alt: Zapier run with six successful steps
  caption: A successful run in Zapier.
---

The status column in Airtable controls the workflow. A record can sit in the table for as long as needed and only moves when it is marked Ready. After posting, the same column becomes the record of what has been published.
