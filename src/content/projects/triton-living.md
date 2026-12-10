---
title: "TritonLiving"
summary: "An all in one housing platform to find roommates at UCSD."
technologies:
  - JavaScript
  - MySQL
  - HTML
  - CSS
repo: "https://github.com/ucsd-cse-genai-programming-sp26/04-student-choice-jude-adrian-a4"
image: "/assets/images/projects/triton-living.png"
---

Built a full-stack roommate discovery platform for UCSD students using Next.js,
Prisma, and PostgreSQL, modeling user profiles, housing/lifestyle preferences, 
saved candidates, and messages in a relational schema. Implemented a weighted 
compatibility engine ranking candidates across 20+ categories (budget, location,
social habits, etc.) with user-controlled priority weighting and explainable match reasons.
Integrated OpenAI API to generate per-user lifestyle summaries and per-pair match 
explanations, persisted in PostgreSQL and regenerated when preferences change.
Built one-on-one messaging with Prisma-backed conversation persistence, deduplicated 
per user pair, and kept live via database polling.