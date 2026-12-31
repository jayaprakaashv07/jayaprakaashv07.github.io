---
title: JavaScript Error Handling
summary: An exercise that causes four common errors and handles each one with try and catch.
category: javascript-foundations
difficulty: beginner
tech:
- JavaScript
date: 2026-11
status: tested
statusNote: Learning exercise.
number: 5
problem: A program that stops at the first error is hard to trust.
solution: Each failing piece of code is wrapped so the program can report the problem and continue.
flow:
- app: Risky code
  does: Runs inside try
- app: Catch
  does: Receives the error
- app: Message
  does: Explains it and carries on
highlights:
- Covers four separate errors.
images:
- src: ./output.png
  alt: Console output with caught errors and the message Program continues
  caption: Four errors caught while the program keeps running.
links:
  loom:
  - https://www.loom.com/share/6145a3517a0f41db983a78494ec9ee60
  code: https://onecompiler.com/javascript/45a59w7pn
  docs: https://docs.google.com/document/d/1F61K3udnRraLgRmIHTpOqvgf9Xf-_evDepOw1qpvDxs/edit
---

The habit from this exercise shows up in later projects, such as the failed-request handling in the Bitcoin script.
