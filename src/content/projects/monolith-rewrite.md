---
title: Monolith → API platform
summary: Leading the rewrite of Skiperformance's legacy monolith into a Laravel API and a set of services.
category: work
stack: [PHP, Laravel]
year: day job
featured: true
order: 1
---

At Skiperformance I lead the backend team. The biggest thing we've done together is a full
rewrite: we replaced the old monolithic codebase with an **API built on Laravel** and split its
responsibilities into **separate services**.

I led most of it, and it's the work I'm proudest of so far.

## shape

```text
before                       after

┌──────────────┐             ┌──────────────┐
│              │             │ Laravel API  │──┬──▶ service
│   monolith   │    ────▶    └──────────────┘  ├──▶ service
│              │                               └──▶ service
└──────────────┘
```

## role

- Leading the backend team
- Leading most of the rewrite, from the monolith to the new API and services

## what I can't share

It's a company codebase, so the details stay private.

<!-- TODO(Dario): add two or three lessons you'd pass on to someone starting a rewrite. -->
