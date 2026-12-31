---
title: Prewise Agentic Lead Automation System
summary: >-
  Nine connected n8n workflows that capture leads, check consent, read the message with a language model,
  score it with fixed rules, and pass uncertain cases to a person.
category: ai-automation
difficulty: advanced
tech:
- n8n
- JavaScript
- Supabase
- PostgreSQL
- OpenRouter
- Webhooks
date: '2026-12-18'
status: prototype
statusNote: >-
  Prototype, tested in parts. The workflows are unpublished drafts and no full end-to-end run has been
  completed yet.
featured: true
order: 1
problem: >-
  A sales enquiry can be a real buyer, a duplicate, someone who never agreed to be contacted, or a message
  written to trick an AI model. Letting a model decide alone makes the result hard to explain and hard
  to trust.
solution: >-
  I split the work into nine small workflows. The language model only extracts facts from the message.
  Plain code checks consent, calculates the score and chooses the route, and anything doubtful goes to
  a human review queue.
flow:
- app: Lead form
  does: Website or Instagram-style webhook receives the enquiry
- app: Supabase
  does: Validates, checks for duplicates and stores the lead
- app: Consent check
  does: Stops here if consent is missing or the record cannot be read
- app: OpenRouter model
  does: Extracts budget, urgency, need and intent as JSON
- app: Scoring code
  does: Adds up a fixed 100-point rubric and picks a route
- app: Follow-up or review
  does: Schedules a follow-up job or queues the lead for a person
highlights:
- >-
  The model never sets the score. Seven weighted factors in code do, so every score can be explained.
- 'The consent check fails closed: no consent or no readable record means no processing.'
- >-
  Lead text is treated as untrusted input, with delimiters and injection checks. A flagged lead is capped
  at 50 points and sent to a person.
- >-
  Follow-ups are scheduled only in business hours (09:00 to 18:00 IST, Monday to Saturday), with at most
  three attempts and no duplicate pending jobs.
- Row level security is enabled on all six database tables.
limits:
- >-
  No complete run from webhook to follow-up yet, because the shared processing workflow is still unpublished.
- The Instagram-style capture workflow passed static validation but has not been run.
- >-
  Only 4 of the 30 evaluation leads were scored by the model before the API credits ran out. All four
  matched, but that is far too few to claim an accuracy figure.
- No message sender exists. The system schedules follow-ups but does not send them.
- The error-handling workflow is not attached to the other workflows yet.
contribution: >-
  I built this as a take-home assignment, using AI assistance that is disclosed in the repository.
links:
  github: https://github.com/jayaprakaashv07/prewise-agentic-lead-automation.
  loom:
  - https://www.loom.com/share/ac1033d6ab4f4976affcc40cc10a6f79
---

## How the workflows fit together

Two capture workflows receive leads, one for a website form and one for an Instagram-style payload. Both clean the data, check for an existing lead and store the new one in Supabase. They then call one shared processing workflow, so the rules live in a single place.

That shared workflow reads the stored record and checks consent before anything else. Only then does it call the AI qualification workflow, and after that the scoring workflow.

## Why the model does not decide

The model returns structured facts: budget, urgency, business need, decision maker, purchase intent and service fit. A code node checks that the JSON is valid and falls back to rules if it is not. Another code node turns the facts into points.

| Factor | Maximum points |
| --- | --- |
| Budget | 20 |
| Urgency | 15 |
| Business need | 15 |
| Decision maker | 15 |
| Purchase intent | 15 |
| Service fit | 10 |
| Contact details | 10 |

A score of 75 or more is hot, 45 or more is warm, and anything lower is cold. A lead goes to human review when the message looks like prompt injection, contains sensitive content, has low model confidence, or scores hot from the fallback rules alone.

## What has been tested

- Website capture: a valid lead is stored, a repeat is recognised as a duplicate, and an invalid payload is rejected without writing anything.
- Consent: a lead without consent was stopped and the event was logged. The model was not called.
- Processing, qualification and scoring: one consenting lead ran through all three and scored 25, which is cold.
- Follow-up: one job was created with the right schedule, and a second request for the same lead was skipped.
- Human review: an approval was recorded, and a second decision on the same review was refused.
- Prompt injection: a hostile test message was detected.

All tests used synthetic leads.
