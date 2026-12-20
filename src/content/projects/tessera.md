---
title: tessera
summary: A self-hosted loyalty-card wallet you can share within the household.
category: home
stack: [Rust, axum, SQLite, React, PWA]
year: '2026'
repo: https://github.com/akyrey/tessera
order: 7
---

All the loyalty cards in one place, on every phone in the family.

## what it does

- Installable on iPhone and Android, and **works offline**
- Cards can be **shared within a household**, so nobody has to ask who has the supermarket card

## how it's built

The same shape as [dispensa](/work/dispensa): a Rust (axum + SQLite) backend serving a React
PWA, with TypeScript types generated from the Rust API.
