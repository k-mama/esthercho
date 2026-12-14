# Esther Cho — JOURNAL prototype (non-production)

Created: 2026-12-14  
Decision state: PROTOTYPE ONLY — not approved for main or production deployment.

## Purpose
Build a quiet editorial gateway to the author’s life and published books while reserving three clearly identified channels for approved automatic public post display.

## Design language
- Original website palette: deep navy, ivory, muted blue and gold.
- Serif editorial typography, generous white space, limited visual noise.
- No invented social post content, dates or captions.
- Hero and book-story imagery reference **actual assets already hosted on the official Esther Cho website**; archive images are explicitly not represented as Instagram posts.

## Page structure
1. INTRO — The life around the books / 작가의 오늘
2. SOCIAL JOURNAL — official Instagram @unniestable, personal Instagram @esthercho0124, YouTube @SungYeonChoBooks; functional channel filter
3. BEHIND THE BOOKS — Manna on the Table and Big Dreams in Every Color, tied to source material
4. BOOKS — links into existing official book pages
5. FOOTER — author’s verified public profiles and Amazon Author Central

## Verified prototype interactions
- English/Korean text switch
- Filter All / Author Instagram / Personal Instagram / YouTube
- Official outgoing links
- CSS breakpoints for desktop and mobile

## Native Next.js implementation — 2026-12-14

**In branch `feature/journal-prototype-20261214` only; main is untouched.**

- `src/components/journal-page.tsx` + `journal-page.module.css`: the real editorial page, author archives, book journeys, responsive layout.
- `src/components/journal-channels.tsx`: functional accessible filters for the three verified sources, with an honest integration-pending state.
- `src/content/journal.ts`: editorial/SEO copy and navigation label for all 10 supported locales.
- `src/content/journal-posts.ts`: typed, intentionally empty post data contract with platform-specific HTTPS URL validation; actual integration has not started.
- `src/app/journal/page.tsx` and `src/app/ko/journal/page.tsx`: English and Korean canonical pages.
- `src/app/[lang]/[section]/page.tsx`: 8 additional static translated routes.
- `src/components/site-header.tsx` and `src/config/navigation.ts`: the JOURNAL link is positioned between BOOKS and STUDIO.
- `src/app/sitemap.ts`: JOURNAL added to all 10 locales.

Static source consistency checks: all JOURNAL CSS classes referenced exist; all 10 locale keys are present; canonical channel URLs, navigation routes and sitemap are wired.

**Build validation blocked**: GitHub Actions branch-only workflow run 49265812981 failed before executing a single build step. GitHub's public run annotations state: “The job was not started because your account is locked due to a billing issue.” Therefore no passing lint or production build can be claimed. The temporary branch QA workflow is removed after diagnosis to avoid shipping test-only workflow configuration.

## Still to implement
1. Restore GitHub Actions billing eligibility and run the original Quality tests on this branch; correct any real lint/build errors.
2. Integrate the three official feeds via authorized APIs or compliant mechanisms. The author approved auto-publication of public posts from both Instagram accounts.
3. Secure source data, deduplicate, preserve original timestamps/links, honor deletions, and configure a reliable failure fallback.
4. Validate 10-locale language copy with editorial reviewers and run accessibility/responsive visual QA.
5. After separate approval, merge to `main` and release. **Do not publish to production before approval.**

## Source references
- Official author: https://www.amazon.com/stores/Sung-Yeon-Cho/author/B0HQCKGCXK
- Author Instagram: https://www.instagram.com/unniestable/
- Personal Instagram: https://www.instagram.com/esthercho0124/
- YouTube: https://www.youtube.com/@SungYeonChoBooks
