---
title: SPAR AI Dashboard
summary: A dashboard prototype for finding offers by budget, category and location.
category: web-apps
difficulty: intermediate
tech:
- Prompt design
- Dashboard design
date: 2026-08
status: prototype
statusNote: Interface prototype with sample data. It has no working recommendation engine.
problem: Offers for food, groceries and clothing are spread across many apps.
solution: A single dashboard design with search, filters, categories, alerts and savings.
flow:
- app: Shopper
  does: Sets budget, category and location
- app: Dashboard
  does: Shows matching sample offers
- app: Savings view
  does: Shows sample totals
highlights:
- Began with a written product specification covering users, features and brand.
- Includes dashboard, search, recommendations, notifications and analytics screens.
limits:
- All offers, savings and counts in the screenshots are sample data.
- The recommendation screen is a design, not a connected AI model.
contribution: >-
  I wrote the product specification and prompt. An AI assistant generated the interface from it.
images:
- src: ./dashboard.png
  alt: SPAR AI dashboard with savings cards and quick suggestions
  caption: The dashboard. Every figure is sample data.
- src: ./search.png
  alt: Search screen with category, price, location and sort filters
  caption: Search and filters.
- src: ./recommendations.png
  alt: Recommendation screen asking for budget, category and location
  caption: The recommendation form.
links:
  docs: https://docs.google.com/document/d/12psH16At_Rn7Ue_3vzs7gqixUp7wpKZnR4VMpAfSft8/edit
---

The project started as a product brief: who it is for, what it offers and which screens it needs. That brief became the prompt used to build the interface.
