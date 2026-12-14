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

## Not implemented
- Live social fetching, source API auth, scheduled refresh, dedupe or persistence
- Production integration into Next.js routes or global navigation
- Localization beyond EN/KO
- Per-post Article schema, Book structured data, live posts, share analytics
- Cloudflare deployment

## Integrating after editorial approval
1. Incorporate the approved design as native Next.js routes and CSS modules (not an embedded iframe).
2. Connect verified social sources through the allowed APIs and account ownership/authentication workflows, with privacy and deletion behavior.
3. Authorize automatic published-post import, preserve exact source links/timestamps, add failure fallback.
4. Localize 10 locale routes, hreflang and sitemap, update nav.
5. Run QA and ask Emma for separate main/production approval.

## Source references
- Official author: https://www.amazon.com/stores/Sung-Yeon-Cho/author/B0HQCKGCXK
- Author Instagram: https://www.instagram.com/unniestable/
- Personal Instagram: https://www.instagram.com/esthercho0124/
- YouTube: https://www.youtube.com/@SungYeonChoBooks
