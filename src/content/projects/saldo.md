---
title: saldo
summary: The self-hosted personal finance server in Rust that replaced Firefly III in our home.
category: home
stack: [Rust, SQLite, Docker]
year: '2026'
repo: https://github.com/akyrey/saldo
featured: true
order: 5
---

We tracked our household money in Firefly III for years, and I'd already written
[webhook](https://github.com/akyrey/firefly-iii-webhooks) and
[reconciliation](https://github.com/akyrey/firefly-iii-reconcile) tools around it. Saldo is the
replacement I wanted instead: a finance server shaped around how a family actually spends.

## what it does

- Splits that carry **their own accounts**
- Bill reminders that keep going **until a bill is paid**
- A shared household budget, and signed webhooks
- A read-only **importer from Firefly III** that can run again and update only what changed
- JSON and CSV exports, consistent backups while running, and whole-instance snapshots
- Login through Authentik or any OpenID Connect provider

## how it's built

A Rust server on SQLite, shipped as a Docker image, with a desktop app built for macOS, Windows
and Linux.
