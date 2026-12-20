---
title: condition-order.nvim
summary: A Neovim linter that warns when expensive conditions run before cheap ones.
category: tooling
stack: [Lua, Neovim, Tree-sitter]
year: '2026'
repo: https://github.com/akyrey/condition-order.nvim
order: 13
---

`$user->hasPermission('x') && $isEnabled` runs the database query even when the flag is false.
Swapping the two is free, but only if you notice it.

condition-order.nvim spots expensive conditions that come before cheap ones in `&&` and `||`
chains, and offers a **safe automatic fix** for PHP and Go. It's a small tool for the kind of
optimisation I can't stop noticing.
