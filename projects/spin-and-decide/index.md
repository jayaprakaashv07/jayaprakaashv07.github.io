---
title: Spin & Decide
summary: A browser wheel that picks one of your options at random.
category: web-apps
difficulty: beginner
tech:
- HTML
- CSS
- JavaScript
- Canvas
date: 2026-11
status: tested
statusNote: Working build, run locally. Not hosted online.
number: 1
problem: Small choices can take longer than they should.
solution: Add a few options, spin the wheel and take the answer.
flow:
- app: Options
  does: Typed in or chosen from a category
- app: Wheel
  does: Drawn on a canvas and spun
- app: Result
  does: Shows the chosen option
highlights:
- The wheel redraws itself as options are added or removed.
- Needs at least two options before it will spin.
contribution: >-
  I described the requirements and constraints in a written prompt, an AI assistant wrote the code from
  it, and I ran the program and checked the output. The full prompt is in the write-up.
images:
- src: ./wheel.png
  alt: Colourful spinning wheel beside a list of options
  caption: The wheel with sample options.
- src: ./home.png
  alt: Spin and Decide start page
  caption: The start page.
links:
  loom:
  - https://www.loom.com/share/80b4eb2277244d3cb020ab884ac877d8
  docs: https://docs.google.com/document/d/1_OyNB0n4UXju4ErZlSmJxGzsOq2cYc06-OL7ssCVkKo/edit
---

The first project in the series, built with plain HTML, CSS and JavaScript.
