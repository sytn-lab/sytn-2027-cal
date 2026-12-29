# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The general public — Burmese people who want to consult a traditional lunisolar calendar showing both Gregorian and Burmese lunar dates, public holidays, and Uposatha (Buddhist sabbath) days. They access it on phones (as an installable PWA) or browsers, often without reliable internet.

## Product Purpose

Provide a complete, offline-capable 2027 calendar (Burmese years 1388–1389) that combines Gregorian dates with traditional Burmese lunar calendar information, marks public holidays and Uposatha days, and lets users save personal notes per day. Success means users can reliably check any date's lunar information, holiday status, and their own notes — even offline.

## Positioning

A Burmese lunisolar calendar that presents traditional lunar dates alongside Gregorian dates in a single, offline-first PWA — something neighboring Western-style digital calendars cannot truthfully replicate.

## Operating Context

Users consult the calendar on mobile phones (installed as a PWA or via browser) and desktop browsers. They may be offline. The calendar is also printed for physical distribution. Users write personal notes on days and can back up / restore those notes as JSON.

## Capabilities and Constraints

- Full-year 2027 calendar with 12 months, each showing Gregorian date, Burmese lunar date, day of week, and day type (regular / weekend / sabbath / holiday)
- Public holidays (Gazette holidays) and Uposatha days clearly marked
- Per-day notes saved to local storage, with search and filter (all days / special days / days with notes)
- PWA: installable, works offline via service worker
- Print-friendly layout for physical calendars
- Backup and restore notes as JSON
- Swipe carousel for month navigation on mobile; 2-column grid on desktop
- All UI in Burmese (lang="my")
- Burmese typography via Noto Sans Myanmar and Padauk fonts

## Brand Commitments

- Monastery: စိန်ရတနာ ဓမ္မာစရိယ စာသင်တိုက် (Sytnar Da Dhamma Ariya Monastery/School)
- Address: မြို့မကျောင်းလမ်း၊ ဒဂုံမြို့နယ်၊ ရန်ကုန်တိုင်းဒေသကြီး (Yangon, Myanmar)
- Monastery logo/emblem must be preserved
- Visual identity uses maroon (#5c161d) and gold (#d4af37 / #b8860b) tones with parchment/cream backgrounds

## Evidence on Hand

- Existing PWA implementation: `index.html`, `manifest.json`, `sw.js`
- Images: monastery logo (`images/sytn-logo-n.png`), origin logos, QR codes
- Calendar data embedded directly in `index.html` as JavaScript

## Product Principles

- Burmese language first — all content and UI in Burmese
- Offline-first — fully functional without internet connectivity
- Traditional + modern — honor Burmese lunisolar tradition while remaining practical
- Print-friendly — output works on physical paper
- Monastery-connected — brand identity tied to the Sytnar monastery

## Accessibility & Inclusion

Burmese language support is essential; typography must render Burmese script correctly. Touch targets should be adequate for mobile use.
