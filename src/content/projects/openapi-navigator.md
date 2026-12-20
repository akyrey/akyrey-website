---
title: openapi-navigator.nvim
summary: $ref go-to-definition, hover and references for OpenAPI documents in Neovim.
category: tooling
stack: [Lua, Neovim, OpenAPI]
year: '2026'
repo: https://github.com/akyrey/openapi-navigator.nvim
order: 12
---

Large OpenAPI specs are mostly `$ref`s pointing at other files. This plugin runs as a small LSP
server inside Neovim and gives you **go-to-definition, hover preview and find-all-references**
for them, without clashing with your existing keymaps.

It's pure Lua with no external dependencies. Alongside it I wrote
[openapi-splitter](https://github.com/akyrey/openapi-splitter), a Go CLI that splits a single
OpenAPI 3.0/3.1 file into organised files with correct `$ref`s.
