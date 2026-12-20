---
title: dunlin
summary: A fast, lightweight desktop client for PostgreSQL, MySQL/MariaDB, SQLite and Redis.
category: desktop
stack: [Rust, Tauri 2, React, TypeScript]
year: '2026'
repo: https://github.com/akyrey/dunlin
featured: true
order: 3
---

A database client in the spirit of DBeaver, but much smaller and quicker to open.

## what it does

- Connects to PostgreSQL, MySQL/MariaDB, SQLite and Redis/Valkey, directly or through an **SSH tunnel**
- SQL editor with schema-aware autocomplete, and a schema browser with DDL
- Results as a grid or JSON, with viewers for JSON and XML cells
- Inline edits, inserts and deletes are **staged and previewed as SQL** before they run
- Streaming export to CSV, JSON or `INSERT` statements, so large tables keep memory flat
- Read-only and always-preview modes for production connections; a `WHERE`-less change always asks first
- Command palette, rebindable shortcuts, and it restores your tabs on start

## how it's built

Tauri 2 with a Rust workspace (tokio, `tokio-postgres`, `mysql_async`, `rusqlite`, `russh`) and a
React + CodeMirror 6 frontend. Passwords live in the OS keychain. Linux packages (deb, rpm,
AppImage) come out of CI.
