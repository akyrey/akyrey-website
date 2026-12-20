---
title: Cimitero Monumentale di Alessandria
summary: A website about the funerary art of Alessandria's monumental cemetery, built around my father's research.
category: other
stack: [Astro, MDX, Tailwind CSS]
year: 2024–2026
url: https://cimiteromonumentalealessandria.it
order: 16
---

Alessandria's monumental cemetery, founded in 1804, is an open-air museum of Italian funerary
sculpture. My father has spent years studying its art, and this site is where that work lives:
_"Scultura. Memoria. Alessandria."_

## what's on it

- The **history** of the cemetery, from its founding to recent expansions
- **Artists** and **notable people**, with biographies, works and where they rest
- Transcriptions of the **epitaphs**
- An **interactive map** of the graves, searchable by name and filterable by category

## how it's built

The first version was a Laravel app. I rebuilt it as a static Astro site: the content lives in
MDX, the search runs in the browser with Fuse.js, and Tailwind handles the styling. The site is
in Italian.
