---
title: pari
summary: A mobile-first app for splitting shared expenses between families, with Satispay settle-up.
category: home
stack: [Next.js, TypeScript, Drizzle, Supabase]
year: '2026'
repo: https://github.com/akyrey/pari
url: https://pari-ecru.vercel.app
order: 8
---

_"Siamo pari"_ is Italian for "we're even". Pari splits the costs of outings between families and
friends, then settles up through **Satispay**, the payment app most people around us already use.

## how it's built

Next.js with Drizzle on Supabase (EU region), deployed on Vercel. Tests run against an embedded
PGlite database, and Playwright covers mobile and desktop.
