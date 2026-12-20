---
title: laravel-lsp
summary: A Go language server that gives any editor Laravel-aware navigation, completion and diagnostics.
category: tooling
stack: [Go, LSP, PHP]
year: '2026'
repo: https://github.com/akyrey/laravel-lsp
featured: true
order: 9
---

Intelephense and Phpactor understand PHP types, but not Laravel's conventions.
`$user->email_address` is a dead end even though it resolves at runtime to an `emailAddress()`
accessor, and `app(PaymentGateway::class)` goes through the service container rather than a PHP
call. I wanted that navigation in Neovim without Laravel Idea, so I wrote a language server that
understands both.

## what it understands

- **Service container**: jump from an interface to its concrete binding, including PHP 8 attributes
- **Eloquent**: accessors, relationships, query scopes and columns from migrations, with chained access like `$user->posts->slug_url`
- **Type inference** without hints, from parameters, assignments, `foreach` over relations and typed properties
- **String references**: `config()`, `view()`, `route()` and `env()` keys jump to their declaration, and unknown keys are flagged

On top of that: find references, hover, completion, rename, diagnostics and code actions.
