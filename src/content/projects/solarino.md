---
title: solarino
summary: A self-hosted dashboard for Fronius solar inverters, with history, reports and phone alerts.
category: home
stack: [Go, SQLite, React, TypeScript, Docker]
year: '2026'
repo: https://github.com/akyrey/solarino
order: 9
---

Solarino shows what our solar panels are producing, keeps the history in our own database, and
tells us when something looks wrong. It reads the inverter's **local API** and never changes
anything on it.

## what it does

- Live power, and energy by day, month and year, on phones and computers
- Voltage, current and temperature, with **each panel input** shown separately
- Reports for any period as PDF or CSV, with estimated earnings from your own price per kWh
- Alerts through **Home Assistant** for faults, lost contact, missing production, heat, or panel
  inputs drifting apart

## how it's built

One Go binary with the React app embedded, storing everything in SQLite and shipped as a Docker
image. The inverter allows only one archive request every two minutes, so a single queue paces
every call and fills in missing days one at a time. The charts are drawn without a library.

So far it has only been tested with a Primo 6.0-1, and it shows production only: no Smart Meter or
battery data. Solarino is an independent project, not affiliated with Fronius.
