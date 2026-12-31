---
title: NewsHub
summary: >-
  A React news reader with search, categories, country and publisher filters, paging and a dark mode.
category: web-apps
difficulty: intermediate
tech:
- React
- Vite
- JavaScript
- NewsAPI
date: 2026-11
status: tested
statusNote: Working build, run locally. Not hosted online.
number: 6
featured: true
order: 6
problem: >-
  Headlines are spread across many publishers, and it takes several sites to compare what they are covering.
solution: >-
  A single React interface over NewsAPI where the reader can search, switch category or country, and narrow
  the results to one publisher.
flow:
- app: Reader
  does: Picks a category, country, publisher or search term
- app: React app
  does: Builds the request and shows a loading state
- app: NewsAPI
  does: Returns matching articles or publishers
- app: Article cards
  does: Show results with paging
highlights:
- Search, 7 categories, 9 countries and a publisher filter.
- Separate loading and error states, so a failed request is never a blank page.
- Light and dark themes.
limits:
- No public demo.
- >-
  The write-up shows the front-end code. The server part is specified there but its code is not included.
contribution: >-
  I described the requirements and constraints in a written prompt, an AI assistant wrote the code from
  it, and I ran the program and checked the output. The full prompt is in the write-up.
images:
- src: ./home.png
  alt: NewsHub home page with category tabs, country selector and search
  caption: The NewsHub interface.
links:
  loom:
  - https://www.loom.com/share/dcf9ab0b98b241e9a725a455cd18f9f1
  docs: https://docs.google.com/document/d/1T9BEtABdSk86pMkD4aswWrnGubZ8vV82T9Tc-E4UFNA/edit
---

## How it works

The interface keeps the selected category, country, publisher, search term and page in React state. A change to any of them triggers a new request, and the article list updates from the response.

The design calls for a small Node.js layer between the browser and NewsAPI, so that the API key never reaches front-end code.
