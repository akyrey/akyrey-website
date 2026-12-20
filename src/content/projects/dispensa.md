---
title: dispensa
summary: A shared grocery list for the household that works offline and syncs between phones right away.
category: home
stack: [Rust, axum, SQLite, React, PWA]
year: '2026'
repo: https://github.com/akyrey/dispensa
order: 6
---

_Dispensa_ is Italian for pantry. It's the shopping list my family uses: one list per type of
store, and products remember where they're bought.

## what it does

- Installable on iPhone and Android as a PWA, and **works offline**
- Changes on one phone show up on the other right away
- One list per store type
- Login through Authentik

## how it's built

A Rust (axum + SQLite) backend serving a React PWA, deployed on Kubernetes. Rust types
generate the TypeScript API types, and CI fails if the two drift apart.
