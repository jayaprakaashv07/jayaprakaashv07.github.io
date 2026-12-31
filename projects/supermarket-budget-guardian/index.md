---
title: Supermarket Budget Guardian
summary: A console program that totals a shopping cart and compares it with a budget.
category: javascript-foundations
difficulty: beginner
tech:
- JavaScript
date: 2026-11
status: tested
statusNote: Runs from the terminal.
number: 2
problem: It is easy to go over budget when the total only appears at the till.
solution: The program adds up the cart, prints a receipt and shows how much of the budget is left.
flow:
- app: Cart
  does: Products with quantity and price
- app: Loop
  does: Adds up each item
- app: Budget check
  does: Compares the total with ₹500
- app: Receipt
  does: Prints the result
highlights:
- Finds the most expensive item and the share of the budget used.
limits:
- The cart is written in the code.
contribution: >-
  I described the requirements and constraints in a written prompt, an AI assistant wrote the code from
  it, and I ran the program and checked the output. The full prompt is in the write-up.
images:
- src: ./receipt.png
  alt: Terminal receipt with items, total bill, remaining budget and insights
  caption: The printed receipt.
links:
  loom:
  - https://www.loom.com/share/fe9a3f60fb77433a98aeb9dac628fc1e
  docs: https://docs.google.com/document/d/1l9wTRcum54Bi6FIEfEQKz-GGPO7DXM2NdsYvsHZFMsI/edit
---

An exercise in arrays, objects and loops. The sample cart comes to ₹370, which leaves ₹130 of the budget.
