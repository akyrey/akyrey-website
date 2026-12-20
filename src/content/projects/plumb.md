---
title: plumb
summary: A local web UI for AWS CloudWatch Logs that makes drilling into API logs quick.
category: tooling
stack: [Go, TypeScript, AWS]
year: '2026'
repo: https://github.com/akyrey/plumb
install: brew install --cask akyrey/tap/plumb
order: 10
---

CloudWatch Logs Insights is powerful but slow to work with. plumb lets you start broad, narrow
down one click at a time, and go back up without losing your place.

## what it does

- **Saved queries with typed parameters**, and one toggle between staging and production
- **Canonical fields**: a request id means the same thing in every log source, so one click shows every entry of a request, queued jobs included
- A **trail of drill-down steps** that lives in the URL, so you can paste it to a teammate
- An endpoint health board with error rates and latency percentiles
- Live Tail from whatever step you're on, and comparison with a baseline period
- **Cost safeguards**: it shows bytes scanned and asks before a long production query

## how it's built

A single Go binary with the UI embedded. It signs in through AWS SSO and keeps tokens in the OS
keychain. You can try it without AWS: `make demo` runs it on synthetic logs.
