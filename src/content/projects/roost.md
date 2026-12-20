---
title: roost
summary: The shared kit behind whimbrel and dunlin, from UI components to signed in-app updates.
category: desktop
stack: [TypeScript, React, Rust, Tauri 2]
year: '2026'
repo: https://github.com/akyrey/roost
order: 4
---

Once [dunlin](/work/dunlin) and [whimbrel](/work/whimbrel) existed side by side, the same pieces
kept appearing in both. Roost is where those pieces live, extracted from dunlin with their git
history.

## what's inside

- UI components, theme and editor settings
- A keyboard-shortcut registry and a **command palette** with a fuzzy matcher
- CodeMirror editors and a row- and column-virtualised grid
- Rust crates for **signed in-app updates** and secrets in the OS keychain
- A reusable release workflow: signed macOS app and dmg, plus Linux deb, rpm and AppImage

## rules it keeps

Nothing is published to npm or crates.io: apps depend on a git tag. No app code goes in the kit,
and anything only one app uses stays in that app.
