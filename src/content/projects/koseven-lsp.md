---
title: koseven-lsp
summary: A Go language server for the Koseven PHP framework, made for cascading filesystems.
category: tooling
stack: [Go, LSP, PHP]
year: 2024–2026
repo: https://github.com/akyrey/koseven-lsp
order: 11
---

Koseven, a PHP 7 fork of Kohana, resolves views and classes through a **cascading filesystem**
in which modules override each other. Generic PHP tooling can't follow that.

koseven-lsp adds go-to-definition and find-references for views, plus inferred hover and
completion for variables across HMVC module overrides.
