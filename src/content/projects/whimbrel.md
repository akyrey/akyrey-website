---
title: whimbrel
summary: A desktop HTTP client in the spirit of Postman, without the account. Requests are plain TOML in your repo.
category: desktop
stack: [Rust, Tauri 2, React, TypeScript]
year: '2026'
repo: https://github.com/akyrey/whimbrel
featured: true
order: 2
---

I wanted an API client that keeps my requests next to the code they test, not in someone
else's cloud. Whimbrel stores every request as a **plain TOML file in your git repository**, so a
collection is reviewed, diffed and shared like any other file.

## what it does

- Requests and collections as TOML files you commit with your code
- Secrets stay in the **OS keychain**, never in the files
- Imports OpenAPI documents (2.0 up to 3.2), Postman collections, `.http` files and cURL commands
- Environments, including protected ones that ask before you send

## an MCP server, too

The app binary doubles as a [Model Context Protocol](https://modelcontextprotocol.io) server, so
AI tools like Claude Code can read your collections, edit requests and send them. It is careful
about what it allows: secrets appear by name only, protected environments can't be used, and
every change is a plain file write that git shows you.

## how it's built

Tauri 2 with a Rust backend and a React frontend, on top of [roost](/work/roost), the kit it
shares with [dunlin](/work/dunlin).
