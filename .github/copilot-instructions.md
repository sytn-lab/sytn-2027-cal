# Copilot instructions — Burmese Calendar PWA

## Product context
- This is the 2027 Burmese calendar PWA for စိန်ရတနာ ဓမ္မာစရိယ စာသင်တိုက်.
- The app is intentionally a lightweight, static HTML/CSS/JavaScript project. The main interface and calendar logic live in `index.html`; PWA metadata is in `manifest.json`; offline caching is in `sw.js`.
- The interface is primarily Burmese-language (`lang="my"`). Preserve Burmese copy and Unicode text unless a change is explicitly requested.

## Design direction
- Respect the existing Burmese cultural identity: parchment/cream surfaces, deep maroon, warm royal gold, subtle Kanote-inspired ornament, and Noto Sans Myanmar / Padauk typography.
- Aim for a calm, legible, dignified calendar—not a generic SaaS dashboard.
- Prioritize mobile-first calendar scanning, readable lunar/date information, clear special-day distinctions, accessible contrast, touch targets, keyboard access, and responsive desktop/print layouts.
- Use Impeccable to critique and improve the existing interface incrementally. Prefer focused changes over a wholesale redesign. Explain the user benefit of visual changes.

## Non-negotiable behavior
- Do not alter Burmese lunar-calendar calculations, date mappings, the 365-day calendar dataset, official holiday dates/names, Sabbath/uposatha markers, or make-up workday data as part of a UI-only task.
- Preserve search, special-day filters, month navigation, print, install, backup/restore, and offline/PWA behavior.
- Keep asset and navigation URLs relative so the app works under the GitHub Pages project path.
- When changing cached assets or app-shell behavior, review `sw.js` and bump `CACHE_NAME` when needed so installed clients receive the update.
- Avoid adding a framework, build system, or runtime dependency unless the task clearly requires it.

## Working approach
1. Inspect the existing UI and relevant behavior before editing.
2. Run Impeccable `critique` before proposing a redesign; use `audit` / `polish` for focused follow-up.
3. Make one coherent, reviewable change at a time.
4. Validate responsive behavior, Burmese text rendering, keyboard/focus states, print layout, and offline behavior where relevant.
5. Summarize changed files, user-visible impact, and validation performed. Never claim a browser or offline test passed unless it was actually run.
